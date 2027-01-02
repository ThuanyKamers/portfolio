const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Mantém o Tab dentro de um diálogo aberto: do último botão volta para o primeiro e vice-versa
export const trapTab = (e: KeyboardEvent, container: HTMLElement | null) => {
  if (e.key !== 'Tab' || !container) return;
  const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  // O próprio diálogo com foco (tabIndex -1) conta como fora, para o Shift+Tab não escapar dele
  const outside = active === container || !container.contains(active);
  if (e.shiftKey && (active === first || outside)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || outside)) {
    e.preventDefault();
    first.focus();
  }
};
