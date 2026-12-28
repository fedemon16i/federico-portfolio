/* EY Fabric. Recreated screens with sample data. */
(() => {
  const { b, seg, inp, tip, badge, spin, skel, empty, count, ic, esc } = V3;
  const ITEMS = [
    ['Vector search', 'Contract review', 'Software', 1], ['Blob storage', 'Project files', 'Software', 1], ['Starter kit', 'Data app', 'Starter kit', 0],
    ['Notebook workspace', 'Shared analysis', 'Software', 0], ['Starter kit', 'Chat assistant', 'Starter kit', 1], ['Speech to text', 'Interview notes', 'Software', 0]];
  const LONG = { c: 'What it does, who it is for and what you need before you ask for it.' };
  const PEOPLE = [['Project owner', 'Can approve the workspace', 1], ['Shared mailbox', 'Not a person', 0], ['Personal account', 'Cannot own a workspace', 0]];
  const DRAFT = 'Search across contract text by meaning. For project teams that review many contracts. Needs a workspace and a project owner.';
  const head = (t, r = '') => `<header class="bar"><strong>${t}</strong><span class="sp"></span>${r}</header>`;
  const quality = p => (/.+ — .+/.test(p.title) ? 1 : 0) + (p.desc.length > 40 ? 1 : 0) + (p.guide === 3 ? 1 : 0);
  const dots = go => {
    let o = '';
    for (let n = 0; n < 100; n++) {
      const col = n % 10, row = n / 10 | 0, moved = go && (n * 37 % 100) < 45;
      const m = (n * 37 % 100);
      const x = moved ? 246 + (m % 9) * 15 : 16 + col * 15, y = moved ? 40 + (m / 9 | 0) * 15 : 18 + row * 15;
      o += `<circle r="5" class="${moved ? 'mv' : ''}" style="transform:translate(${x}px,${y}px);transition-delay:${moved ? m * 9 : 0}ms"/>`;
    }
    return o;
  };

  V3.def('ey', {
    device: 'window',
    state: {
      exit: { go: false }, cat: { q: '', type: 'all', load: false, open: null, rich: false },
      v1: { pick: false, t: 0, name: '', err: '', left: false }, v2: { c: [0, 0, 0], step: 1, focus: false, pick: false, name: '', err: '', done: false, load: false },
      spec: { ai: 1, hand: 1, m: 0 }, pub: { title: '', desc: '', guide: 0, load: false, sent: false, err: false },
      appr: { q: [{ k: 'a', t: 'Vector search — Contract review', d: 1 }, { k: 'b', t: 'Storage', d: 0 }, { k: 'c', t: 'Starter kit — Data app', d: 1 }], ask: null, why: '', ok: 0 },
      log: { at: { check: 'in', pub: 'in', a11y: 'in' }, msg: '' }, build: { mode: 'text', n: 0, run: false }
    },
    input(s, p) { if (p === 'v2.name') s.v2.err = ''; if (p.startsWith('pub')) s.pub.err = false; },
    screens: {
      exit: {
        name: 'Exit at Configure', try: 'Press “After Workbench v2” and watch who gets through.', own: ['exit'], done: s => s.exit.go,
        note: 'Each dot is one of every 100 people who reach the step. The full before and after rates stay confidential, so only the difference is drawn.',
        render: s => `${head('Configure step', badge('Pendo funnel'))}<div class="pad stack">
          ${seg('exit', [['0', 'Before'], ['1', 'After Workbench v2']], s.exit.go ? 1 : 0, 'Period')}
          <svg class="dots" viewBox="0 0 390 166" role="img" aria-label="${s.exit.go ? '45 of 100 dots cross the line to the next step' : '100 dots waiting at the Configure step'}"><path d="M204 6v154" class="gate"/><text x="222" y="20">${s.exit.go ? 'Now get through' : 'Next step'}</text>${dots(s.exit.go)}</svg>
          <p class="big">${s.exit.go ? `About ${count(45)} more of every 100 people get past Configure.` : `Everyone here reached Configure. Too many left without finishing.`}</p></div>`
      },
      catalog: {
        name: 'Browse the catalog', try: 'Search “starter”, filter by type, then open an item and improve its description.', own: ['cat'], done: s => s.cat.rich,
        note: 'The real catalog holds more than 300 items. In the audit, 73% had thin or missing descriptions.',
        render: s => {
          const c = s.cat, it = c.open !== null && ITEMS[c.open];
          if (it) return `${head('Catalog', b('close', ic('left') + 'All items', { c: 'gh' }))}<div class="pad stack"><h3>${it[0]}: ${it[1]}</h3>${badge(it[2])}
            ${c.rich || !it[3] ? `<p class="pop">${LONG.c}</p>${badge('Enough to decide', 'ok')}` : `<p>Tool.</p>${badge('Thin description', 'warn')}<p class="mut">A consumer has to click through to find out what this is.</p>`}
            <div class="row">${it[3] ? seg('rich', [['0', 'As found'], ['1', 'Rewritten']], c.rich ? 1 : 0, 'Description') : ''}${b('acquire', 'Configure this item', { c: 'pri' })}</div></div>`;
          const L = ITEMS.map((x, k) => [...x, k]).filter(x => (c.type === 'all' || x[2] === c.type) && (x[0] + x[1]).toLowerCase().includes(c.q.toLowerCase()));
          return `${head('Catalog', `<span class="mut">${L.length} sample items</span>`)}<div class="pad stack">
            ${inp('cat.q', c.q, 'Search the catalog', { ph: 'Try “starter”' })}
            ${seg('type', [['all', 'All'], ['Software', 'Software'], ['Starter kit', 'Starter kits']], c.type, 'Type')}
            ${c.load ? skel(3) : L.length ? `<ul class="list grid">${L.map(x => `<li data-k="i${x[4]}" data-f="i${x[4]}"><button type="button" class="card" data-a="open" data-v="${x[4]}"><b>${x[0]}</b><span>${x[1]}</span>${x[3] ? badge('Thin description', 'warn') : badge('Described', 'ok')}</button></li>`).join('')}</ul>`
              : empty(`Nothing matches “${esc(c.q)}”.`, b('clear', 'Clear the search'))}</div>`;
        }
      },
      before: {
        name: 'Configure, before', try: 'Open Contact Person and choose someone. Nothing tells you who.', own: ['v1'], done: s => s.v1.left || s.v1.err,
        note: 'Session replay put an average stall of 8.2 seconds on this one field.',
        render: s => {
          const v = s.v1;
          if (v.left) return `${head('Configure')}${empty('You left the form. In the funnel this counts as an exit at Configure.', b('v1back', 'Go back in'))}`;
          return `${head('Configure')}<div class="pad stack"><div class="plain"><b>Important instruction</b><p>Please complete all fields below as required.</p></div>
            <div class="f ${v.err ? 'bad' : ''}"><span>Contact Person</span>${b('v1pick', v.name || '&nbsp;', { c: 'field', label: 'Contact Person ' + v.name })}${v.err ? `<em class="err">${v.err}</em>` : ''}</div>
            ${v.pick ? `<div class="pop picker"><p class="mut">People</p>${PEOPLE.map((p, k) => b('v1set', p[0], { v: k, c: 'opt' })).join('')}</div>` : ''}
            <p class="stall">${count(v.t, '', ' s')} <span class="mut">waiting. The average in session replay was 8.2 s.</span></p>
            <div class="row">${b('v1go', 'Continue', { c: 'pri' })}${b('v1leave', 'Leave the form', { c: 'gh' })}</div></div>`;
        }
      },
      after: {
        name: 'Workbench v2', try: 'Tick the checklist, find the right contact and finish the three steps.', own: ['v2'], done: s => s.v2.done,
        note: 'Checklist, role label, inline hint and progress bar are the four changes that shipped. Checklist wording is sample text.',
        render: s => {
          const v = s.v2, ready = v.c.every(Boolean), n = v.done ? 3 : v.step;
          const top = `${head('Workbench v2', `<span class="mut">Step ${n} of 3</span>`)}<div class="prog" role="img" aria-label="Step ${n} of 3"><i style="transform:scaleX(${v.done ? 1 : (n - .5) / 3})"></i></div>`;
          if (v.done) return top + `<div class="pad stack center pop"><i class="big-ok">${ic('check')}</i><h3>Request sent</h3><p>The approver has what they need: a workspace, a purpose and the project owner.</p>${b('v2again', 'Run it again')}</div>`;
          if (v.step === 1) return top + `<div class="pad stack"><h3>Have these ready</h3>${['A workspace for the project', 'The purpose of the request', 'The name of the project owner'].map((t, k) => `<button type="button" class="check" role="checkbox" aria-checked="${!!v.c[k]}" data-a="v2c" data-v="${k}"><i>${ic('check')}</i>${t}</button>`).join('')}
            ${b('v2next', ready ? 'Open the form' : `${3 - v.c.filter(Boolean).length} left to confirm`, { c: 'pri', dis: !ready })}</div>`;
          if (v.step === 2) return top + `<div class="pad stack"><div class="f ${v.err ? 'bad' : ''}"><span>Contact Person <em>the project owner</em></span>${b('v2pick', v.name || 'Choose the project owner', { c: 'field' })}<em class="${v.err ? 'err' : ''}">${v.err || 'Search for a person who can approve the workspace. Shared mailboxes do not work here.'}</em></div>
            ${v.pick ? `<div class="pop picker">${PEOPLE.map((p, k) => b('v2set', `<b>${p[0]}</b><small>${p[1]}</small>`, { v: k, c: 'opt' })).join('')}</div>` : ''}
            <div class="row">${b('v2next', 'Continue', { c: 'pri' })}${b('v2prev', 'Back', { c: 'gh' })}</div></div>`;
          return top + `<div class="pad stack"><h3>Check and send</h3><dl class="kv"><dt>Workspace</dt><dd>xdatest-01</dd><dt>Region</dt><dd>East US 2</dd><dt>Contact</dt><dd>${v.name}</dd></dl>${v.load ? spin('Sending') : `<div class="row">${b('v2send', 'Send request', { c: 'pri' })}${b('v2prev', 'Back', { c: 'gh' })}</div>`}</div>`;
        }
      },
      specs: {
        name: 'Two specs, one design', try: 'Pick parts from the AI-assisted and the manual spec, then merge them.', own: ['spec'], done: s => s.spec.m === 2,
        note: 'Two parallel specs were merged into the Workbench v2 prototype. Which part came from which spec is not recorded, so the split here is yours.',
        render: s => {
          const p = s.spec, parts = ['Checklist', 'Role label', 'Inline hint', 'Progress bar'];
          const got = Object.keys(p).filter(k => k[0] === 'p').length;
          return `${head('Merge specs')}<div class="pad stack"><table class="tbl"><thead><tr><th>Part</th><th>Take it from</th></tr></thead><tbody>${parts.map((t, k) => `<tr><td>${t}</td><td>${seg('take', [[k + 'a', 'With AI'], [k + 'h', 'By hand']], p['p' + k] || '', t)}</td></tr>`).join('')}</tbody></table>
            ${p.m === 1 ? spin('Merging') : p.m === 2 ? `<p class="pop">${badge('Merged', 'ok')} One prototype: Workbench v2.</p>${b('goto', 'Open Workbench v2', { v: 'after' })}` : b('merge', got < 4 ? `${4 - got} parts to choose` : 'Merge into one prototype', { c: 'pri', dis: got < 4 })}</div>`;
        }
      },
      publisher: {
        name: 'Publisher v2', try: 'Add a title, ask for a draft, edit it and add the guide. The meter moves as you go.', own: ['pub'], done: s => s.pub.sent,
        note: 'After the changes, the average item quality score rose by more than 48 points. Before, most publishers submitted in 3.2 minutes with one line of text.',
        render: s => {
          const p = s.pub, q = quality(p), w = ['Empty', 'Thin', 'Nearly there', 'Ready'][q];
          if (p.sent) return `${head('Add service')}<div class="pad stack center pop"><i class="big-ok">${ic('check')}</i><h3>Sent to the approver</h3><p>${esc(p.title)}</p>${b('pubnew', 'Add another')}</div>`;
          return `${head('Add service', `<span class="meter q${q}"><i><u></u><u></u><u></u></i>${w}</span>`)}<div class="pad stack">
            ${inp('pub.title', p.title, 'Title', { ph: 'Service — Context', hint: 'Format: Service — Context', bad: p.err && !/.+ — .+/.test(p.title) ? 'Use the format Service — Context.' : '' })}${/.+ — .+/.test(p.title) ? '' : b('pubt', 'Use an example title', { c: 'gh sm' })}
            <label class="f"><span>Description</span><textarea data-i="pub.desc" rows="3" ${p.load ? 'aria-busy="true"' : ''}>${esc(p.desc)}</textarea></label>
            <div class="row">${p.load ? spin('Writing a first draft') : b('draft', p.desc ? 'Draft again' : 'Draft with AI', { c: 'gh sm' })}<span class="mut">You edit it before it goes out.</span></div>
            <div class="f"><span>Configuration guide</span><ol class="guide">${['Choose tier', 'Set replication', 'Assign workspace ID'].slice(0, p.guide).map(t => `<li class="pop">${t}</li>`).join('')}</ol>${p.guide < 3 ? b('guide', `Add step ${p.guide + 1}`, { c: 'gh sm' }) : ''}</div>
            ${b('publish', 'Send to approver', { c: 'pri' })}</div>`;
        }
      },
      approver: {
        name: 'Approver queue', try: 'Approve a complete item. Return “Storage” with a reason.', own: ['appr'], done: s => !s.appr.q.length,
        note: 'The sources describe the approver’s job, not this screen. The layout is an approximation.',
        render: s => {
          const a = s.appr;
          return `${head('To approve', `<span class="mut">${a.q.length} waiting</span>`)}<div class="pad stack">${a.q.length ? `<ul class="list">${a.q.map(x => `<li class="line" data-k="${x.k}" data-f="${x.k}"><div><b>${x.t}</b><span>${x.d ? 'Description and guide complete' : 'One word title, no guide'}</span></div>${a.ask === x.k ? `<div class="stack pop">${inp('appr.why', a.why, 'What should the publisher fix?', { ph: 'Say what is missing' })}<div class="row">${b('ret', 'Send back', { v: x.k, c: 'pri', dis: a.why.length < 3 })}${b('retno', 'Cancel', { c: 'gh' })}</div></div>` : `<div class="row">${b('approve', 'Approve', { v: x.k, c: x.d ? 'pri' : '' })}${b('ask', 'Return', { v: x.k, c: 'gh' })}</div>`}</li>`).join('')}</ul>` : empty('The queue is clear.', b('refill', 'Load the samples again'))}</div>`;
        }
      },
      backlog: {
        name: 'Rank the evidence', try: 'Drag each fix into P0 or P1, or use the buttons. Then check it.', own: ['log'], done: s => s.log.msg === 'ok',
        render: s => {
          const C = { check: ['Checklist before the form', 'Session replay: long stall on one field'], pub: ['Publisher onboarding', '73% of items had thin descriptions'], a11y: ['Accessibility fixes', 'Audit findings'] };
          const lane = (id, t) => `<section class="lane" data-drop="${id}" data-k="l${id}"><h3>${t}</h3>${Object.keys(C).filter(k => s.log.at[k] === id).map(k => `<div class="tick-card" data-k="${k}" data-f="${k}" data-drag="lane" data-id="${k}"><b>${C[k][0]}</b><span>${C[k][1]}</span><div class="row">${['p0', 'p1'].filter(z => z !== id).map(z => b('lane', z.toUpperCase(), { v: k + ':' + z, c: 'gh sm', label: `Move ${C[k][0]} to ${z.toUpperCase()}` })).join('')}</div></div>`).join('') || '<p class="mut">Drop here</p>'}</section>`;
          return `${head('Backlog from research')}<div class="pad stack"><div class="lanes">${lane('in', 'Findings')}${lane('p0', 'P0, do first')}${lane('p1', 'P1, do next')}</div>
            <div class="row">${b('chk', 'Check my ranking', { c: 'pri', dis: Object.values(s.log.at).includes('in') })}${s.log.msg ? `<p class="pop ${s.log.msg === 'ok' ? '' : 'err'}">${s.log.msg === 'ok' ? 'Same order the project used.' : 'The project put the checklist and publisher onboarding first.'}</p>` : ''}</div></div>`;
        }
      },
      build: {
        name: 'Show the build', try: 'Compare the message with the live build. Press Build in both.', own: ['build'], done: s => s.build.mode === 'live' && s.build.n === 4,
        note: 'EY Fabric Next. The engagement ended before this shipped. The parts shown are sample content.',
        render: s => {
          const v = s.build, parts = ['Page', 'Data table', 'Filters', 'Access rules'];
          return `${head('Fabric Next', badge('Did not ship', 'warn'))}<div class="pad stack">${seg('bmode', [['text', 'A message'], ['live', 'The build']], v.mode, 'What the user sees')}
            <div class="canvas">${v.mode === 'text' ? (v.n === 4 ? '<p class="pop">Your app has been created and updated.</p><p class="mut">What changed? The message does not show it.</p>' : v.run ? spin('Please wait') : '<p class="mut">Nothing built yet.</p>') :
              `<div class="blocks">${parts.map((t, k) => `<div class="blk ${k < v.n ? 'in' : ''} b${k}"><span>${t}</span>${k < v.n ? ic('check') : ''}</div>`).join('')}</div>`}</div>
            <div class="row">${b('bgo', v.n === 4 ? 'Build again' : v.run ? 'Building' : 'Build', { c: 'pri', dis: v.run })}<span class="mut">${v.mode === 'live' && v.n ? `${v.n} of 4 parts in place` : ''}</span></div></div>`;
        }
      }
    },
    acts: {
      exit(s, v) { s.exit.go = v === '1'; },
      type(s, v, I) { s.cat.type = v; s.cat.load = true; I.after(350, () => { s.cat.load = false; }); }, clear(s) { s.cat.q = ''; s.cat.type = 'all'; },
      open(s, v) { s.cat.open = +v; }, close(s) { s.cat.open = null; }, rich(s, v) { s.cat.rich = v === '1'; }, acquire(s, v, I) { I.go('after'); }, goto(s, v, I) { I.go(v); },
      v1pick(s, v, I) { s.v1.pick = !s.v1.pick; if (s.v1.pick && s.v1.t < 8) { const t = () => { if (s.v1.pick && s.v1.t < 8) { s.v1.t++; I.loop(700, t); } }; I.loop(700, t); } },
      v1set(s, v) { s.v1.name = PEOPLE[v][0]; s.v1.pick = false; s.v1.err = ''; },
      v1go(s, v, I) { s.v1.err = 'Invalid value.'; I.toast('Something went wrong', 'bad'); }, v1leave(s) { s.v1.left = true; }, v1back(s) { s.v1 = { pick: false, t: 0, name: '', err: '', left: false }; },
      v2c(s, v) { s.v2.c[v] = s.v2.c[v] ? 0 : 1; }, v2pick(s) { s.v2.pick = !s.v2.pick; },
      v2set(s, v) { const p = PEOPLE[v]; s.v2.pick = false; s.v2.name = p[0]; s.v2.err = p[2] ? '' : `${p[1]}. Choose the project owner.`; },
      v2next(s, v, I) { if (s.v2.step === 2 && s.v2.name !== 'Project owner') { s.v2.err = s.v2.name ? s.v2.err : 'Choose the project owner to continue.'; I.toast('One field needs attention', 'bad'); return; } s.v2.step++; },
      v2prev(s) { s.v2.step--; }, v2send(s, v, I) { s.v2.load = true; I.after(900, () => { s.v2.load = false; s.v2.done = true; I.toast('Request sent'); }); },
      v2again(s) { s.v2 = { c: [0, 0, 0], step: 1, focus: false, pick: false, name: '', err: '', done: false, load: false }; },
      take(s, v) { s.spec['p' + v[0]] = v; if (s.spec.m === 2) s.spec.m = 0; }, merge(s, v, I) { s.spec.m = 1; I.after(800, () => { s.spec.m = 2; I.toast('Specs merged'); }); },
      pubt(s) { s.pub.title = 'Vector search — Contract review'; }, guide(s) { s.pub.guide++; },
      draft(s, v, I) { s.pub.load = true; s.pub.desc = ''; const w = DRAFT.split(' '); if (I.instant) { s.pub.desc = DRAFT; s.pub.load = false; return; } let n = 0; const t = () => { s.pub.desc = w.slice(0, ++n).join(' '); if (n < w.length) I.after(55, t); else { s.pub.load = false; I.toast('First draft ready. Check it.'); } }; I.after(400, t); },
      publish(s, v, I) { if (quality(s.pub) < 3) { s.pub.err = true; I.toast('The meter shows what is missing', 'bad'); } else { s.pub.sent = true; I.toast('Sent to the approver'); } },
      pubnew(s) { s.pub = { title: '', desc: '', guide: 0, load: false, sent: false, err: false }; },
      approve(s, v, I) { s.appr.q = s.appr.q.filter(x => x.k !== v); I.toast('Approved'); }, ask(s, v) { s.appr.ask = v; s.appr.why = ''; }, retno(s) { s.appr.ask = null; },
      ret(s, v, I) { s.appr.q = s.appr.q.filter(x => x.k !== v); s.appr.ask = null; I.toast('Sent back with your note'); }, refill(s) { s.appr = JSON.parse(JSON.stringify(V3.defs.ey.state.appr)); },
      lane(s, v) { const [k, z] = v.item ? [v.item, v.to] : v.split(':'); s.log.at[k] = z; s.log.msg = ''; },
      chk(s, v, I) { const a = s.log.at; s.log.msg = a.check === 'p0' && a.pub === 'p0' && a.a11y === 'p1' ? 'ok' : 'no'; if (s.log.msg === 'ok') I.toast('Ranking matches'); },
      bmode(s, v) { s.build = { mode: v, n: 0, run: false }; },
      bgo(s, v, I) { const B = s.build; B.n = 0; B.run = true; const t = () => { if (s.build !== B) return; B.n++; if (B.n < 4) I.after(520, t); else B.run = false; }; if (I.instant) { B.n = 4; B.run = false; } else I.after(420, t); }
    },
    show: [
      { screen: 'catalog', dur: 4.4, line: 'A catalog of more than 300 items', cues: [[.5, 'type', 'cat.q', 'starter', 'input'], [2, 'click', '[data-v="4"]', 1.15], [3.2, 'click', '[data-a=rich][data-v="1"]', 1.3]] },
      { screen: 'after', dur: 6.4, line: 'A checklist, a clear label and visible progress', cues: [[.6, 'click', '[data-a=v2c][data-v="0"]', 1.15], [1, 'click', '[data-a=v2c][data-v="1"]'], [1.4, 'click', '[data-a=v2c][data-v="2"]'], [2.1, 'click', '[data-a=v2next]'], [2.9, 'click', '[data-a=v2pick]', 1.25], [3.6, 'click', '[data-a=v2set][data-v="0"]'], [4.2, 'click', '[data-a=v2next]', 1], [4.9, 'click', '[data-a=v2send]']] },
      { screen: 'exit', dur: 4, line: 'About 45 more of every 100 people get past Configure', cues: [[1, 'click', '[data-a=exit][data-v="1"]', 1.1]] }],
    reel: 1
  });
})();
