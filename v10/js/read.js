/* Easy to read. A short line stays on the page. What explains it is one tap away:
   a tooltip for a definition (the first time that a term appears), a panel for the summary of a case, an expander for the detail. */
window.Read = (() => {
  /* Only general definitions. Nothing here is a fact about a case. */
  const G = {
    UX: 'User experience. How easy and clear a product is to use.', UI: 'User interface. The screens and the buttons.', KPI: 'Key performance indicator. The number a team watches.',
    HCI: 'Human-computer interaction. How people and machines work together.', APIs: 'The way in which two systems send data to each other.', SaaS: 'Software as a service. You use it online, with no install.', LATAM: 'Latin America.', C2: 'The highest level of a language in Europe’s CEFR scale.',
    'exit rate': 'Of every 100 people who reach a step, how many leave there.', 'percentage points': 'The difference between two percentages. From 60% to 50% is 10 points.',
    'session replays': 'Recordings of what happened on the screen while a person used it.', replays: 'Recordings of what happened on the screen while a person used it.', 'funnel analysis': 'It counts how many people reach each step of a path.', funnels: 'They count how many people reach each step of a path.',
    'design systems': 'The shared parts and rules of all the screens.', 'design system': 'The shared parts and rules of all the screens.', onboarding: 'The first steps of a new customer.', 'usability tests': 'You watch people try to do a task.', 'usability testing': 'You watch people try to do a task.', 'contextual inquiry': 'You watch and ask people while they do their real work.',
    PrimeNG: 'A library of ready-made interface parts.', 'Ant Design': 'A library of ready-made interface parts.', Pendo: 'A tool that shows what people do inside a product.', Maze: 'A tool to test prototypes with people.', Useberry: 'A tool to test prototypes with people.', Qualtrics: 'A tool for surveys.', BigQuery: 'Google’s service to store and query a lot of data.', staging: 'A copy of the product, to check a change before people see it.' };
  const keys = Object.keys(G).sort((a, b) => b.length - a.length), RX = new RegExp('(?<![\\w-])(' + keys.join('|') + ')(?![\\w-])', 'gi'), of = w => G[w] || G[keys.find(k => k.length > 4 && k.toLowerCase() === w.toLowerCase())];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const NO = 'a,button,summary,label,select,code,svg,h1,h2,h3,h4,.stage,.pv,.tbc,.vh';
  /* the first time that each term appears in a block */
  const terms = root => { const seen = new Set(), W = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), T = []; while (W.nextNode()) T.push(W.currentNode);
    T.forEach(n => { if (n.parentElement.closest(NO)) return; const f = []; let at = 0, hit = false; for (const m of n.data.matchAll(RX)) { const d = of(m[0]); if (!d || seen.has(d)) continue; seen.add(d); hit = true; const b = document.createElement('button'); b.type = 'button'; b.className = 'gl'; b.dataset.tip = d; b.textContent = m[0]; f.push(n.data.slice(at, m.index), b); at = m.index + m[0].length; } if (hit) n.replaceWith(...f, n.data.slice(at)); }); };
  const info = (tip, label = '') => `<button type="button" class="${label ? 'ntb' : 'inf'}" data-tip="${esc(tip)}" ${label ? '' : 'aria-label="More about this"'}>${I('info')}${label}</button>`;
  const more = (label, html, open) => `<details class="mre" ${open ? 'open' : ''}><summary>${I('plus')}<span>${label}</span></summary><div>${html}</div></details>`;

  /* one tooltip for the whole page. A pointer, the keyboard or a tap opens it. Escape closes it. */
  const tip = document.createElement('div'); tip.id = 'tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.append(tip); let on = null, t = 0, tapped = false;
  const hide = () => { clearTimeout(t); if (on) on.removeAttribute('aria-describedby'); on = null; tapped = false; tip.hidden = true; };
  const show = b => { clearTimeout(t); if (on === b) return; hide(); on = b; (b.closest('dialog') || document.body).append(tip); tip.textContent = b.dataset.tip; tip.hidden = false; b.setAttribute('aria-describedby', 'tip'); const r = b.getClientRects()[0], w = tip.offsetWidth, h = tip.offsetHeight, up = r.top > h + 66; tip.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (up ? r.top - h - 8 : r.bottom + 8) + 'px'; };
  const at = e => e.target.closest?.('[data-tip]');
  document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = at(e); if (b) show(b); else if (on && !tapped && !e.target.closest?.('#tip')) { clearTimeout(t); t = setTimeout(hide, 90); } });
  document.addEventListener('focusin', e => { const b = at(e); if (b && b.matches(':focus-visible')) show(b); else if (!b) hide(); });
  document.addEventListener('focusout', e => { if (at(e) === on) hide(); });
  document.addEventListener('click', e => { const b = at(e); if (!b || b.matches('a,[data-q]')) return hide(); if (on === b && tapped) return hide(); show(b); tapped = true; });
  addEventListener('keydown', e => { if (e.key === 'Escape' && on && !on.closest('dialog')) hide(); }); addEventListener('scroll', hide, { passive: true, capture: true }); addEventListener('resize', hide);

  /* one panel for the whole page */
  const box = document.createElement('dialog'); box.className = 'qv'; box.setAttribute('aria-labelledby', 'qv-t'); document.body.append(box);
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-x],a')) box.close(); }); box.addEventListener('close', () => { hide(); document.body.append(tip); });
  const panel = (html, style = '') => { box.style.cssText = style; box.innerHTML = html; terms(box); box.showModal(); box.scrollTop = 0; };
  return { terms, info, more, panel, hide, close: () => { hide(); box.open && box.close(); } };
})();
