(() => {
  const root = document.documentElement, items = [...document.querySelectorAll('.work li')];
  // List drives the stage. Short delay so crossing a row on the way to the stage does not switch it.
  let timer;
  const show = li => items.forEach(x => x.classList.toggle('is-on', x === li));
  items.forEach(li => {
    const row = li.querySelector('.row');
    row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(show, 70, li); } });
    row.addEventListener('pointerleave', () => clearTimeout(timer));
    row.addEventListener('focus', () => show(li));
  });

  // Prototype dialog: the iframe loads only when asked for, and unloads on close.
  const dlg = document.getElementById('player');
  if (dlg) {
  const frame = dlg.querySelector('iframe');
  document.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => {
    document.getElementById('playerName').textContent = b.dataset.name;
    frame.title = b.dataset.name + ' interactive prototype';
    frame.src = b.dataset.play; dlg.showModal();
  }));
  document.getElementById('close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { frame.src = 'about:blank'; });
  }

  const mq = matchMedia('(prefers-color-scheme:dark)');
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
  const paint = () => root.classList.toggle('is-dark', dark());
  document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('v2-theme', root.dataset.theme); } catch (e) {}
    paint();
  });
  mq.addEventListener('change', paint);
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  paint();
})();
