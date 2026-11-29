// Independent demo: other examples on the page cannot prevent this one from starting.
(() => {
  const dialog = document.querySelector('#modal-example');
  const grabber = document.querySelector('#sheet-grabber');
  const viewport = window.visualViewport;
  const mobile = matchMedia('(max-width: 699px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const names = { rise: 'Voorstel A · Rustig omhoog', slide: 'Voorstel B · Van onder naar boven', fade: 'Voorstel C · Zacht verschijnen' };
  let expanded = false;
  let drag = null;
  let suppressClick = false;
  let entrance;

  function updateViewport() {
    if (!dialog.open || !mobile.matches || !viewport) return;
    dialog.style.setProperty('--viewport-bottom', `${Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height)}px`);
    dialog.style.setProperty('--viewport-height', `${viewport.height}px`);
    const active = document.activeElement;
    if (active && dialog.contains(active) && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) {
      requestAnimationFrame(() => {
        if (!dialog.open || document.activeElement !== active) return;
        const field = active.getBoundingClientRect();
        const box = dialog.getBoundingClientRect();
        if (field.bottom > box.bottom - 16) dialog.scrollTop += field.bottom - box.bottom + 16;
        else if (field.top < box.top + 16) dialog.scrollTop -= box.top + 16 - field.top;
      });
    }
  }
  function setExpanded(value) {
    expanded = value;
    dialog.classList.toggle('is-expanded', value);
    dialog.style.removeProperty('height');
    grabber.setAttribute('aria-expanded', String(value));
    grabber.setAttribute('aria-label', value ? 'Verklein venster' : 'Vergroot venster');
  }
  document.querySelectorAll('[data-modal-motion]').forEach(button => button.addEventListener('click', () => {
    if (dialog.open) return;
    setExpanded(false);
    dialog.dataset.motion = button.dataset.modalMotion;
    document.querySelector('#modal-example-variant').textContent = names[button.dataset.modalMotion];
    dialog.showModal();
    window.lockDialogScroll(dialog);
    updateViewport();
    const target = button.getBoundingClientRect();
    const box = dialog.getBoundingClientRect();
    dialog.style.transformOrigin = `${Math.max(0, Math.min(box.width, target.left + target.width / 2 - box.left))}px ${Math.max(0, Math.min(box.height, target.top + target.height / 2 - box.top))}px`;
    if (!reduced.matches) {
      const slide = button.dataset.modalMotion === 'slide';
      const fade = button.dataset.modalMotion === 'fade';
      const frames = fade ? [{opacity: 0}, {opacity: 1}] : [
        {opacity: 0, transform: `translate(${slide ? '-10px, 48px' : '0, 12px'}) scale(${slide ? '.97' : '.94'})`},
        {opacity: .85, transform: `translate(${slide ? '4px, 8px' : '0, 3px'}) scale(.995)`, offset: .7},
        {opacity: 1, transform: 'translate(0, 0) scale(1)'}
      ];
      entrance = dialog.animate(frames, { duration: 350, easing: 'cubic-bezier(.45,0,.2,1)' });
      dialog.querySelector('.modal-example-content').animate([{opacity: .65, transform: 'translateY(5px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 280, delay: 55, easing: 'ease-out'});
    }
  }));
  document.querySelector('#close-modal-example').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom) return;
    const invalid = [...dialog.querySelectorAll('input, select, textarea')].find(field => field.willValidate && !field.validity.valid);
    if (invalid) { invalid.reportValidity(); return; }
    dialog.close();
  });
  dialog.addEventListener('close', () => { entrance?.cancel(); setExpanded(false); });
  dialog.addEventListener('focusin', updateViewport);
  viewport?.addEventListener('resize', updateViewport);
  viewport?.addEventListener('scroll', updateViewport);
  window.addEventListener('resize', updateViewport);

  grabber.addEventListener('pointerdown', event => {
    if (!mobile.matches || event.button !== 0) return;
    drag = { y: event.clientY, height: dialog.getBoundingClientRect().height, moved: false };
    grabber.setPointerCapture(event.pointerId);
    dialog.classList.add('is-dragging');
  });
  grabber.addEventListener('pointermove', event => {
    if (!drag) return;
    const delta = drag.y - event.clientY;
    if (Math.abs(delta) > 5) drag.moved = true;
    if (!drag.moved) return;
    const maxHeight = Math.max(100, (viewport?.height || innerHeight) - 32);
    const minHeight = Math.min(maxHeight, Math.max(220, dialog.querySelector('.modal-example-content').scrollHeight + grabber.offsetHeight));
    dialog.style.height = `${Math.max(minHeight, Math.min(maxHeight, drag.height + delta))}px`;
  });
  function endDrag(event) {
    if (!drag) return;
    const delta = drag.y - event.clientY;
    const moved = drag.moved;
    drag = null;
    dialog.classList.remove('is-dragging');
    if (moved) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); setExpanded(delta > 25 ? true : delta < -25 ? false : expanded); }
  }
  grabber.addEventListener('pointerup', endDrag);
  grabber.addEventListener('pointercancel', () => { drag = null; dialog.classList.remove('is-dragging'); setExpanded(expanded); });
  grabber.addEventListener('click', () => {
    if (suppressClick) { suppressClick = false; return; }
    setExpanded(!expanded);
  });
})();
