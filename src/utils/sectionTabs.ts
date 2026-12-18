// Automatic activation with a single stop in the page's Tab order.
export function sectionTabs(root: HTMLElement, onSelect: (index: number) => void) {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  function select(index: number) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      document.getElementById(tab.getAttribute('aria-controls')!)!.hidden = !active;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      select(i);
      onSelect(i);
    });
    tab.addEventListener('keydown', event => {
      const next = new Map([
        ['ArrowRight', (i + 1) % tabs.length], ['ArrowLeft', (i + tabs.length - 1) % tabs.length],
        ['Home', 0], ['End', tabs.length - 1],
      ]).get(event.key);
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus({preventScroll:true});
      tabs[next].click();
    });
  });
  return select;
}
