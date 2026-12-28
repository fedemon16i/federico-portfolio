/* Theme, sound button, lazy loading of the products, small page helpers. */
(() => {
  const root = document.documentElement, base = document.currentScript.src.replace(/site\.js.*$/, '');
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const themeB = document.querySelector('.theme'), soundB = document.querySelector('.sound');
  const label = () => themeB.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Use light mode' : 'Use dark mode');
  themeB.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; label();
    try { localStorage.setItem('v3:theme', root.dataset.theme); } catch { }
  }); label();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { let saved; try { saved = localStorage.getItem('v3:theme'); } catch { } if (!saved) { root.dataset.theme = e.matches ? 'dark' : 'light'; label(); } });

  if (matchMedia('(max-width:999px)').matches) $$('.skimd').forEach(d => { d.open = false; });
  const all = document.querySelector('.all');
  if (all) all.addEventListener('click', () => { const ds = $$('.outline details'), open = ds.some(d => !d.open); ds.forEach(d => { d.open = open; }); all.textContent = open ? 'Close all' : 'Open all'; });
  addEventListener('beforeprint', () => $$('details').forEach(d => { d.open = true; }));
  const pr = document.querySelector('.print'); if (pr) pr.addEventListener('click', () => print());
  const cp = document.querySelector('.copy');
  if (cp) cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); cp.textContent = 'Copied'; } catch { cp.textContent = 'Select the address to copy it'; } setTimeout(() => { cp.textContent = 'Copy address'; }, 2200); });

  const mods = [...new Set([...$$('[data-teaser]').flatMap(e => e.dataset.teaser.split(',')), ...$$('[data-shell]').map(e => e.dataset.shell), ...$$('[data-live]').map(e => e.dataset.live.split(':')[0])])];
  if (!mods.length) { if (soundB) soundB.hidden = true; return; }
  const near = (el, fn) => new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); fn(el); } }, { rootMargin: '600px' }).observe(el);
  const load = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + f; s.async = false; s.onload = ok; s.onerror = no; document.head.append(s); });
  const boot = async () => {
    await Promise.all(['live.js', ...mods.map(m => `cases/${m}.js`), 'teaser.js'].map(load));
    soundB.addEventListener('click', () => { V3.sound.toggle(); soundB.setAttribute('aria-pressed', V3.sound.on); });
    $$('[data-teaser]').forEach(V3.player);
    $$('[data-shell]').forEach(e => near(e, V3.shell));
    $$('[data-live]').forEach(e => near(e, h => { const [id, screen] = h.dataset.live.split(':'); h.classList.add(V3.defs[id].device); V3.mount(h, { id, screen }); }));
  };
  const idle = window.requestIdleCallback || (f => setTimeout(f, 60));
  const start = () => requestAnimationFrame(() => idle(boot, { timeout: 500 }));
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();
