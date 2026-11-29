// Keep the page still on iOS as well as desktop, then restore its scroll position.
(() => {
  const openDialogs = new Set();
  let saved;
  window.lockDialogScroll = dialog => {
    if (openDialogs.has(dialog)) return;
    if (!openDialogs.size) {
      const body = document.body;
      saved = { x: window.scrollX, y: window.scrollY, styles: {} };
      for (const property of ['position', 'top', 'left', 'right', 'width', 'overflow']) {
        saved.styles[property] = body.style[property];
      }
      Object.assign(body.style, { position: 'fixed', top: `-${saved.y}px`, left: `-${saved.x}px`, right: '0', width: '100%', overflow: 'hidden' });
    }
    openDialogs.add(dialog);
    dialog.addEventListener('close', () => {
      openDialogs.delete(dialog);
      if (openDialogs.size || !saved) return;
      const previous = saved;
      saved = null;
      Object.assign(document.body.style, previous.styles);
      window.scrollTo({ left: previous.x, top: previous.y, behavior: 'instant' });
    }, { once: true });
  };
})();
