export function enableCopy(button: HTMLButtonElement, command: () => string | undefined) {
  const label = button.textContent;
  let timer: number;
  function reset() {
    clearTimeout(timer);
    button.textContent = label;
  }
  button.addEventListener('click', async () => {
    const value = command();
    if (!value) return;
    let message: string;
    try {
      await navigator.clipboard.writeText(value);
      message = 'Copied ✓';
    } catch {
      message = 'Copy failed · Try again';
    }
    if (command() !== value) return;
    reset();
    button.textContent = message;
    timer = window.setTimeout(reset, 2500);
  });
  return reset;
}
