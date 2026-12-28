/* DollarCity video investigation. New drawings, no footage. Sample cases. */
(() => {
  const { b, seg, inp, tip, badge, spin, skel, empty, count, ic, esc } = V3;
  const R = [['VID-4421', 42, 3, '14:22', 47.5, 'PF'], ['VID-4402', 42, 3, '14:18', 12, ''], ['VID-4390', 17, 1, '09:05', 89.99, ''], ['VID-4388', 9, 2, '08:44', 5.2, ''], ['VID-4371', 33, 4, '08:12', 31, 'PF']];
  const NAME = { none: 'Not requested', load: 'Downloading…', done: 'Downloaded', play: 'Playing' }, KIND = { none: '', load: 'warn', done: 'ok', play: 'info' };
  const head = (t, r = '') => `<header class="bar"><strong>${t}</strong><span class="sp"></span>${r}</header>`;
  const mm = t => `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  const cam = (t, on) => `<svg class="camv ${on ? 'on' : ''}" viewBox="0 0 320 180" aria-hidden="true"><path class="w1" d="M0 0h320v110H0z"/><path class="w2" d="M0 110h320v70H0z"/><path class="w3" d="M20 24h70v60H20zM230 24h70v60h-70z"/><path class="ln" d="M20 44h70M20 64h70M230 44h70M230 64h70"/><path class="ct" d="M120 104h120l14 44H106z"/><path class="tl" d="M150 84h30v22h-30z"/><g style="transform:translate(${200 + Math.sin(t / 14) * 12}px,0)"><circle class="ps" cx="10" cy="66" r="12"/><path class="ps" d="M-8 112c0-22 8-32 18-32s18 10 18 32z"/></g><g style="transform:translate(${60 + Math.min(40, t / 5)}px,0)"><circle class="pc" cx="10" cy="88" r="13"/><path class="pc" d="M-12 150c0-30 8-46 22-46s22 16 22 46z"/></g></svg>`;
  const vid = (s, id) => s.vid[id] || 'none';
  const FIND = [[3, 'No download state visible', 'state'], [3, 'Filters wiped on reload', 'queue'], [2, 'Video opens external window', 'one'], [2, 'Status labels ambiguous', 'state'], [1, 'Report export 4 clicks deep', '']];
  const NOTES = [['tabs', 'tabs everywhere', 'one'], ['prog', 'no progress', 'state'], ['filt', 're-type filters', 'queue'], ['ones', 'one screen?', 'one'], ['mine', 'my queue first', 'queue']];
  const TH = { one: 'One screen', state: 'State system', queue: 'Default queue' };

  V3.def('dollarcity', {
    device: 'window',
    state: {
      vid: { 'VID-4402': 'done' }, q: { store: 'all', save: true, sort: 'time', load: false, flag: {} }, old: { tab: 'pos', open: 1, filt: 'all', asks: 0 }, one: { id: 'VID-4421', t: 0, play: false, note: '', saved: false },
      dl: { p: 0, fail: true }, role: { r: 'rev', view: 'mine' }, find: { sev: 'all', open: null }, cmp: { v: 20 }, notes: { at: {}, msg: '' }, sur: { a: null, sent: false }
    },
    screens: {
      queue: {
        name: 'My requests', try: 'Filter by store, sort by amount, then reload. The filters stay.', own: ['q', 'vid'], done: s => s.q.store !== 'all' || s.q.sort !== 'time',
        note: 'The reviewer’s own queue became the first screen. Cases are sample data.',
        render: s => {
          const q = s.q, L = R.filter(r => q.store === 'all' || r[1] === +q.store).sort((a, z) => q.sort === 'amt' ? z[4] - a[4] : 0);
          return `${head('My requests', `<span class="mut">${L.length} cases</span>`)}<div class="pad stack"><div class="row">${seg('store', [['all', 'All stores'], ['42', '42'], ['17', '17'], ['5', '5']], q.store, 'Store')}${seg('sort', [['time', 'Newest'], ['amt', 'Amount']], q.sort, 'Sort')}${b('reload', 'Reload', { c: 'gh sm' })}</div>
          ${q.load ? skel(4) : L.length ? `<ul class="list">${L.map(r => `<li class="line row" data-k="${r[0]}" data-f="${r[0]}"><b>${r[0]}</b><span class="mut">Store ${r[1]}, POS ${r[2]}, ${r[3]}</span><span class="sp"></span><span>$${r[4].toFixed(2)}</span>${badge(NAME[vid(s, r[0])], KIND[vid(s, r[0])])}${b('open', 'Open', { v: r[0], c: 'sm', label: 'Open ' + r[0] })}</li>`).join('')}</ul>` : empty('No cases for this store.', b('store', 'Show all stores', { v: 'all' }))}</div>`;
        }
      },
      tabs: {
        name: 'Before: three tabs', try: 'Open the windows you need to answer one question: was the item scanned?', own: ['old'], done: s => s.old.open > 2,
        note: 'Reviewers kept 3 to 4 tabs open per case, and filters were wiped on every reload.',
        render: s => {
          const o = s.old, T = { pos: ['POS data', `<p>TX-8821, Store 42, POS 3, 14:22</p><p>Total $47.50</p><p class="mut">Time is here. The video is in another window.</p>`], video: ['Video', `${cam(0)}<p class="mut">Which transaction was this?</p>`], notes: ['Notes', '<div class="lines"><i></i><i></i><i></i></div><p class="mut">Copy the store, the terminal and the time by hand.</p>'], re: ['Requests', `<p>VID-4421: pending</p><p>VID-4402: pending</p>${b('askold', 'Request again')}<p class="${o.asks ? 'err pop' : 'mut'}">${o.asks ? 'You asked for a clip that was already on disk.' : 'Downloaded looks the same as pending.'}</p>`] };
          return `${head('Case review', `<span class="${o.open > 2 ? 'err' : 'mut'}">${count(o.open)} ${o.open > 1 ? 'windows' : 'window'} open</span>`)}<div class="wins">${Object.keys(T).map((k, n) => `<section class="win w${n} ${o.tab === k ? 'front' : ''} ${o['o' + k] || k === 'pos' ? 'open' : ''}">${b('tab', T[k][0], { v: k, c: 'wt' })}<div class="wb">${T[k][1]}</div></section>`).join('')}</div>`;
        }
      },
      one: {
        name: 'One screen', try: 'Request the video, play it, move with the arrow keys and save the case.', own: ['one', 'vid'], done: s => s.one.saved, keys: { ' ': ['play'], ArrowLeft: ['step', '-10'], ArrowRight: ['step', '10'] },
        note: 'Space plays, left and right arrows move 10 seconds when the player has focus. No real footage.',
        render: s => {
          const o = s.one, r = R.find(x => x[0] === o.id), v = vid(s, o.id), has = v === 'done' || v === 'play';
          return `${head(o.id, badge(NAME[v], KIND[v]))}<div class="onegrid"><div class="player">${cam(o.t, o.play)}${has ? '' : `<div class="cover">${v === 'load' ? spin('Downloading…') : b('req', ic('down') + 'Request video', { v: o.id, c: 'pri' })}</div>`}<div class="ctl">${b('play', ic(o.play ? 'pause' : 'play', 1), { dis: !has, label: o.play ? 'Pause' : 'Play', c: 'round' })}<input type="range" min="0" max="250" value="${o.t}" data-i="one.t" ${has ? '' : 'disabled'} aria-label="Position"><span class="tm">${mm(o.t)} / 04:10</span></div></div>
          <div class="pos"><h3>POS data</h3><dl class="kv"><dt>Store</dt><dd>${r[1]}, POS ${r[2]}</dd><dt>Time</dt><dd>${r[3]}</dd></dl><ul class="rcpt">${['Item 1', 'Item 2', 'Item 3'].map((t, k) => `<li class="${has && o.t >= k * 80 && o.t < k * 80 + 80 ? 'hot' : ''}">${b('seek', t + ' scanned', { v: k * 80, dis: !has })}</li>`).join('')}</ul><b>Total $${r[4].toFixed(2)}</b></div>
          <div class="nt">${inp('one.note', o.note, 'Note', { ph: 'What did you see?' })}<div class="row">${b('verdict', 'Flag the case', { v: 'flag', c: 'pri', dis: !o.note })}${b('verdict', 'Clear it', { v: 'clear', dis: !o.note })}${o.saved ? `<span class="pop">${badge('Saved', 'ok')}</span>` : ''}</div></div></div>`;
        }
      },
      state: {
        name: 'Four download states', try: 'Request the clip. The first try fails, so you see how it recovers.', own: ['dl', 'vid'], done: s => vid(s, 'VID-4390') === 'play',
        render: s => {
          const id = 'VID-4390', v = vid(s, id), d = s.dl, k = ['none', 'load', 'done', 'play'].indexOf(v);
          return `${head(id, badge(d.err ? 'Failed' : NAME[v], d.err ? 'bad' : KIND[v]))}<div class="pad stack"><ol class="states">${['none', 'load', 'done', 'play'].map((x, n) => `<li class="${n === k ? 'now' : n < k ? 'past' : ''}">${NAME[x]}</li>`).join('')}</ol><div class="dlbar"><i style="transform:scaleX(${v === 'load' ? d.p / 100 : k > 1 ? 1 : 0})"></i></div>
          <p>${d.err ? 'The connection dropped. Nothing was saved, so it is safe to try again.' : { none: 'Nobody has asked for this clip.', load: 'You can leave this screen. It keeps going.', done: 'It is on this computer. No need to ask again.', play: 'You are watching it now.' }[v]}</p>
          <div class="row">${v === 'none' ? b('dlgo', d.err ? 'Try again' : 'Request video', { c: 'pri' }) : v === 'load' ? b('dlno', 'Cancel') : v === 'done' ? b('dlplay', ic('play', 1) + 'Play', { c: 'pri' }) : b('dlstop', 'Stop')}</div></div>`;
        }
      },
      roles: {
        name: 'Four roles', try: 'Switch the role and look at what changes: the landing view, the filters and the export.', own: ['role'], done: s => s.role.r !== 'rev',
        note: 'The four roles and the reviewer’s limits come from the sources. The details for the other three are an approximation.',
        render: s => {
          const V = { rev: ['Reviewer', 'My requests', 0, 0], sen: ['Senior', 'Team queue', 1, 0], aud: ['Auditor', 'All cases', 1, 1], dir: ['Directive', 'Global report', 1, 1] }, r = V[s.role.r], g = s.role.view === 'all' && r[2];
          return `${head(r[0], badge('Lands on ' + r[1], 'info'))}<div class="pad stack">${seg('role', Object.keys(V).map(k => [k, V[k][0]]), s.role.r, 'Role')}<div data-k="${s.role.r}" class="pop stack">${r[2] ? seg('rview', [['mine', 'Mine'], ['all', 'Everyone']], s.role.view, 'View') : '<p class="mut">Team escalations are hidden for this role.</p>'}
          <ul class="list">${R.slice(0, g ? 5 : 2).map(x => `<li class="line row" data-k="${x[0]}" data-f="r${x[0]}"><b>${x[0]}</b><span class="mut">Store ${x[1]}</span><span class="sp"></span>${badge(NAME[vid(s, x[0])], KIND[vid(s, x[0])])}</li>`).join('')}</ul>${b('export', (r[3] ? ic('down') : ic('lock')) + 'Export the report', { c: r[3] ? 'pri' : '' })}</div></div>`;
        }
      },
      findings: {
        name: 'Heuristic findings', try: 'Filter by severity and open a finding to see the decision it led to.', own: ['find'], done: s => s.find.open !== null,
        note: 'The audit logged 18 friction points, 6 of them severity 3. The sources name these five.',
        render: s => {
          const f = s.find, L = FIND.map((x, k) => [...x, k]).filter(x => f.sev === 'all' || x[0] === +f.sev);
          return `${head('Audit', `<span class="mut">${count(18)} issues in total</span>`)}<div class="pad stack">${seg('sev', [['all', 'All'], ['3', 'Severity 3'], ['2', '2'], ['1', '1']], f.sev, 'Severity')}<ul class="list">${L.map(x => `<li data-k="f${x[3]}" data-f="f${x[3]}"><button type="button" class="b opt" data-a="fopen" data-v="${x[3]}" aria-expanded="${f.open === x[3]}">${badge('S' + x[0], ['', '', 'warn', 'bad'][x[0]])}<b>${x[1]}</b></button>${f.open === x[3] ? `<div class="pop ans"><p>${x[2] ? `Led to: ${TH[x[2]].toLowerCase()}.` : 'Logged as low severity.'}</p>${x[2] ? b('go', 'See it working', { v: x[2], c: 'sm' }) : ''}</div>` : ''}</li>`).join('')}</ul></div>`;
        }
      },
      synth: {
        name: 'From notes to themes', try: 'Drag each sticky note to a theme, or use its buttons.', own: ['notes'], done: s => s.notes.msg === 'ok',
        note: 'The five phrases and the three themes come from the project’s synthesis.',
        render: s => {
          const n = s.notes, chip = ([k, t]) => `<div class="sticky" data-k="${k}" data-f="${k}" data-drag="stick" data-id="${k}"><b>${t}</b><div class="row">${Object.keys(TH).filter(z => z !== n.at[k]).map(z => b('stick', TH[z].split(' ')[0], { v: k + ':' + z, c: 'gh sm', label: `Move “${t}” to ${TH[z]}` })).join('')}</div></div>`;
          const free = NOTES.filter(x => !n.at[x[0]]);
          return `${head('Synthesis')}<div class="pad stack">${free.length ? `<div class="stickies">${free.map(chip).join('')}</div>` : `<div class="row">${b('nchk', 'Compare with the project', { c: 'pri' })}${n.msg ? `<p class="pop">${n.msg === 'ok' ? 'Close to where the team landed.' : 'The team grouped some of these another way.'}</p>` : ''}</div>`}<div class="lanes">${Object.keys(TH).map(z => `<section class="lane" data-drop="${z}" data-k="${z}"><h3>${TH[z]}</h3>${NOTES.filter(x => n.at[x[0]] === z).map(chip).join('') || '<p class="mut">Drop here</p>'}</section>`).join('')}</div></div>`;
        }
      },
      compare: {
        name: 'Before and after', try: 'Drag the handle across the screen.', own: ['cmp'], done: s => s.cmp.v > 60,
        note: 'Task completion time went down by about 50% for telemarketers and fraud reviewers.',
        render: s => `${head('One case, two versions', badge(s.cmp.v > 50 ? 'After' : 'Before', s.cmp.v > 50 ? 'ok' : ''))}<div class="pad stack"><div class="cmp"><div class="ca"><div class="mini m1">${cam(80)}</div><div class="mini m2"><b>POS data</b><i></i><i></i><i></i></div><div class="mini m3"><b>My requests</b><i></i><i></i></div></div><div class="cb" style="clip-path:inset(0 0 0 ${s.cmp.v}%)"><div class="mini m1">${cam(80)}</div><div class="mini m2"><b>POS data</b><i></i><i></i><i></i></div><div class="mini m3"><b>Notes</b><i></i><i></i></div></div><i class="bar2" style="left:${s.cmp.v}%"></i><input type="range" min="0" max="100" value="${s.cmp.v}" data-i="cmp.v" aria-label="Move between before and after"></div>
          <div class="row"><p class="big">${s.cmp.v > 50 ? `About ${count(50, '', '%')} less time per task` : '3 to 4 tabs per case'}</p></div></div>`
      },
      survey: {
        name: 'The shift survey', try: 'Answer the question reviewers got after a shift.', own: ['sur'], done: s => s.sur.sent,
        note: 'The question and options are real. The results are not in my notes, so none are shown.',
        render: s => `${head('After your shift')}<div class="pad stack">${s.sur.sent ? `<div class="center stack pop"><i class="big-ok">${ic('check')}</i><h3>Thanks</h3><p>You answered ${s.sur.a}. Reviewers in the field used 3 to 4 tabs per case.</p>${b('suragain', 'Answer again')}</div>` : `<h3>How many tabs do you keep open per case?</h3><div class="opts four" role="group" aria-label="Tabs">${['1', '2', '3+', '4+'].map(x => b('sur', x, { v: x, on: s.sur.a === x, c: 'opt' })).join('')}</div>${b('sursend', 'Send', { c: 'pri', dis: !s.sur.a })}`}</div>`
      }
    },
    acts: {
      go(s, v, I) { I.go(v); }, store(s, v, I) { s.q.store = v; s.q.load = true; I.after(300, () => { s.q.load = false; }); }, sort(s, v) { s.q.sort = v; }, reload(s, v, I) { s.q.load = true; I.after(600, () => { s.q.load = false; I.toast('Reloaded. Filters kept.'); }); },
      open(s, v, I) { s.one = { id: v, t: 0, play: false, note: '', saved: false }; I.go('one'); },
      tab(s, v) { const o = s.old; o.tab = v; if (v !== 'pos' && !o['o' + v]) { o['o' + v] = 1; o.open++; } }, askold(s, v, I) { s.old.asks++; I.toast('Request sent', 'ok'); },
      req(s, v, I) { s.vid[v] = 'load'; I.after(1000, () => { s.vid[v] = 'done'; I.toast(v + ' downloaded'); }); },
      play(s, v, I) { const o = s.one; if (!['done', 'play'].includes(vid(s, o.id))) { I.toast('Request the video first', 'bad'); return; } o.play = !o.play; s.vid[o.id] = o.play ? 'play' : 'done'; const t = () => { if (!s.one.play) return; s.one.t = Math.min(250, s.one.t + 4); if (s.one.t >= 250) { s.one.play = false; s.vid[o.id] = 'done'; } else I.loop(200, t); }; if (o.play) { if (o.t >= 250) o.t = 0; I.loop(200, t); } },
      step(s, v) { if (['done', 'play'].includes(vid(s, s.one.id))) s.one.t = Math.max(0, Math.min(250, s.one.t + +v)); }, seek(s, v) { s.one.t = +v; },
      verdict(s, v, I) { s.one.saved = true; I.toast(v === 'flag' ? 'Case flagged' : 'Case cleared'); },
      dlgo(s, v, I) { const d = s.dl; d.err = false; s.vid['VID-4390'] = 'load'; d.p = 0; const t = () => { if (s.vid['VID-4390'] !== 'load') return; d.p += 8; if (d.fail && d.p >= 48) { d.fail = false; d.err = true; s.vid['VID-4390'] = 'none'; I.toast('Download failed', 'bad'); return; } if (d.p >= 100) { s.vid['VID-4390'] = 'done'; I.toast('VID-4390 downloaded'); return; } I.after(130, t); }; I.after(130, t); },
      dlno(s) { s.vid['VID-4390'] = 'none'; }, dlplay(s) { s.vid['VID-4390'] = 'play'; }, dlstop(s) { s.vid['VID-4390'] = 'done'; },
      role(s, v) { s.role = { r: v, view: v === 'rev' ? 'mine' : 'all' }; }, rview(s, v) { s.role.view = v; }, export(s, v, I) { const ok = ['aud', 'dir'].includes(s.role.r); I.toast(ok ? 'Report exported' : 'This role cannot export', ok ? 'ok' : 'bad'); },
      sev(s, v) { s.find.sev = v; s.find.open = null; }, fopen(s, v) { s.find.open = s.find.open === +v ? null : +v; },
      stick(s, v) { const [k, z] = v.item ? [v.item, v.to] : v.split(':'); s.notes.at[k] = z; s.notes.msg = ''; }, nchk(s) { s.notes.msg = NOTES.every(x => s.notes.at[x[0]] === x[2]) ? 'ok' : 'no'; },
      sur(s, v) { s.sur.a = v; }, sursend(s, v, I) { s.sur.sent = true; I.toast('Answer sent'); }, suragain(s) { s.sur = { a: null, sent: false }; }
    },
    show: [
      { screen: 'tabs', dur: 4, line: 'Before: three or four windows for one case', cues: [[.5, 'click', '[data-a=tab][data-v=video]'], [1.3, 'click', '[data-a=tab][data-v=notes]'], [2.1, 'click', '[data-a=tab][data-v=re]'], [3, 'click', '[data-a=askold]', 1.25]] },
      { screen: 'one', dur: 6, line: 'After: the video, the sale and the note together', cues: [[.5, 'click', '[data-a=req]', 1.15], [2, 'click', '[data-a=play]', 1.1], [2.8, 'click', '[data-a=seek][data-v="80"]', 1.2], [3.5, 'type', 'one.note', 'Item 2 not scanned', 'input'], [5, 'click', '[data-a=verdict][data-v=flag]', 1.05]] },
      { screen: 'compare', dur: 3.4, line: 'About 50% less time per task', cues: [[.4, 'slide', 'cmp.v', 92, 1.6, 'input']] }],
    reel: 1
  });
})();
