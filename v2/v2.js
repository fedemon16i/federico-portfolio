{
  const SITE = '../';
  const img = (cls, name, w, h, alt) => `<img class="${cls}" src="img/${name}.webp" width="${w}" height="${h}" alt="${alt}">`;
  const phone = (name, alt, n = 1) => img(`phone" style="--n:${n}`, name, 475, 962, alt);
  const screen = (name, alt, n = 3) => img(`screen" style="--n:${n}`, name, 375, 812, alt);

  // Each step: [tab, headline, text, [fact, what it measures], scene, note]
  const P = [
    { id: 'chek', name: 'Chek', skill: 'Product design', did: 'Onboarding up 15% on a virtual credit card', ground: '#ebe7f3',
      page: 'chek', play: 'chek-player', steps: [
      ['Overview', 'A credit card inside a digital wallet', 'I led four designers at Applaudo Studios, from research to launch. We fixed identity verification, the step where people were leaving.', ['+15%', 'onboarding rate'],
        img('phone', 'chek', 620, 1239, 'Chek credit card home: the card, quick actions, available credit and next due date')],
      ['Screens', 'Clear details for every movement', 'Statements and movements in plain language, so people know what they spent, what they owe and when it is due.', null,
        phone('chek-moves', 'List of card movements with date and amount', 2) + phone('chek-statement', 'Monthly statements, listed by month', 2)],
      ['System', 'One design system behind it all', 'I built the tokens, components and patterns from scratch, so each new flow started from the same pieces.', ['10+', 'features covered'],
        img('win big', 'chek-system', 1757, 983, 'Chek design system: logos, color palette and button states')],
      ['Measurement', 'Measured from the first day', 'I mapped the events on the card screen to Pendo before launch, so the team could see adoption and the next drop-off.', ['11', 'events on one screen'],
        img('win', 'chek-events', 1150, 1124, 'Card screen with eleven numbered events and their tracking code')],
    ] },
    { id: 'ey-fabric', name: 'EY Fabric', skill: 'Behavioral analytics', did: 'Exits on a key form down from 66% to 18%', ground: '#eeeee9',
      page: 'ey-fabric', play: 'ey-pi-player', steps: [
      ['Overview', 'Finding where people gave up', 'EY Fabric is an internal catalog of tools for consultants. I instrumented the journey from end to end, so the team could see where people dropped.', ['300+', 'items in the catalog'],
        `<ol class="flow"><li><b>Catalog home</b><span>catalog_view</span></li><li><b>Item detail</b><span>item_open</span></li><li><b>Request form</b><span>form_start</span></li><li class="hot"><b>Configure</b><span>form_dropoff</span></li></ol>`, 'Anonymized recreation'],
      ['Problem', 'Most people left at one field', 'Everyone looked at billing. The funnel pointed earlier, and session replays showed people stuck for 8.2 seconds on “Contact person”.', ['66%', 'left at this step'],
        `<div class="ui"><h2>Configure <span>Step 2 of 3</span></h2><div class="f opt"><b>Instance name</b><i>xdatest-01</i></div><div class="f"><b>Location</b><i>East US 2</i></div><div class="f bad"><b>Contact person <em>66% left here</em></b><i class="e">Search by name or email</i></div><p class="opt">Please ensure all details are reviewed before submission.</p></div>`, 'Anonymized recreation'],
      ['Decision', 'Four small fixes in the same form', 'A checklist before starting, a clearer label, a hint next to the field and progress that is always visible.', ['18%', 'left at this step after launch'],
        `<div class="ui"><h2>Configure <span>Step 2 of 3</span></h2><div class="new"><b>Before you start</b><br>Service selected, admin confirmed, billing code pending</div><div class="f opt"><b>Instance name</b><i>xdatest-01</i></div><div class="f"><b>Contact person</b><i>Ana Torres</i><small class="new">Needs an active account. Search by email or alias.</small></div><div class="bar" style="--w:65%"></div></div>`, 'Anonymized recreation. Changes in yellow'],
      ['Publishers', 'Better listings at the source', 'Most items had thin or missing descriptions. Publishers got a guided form, with an AI draft they can edit.', ['+48', 'points in average quality score'],
        `<div class="ui"><h2>Add service <span>Guided</span></h2><div class="f opt"><b>Service title</b><i>Azure Storage, EY Fabric</i><small class="new">Service name, then team or platform</small></div><div class="f"><b>Description</b><i>Scalable blob storage for workspaces. Typical use: data staging, backup.</i><small class="new">AI draft. Edit it before publishing.</small></div><div class="f"><b>Quality: high</b><div class="bar" style="--w:84%"></div></div></div>`, 'Anonymized recreation. Changes in yellow'],
    ] },
    { id: 'dollarcity', name: 'DollarCity', skill: 'Workflow redesign', did: 'Half the time to review a fraud case', ground: '#e4eee8',
      page: 'dollarcity', play: 'dollarcity-player', steps: [
      ['Overview', 'One screen for a fraud case', 'Reviewers in Canada and Latin America check store footage against register transactions. I led the redesign of the tool they use.', ['50%', 'less time per task'],
        img('win big', 'dollarcity', 1802, 1130, 'Transaction search: flagged transactions in a table beside the store camera footage'), 'Recreated interface'],
      ['Problem', 'Three or four tabs to close a case', 'I shadowed reviewers on live shifts. Filters reset every session, and downloads gave no sign of progress.', ['18', 'friction points found'],
        img('win big', 'dollarcity-journey', 2000, 757, 'Journey map of a senior reviewer: the mood drops while searching for videos'), 'Journey map from the research, in Spanish'],
      ['Decision', 'The panel says what is happening', 'Nothing selected, ready to download, downloading, ready to play. Reviewers can trust the queue without asking for a video twice.', ['4', 'clear states'],
        `<ol class="states"><li><i></i><b>No video selected</b><span>Choose a transaction</span></li><li><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg></i><b>Ready to download</b><span>Download</span></li><li><i class="bar" style="--w:60%"></i><b>Downloading</b><span>60%, in the queue</span></li><li class="hot"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></i><b>Ready to play</b><span>Play</span></li></ol>`, 'Simplified from the original screens'],
    ] },
    { id: 'blockchains', name: 'Blockchains', skill: '3D interaction', did: 'A working prototype of a map you can own', ground: '#e2ebee',
      page: 'blockchain', play: 'blockchain-player', steps: [
      ['Overview', 'Places you own on a 3D map', 'Enter a 3D room, open the map on the table and leave stories in real places. I designed it in Figma and Spline, and prototyped it in Unity. It was not released.', null,
        screen('blockchains-room', 'A 3D room with a map on the table') + screen('blockchains-map', 'A tilted dark city map with one place selected') + screen('blockchains-done', 'A light 3D city map with a pin on a museum')],
      ['Owner', 'Drop a pin and make it yours', 'Owners choose a spot, confirm the address and pick an icon, an image or a 3D object as the pin.', null,
        screen('blockchains-map', 'A place selected on the map, with a button to add it') + screen('blockchains-icon', 'Icon library and color picker for the pin') + screen('blockchains-pin', 'Library of 3D objects to use as a pin')],
      ['Visitor', 'The story lives in the place', 'Visitors find the pin, tap it and see what the owner left there, without leaving the map.', null,
        screen('blockchains-visit', 'City map with two pins left by the owner', 2) + screen('blockchains-feed', 'A pin opened as a feed of photos', 2)],
    ] },
    { id: 'customs', name: 'Customs', full: 'Customs, El Salvador', skill: 'Service digitization', did: 'From paper queues to one shared record', ground: '#e6ebf3',
      page: 'customs', steps: [
      ['Overview', 'From paper queues to one record', 'At the border in El Salvador, vehicle imports moved through stamps, signed forms and folders. We designed one digital file for the whole process.', null,
        img('win big', 'customs', 912, 596, 'Import documents with their carrier, entry date and approval status'), 'Recreated interface'],
      ['Roles', 'Four people, the same file', 'Each one needs a different view of the same information. If someone has to call to find out, the screen failed.', null,
        `<ol class="flow"><li><b>Importer</b><span>Starts the request</span></li><li><b>Customs broker</b><span>Builds a file that can be verified</span></li><li><b>Driver</b><span>Shows the pass at the border</span></li><li><b>Customs officer</b><span>Scans, checks and decides</span></li></ol>`],
      ['At the border', 'A scan instead of a folder', 'The driver shows a pass on the phone. The officer scans it and sees the same file the broker closed.', null,
        img('phone dev', 'customs-phone', 402, 861, 'Boarding pass for a vehicle on the driver’s phone') + img('win dev', 'customs-tablet', 930, 777, 'Officer’s tablet, waiting to scan the pass'), 'Recreated interface'],
    ] },
  ];

  const $ = id => document.getElementById(id), app = $('app');
  let p = -1, s = 0, shown = '';

  $('list').innerHTML = P.map((x, i) => `<li><button type="button" data-p="${i}"><b>${x.skill}</b><span>${x.name}</span><span>${x.did}</span></button></li>`).join('');
  $('projects').innerHTML = P.map((x, i) => `<button type="button" data-p="${i}">${x.name}</button>`).join('');

  const replay = el => { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); };
  function paintStage(i, j) {
    const key = i + '-' + j; if (key === shown) return; shown = key;
    const step = P[i].steps[j];
    $('stage').style.setProperty('--ground', P[i].ground);
    $('scene').innerHTML = step[4]; $('note').textContent = step[5] || '';
    replay($('stage'));
  }
  const mark = (nav, i) => [...nav.children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const hint = i => { [...$('list').children].forEach((li, k) => li.classList.toggle('on', k === i)); paintStage(i, 0); };

  function render(i, j, focus) {
    const was = p; p = i; s = j;
    app.classList.toggle('is-home', i < 0); $('home').hidden = i >= 0; $('case').hidden = i < 0;
    if (i < 0) { hint(Math.max(was, 0)); if (focus && was >= 0) $('list').children[was].firstChild.focus({ preventScroll: true }); return; }
    const x = P[i], step = x.steps[j];
    $('kicker').innerHTML = `<b>${x.full || x.name}</b> &nbsp;${x.skill}`;
    $('title').textContent = step[1]; $('text').textContent = step[2];
    $('fact').hidden = !step[3]; $('fact').innerHTML = step[3] ? `<b>${step[3][0]}</b> ${step[3][1]}` : '';
    if (was !== i) {
      $('tabs').innerHTML = x.steps.map((t, k) => `<button type="button" data-s="${k}">${t[0]}</button>`).join('');
      const link = (f, t) => `<a href="${SITE}projects/${f}.html" target="_blank" rel="noopener">${t}</a>`;
      $('more').innerHTML = (x.play ? link(x.play, 'Try the prototype') : '') + link(x.page, 'Full case');
    }
    mark($('tabs'), j); mark($('projects'), i);
    paintStage(i, j); replay($('case'));
    if (focus) $('title').focus({ preventScroll: true });
  }
  function go(i, j = 0, focus) {
    render(i, j, focus);
    try { history.pushState(null, '', i < 0 ? '#home' : '#' + P[i].id + (j ? '-' + (j + 1) : '')); } catch (e) {}
  }
  function route() {
    const h = location.hash.slice(1), i = P.findIndex(x => h === x.id || h.startsWith(x.id + '-'));
    const j = i < 0 ? 0 : (parseInt(h.slice(P[i].id.length + 1), 10) || 1) - 1;
    render(i, i < 0 ? 0 : Math.min(Math.max(j, 0), P[i].steps.length - 1));
  }
  // Next and previous run through every step, then on to the next project.
  const move = d => {
    if (P[p].steps[s + d]) return go(p, s + d);
    const n = (p + d + P.length) % P.length; go(n, d > 0 ? 0 : P[n].steps.length - 1);
  };

  let timer;
  $('list').addEventListener('pointerover', e => { const b = e.target.closest('[data-p]'); if (b && e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(hint, 70, +b.dataset.p); } });
  $('list').addEventListener('pointerleave', () => clearTimeout(timer));
  $('list').addEventListener('focusin', e => hint(+e.target.dataset.p));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-p],[data-s],[data-home]'); if (!b) return;
    clearTimeout(timer);
    if ('home' in b.dataset) { e.preventDefault(); go(-1, 0, true); }
    else if (b.dataset.s) go(p, +b.dataset.s);
    else go(+b.dataset.p, 0, b.closest('#list') !== null);
  });
  $('stage').addEventListener('click', () => p < 0 && go(Math.max([...$('list').children].findIndex(l => l.classList.contains('on')), 0), 0, true));
  $('next').addEventListener('click', () => move(1));
  $('prev').addEventListener('click', () => move(-1));
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (p < 0) {
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
      const bs = [...$('list').querySelectorAll('button')], at = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[at < 0 ? 0 : (at + d + bs.length) % bs.length].focus(); return;
    }
    if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowDown') { e.preventDefault(); go((p + 1) % P.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); go((p - 1 + P.length) % P.length); }
    else if (e.key === 'Escape') go(-1, 0, true);
  });
  let x0 = null;
  $('stage').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  $('stage').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (p >= 0 && Math.abs(d) > 45) move(d < 0 ? 1 : -1); });
  addEventListener('popstate', route);
  route();
  addEventListener('load', () => P.forEach(x => x.steps.forEach(t => (t[4].match(/img\/[\w-]+\.webp/g) || []).forEach(u => { new Image().src = u; }))));
}
