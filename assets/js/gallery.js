// Screenshot galleries for the business apps: a Web app / Mobile app switch, and thumbnails that pick the large web screen.
// Without JavaScript both panels stay visible and the first web screen is shown.
(() => {
  for (const gallery of document.querySelectorAll('[data-gallery]')) {
    const stage = gallery.querySelector('[data-stage]');
    const label = gallery.querySelector('[data-label]');
    const note = gallery.querySelector('[data-note]');
    const num = gallery.querySelector('[data-num]');
    const thumbs = [...gallery.querySelectorAll('.g-thumbs button')];

    const preload = (button) => {
      if (button.dataset.loaded) return;
      button.dataset.loaded = '1';
      new Image().src = button.dataset.src;
    };

    const select = (index) => {
      const button = thumbs[index];
      if (!button || button.getAttribute('aria-pressed') === 'true') return;
      for (const t of thumbs) t.setAttribute('aria-pressed', String(t === button));
      stage.src = button.dataset.src;
      stage.alt = button.dataset.alt;
      label.textContent = button.dataset.label;
      note.textContent = button.dataset.note;
      num.textContent = String(index + 1);
    };

    thumbs.forEach((button, index) => {
      button.addEventListener('click', () => select(index));
      button.addEventListener('pointerenter', () => preload(button));
      button.addEventListener('focus', () => preload(button));
      // Left and right arrows step through the screens and keep focus on the chosen thumbnail.
      button.addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const next = (index + step + thumbs.length) % thumbs.length;
        select(next);
        thumbs[next].focus();
      });
    });

    const toggle = gallery.querySelector('.g-switch');
    if (!toggle) continue;
    const views = [...toggle.querySelectorAll('button[data-view]')];
    const panels = [...gallery.querySelectorAll('[data-panel]')];
    const show = (view) => {
      for (const b of views) b.setAttribute('aria-pressed', String(b.dataset.view === view));
      for (const p of panels) p.hidden = p.dataset.panel !== view;
    };
    for (const b of views) b.addEventListener('click', () => show(b.dataset.view));
    toggle.hidden = false;
    show('web');
  }
})();
