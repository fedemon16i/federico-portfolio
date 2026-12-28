/* Customs, El Salvador. One shared file, four roles. Sample data. */
(() => {
  const { b, seg, inp, badge, spin, empty, ic, esc } = V3;
  const DOCS = ['Signed form', 'Vehicle papers', 'Importer identity'];
  const ST = { approved: ['Approved', 'ok'], observed: ['Observed', 'warn'], rejected: ['Rejected', 'bad'] };
  const head = (t, r = '') => `<header class="bar"><strong>${t}</strong><span class="sp"></span>${r}</header>`;
  const add = (s, who, t, k) => s.file.log.unshift({ id: s.file.log.length + 1, who, t, k });
  const stage = f => f.status === 'approved' ? 4 : f.scanned ? 3 : f.closed ? 2 : f.sent ? 1 : 0;
  const stBadge = f => f.status ? badge(...ST[f.status]) : f.closed ? badge('Ready for the gate', 'info') : f.sent ? badge('With the broker', 'info') : badge('Draft');
  const NEXT = f => f.status === 'approved' ? ['Driver', 'Cross the border'] : f.status === 'observed' ? ['Customs broker', 'Answer the observation'] : f.status === 'rejected' ? ['Importer', 'Start a new file'] : f.scanned ? ['Customs control', 'Decide at the gate'] : f.closed ? ['Driver', 'Show the boarding pass'] : f.sent ? ['Customs broker', 'Complete the documents'] : ['Importer', 'Declare the vehicle'];

  V3.def('customs', {
    device: 'window',
    state: {
      two: { w: 'paper', a: null }, form: { imp: '', veh: '', doc: '', err: false, load: false },
      file: { sent: false, docs: [0, 0, 0], closed: false, scanned: false, status: null, reason: '', log: [] },
      pass: { big: false }, scan: { st: 'idle' }, dec: { pick: null, why: '', load: false }, role: { r: 'imp' }, log: { f: 'all', open: null }, sys: { t: 'tag', off: false, msg: false }
    },
    input(s, p) { if (p.startsWith('form')) s.form.err = false; },
    screens: {
      worlds: {
        name: 'Booth and office', try: 'Ask both sides where the vehicle is, on paper and on one file.', own: ['two'], done: s => s.two.w === 'file' && s.two.a,
        render: s => {
          const p = s.two.w === 'paper', a = s.two.a;
          return `${head('Where is this vehicle?')}<div class="pad stack">${seg('world', [['paper', 'Before: paper'], ['file', 'After: one file']], s.two.w, 'Way of working')}
          <div class="two ${p ? 'apart' : 'joined'}"><section class="${p ? 'paper' : ''}"><h3>Booth</h3><p>${a ? (p ? 'Stamped. In a folder, third from the top.' : 'Documents complete. Ready for control.') : 'Stamps and signed forms'}</p></section><section><h3>Office</h3><p>${a ? (p ? 'No record yet. Call the booth.' : 'Documents complete. Ready for control.') : 'Screens'}</p></section></div>
          <div class="row">${b('ask2', 'Ask both sides', { c: 'pri' })}${a ? `<p class="pop">${p ? badge('Two answers', 'bad') : badge('One answer', 'ok')}</p>` : ''}</div></div>`;
        }
      },
      declare: {
        name: 'Importer: declare', try: 'Send the empty form once. Then fill it and send again.', own: ['form', 'file'], done: s => s.file.sent,
        note: 'The sources describe document work by the importer. The exact fields are an approximation.',
        render: s => {
          const f = s.form, e = t => f.err && !t.trim();
          if (s.file.sent) return `${head('Vehicle file', stBadge(s.file))}<div class="pad stack center pop"><i class="big-ok">${ic('check')}</i><h3>File opened</h3><p>The customs broker sees the same record now.</p>${b('go', 'Continue as the broker', { v: 'docs', c: 'pri' })}</div>`;
          return `${head('New vehicle file', badge('Draft'))}<div class="pad stack">${f.err ? `<p class="msg bad pop">Some fields are empty. They are marked below.</p>` : ''}${inp('form.imp', f.imp, 'Importer', { ph: 'Name on the document', bad: e(f.imp) ? 'Write the importer’s name.' : '' })}${inp('form.veh', f.veh, 'Vehicle', { ph: 'Make and model', bad: e(f.veh) ? 'Write the make and model.' : '' })}${inp('form.doc', f.doc, 'Document number', { bad: e(f.doc) ? 'Copy the number from the document.' : '' })}
          ${f.load ? spin('Opening the file') : `<div class="row">${b('send', 'Send to the broker', { c: 'pri' })}${b('fill', 'Fill with sample data', { c: 'gh' })}</div>`}</div>`;
        }
      },
      docs: {
        name: 'Broker: document checklist', try: 'Attach the three documents, then close the file.', own: ['file'], done: s => s.file.closed,
        note: 'Document names are sample text.',
        render: s => {
          const f = s.file, n = f.docs.filter(Boolean).length;
          return `${head('SV-240821', stBadge(f))}<div class="pad stack"><h3>${n} of 3 documents attached</h3><div class="prog"><i style="transform:scaleX(${n / 3})"></i></div>
          <ul class="list">${DOCS.map((d, k) => `<li class="line row"><i class="dot ${f.docs[k] ? 'ok' : ''}">${f.docs[k] ? ic('check') : ''}</i><b>${d}</b><span class="sp"></span>${f.docs[k] === 2 ? spin('') : b('att', f.docs[k] ? 'Remove' : 'Attach', { v: k, c: f.docs[k] ? 'gh sm' : 'sm', dis: f.closed, label: `${f.docs[k] ? 'Remove' : 'Attach'} ${d}` })}</li>`).join('')}</ul>
          ${f.closed ? `<p class="pop msg ok">File closed. The officer can trust it at the gate.</p>${b('go', 'See the boarding pass', { v: 'pass', c: 'pri' })}` : b('close', n === 3 ? 'Close the file' : `${3 - n} left before you can close it`, { c: 'pri', dis: n < 3 })}</div>`;
        }
      },
      pass: {
        name: 'Driver: boarding pass', try: 'Tap the pass to make the code bigger for the scanner.', own: ['pass'], done: s => s.pass.big,
        render: s => {
          const f = s.file; let q = ''; for (let k = 0; k < 81; k++) if ((k * 37 + (k >> 2) * 11 + (k * k >> 3)) % 7 < 3 || [0, 1, 2, 9, 18, 19, 20, 11, 6, 7, 8, 15, 17, 24, 25, 26].includes(k)) q += `<rect x="${k % 9}" y="${k / 9 | 0}" width="1" height="1"/>`;
          return `${head('Boarding pass')}<div class="pad stack center"><button type="button" class="pass ${s.pass.big ? 'big' : ''}" data-a="big" aria-label="${s.pass.big ? 'Show the full pass' : 'Enlarge the code'}"><span class="p1"><small>Vehicle file</small><b>SV-240821</b><small>${esc(s.form.veh || 'Sample vehicle')}</small>${stBadge(f)}</span><span class="p2"><svg viewBox="0 0 9 9" aria-hidden="true">${q}</svg></span></button>
          <p>${f.closed ? 'Ready. Show this at the gate.' : 'The broker has not closed the file, so the gate will not accept this yet.'}</p><div class="row">${f.closed ? b('go', 'Go to the gate', { v: 'scan', c: 'pri' }) : b('go', 'Finish the documents', { v: 'docs' })}</div></div>`;
        }
      },
      scan: {
        name: 'Field control: scan', try: 'Scan the pass. If the file is not closed you will see what stops it.', own: ['scan'], done: s => s.scan.st === 'ok',
        render: s => {
          const c = s.scan.st, f = s.file;
          return `${head('Gate scanner', badge('Handheld'))}<div class="pad stack center"><div class="finder ${c}"><i class="beam"></i>${c === 'ok' ? `<i class="big-ok pop">${ic('check')}</i>` : c === 'bad' ? `<i class="big-ok no pop">${ic('x')}</i>` : ic('scan')}</div>
          ${c === 'load' ? spin('Reading') : c === 'bad' ? `<h3>File not closed</h3><p>The broker still has documents to attach. Nobody needs to call: the broker sees this block.</p><div class="row">${b('quick', 'Close it as the broker', { c: 'pri' })}${b('scan', 'Scan again', { c: 'gh' })}</div>` : c === 'ok' ? `<h3>SV-240821</h3><p>Three documents, closed by the broker.</p>${b('go', 'Decide', { v: 'decide', c: 'pri' })}` : `<p>Point at the driver’s code.</p>${b('scan', 'Scan the pass', { c: 'pri' })}`}</div>`;
        }
      },
      decide: {
        name: 'Field control: decide', try: 'Pick a state. Observed and rejected need a reason.', own: ['dec'], done: s => !!s.file.status,
        note: 'Every state says what happened, why, and who moves next.',
        render: s => {
          const d = s.dec, f = s.file;
          if (f.status) { const n = NEXT(f); return `${head('SV-240821', stBadge(f))}<div class="pad stack pop"><dl class="kv"><dt>What happened</dt><dd>${ST[f.status][0]} at the gate</dd><dt>Why</dt><dd>${esc(f.reason) || 'Documents and vehicle match'}</dd><dt>Next move</dt><dd>${n[0]}: ${n[1].toLowerCase()}</dd></dl><div class="row">${b('go', 'Open the log', { v: 'log', c: 'pri' })}${b('undec', 'Decide again', { c: 'gh' })}</div></div>`; }
          return `${head('SV-240821', stBadge(f))}<div class="pad stack"><h3>Your decision</h3><div class="opts three">${Object.keys(ST).map(k => b('dpick', ST[k][0], { v: k, on: d.pick === k, c: 'opt ' + ST[k][1] })).join('')}</div>
          ${d.pick && d.pick !== 'approved' ? `<div class="pop">${inp('dec.why', d.why, 'Reason', { ph: 'What should change?', hint: 'The next person reads this instead of calling you.' })}</div>` : ''}${d.load ? spin('Saving') : b('decide', d.pick ? `Mark as ${ST[d.pick][0].toLowerCase()}` : 'Choose a state first', { c: 'pri', dis: !d.pick || (d.pick !== 'approved' && d.why.trim().length < 3) })}</div>`;
        }
      },
      track: {
        name: 'Status tracking', try: 'Move the file forward and watch who has the next move.', done: s => stage(s.file) > 1,
        note: 'The page this comes from counts six stages but does not name them all. This tracker uses the four roles instead.',
        render: s => {
          const f = s.file, k = stage(f), n = NEXT(f);
          return `${head('SV-240821', stBadge(f))}<div class="pad stack"><ol class="track">${['Importer', 'Customs broker', 'Driver', 'Customs control'].map((t, i) => `<li class="${i < k ? 'done' : i === k ? 'now' : ''}"><i>${i < k ? ic('check') : ''}</i><span>${t}</span></li>`).join('')}</ol><p class="msg info"><b>${n[0]}</b> ${n[1]}.</p><div class="row">${b('adv', k < 4 ? 'Do that step' : 'File complete', { c: 'pri', dis: k > 3 })}${b('fresh', 'New file', { c: 'gh' })}</div></div>`;
        }
      },
      roles: {
        name: 'Four views of one file', try: 'Switch the role. The record stays the same, the view changes.', own: ['role'], done: s => s.role.r !== 'imp',
        render: s => {
          const f = s.file, V = { imp: ['Importer', 'Is my vehicle through?', [['Status', stBadge(f)], ['Next move', NEXT(f)[0]]]], bro: ['Broker', 'What is missing to close it?', DOCS.map((d, k) => [d, f.docs[k] ? badge('Attached', 'ok') : badge('Missing', 'warn')])], dri: ['Driver', 'Can I go to the gate?', [['Pass', 'SV-240821'], ['Gate', f.closed ? badge('Accepted', 'ok') : badge('Not yet', 'warn')]]], ctl: ['Control', 'Can I trust this file?', [['Closed by broker', f.closed ? 'Yes' : 'No'], ['Scanned', f.scanned ? 'Yes' : 'No'], ['Decision', stBadge(f)]]] }, v = V[s.role.r];
          return `${head('SV-240821')}<div class="pad stack">${seg('role', Object.keys(V).map(k => [k, V[k][0]]), s.role.r, 'Role')}<div data-k="${s.role.r}" class="pop stack"><h3>${v[1]}</h3><dl class="kv">${v[2].map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl></div></div>`;
        }
      },
      log: {
        name: 'Shift log', try: 'Filter the log and open an entry. It fills up as you use the other screens.', own: ['log'], done: s => s.log.open !== null,
        note: 'Every scan, block and release leaves a line that the next shift can read.',
        render: s => {
          const L = s.file.log.filter(x => s.log.f === 'all' || x.k === s.log.f);
          return `${head('Log', `<span class="mut">${s.file.log.length} entries</span>`)}<div class="pad stack">${seg('lf', [['all', 'All'], ['scan', 'Scans'], ['block', 'Blocks'], ['release', 'Releases']], s.log.f, 'Show')}${L.length ? `<ul class="list">${L.map(x => `<li data-k="e${x.id}" data-f="e${x.id}">${b('lo', `<b>${x.t}</b><span>${x.who}${s.log.open === x.id ? `<br>File SV-240821, entry ${x.id}` : ''}</span>`, { v: x.id, c: 'opt' })}</li>`).join('')}</ul>` : empty('Nothing here yet.', b('demo', 'Run a sample shift'))}</div>`;
        }
      },
      system: {
        name: 'Components', try: 'Pick a component and use it. Behaviour comes from PrimeNG, states from Customs.', own: ['sys'], done: s => s.sys.t !== 'tag',
        render: s => {
          const t = s.sys.t, C = {
            tag: ['Tag', `<div class="row">${Object.values(ST).map(x => badge(...x)).join('')}</div>`, 'Colour is reserved for real business states.'], button: ['Button', `<div class="row">${b('sysx', 'Primary', { c: 'pri' })}${b('sysx', 'Secondary')}${b('sysx', 'Disabled', { dis: 1 })}</div>`, 'Press them. Focus and disabled states included.'],
            dialog: ['Confirm dialog', s.sys.msg ? `<div class="dlg pop" role="group" aria-label="Release the vehicle?"><b>Release the vehicle?</b><p>This writes a line in the log.</p><div class="row">${b('sysd', 'Release', { v: 'y', c: 'pri' })}${b('sysd', 'Cancel', { v: 'n', c: 'gh' })}</div></div>` : b('sysm', 'Release'), 'Asks once, before a move that cannot be undone.']
          };
          return `${head('Design system')}<div class="pad stack">${seg('syst', Object.keys(C).map(k => [k, C[k][0]]), t, 'Component')}<div class="canvas" data-k="${t}">${C[t][1]}</div><p>${C[t][2]}</p></div>`;
        }
      }
    },
    acts: {
      go(s, v, I) { I.go(v); }, world(s, v) { s.two = { w: v, a: null }; }, ask2(s) { s.two.a = 1; },
      fill(s) { Object.assign(s.form, { imp: 'Sample importer', veh: 'Sample pickup', doc: 'SV-240821', err: false }); },
      send(s, v, I) { const f = s.form; if (!f.imp.trim() || !f.veh.trim() || !f.doc.trim()) { f.err = true; I.toast('Some fields are empty', 'bad'); return; } f.load = true; I.after(800, () => { f.load = false; s.file.sent = true; add(s, 'Importer', 'File opened', 'open'); I.toast('File opened'); }); },
      att(s, v, I) { const d = s.file.docs; s.file.sent = true; if (d[v]) { d[v] = 0; return; } d[v] = 2; I.after(450, () => { d[v] = 1; }); },
      close(s, v, I) { s.file.closed = true; add(s, 'Customs broker', 'File closed', 'close'); I.toast('File closed'); }, big(s) { s.pass.big = !s.pass.big; },
      scan(s, v, I) { s.scan.st = 'load'; I.after(900, () => { const ok = s.file.closed; s.scan.st = ok ? 'ok' : 'bad'; if (ok) s.file.scanned = true; add(s, 'Customs control', ok ? 'Pass scanned' : 'Blocked: file not closed', ok ? 'scan' : 'block'); I.toast(ok ? 'File found' : 'File not closed', ok ? 'ok' : 'bad'); }); },
      quick(s) { Object.assign(s.file, { sent: true, docs: [1, 1, 1], closed: true }); add(s, 'Customs broker', 'File closed', 'close'); s.scan.st = 'idle'; },
      dpick(s, v) { s.dec.pick = v; }, undec(s) { s.file.status = null; s.file.reason = ''; s.dec = { pick: null, why: '', load: false }; },
      decide(s, v, I) { const p = s.dec.pick; s.dec.load = true; I.after(600, () => { s.dec.load = false; Object.assign(s.file, { status: p, reason: p === 'approved' ? '' : s.dec.why, sent: true, docs: [1, 1, 1], closed: true, scanned: true }); add(s, 'Customs control', p === 'approved' ? 'Vehicle released' : ST[p][0] + ' at the gate', p === 'approved' ? 'release' : 'block'); I.toast(ST[p][0]); }); },
      adv(s, v, I) { const f = s.file, k = stage(f); if (k === 0) { f.sent = true; add(s, 'Importer', 'File opened', 'open'); } if (k === 1) { f.docs = [1, 1, 1]; f.closed = true; add(s, 'Customs broker', 'File closed', 'close'); } if (k === 2) { f.scanned = true; add(s, 'Customs control', 'Pass scanned', 'scan'); } if (k === 3) { f.status = 'approved'; f.reason = ''; add(s, 'Customs control', 'Vehicle released', 'release'); I.toast('Vehicle released'); } },
      fresh(s) { s.file = { sent: false, docs: [0, 0, 0], closed: false, scanned: false, status: null, reason: '', log: s.file.log }; s.scan.st = 'idle'; s.dec = { pick: null, why: '', load: false }; },
      role(s, v) { s.role.r = v; }, lf(s, v) { s.log.f = v; }, lo(s, v) { s.log.open = s.log.open === +v ? null : +v; },
      demo(s) { add(s, 'Customs control', 'Blocked: file not closed', 'block'); add(s, 'Customs control', 'Pass scanned', 'scan'); add(s, 'Customs control', 'Vehicle released', 'release'); s.log.f = 'all'; },
      syst(s, v) { s.sys = { t: v, msg: false }; }, sysx(s, v, I) { I.toast('Pressed'); }, sysm(s) { s.sys.msg = true; }, sysd(s, v, I) { s.sys.msg = false; if (v === 'y') I.toast('Released'); }
    },
    show: [
      { screen: 'declare', dur: 3.8, line: 'The importer opens one file', cues: [[.7, 'click', '[data-a=fill]', 1.15], [1.7, 'click', '[data-a=send]']] },
      { screen: 'docs', dur: 4.2, line: 'The broker completes it', init: s => { s.file.sent = true; }, cues: [[.5, 'click', '[data-a=att][data-v="0"]', 1.2], [1, 'click', '[data-a=att][data-v="1"]'], [1.5, 'click', '[data-a=att][data-v="2"]'], [2.6, 'click', '[data-a=close]', 1.05]] },
      { screen: 'decide', dur: 5, line: 'The officer decides, with the same record', init: s => { Object.assign(s.file, { sent: true, docs: [1, 1, 1], closed: true, scanned: true }); }, cues: [[.7, 'click', '[data-a=dpick][data-v=observed]', 1.15], [1.2, 'type', 'dec.why', 'Vehicle papers are not readable', 'input'], [3.3, 'click', '[data-a=decide]', 1]] }],
    reel: 2
  });
})();
