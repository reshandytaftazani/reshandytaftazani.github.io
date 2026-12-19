export interface SurfaceProbeHit {
  sx: number;
  sy: number;
  x: number;
  y: number;
  z: number;
}

// Project one strip at a time, back to front, in a 600 × 400 view box.
// The same sampler supplies the static illustration, the live Canvas, and the point probe.
export function surfaceRows(n: number) {
  const rows = [new Float32Array(3 * (n + 1)), new Float32Array(3 * (n + 1))];

  return function project(
    time: number,
    angle: number,
    ripples: boolean | number,
    paint: (back: Float32Array, front: Float32Array) => void,
    elevation = 1,
    probeTarget?: { x: number; y: number } | null
  ): SurfaceProbeHit | null {
    // Swap grid axes every quarter turn so nearer strips occlude distant ones.
    const turn = Math.round(angle / (Math.PI / 2));
    const local = angle - turn * Math.PI / 2;
    const a = Math.cos(local), b = Math.sin(local);
    const c = Math.cos(turn * Math.PI / 2), d = Math.sin(turn * Math.PI / 2);
    const peak = .22 + .09 * Math.sin(time * .86);
    const ridge = .26 + .07 * Math.sin(time * .63);
    const high = 217 + 16 * Math.sin(time * 1.12);
    const low = 126 + 19 * Math.sin(time * .94);
    const blend = typeof ripples === 'number' ? Math.max(0, Math.min(1, ripples)) : ripples ? 1 : 0;

    let bestDistSq = 95 * 95;
    let hit: SurfaceProbeHit | null = null;

    for (let j = 0; j <= n; j++) {
      const row = rows[j % 2];
      const y = 2 * j / n - 1;
      for (let i = 0; i <= n; i++) {
        const x = 2 * i / n - 1;
        const u = c * x + d * y, v = c * y - d * x;
        const depth = b * x + a * y;

        let zPeaks = 0;
        let zRipples = 0;
        if (blend < 1) {
          zPeaks = high * Math.exp(-5 * (u - peak) ** 2 - 7 * (v + ridge) ** 2)
            + low * Math.exp(-9 * (u + .57) ** 2 - 7 * (v - .28) ** 2)
            + 11 * Math.sin(u * 5 + v * 4 - time * 1.65);
        }
        if (blend > 0) {
          const radius = Math.sqrt((u - peak / 2) ** 2 + (v + ridge / 2) ** 2);
          zRipples = (105 + 90 * Math.cos(10 * radius - time * 1.6)) * Math.exp(-2 * radius ** 2);
        }
        const z = blend <= 0 ? zPeaks : blend >= 1 ? zRipples : zPeaks * (1 - blend) + zRipples * blend;

        const sx = 300 + (a * x - b * y) * 203;
        const sy = 270 + depth * 80 - z * elevation * (1 + depth * .19);
        row[3 * i] = sx;
        row[3 * i + 1] = sy;
        row[3 * i + 2] = z;

        if (probeTarget) {
          const dx = sx - probeTarget.x;
          const dy = sy - probeTarget.y;
          const distSq = dx * dx + dy * dy;
          if (distSq <= bestDistSq) {
            bestDistSq = distSq;
            hit = {
              sx,
              sy,
              x: u,
              y: v,
              z: (z * elevation) / 240,
            };
          }
        }
      }
      if (j) paint(rows[1 - j % 2], row);
    }

    return hit;
  };
}

export function formatSurfaceCoord(value: number): string {
  const clamped = Math.abs(value) < 0.005 ? 0 : value;
  const sign = clamped < 0 ? '−' : '';
  const abs = Math.abs(clamped).toFixed(2);
  return sign + (abs.startsWith('0.') ? abs.slice(1) : abs);
}
