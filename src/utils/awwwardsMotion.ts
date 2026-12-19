/**
 * Awwwards SOTD Motion & Micro-Interaction Engine
 * Inspired by Dennis Snellenberg (SOTD / Developer Award) & Obys Agency (SOTD).
 * Pure zero-dependency spring physics, magnetic controls, velocity marquee,
 * scroll-curved dividers, and progressive non-blocking reveals.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(pointer: fine) and (hover: hover)';

export function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_QUERY).matches;
}

/**
 * Dennis Snellenberg-style Magnetic Controls:
 * Pulls interactive buttons/pills slightly toward the pointer with inner-content parallax,
 * then springs smoothly back to rest on pointerleave.
 */
export function initMagneticControls(root: ParentNode = document): () => void {
  if (prefersReducedMotion() || !window.matchMedia(FINE_POINTER_QUERY).matches) {
    return () => {};
  }

  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-magnetic]'));
  if (!elements.length) return () => {};

  const cleanups: Array<() => void> = [];

  for (const el of elements) {
    if (el.dataset.magneticBound === 'true') continue;
    el.dataset.magneticBound = 'true';

    const strength = Number(el.dataset.magneticStrength || '0.28');
    const inner = el.querySelector<HTMLElement>('[data-magnetic-inner]');
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let hovering = false;

    const animate = () => {
      const ease = hovering ? 0.2 : 0.14;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      if (inner) {
        inner.style.transform = `translate3d(${(currentX * 0.45).toFixed(2)}px, ${(currentY * 0.45).toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08 || hovering) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
        el.style.transform = '';
        if (inner) inner.style.transform = '';
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const maxPull = Math.min(18, Math.max(8, rect.width * 0.14));
      targetX = Math.max(-maxPull, Math.min(maxPull, relX * strength));
      targetY = Math.max(-maxPull, Math.min(maxPull, relY * strength));
      hovering = true;
      ensureLoop();
    };

    const onLeave = () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
      ensureLoop();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);

    cleanups.push(() => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointercancel', onLeave);
      el.style.transform = '';
      if (inner) inner.style.transform = '';
      delete el.dataset.magneticBound;
    });
  }

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Dennis Snellenberg-style Scroll-Velocity Kinetic Marquee:
 * Continuously drifts horizontally, speeds up smoothly with scroll velocity,
 * reverses direction subtly when scrolling up, and pauses automatically when offscreen.
 */
export function initVelocityMarquee(root: ParentNode = document): () => void {
  const tracks = Array.from(root.querySelectorAll<HTMLElement>('[data-velocity-marquee]'));
  if (!tracks.length) return () => {};

  const cleanups: Array<() => void> = [];

  for (const wrapper of tracks) {
    const rail = wrapper.querySelector<HTMLElement>('[data-marquee-rail]');
    const firstCopy = wrapper.querySelector<HTMLElement>('[data-marquee-copy]');
    if (!rail || !firstCopy) continue;

    let offset = 0;
    let copyWidth = firstCopy.offsetWidth || 1000;
    let direction = -1; // -1 moves left, +1 moves right
    let boost = 0;
    let lastScrollY = window.scrollY;
    let lastTime = 0;
    let visible = true;
    let hovering = false;
    let rafId = 0;

    const baseSpeed = Number(wrapper.dataset.marqueeSpeed || '42'); // px/sec

    const measure = () => {
      copyWidth = Math.max(1, firstCopy.offsetWidth);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      if (Math.abs(dy) < 0.5) return;
      direction = dy > 0 ? -1 : 1;
      boost = Math.min(240, boost + Math.abs(dy) * 4.5);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (prefersReducedMotion() || !visible || document.hidden) {
        lastTime = 0;
        return;
      }
      const dt = lastTime ? Math.min(50, now - lastTime) / 1000 : 0.016;
      lastTime = now;

      boost *= Math.exp(-5.5 * dt);
      if (boost < 0.2) boost = 0;

      const hoverFactor = hovering ? 0.32 : 1;
      const speed = (baseSpeed + boost) * hoverFactor;
      offset += direction * speed * dt;

      // Wrap seamlessly across exact copy width
      if (offset <= -copyWidth) offset += copyWidth;
      else if (offset >= 0) offset -= copyWidth;

      rail.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      if (!prefersReducedMotion() && visible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      } else {
        rail.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: '120px 0px' }
    );
    const resizeObs = new ResizeObserver(measure);

    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; };
    const onVisibility = () => sync();

    wrapper.addEventListener('pointerenter', onEnter);
    wrapper.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    observer.observe(wrapper);
    resizeObs.observe(firstCopy);

    measure();
    sync();

    cleanups.push(() => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      wrapper.removeEventListener('pointerenter', onEnter);
      wrapper.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Dennis Snellenberg-style Curved Section Transition:
 * Gently flattens an SVG arc as the dark Contact canvas enters the viewport.
 */
export function initScrollCurveDividers(root: ParentNode = document): () => void {
  const curves = Array.from(root.querySelectorAll<SVGPathElement>('[data-scroll-curve]'));
  if (!curves.length) return () => {};

  let rafId = 0;

  const update = () => {
    rafId = 0;
    const reduced = prefersReducedMotion();
    const vh = window.innerHeight || 900;

    for (const path of curves) {
      const host = path.closest<HTMLElement>('[data-scroll-curve-host]');
      if (!host) continue;
      if (reduced) {
        path.setAttribute('d', 'M0,100 Q720,100 1440,100 L1440,100 L0,100 Z');
        continue;
      }
      const rect = host.getBoundingClientRect();
      // 1 when entering bottom of viewport -> 0 when reaching upper third
      const raw = (rect.top - vh * 0.18) / (vh * 0.88);
      const progress = Math.max(0, Math.min(1, raw));
      const sag = 100 - progress * 92; // 8 (deep curve) -> 100 (flat)
      path.setAttribute('d', `M0,100 Q720,${sag.toFixed(1)} 1440,100 L1440,100 L0,100 Z`);
    }
  };

  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}
