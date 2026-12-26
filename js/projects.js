// ==========================================================================
// Projects JS — Category Tabs & Details Modal (native <dialog>)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Category Tabs (Business Applications / Web Experiences) ----------
  const tabs = document.querySelectorAll('.projects__tab[data-tab-target]');
  const panels = document.querySelectorAll('.projects__panel[role="tabpanel"]');

  if (tabs.length > 0 && panels.length > 0) {
    const activateTab = (selectedTab) => {
      const targetId = selectedTab.getAttribute('data-tab-target');

      tabs.forEach((tab) => {
        const isActive = tab === selectedTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      panels.forEach((panel) => {
        const shouldShow = panel.id === targetId;
        panel.hidden = !shouldShow;
        panel.classList.toggle('is-active', shouldShow);
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab));

      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const dir = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + dir + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      });
    });
  }

  // ---------- Details Modals (native <dialog>) ----------
  const openButtons = document.querySelectorAll('[data-modal-open]');
  if (openButtons.length === 0) return;

  const root = document.documentElement;

  if (typeof HTMLDialogElement !== 'function') {
    openButtons.forEach((button) => {
      button.style.display = 'none';
    });
    return;
  }

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.modalOpen);
      if (!dialog || dialog.open) return;
      dialog.showModal();
      root.classList.add('is-modal-open');
    });
  });

  document.querySelectorAll('.project-modal').forEach((dialog) => {
    dialog.querySelectorAll('[data-modal-close]').forEach((button) => {
      button.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      root.classList.remove('is-modal-open');
    });
  });
});
