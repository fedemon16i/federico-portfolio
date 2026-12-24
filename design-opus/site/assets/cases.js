/* The data of every case: the summary (beats), the filter and the screens. site.js turns it into a page.
   Texts come from design-opus/content/*.md. Values inside the screens are mock data.

   beats   four steps: k label, t line, d seconds, see [screen, link text], frame markup. A frame is written as it ends.
   filter  [legend, { key: label }]
   groups  [[title, [screen, ...]], ...]
   screen  id, t title, s one line, also (extra words for the search), tags (filter keys), why (part of the full case),
           one source: ds (a screen of ds/catalog.js), html, or flow (original screens with places to press),
           try [[key, text, selector]], got (what the visitor just felt), play(el, did) */
window.CASES = {};
{
  const { I, msg, step } = DS, $ = (e, s) => e.querySelector(s), all = (e, s) => [...e.querySelectorAll(s)];
  const time = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const bar = (t, who) => `<div class="ds-bar"><b>${t}</b>${who ? `<span class="who">${who}</span>` : ''}</div>`;
  const field = (id, label, attrs = '') => `<div class="ds-field"><label for="$${id}">${label}</label><input id="$${id}" autocomplete="off" ${attrs}></div>`;
  const opt = (key, icon, t, s, k = '') => `<button type="button" class="ds-option ${k}" data-v="${key}"><i>${I(icon)}</i><b>${t}</b><small>${s}</small>${I('right')}</button>`;
  const facts = o => `<dl class="ds-facts">${Object.entries(o).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const row = (k, i, t, s, a) => `<li class="ds-row ${k}" data-k="${k || 'out'}"><i>${I(i)}</i><b>${t}</b><small>${s}</small><span class="amt">${a}</span></li>`;
  const at = (s, k = '') => `class="a ${k}" style="--at:${s}s"`;
  // Most screens are "press this, the content changes". Each view is a function that writes the pad and wires its buttons.
  const views = (el, map, first) => { const pad = $(el, '.pad'); let off = null; const go = (k, focus = true) => { if (off) off(); off = map[k](pad, go) || null; if (focus) { const h = $(pad, '[tabindex="-1"]'); if (h) h.focus({ preventScroll: true }); } }; go(first, false); return () => { if (off) off(); }; };

  /* ================= EY FABRIC ================= */
  CASES['ey-fabric'] = {
    ds: 'ey', hint: 'contact, quality…',
    beats: [
      { k: 'Problem', d: 3.4, t: 'After a migration, nobody could see where people dropped.', frame: `<div class="stackv"><ol class="path"><li ${at(.2)}>Catalog</li><li ${at(.5)}>Item</li><li ${at(.8)}>Configure</li><li ${at(1.1)}>Checkout</li></ol><p class="say a rise" style="--at:1.7s">300+ items, and no view of where people left.</p></div>` },
      { k: 'Finding', d: 4.2, t: 'The drop was at one field, before checkout.', see: ['replay', 'Watch the stall'], frame: `<div class="cols"><div ${at(.2)}><div class="boxed" data-ds="ey"><b>Configure</b><div class="ds-signal"><i></i>Instance name</div><div class="ds-signal"><i></i>Location</div><div class="ds-signal hot"><i></i>Contact person</div></div></div><div class="stackv"><p class="num a" style="--at:1.2s;font-size:clamp(3rem,2rem + 4vw,5.5rem)">8.2 s</p><p class="say a rise" style="--at:1.8s">stalled on a single field, on average</p></div></div>` },
      { k: 'Fix', d: 4.4, t: 'Keep the form. Answer each doubt where it appears.', see: ['after', 'Try the new form'], frame: `<ul class="lines"><li ${at(.2, 'rise')}>A checklist<span>before the form opens</span></li><li ${at(.8, 'rise')}>A clearer label<span>what role is expected</span></li><li ${at(1.4, 'rise')}>A hint in place<span>what account to search for</span></li><li ${at(2, 'rise')}>Progress<span>always visible</span></li></ul>` },
      { k: 'Result', d: 2.8, t: 'Far fewer people left at that step.', frame: `<div class="stackv" style="gap:1.5rem"><ol class="path"><li ${at(.1)}>Catalog</li><li ${at(.3)}>Item</li><li class="hot a" style="--at:.5s">Configure</li><li ${at(.9)}>Checkout</li></ol><p class="say">The exit rate at Configure fell by about 45 points after Workbench v2.</p></div>` }
    ],
    filter: ['Which finding is it about?', { drop: 'The drop at Configure', stall: 'The 8.2 second stall', thin: 'Thin descriptions' }],
    groups: [
      ['Find the drop', [
        { id: 'funnel', t: 'Where people left', s: 'The journey, step by step, until one step explains it.', also: 'pendo funnel analytics checkout billing', tags: 'drop', why: '#how',
          html: `${bar('Catalog journey')}<div class="pad"><p class="ds-sub">Which step would you fix first?</p><div class="ds-options" data-steps><button type="button" class="ds-signal" data-v="Catalog"><i></i>Catalog</button><button type="button" class="ds-signal" data-v="Item"><i></i>Item page</button><button type="button" class="ds-signal" data-v="Configure"><i></i>Configure</button><button type="button" class="ds-signal" data-v="Checkout"><i></i>Checkout</button></div><div role="status" data-out></div></div>`,
          try: [['guess', 'Guess the step that failed', '[data-steps]'], ['find', 'Find it', '[data-steps]']], got: 'Checkout was the obvious suspect. The evidence pointed one step earlier.',
          play(el, did) {
            const T = { Catalog: ['', 'info', 'Not here', 'People find their way in and open items.'], Item: ['warn', 'info', 'A second problem', '73% of the items had thin descriptions, so people could not judge them before they clicked.'], Configure: ['bad', 'alert', 'Here', 'Most of the people who left did it at Configure. Session replay then found the field.'], Checkout: ['', 'info', 'Not here', 'The drop comes earlier. Most of those people never reach checkout.'] };
            all(el, '[data-steps] button').forEach(b => { b.style.cssText = 'width:100%;cursor:pointer;text-align:left'; b.onclick = () => { all(el, '[data-steps] button').forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.toggle('hot', x === b && b.dataset.v === 'Configure'); }); $(el, '[data-out]').innerHTML = msg(...T[b.dataset.v]); did('guess'); if (b.dataset.v === 'Configure') did('find'); }; });
          } },
        { id: 'replay', t: 'Session replay', s: 'Eight seconds in front of one empty field.', also: 'pendo stall contact person abandoned', tags: 'drop stall', why: '#drop',
          html: `${bar('Session replay', 'Anonymized')}<div class="pad"><div class="split"><div class="boxed"><b>Workbench, Configure</b><div class="ds-signal"><i></i>Instance name<b>Done</b></div><div class="ds-signal"><i></i>Location<b>Done</b></div><div class="ds-signal" data-field><i></i>Contact person<b data-f>Empty</b></div></div><div class="ds-stack"><p class="clock" data-clock>0.0 s</p><p class="ds-sub" role="status">Press play and wait with this person.</p><div class="play"><button type="button" class="ds-btn" data-play>Play</button><progress max="82" value="0" aria-label="Time on the field"></progress></div></div></div></div>`,
          try: [['play', 'Play the session', '[data-play]'], ['end', 'Wait until it ends', '[data-clock]']], got: 'It feels long because it is. That was the average time people stalled on this one field.',
          play(el, did) {
            let t = 0, timer = 0; const go = $(el, '[data-play]'), say = $(el, '[role=status]');
            go.onclick = () => { clearInterval(timer); t = 0; go.disabled = true; did('play'); say.textContent = 'On the field. Nothing says who this person should be.';
              timer = setInterval(() => { t++; $(el, '[data-clock]').textContent = (t / 10).toFixed(1) + ' s'; $(el, 'progress').value = t; if (t < 82) return; clearInterval(timer); $(el, '[data-field]').classList.add('hot'); $(el, '[data-f]').textContent = 'Session ends'; say.textContent = 'Session abandoned.'; go.disabled = false; go.textContent = 'Play again'; did('end'); }, 100); };
            return () => clearInterval(timer);
          } }]],
      ['Request an item', [
        { id: 'before', t: 'The form as it was', s: 'A people picker that explains nothing.', also: 'workbench configure legacy instruction', tags: 'drop stall', why: '#drop',
          html: `${bar('Workbench', 'Step 2 of 3')}<div class="pad"><div class="ds-form">${field('a', 'Instance name', 'value="xdatest-01"')}${field('b', 'Location', 'value="East US 2"')}</div><div class="ds-field" data-who><label for="$c">Contact person</label><input id="$c" autocomplete="off" placeholder="Search by name or email"></div><p class="ds-sub"><b>Important instruction.</b> Please ensure all details are reviewed before submission.</p><p role="status" class="ds-sub"></p><div class="ds-foot"><button type="button" class="ds-btn" data-next>Continue</button></div></div>`,
          try: [['type', 'Fill in the contact person', '[data-who]'], ['next', 'Continue', '[data-next]']], got: 'Your team lead, IT, yourself? The form never says. Most people who left did it here.',
          play(el, did) { const f = $(el, '[data-who] input'), say = $(el, '[role=status]'); f.oninput = () => { say.textContent = f.value ? 'No results.' : ''; if (f.value) did('type'); }; $(el, '[data-next]').onclick = () => { f.setAttribute('aria-invalid', 'true'); say.textContent = 'Contact person is required.'; did('next'); }; } },
        { id: 'ready', t: 'Before you request', s: 'The form opens when what it will ask for is ready.', also: 'checklist cost center chargeback prepare', tags: 'drop', why: '#d1', ds: 'ey', narrow: true,
          try: [['check', 'Tick what you have ready', '.ds-check'], ['go', 'Open the form', '.pad>.ds-btn']], got: 'Nothing in the form is a surprise, because you just read what it will ask for.',
          play(el, did) { const i = () => { if ($(el, '.ds-check :checked')) did('check'); }, c = e => { if (e.target.closest('.pad>.ds-btn.wide')) did('go'); }; el.addEventListener('input', i); el.addEventListener('click', c, true); return () => { el.removeEventListener('input', i); el.removeEventListener('click', c, true); }; } },
        { id: 'after', t: 'The form, explained', s: 'Same fields. Each one says what it needs.', also: 'workbench v2 hint label progress alias email', tags: 'drop stall', why: '#d2',
          html: `${bar('Workbench v2', 'Step 2 of 3')}<div class="pad"><div class="ds-prog"><span><b>Configure</b><span data-p>Step 2 of 3</span></span><progress max="3" value="1" aria-label="Progress"></progress></div><div class="ds-form">${field('a', 'Instance name', 'value="xdatest-01"')}${field('b', 'Location', 'value="East US 2"')}</div><div class="ds-field ds-search" data-who><label for="$c">Contact person</label><input id="$c" type="search" autocomplete="off" placeholder="Try “ana”" aria-describedby="$h"><span data-i="search"></span></div><p class="ds-sub" id="$h">Someone with an active EY Fabric account. Search by email or alias.</p><div class="ds-list" data-people hidden><button type="button"><span>Ana Torres<small>Active account</small></span></button></div><fieldset class="ds-seg" data-admin><legend style="padding:0 0 .375rem">Add admin users</legend><label><input type="radio" name="$r" value="y">Yes</label><label><input type="radio" name="$r" value="n">No</label></fieldset><p role="status" class="ds-sub"></p></div>`,
          try: [['who', 'Find a contact person', '[data-who]'], ['pick', 'Pick Ana Torres', '[data-people]'], ['admin', 'Answer the last question', '[data-admin]']], got: 'Same form, same fields. This time it told you who to look for.',
          play(el, did) {
            const f = $(el, '[data-who] input'), ppl = $(el, '[data-people]'), bar = $(el, 'progress'), say = $(el, '[role=status]'); let who = 0, ad = 0; const paint = () => { bar.value = 1 + (who + ad) / 2; say.textContent = who && ad ? 'Everything is filled in. Step 3 is the confirmation.' : ''; };
            f.oninput = () => { const v = f.value.trim().toLowerCase(); ppl.hidden = !v || !'ana torres'.includes(v); who = 0; paint(); if (!ppl.hidden) did('who'); };
            $(ppl, 'button').onclick = () => { f.value = 'Ana Torres'; ppl.hidden = true; who = 1; paint(); f.focus({ preventScroll: true }); did('pick'); };
            $(el, '[data-admin]').onchange = () => { ad = 1; paint(); did('admin'); };
          } }]],
      ['Publish an item', [
        { id: 'thin', t: 'Publishing as it was', s: 'One line, an empty guide, and no sign that anything is missing.', also: 'publisher add service draft low quality', tags: 'thin', why: '#thin',
          html: `${bar('Add service', 'Publisher')}<div class="pad">${field('a', 'Service title', 'value="Azure Storage"')}<div class="ds-field" data-d><label for="$b">Description</label><textarea id="$b" placeholder="Describe the service"></textarea></div><div class="ds-field"><label for="$c">Configuration guide</label><textarea id="$c"></textarea></div><div role="status" data-out></div><div class="ds-foot"><button type="button" class="ds-btn" data-send>Publish</button></div></div>`,
          try: [['type', 'Write a short description', '[data-d]'], ['send', 'Publish it', '[data-send]']], got: 'It let you. 73% of the items in the catalog had thin or missing descriptions.',
          play(el, did) { $(el, '[data-d] textarea').oninput = () => did('type'); $(el, '[data-send]').onclick = () => { $(el, '[data-out]').innerHTML = msg('', 'check', 'Published', 'The guide is empty. Nobody told the publisher.'); did('send'); }; } },
        { id: 'guided', t: 'Publishing with help', s: 'A title format, a draft to edit, and a meter that answers.', also: 'publisher v2 ai description quality meter guide template', tags: 'thin', why: '#d3',
          html: `${bar('Add service', 'Publisher v2')}<div class="pad"><div class="ds-prog"><span><b>Quality</b><span data-q role="status">Low</span></span><progress max="3" value="0" aria-label="Quality"></progress></div><div class="ds-field" data-t><label for="$a">Service title</label><input id="$a" autocomplete="off" value="Azure Storage"><span class="help">Format: service, then the team or platform it is for.</span></div><div class="ds-line" data-t2><button type="button" class="ds-btn second" data-title>Use the format</button></div><div class="ds-field"><label for="$b">Description</label><textarea id="$b"></textarea></div><div><button type="button" class="ds-btn second" data-draft>Write a first draft</button></div><div class="ds-field"><label for="$c">Configuration guide</label><textarea id="$c"></textarea></div><div><button type="button" class="ds-btn second" data-guide>Start from the template</button></div></div>`,
          try: [['title', 'Fix the title', '[data-title]'], ['draft', 'Ask for a draft', '[data-draft]'], ['guide', 'Use the template', '[data-guide]']], got: 'You edited instead of starting from zero, and the meter told you when it was done.',
          play(el, did) {
            const a = $(el, '[data-t] input'), [b, c] = all(el, 'textarea'), paint = () => { const n = (a.value.length > 16) + (b.value.length > 40) + (c.value.length > 40); $(el, 'progress').value = n; $(el, '[data-q]').textContent = ['Low', 'Getting there', 'Good', 'High'][n]; };
            const put = (f, v, k) => { f.value = v; paint(); did(k); };
            $(el, '[data-title]').onclick = () => put(a, 'Azure Storage — EY Fabric', 'title');
            $(el, '[data-draft]').onclick = () => put(b, 'Scalable blob storage for EY Fabric workspaces. Supports hot and cool tiers. Typical use: data lake staging, backup, artifact storage.', 'draft');
            $(el, '[data-guide]').onclick = () => put(c, '1. Choose tier. 2. Set replication. 3. Assign the workspace.', 'guide');
            el.oninput = paint; return () => { el.oninput = null; };
          } }]],
      ['Decide what goes first', [
        { id: 'backlog', t: 'The ranked backlog', s: 'Three pieces of work, each with its evidence.', also: 'priority p0 p1 accessibility tickets', tags: 'drop thin', why: '#how',
          html: `${bar('Backlog')}<div class="pad"><div class="ds-list" data-one data-b><button type="button" data-v="0"><b>Checklist before the form</b><span class="ds-tag bad">P0</span></button><button type="button" data-v="1"><b>Help for publishers</b><span class="ds-tag bad">P0</span></button><button type="button" data-v="2"><b>Accessibility</b><span class="ds-tag warn">P1</span></button></div><div role="status" data-out><p class="ds-sub">Open one to see why it is there.</p></div></div>`,
          try: [['a', 'Open the first one', '[data-v="0"]'], ['b', 'Open the second one', '[data-v="1"]']], got: 'Nothing is on the list because someone liked it. Each item answers a finding.',
          play(el, did) { const T = [['The drop at Configure', 'Required items are confirmed before the form opens, so no field is a surprise.'], ['73% thin descriptions', 'Most publishers sent a one-line description in 3.2 minutes, with an empty guide.'], ['Accessibility', 'Ranked after the two blockers.']]; all(el, '[data-b] button').forEach(b => { b.onclick = () => { const v = +b.dataset.v; $(el, '[data-out]').innerHTML = msg('', 'info', ...T[v]); did('ab'[v]); }; }); } }]]
    ]
  };

  /* ================= BLOCKCHAIN 3D ================= */
  const ph = (n, s) => `<img ${at(s, 'phone')} src="../assets/img/bc-${n}.webp" width="375" height="812" alt="">`;
  CASES.blockchain = {
    ds: 'blockchains', hint: 'pin, feed…',
    beats: [
      { k: 'Problem', d: 3.4, t: 'A pin on a flat map does not feel like a place you made.', frame: `<div class="cols">${ph('map', .2)}<p class="say a rise" style="--at:1s">Owners could place a pin. Visitors never met what was inside.</p></div>` },
      { k: 'Idea', d: 3.8, t: 'Visit a 3D space, open the map inside it, leave a story there.', see: ['space', 'Enter the space'], frame: `<div class="trio">${ph('space', .2)}${ph('spot', 1)}${ph('feed', 1.8)}</div>` },
      { k: 'Design', d: 4.4, t: 'One loop: place it, fill it, let someone find it.', see: ['plant', 'Plant a place'], frame: `<ul class="lines"><li ${at(.2, 'rise')}>Place<span>hold the street, confirm the address</span></li><li ${at(1, 'rise')}>Media<span>attach photos and video to that spot</span></li><li ${at(1.8, 'rise')}>Visitor<span>find the pin and watch it there</span></li></ul>` },
      { k: 'Where it got', d: 2.8, t: 'A working prototype. It never shipped.', frame: `<div class="stackv"><ol class="path"><li>Figma</li><li>Spline</li><li>Unity</li></ol><p class="say">From screens, to a 3D city, to a prototype that ran. It never shipped to production.</p></div>` }
    ],
    filter: ['Which rule does it follow?', { terrain: 'Type over terrain', drawer: 'The drawer owns the bottom', loop: 'One continuous loop' }],
    groups: [
      ['The owner enters', [
        { id: 'space', t: 'A room with a map in it', s: 'The map is an object on a table, not a tab.', also: 'space 3d object edit sections scene', tags: 'terrain', why: '#spatial',
          flow: [{ img: 'bc-space', alt: 'A 3D room. On a desk there is a tilted map with red pins. A bar at the bottom has Profile, Chat, Discover and More.', hot: [[80, 78, 16, 9, 'Edit the space', 'edit', 1]] }, { img: 'bc-sections', alt: 'Edit mode. The map on the desk is outlined and split into numbered sections.', hot: [[6, 67, 13, 8, 'Choose section 1, the map', 'pick', 2]] }, { img: 'bc-configure', alt: 'Configure map: name, description, tags and the colour of the signifier.' }],
          try: [['edit', 'Edit the space', '.spot'], ['pick', 'Choose the map', '.spot']], got: 'You reached the map through a place, the same way you would in a room.' },
        { id: 'search', t: 'Search on the map', s: 'Results come with their address, over a city that stays in view.', also: 'address city find location', tags: 'terrain', why: '#d1',
          flow: [{ img: 'bc-place', alt: 'Map with a selected park and a dark sheet at the bottom with its name, its address and the button Add Point of Interest.', hot: [[4, 13, 92, 9, 'Search', 'open', 1]] }, { img: 'bc-search', alt: 'Search for City with five suggestions, each with its address.', hot: [[84, 13, 12, 9, 'Clear the search', 'clear', 2]] }, { img: 'bc-place', alt: 'Back on the map, with the same park selected.' }],
          try: [['open', 'Press the search field', '.spot'], ['clear', 'Clear it', '.spot']], got: 'The place you had selected is still there. Searching did not cost you your spot.' }]],
      ['The owner makes a place', [
        { id: 'plant', t: 'Plant a place', s: 'Hold a spot, confirm the address, name it.', also: 'long press hold point of interest poi create address form', tags: 'loop drawer', why: '#d3',
          flow: [{ img: 'bc-spot', alt: 'Dark tilted map with a glowing spot on the street.', hot: [[41, 32, 22, 11, 'Hold this spot for one second', 'hold', 1, true]] }, { img: 'bc-spot', alt: 'The sheet shows the address, Grammy Museum L.A. Live, and the button Add Point of Interest.', hot: [[8, 88, 84, 7, 'Add point of interest', 'add', 2]] }, { img: 'bc-form', alt: 'Set point of interest: pin, name, description and tags.', hot: [[6, 88, 88, 7, 'Create point of interest', 'make', 3]] }, { img: 'bc-map', alt: 'The map with the new pin, Workout Circuit 1: Yoga.' }],
          try: [['hold', 'Hold the spot for one second', '.spot'], ['add', 'Add it', '.spot'], ['make', 'Create it', '.spot']], got: 'A hold is slower than a tap on purpose. Nobody plants a place by accident.' },
        { id: 'pin', t: 'Choose the pin', s: 'An icon and a colour, with the result in view.', also: 'icon color signifier customize', tags: 'drawer', why: '#d2',
          flow: [{ img: 'bc-form', alt: 'Set point of interest, with Edit pin at the top.', hot: [[36, 14, 28, 17, 'Edit pin', 'edit', 1]] }, { img: 'bc-pin', alt: 'Set map pin: icon, image or 3D asset. Icon is chosen.', hot: [[6, 88, 88, 7, 'Continue', 'go', 2]] }, { img: 'bc-pin-icon', alt: 'A grid of icons, and a drawer to pick the colour of the pin.', hot: [[52, 90, 44, 6, 'Pick colour', 'color', 3]] }, { img: 'bc-form', alt: 'Back to the point of interest.' }],
          try: [['edit', 'Edit the pin', '.spot'], ['go', 'Continue with an icon', '.spot'], ['color', 'Pick the colour', '.spot']], got: 'The drawer covered the tab bar, so nothing underneath could take the next tap.' },
        { id: 'object', t: 'A building as a pin', s: 'Pick a 3D object from the library and go back to the city.', also: '3d asset shapes architecture library', tags: 'terrain loop', why: '#d1',
          flow: [{ img: 'bc-pin', alt: 'Set map pin: icon, image or 3D asset.', hot: [[6, 45, 70, 9, '3D asset', 'asset', 1]] }, { img: 'bc-pin-3d', alt: 'Library of 3D objects: shapes, architecture and interior design. A blue building is selected.', hot: [[6, 88, 88, 7, 'Continue', 'go', 2]] }, { img: 'bc-updated', alt: 'The pin on a grey 3D city, with a message that says the place was updated.' }],
          try: [['asset', 'Choose 3D asset', '.spot'], ['go', 'Continue', '.spot']], got: 'The city stays quiet and gray, so what you placed is what people see.' },
        { id: 'photo', t: 'A photo as a pin', s: 'The picture of the place becomes its marker.', also: 'image picture upload', tags: 'loop', why: '#d3',
          flow: [{ img: 'bc-pin', alt: 'Set map pin: icon, image or 3D asset.', hot: [[6, 35, 70, 9, 'Image', 'image', 1]] }, { img: 'bc-pin-image', alt: 'A photo of a red gramophone, with the option Use as pin image turned on.', hot: [[6, 88, 88, 7, 'Continue', 'go', 2]] }, { img: 'bc-form', alt: 'Back to the point of interest.' }],
          try: [['image', 'Choose image', '.spot'], ['go', 'Continue', '.spot']], got: 'Visitors recognize the place before they read its name.' },
        { id: 'add', t: 'Add content', s: 'Pick a source, pick the files, and it is live.', also: 'media upload gallery photos video link capture', tags: 'drawer loop', why: '#d2', ds: 'blockchains', narrow: true,
          try: [['source', 'Choose a source', '.ds-options'], ['pick', 'Pick two photos', '.ds-media'], ['add', 'Add them', '.pad>.ds-btn']], got: 'The colour changed because you did too. You are now looking at it as a visitor.',
          play(el, did) { const c = e => { if (e.target.closest('.ds-option')) did('source'); if (e.target.closest('.pad>.ds-btn.wide')) did('add'); }, i = () => { if (all(el, '.ds-media :checked').length > 1) did('pick'); }; el.addEventListener('click', c, true); el.addEventListener('input', i); return () => { el.removeEventListener('click', c, true); el.removeEventListener('input', i); }; } },
        { id: 'list', t: 'All my places', s: 'Ten places in a list, each one tap from the map.', also: 'points of interest order meg', tags: 'drawer', why: '#d2',
          flow: [{ img: 'bc-list', alt: 'Points of interest, ten in a list with a handle to change the order.', hot: [[6, 45, 86, 6.5, 'Meg’s Favorite Museum', 'pick', 1]] }, { img: 'bc-updated', alt: 'The museum on the 3D map.', hot: [[78, 89, 14, 9, 'Close the message', 'close', 2]] }, { img: 'bc-map', alt: 'The map with two places.' }],
          try: [['pick', 'Open the museum', '.spot'], ['close', 'Close the message', '.spot']], got: 'The list and the map are the same thing seen twice, so neither one is a dead end.' }]],
      ['The visitor arrives', [
        { id: 'visit', t: 'Find a place', s: 'Press a pin and what the owner left is there.', also: 'visitor feed post yoga discover', tags: 'loop terrain', why: '#d3',
          flow: [{ img: 'bc-map', alt: 'Map by the sea with two red pins.', hot: [[34, 43, 32, 15, 'Workout Circuit 1: Yoga', 'pin', 1]] }, { img: 'bc-feed', alt: 'The place opens over the map, with a grid of photos and videos.', hot: [[0, 85, 33, 12, 'Open the post Enjoy Nature', 'post', 2]] }, { img: 'bc-post', alt: 'A post inside a place: Enjoy Nature and connect with Life.' }],
          try: [['pin', 'Press a pin', '.spot'], ['post', 'Open a post', '.spot']], got: 'You never left the map. That was the break the project set out to close.' }]]
    ]
  };

  /* ================= CUSTOMS ================= */
  const pass = (tag, k) => `<article class="ds-pass"><header><span>BP SV-240821-0068</span><span class="ds-tag ${k}" data-tag>${tag}</span></header><h4 class="ds-title">Definitive import</h4><div class="ds-bars" role="img" aria-label="Barcode"></div>${facts({ Vehicle: 'Mazda CX-5', Plate: 'P 985-722', Office: 'San Bartolo' })}</article>`;
  CASES.customs = {
    ds: 'customs', hint: 'pass, broker…',
    beats: [
      { k: 'Problem', d: 3.6, t: 'The papers were at the booth. The screens were in the office.', frame: `<div class="stackv"><div class="piles"><div class="win a" style="--n:0;--at:.2s"><b>Stamp</b><p>At the booth</p></div><div class="win a" style="--n:1;--at:.8s"><b>Signed form</b><p>In a folder</p></div><div class="win a" style="--n:2;--at:1.4s"><b>Office screen</b><p>Status unknown</p></div></div></div>` },
      { k: 'Finding', d: 4, t: 'Four people work on the same operation, and each needs a different view.', see: ['file', 'See the broker’s view'], frame: `<ul class="lines"><li ${at(.2, 'rise')}>Importer<span>starts the request</span></li><li ${at(.8, 'rise')}>Customs broker<span>builds a correct file</span></li><li ${at(1.4, 'rise')}>Driver<span>proves entry</span></li><li ${at(2, 'rise')}>Customs control<span>decides</span></li></ul>` },
      { k: 'Fix', d: 4.2, t: 'One record travels from the file to the gate.', see: ['incident', 'See both sides'], frame: `<div class="cols"><div ${at(.2)}><div class="boxed" data-ds="customs"><b>Driver</b><div class="ds-bars"></div><div><span class="ds-tag bad">Rejected</span></div></div></div><div ${at(1)}><div class="boxed" data-ds="customs"><b>Officer</b><div class="ds-bars"></div><div><span class="ds-tag bad">Rejected</span></div></div></div><p class="say a rise" style="--at:1.9s;grid-column:1/-1">Both screens say the same, and why.</p></div>` },
      { k: 'Result', d: 2.8, t: 'More than fifty analog processes moved to digital flows.', frame: `<div class="stackv" style="gap:1.5rem"><ol class="path"><li ${at(.1)}>Importer</li><li ${at(.3)}>Broker</li><li ${at(.5)}>Driver</li><li ${at(.7)}>Control</li><li class="hot a" style="--at:1.1s">One record</li></ol><p class="say">50+ analog processes, now digital, on one record that goes from the file to the gate.</p></div>` }
    ],
    filter: ['Whose screen is it?', { importer: 'Importer', broker: 'Customs broker', driver: 'Driver', control: 'Customs control' }],
    groups: [
      ['Before the road', [
        { id: 'request', t: 'Start a request', s: 'The importer gives the vehicle and the commercial data once.', also: 'procedure vehicle import new', tags: 'importer', why: '#d1',
          html: `${bar('New request', 'Importer')}<div class="pad"><fieldset class="ds-choice" data-kind><legend>What are you bringing in?</legend><label><input type="radio" name="$r" value="Used-vehicle import"><b>Used vehicle</b><small>It asks for the plate and the transport document</small></label><label><input type="radio" name="$r" value="Temporary import"><b>Temporary import</b><small>It asks for a return date</small></label></fieldset><div class="ds-form" data-f><div class="ds-field"><label for="$a">Plate</label><input id="$a" autocomplete="off" placeholder="P 985-722"></div></div><div role="status" data-out></div><button type="button" class="ds-btn wide" disabled data-send>Send to the broker</button></div>`,
          try: [['kind', 'Choose a procedure', '[data-kind]'], ['plate', 'Type the plate', '[data-f]'], ['send', 'Send it to the broker', '[data-send]']], got: 'You typed the plate once. From here on, nobody types it again.',
          play(el, did) { const go = $(el, '[data-send]'), f = $(el, '[data-f] input'), k = () => $(el, ':checked'), paint = () => { go.disabled = !(k() && f.value.trim()); }; $(el, '[data-kind]').onchange = () => { paint(); did('kind'); }; f.oninput = () => { paint(); if (f.value.trim().length > 2) did('plate'); }; go.onclick = () => { $(el, '[data-out]').innerHTML = msg('ok', 'check', 'Sent to the broker', `${k().value}, plate ${f.value.trim().replace(/[<>&"]/g, '')}. The broker opens it already filled in.`); go.disabled = true; did('send'); }; } },
        { id: 'file', t: 'Build the file', s: 'The broker checks a record that is already half done.', also: 'document transport review generate form stepper', tags: 'broker', why: '#d1',
          html: `${bar('File', 'Customs broker')}<div class="pad"></div>`,
          try: [['data', 'Complete the missing field', '.ds-field[data-m]'], ['review', 'Review it', '[data-go]'], ['make', 'Generate the document', '[data-go]']], got: 'The mistake would have shown up here, at a desk, and not in front of a line of trucks.',
          play(el, did) {
            const st = n => `<ol class="ds-steps">${step(1, 'Data', n > 1 ? 'done' : 'now')}${step(2, 'Review', n > 2 ? 'done' : n === 2 ? 'now' : '')}${step(3, 'Done', n === 3 ? 'now' : '')}</ol>`; let doc = '';
            return views(el, {
              data(p, go) { p.innerHTML = `${st(1)}${facts({ Procedure: 'Used-vehicle import', Vehicle: 'Mazda CX-5', Plate: 'P 985-722' })}<p class="ds-sub">From the importer’s request.</p><div class="ds-field" data-m><label for="tdoc">Transport document (required)</label><input id="tdoc" autocomplete="off" placeholder="Type any number"></div><button type="button" class="ds-btn wide" data-go disabled>Review</button>`; const f = $(p, 'input'), b = $(p, '[data-go]'); f.oninput = () => { b.disabled = !f.value.trim(); if (f.value.trim()) did('data'); }; b.onclick = () => { doc = f.value.trim().replace(/[<>&"]/g, ''); go('review'); did('review'); }; },
              review(p, go) { p.innerHTML = `${st(2)}<h4 class="ds-title" tabindex="-1">Check before you generate</h4>${facts({ Procedure: 'Used-vehicle import', Plate: 'P 985-722', 'Transport document': doc, Office: 'San Bartolo' })}<div class="ds-foot"><button type="button" class="ds-btn second" data-back>Back</button><button type="button" class="ds-btn" data-go>Generate document</button></div>`; $(p, '[data-back]').onclick = () => go('data'); $(p, '[data-go]').onclick = () => { go('end'); did('make'); }; },
              end(p) { p.innerHTML = `${st(3)}<div class="ds-result"><i>${I('check')}</i><h4 class="ds-title" tabindex="-1">Document created</h4><p>DOC-715912. The same number continues to the gate.</p></div>`; }
            }, 'data');
          } },
        { id: 'office', t: 'All the files', s: 'Three states, and the one that needs work comes with its reason.', also: 'table approved observed review dashboard list', tags: 'broker control', why: '#d2',
          html: `${bar('Files', 'San Bartolo')}<div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Show</legend><label><input type="radio" name="$f" value="" checked>All</label><label><input type="radio" name="$f" value="Approved">Approved</label><label><input type="radio" name="$f" value="In review">In review</label><label><input type="radio" name="$f" value="Observed">Observed</label></fieldset><div class="ds-tablebox"><table class="ds-table"><thead><tr><th scope="col">Document</th><th scope="col">Status</th><th scope="col"><span class="ds-sr">Action</span></th></tr></thead><tbody>${[['715912', 'Used-vehicle import', 'ok', 'Approved'], ['715913', 'Entry authorization', 'warn', 'In review'], ['715914', 'Temporary import', 'bad', 'Observed']].map(r => `<tr data-s="${r[3]}"><td data-l="Document"><span><b>DOC-${r[0]}</b><small>${r[1]}</small></span></td><td data-l="Status"><span class="ds-tag ${r[2]}">${r[3]}</span></td><td><button type="button" class="ds-btn quiet" data-o="${r[3]}" aria-label="Open DOC-${r[0]}">Open</button></td></tr>`).join('')}</tbody></table></div><div role="status" data-out></div></div>`,
          try: [['obs', 'Show only observed', '.ds-seg'], ['open', 'Open it', '[data-s="Observed"] button']], got: 'A state is useful when it says what to do next. This one did.',
          play(el, did) { const T = { Approved: ['ok', 'check', 'Approved', 'Ready for the gate. The driver already has the pass.'], 'In review': ['warn', 'info', 'In review', 'Nothing to do for now. Customs is checking it.'], Observed: ['bad', 'alert', 'Observed', 'The transport document does not match the plate. Correct it and send it again.'] }; $(el, '.ds-seg').onchange = e => { all(el, 'tbody tr').forEach(r => { r.hidden = e.target.value && r.dataset.s !== e.target.value; }); $(el, '[data-out]').innerHTML = ''; if (e.target.value === 'Observed') did('obs'); }; all(el, '[data-o]').forEach(b => { b.onclick = () => { $(el, '[data-out]').innerHTML = msg(...T[b.dataset.o]); if (b.dataset.o === 'Observed') did('open'); }; }); } }]],
      ['At the gate', [
        { id: 'pass', t: 'The driver’s pass', s: 'The whole file, reduced to what a driver has to show.', also: 'boarding pass phone barcode', tags: 'driver', why: '#d1', narrow: true,
          html: `${bar('My pass', 'Driver')}<div class="pad">${pass('Enabled', 'ok')}<div role="status" data-out>${msg('', 'info', 'Ready to travel', 'Show this pass at the San Bartolo gate.')}</div><button type="button" class="ds-btn wide" data-show>I am at the gate</button></div>`,
          try: [['show', 'Say you are at the gate', '[data-show]'], ['done', 'Present the pass', '[data-show]']], got: 'No folder and no phone call. The pass carries the file.',
          play(el, did) { let n = 0; const b = $(el, '[data-show]'), t = $(el, '[data-tag]'), o = $(el, '[data-out]'); b.onclick = () => { if (!n++) { o.innerHTML = msg('', 'info', 'Hold the phone to the reader', 'The officer sees the same number on their screen.'); b.textContent = 'Present the pass'; did('show'); } else { t.className = 'ds-tag info'; t.textContent = 'Presented'; o.innerHTML = msg('ok', 'check', 'Presented', 'Wait for the officer’s answer here.'); b.disabled = true; did('done'); } }; } },
        { id: 'gate', t: 'The officer’s reader', s: 'The first scan fails on purpose. The screen says why.', also: 'scan reject retry release booth tablet', tags: 'control', why: '#d2', ds: 'customs', narrow: true,
          try: [['scan', 'Scan the pass', '.pad>.ds-btn'], ['retry', 'Scan it again', '.pad>.ds-btn:not(:disabled)'], ['free', 'Release the vehicle', '.pad>.ds-btn:not(:disabled)']], got: 'A rejected scan was not a dead end. It told you what was wrong and what came next.',
          play(el, did) { const c = e => { const b = e.target.closest('.pad>.ds-btn'); if (b) did({ 'Scan pass': 'scan', 'Retry scan': 'retry', 'Release vehicle': 'free' }[b.textContent]); }; el.addEventListener('click', c, true); return () => el.removeEventListener('click', c, true); } },
        { id: 'incident', t: 'An incident, seen twice', s: 'Driver and officer read the same answer at the same time.', also: 'blocked rejected two devices both screens', tags: 'driver control', why: '#d2',
          html: `${bar('Gate, San Bartolo')}<div class="pad"><div class="split"><div class="boxed"><b>Officer’s tablet</b><div data-a></div></div><div class="boxed"><b>Driver’s phone</b><div data-b></div></div></div><button type="button" class="ds-btn wide" data-go>Scan pass</button></div>`,
          try: [['scan', 'Scan the pass', '[data-go]'], ['fix', 'Correct the document', '[data-go]'], ['again', 'Scan again', '[data-go]']], got: 'Nobody had to explain anything through a window. Both read the same thing.',
          play(el, did) {
            const V = [['', 'info', 'Awaiting scan', 'Point the reader at the pass.', 'Pass presented', 'Wait for the officer.', 'Scan pass', 'scan'], ['bad', 'alert', 'Entry blocked', 'Open incident on the transport document.', 'Entry blocked', 'Your broker has to correct the transport document. Keep your place.', 'Broker corrects the document', 'fix'], ['warn', 'info', 'Document corrected', 'Scan the pass again.', 'Document corrected', 'Present the pass again.', 'Scan again', 'again'], ['ok', 'check', 'Second scan approved', 'The vehicle may proceed.', 'You can go', 'Move to the next area.', '']]; let n = 0; const b = $(el, '[data-go]');
            all(el, '[data-a],[data-b]').forEach(x => x.setAttribute('role', 'status'));
            const paint = () => { const v = V[n]; $(el, '[data-a]').innerHTML = msg(v[0], v[1], v[2], v[3]); $(el, '[data-b]').innerHTML = msg(v[0], v[1], v[4], v[5]); b.textContent = v[6] || 'Vehicle released'; b.disabled = !v[6]; };
            b.onclick = () => { const k = V[n][7]; n++; paint(); did(k); }; paint();
          } }]],
      ['After the gate', [
        { id: 'log', t: 'What the next shift reads', s: 'Every scan, block and release, in plain words.', also: 'history evidence record events time', tags: 'control', why: '#d3',
          html: `${bar('BP SV-240821-0068', 'Released')}<div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Show</legend><label><input type="radio" name="$f" value="" checked>Everything</label><label><input type="radio" name="$f" value="x">Only incidents</label></fieldset><ol class="ds-log"><li>Vehicle released<time>09:48</time></li><li>Second scan approved<time>09:47</time></li><li data-x>Transport document corrected by the broker<time>09:46</time></li><li data-x>Entry blocked, transport document<time>09:43</time></li><li>Driver presented the pass<time>09:42</time></li></ol><div class="ds-field" data-n><label for="$a">Note for the next shift</label><textarea id="$a" placeholder="Optional"></textarea></div><p class="ds-sub" role="status"></p></div>`,
          try: [['x', 'Show only incidents', '.ds-seg'], ['n', 'Leave a note', '[data-n]']], got: 'You can tell what happened without having been there.',
          play(el, did) { $(el, '.ds-seg').onchange = e => { all(el, '.ds-log li').forEach(l => { l.hidden = e.target.value && !('x' in l.dataset); }); if (e.target.value) did('x'); }; $(el, 'textarea').oninput = e => { $(el, '[role=status]').textContent = e.target.value ? 'Saved with this vehicle.' : ''; if (e.target.value) did('n'); }; } }]]
    ]
  };

  /* ================= CHEK ================= */
  const card = `<div class="ds-paycard" data-card><div class="ds-pc-top"><b>cheK</b></div><span class="ds-pc-chip" aria-hidden="true"></span><span class="ds-pc-num" data-num>•••• •••• •••• 4821</span><div class="ds-pc-foot"><span><small>Card holder</small>Federico M.</span><span><small>Expires</small>12/28</span></div></div>`;
  CASES.chek = {
    ds: 'chek', hint: 'pay, block…',
    beats: [
      { k: 'Problem', d: 3.4, t: 'People were leaving before they had their card.', frame: `<div class="cols"><div ${at(.2)}><div data-ds="chek" style="background:none">${card}</div></div><p class="say a rise" style="--at:1.1s">A virtual credit card, one step away.</p></div>` },
      { k: 'Finding', d: 4, t: 'Identity verification was where they left.', see: ['outside', 'See that step'], frame: `<div class="stackv"><ol class="path"><li ${at(.2)}>Start</li><li ${at(.6)}>Your data</li><li class="hot a" style="--at:1.2s">Identity</li><li ${at(1.8)}>Card active</li></ol><p class="say a rise" style="--at:2.2s">Funnel and usability tests pointed at the same step.</p></div>` },
      { k: 'Fix', d: 4.4, t: 'The check stays inside the app, and the system repeats.', see: ['inside', 'Activate the card'], frame: `<ul class="lines"><li ${at(.2, 'rise')}>The screen<span>identity check without leaving</span></li><li ${at(1, 'rise')}>The system<span>tokens and components, 10+ features</span></li><li ${at(1.8, 'rise')}>The measure<span>11 events tagged before launch</span></li></ul>` },
      { k: 'Result', d: 2.8, t: 'More people finished onboarding.', frame: `<div class="stackv" style="gap:1.5rem"><ol class="path"><li ${at(.1)}>Start</li><li ${at(.3)}>Your data</li><li ${at(.5)}>Identity, inside the app</li><li class="hot a" style="--at:.9s">Card active</li></ol><p class="say">Onboarding rate up 15%, on a path that never leaves the wallet.</p></div>` }
    ],
    filter: ['Which doubt does it answer?', { identity: 'Do I have to leave the app?', cost: 'What will it cost me?', safe: 'Is my card safe?' }],
    groups: [
      ['Get the card', [
        { id: 'outside', t: 'The check, outside', s: 'The step where people left: another window, another look.', also: 'webview browser identity before external', tags: 'identity', why: '#cliff', narrow: true,
          html: `${bar('Activate your card')}<div class="pad"></div>`,
          try: [['go', 'Verify your identity', '[data-go]'], ['back', 'Go back to Chek', '[data-back]']], got: 'You were in your wallet, and then you were somewhere else. That is where people left.',
          play(el, did) { return views(el, {
            a(p, go) { p.innerHTML = `<h4 class="ds-title" tabindex="-1">One step left</h4><p class="ds-sub">We need to verify who you are.</p><button type="button" class="ds-btn wide" data-go>Verify identity</button>`; $(p, '[data-go]').onclick = () => { go('b'); did('go'); }; },
            b(p, go) { p.innerHTML = `<div class="boxed webview"><b>External page</b><h4 class="ds-title" tabindex="-1">Identity verification</h4><div class="ds-field"><label for="wv1">National ID</label><input id="wv1" autocomplete="off"></div><div class="ds-field"><label for="wv2">Serial number</label><input id="wv2" autocomplete="off"></div><button type="button" class="ds-btn second">Submit</button></div><button type="button" class="ds-btn quiet wide" data-back>Close and go back to Chek</button>`; $(p, '.second').onclick = () => $(p, 'input').focus(); $(p, '[data-back]').onclick = () => { go('a'); did('back'); }; }
          }, 'a'); } },
        { id: 'inside', t: 'The check, inside', s: 'It runs in the background and you watch the card arrive.', also: 'activation onboarding silent identity after', tags: 'identity', why: '#d1', narrow: true,
          html: `${bar('Activate your card')}<div class="pad"></div>`,
          try: [['go', 'Activate the card', '[data-go]'], ['wait', 'Wait for the check', '.ds-prog'], ['hub', 'Open your card', '[data-hub]']], got: 'Same check, same app. There was no door to leave through.',
          play(el, did) { return views(el, {
            a(p, go) { p.innerHTML = `<h4 class="ds-title" tabindex="-1">Your card is almost ready</h4><p class="ds-sub">We will verify your identity here. You do not need to leave the app.</p><button type="button" class="ds-btn wide" data-go>Activate card</button>`; $(p, '[data-go]').onclick = () => { go('b'); did('go'); }; },
            b(p, go) { p.innerHTML = `<h4 class="ds-title" tabindex="-1">Verifying it is you</h4><div class="ds-prog"><progress max="3" value="1" aria-label="Activation"></progress><span role="status" data-s>Checking your identity</span></div>`; const t = [setTimeout(() => { $(p, 'progress').value = 2; $(p, '[data-s]').textContent = 'Your card is coming online'; }, 1100), setTimeout(() => { go('c'); did('wait'); }, 2300)]; return () => t.forEach(clearTimeout); },
            c(p, go) { p.innerHTML = `${card}<div>${msg('ok', 'check', 'Card active', 'You can use it now.')}</div><button type="button" class="ds-btn wide" data-hub tabindex="-1">Open my card</button>`; const b = $(p, '[data-hub]'); b.onclick = () => { go('d'); did('hub'); }; setTimeout(() => b.removeAttribute('tabindex')); },
            d(p) { p.innerHTML = `${card}<h4 class="ds-title" tabindex="-1">$2,840 available</h4><p class="ds-sub">Protected</p>`; }
          }, 'a'); } }]],
      ['Use it', [
        { id: 'hub', t: 'The card hub', s: 'Four actions, always with their name.', also: 'home show data pay block more balance', tags: 'safe cost', why: '#d2', narrow: true,
          html: `${bar('My card')}<div class="pad">${card}<div class="ds-acts"><button type="button" class="ds-act" data-a="show" aria-pressed="false"><i>${I('eye')}</i>Show</button><button type="button" class="ds-act" data-a="pay" aria-pressed="false"><i>${I('card')}</i>Pay</button><button type="button" class="ds-act" data-a="block" aria-pressed="false"><i>${I('lock')}</i>Block</button><button type="button" class="ds-act" data-a="more" aria-pressed="false"><i>${I('more')}</i>More</button></div><p class="ds-sub" role="status">$2,840 available.</p><ul>${row('', 'out', 'Uber', 'Today', '−$12.40')}</ul></div>`,
          try: [['show', 'Show the card data', '[data-a="show"]'], ['pay', 'Press Pay', '[data-a="pay"]']], got: 'Numbers are hidden until you ask for them, and every action says its name.',
          play(el, did) { const T = { show: 'Card data visible. Press another action to hide it.', pay: 'Choose how much to pay. The next screen in this list does it.', block: 'Hold to block. See Block the card in this list.', more: 'Limits, statements and help.' }; all(el, '[data-a]').forEach(b => { b.onclick = () => { const k = b.dataset.a; $(el, '[data-num]').textContent = k === 'show' ? '0000 0000 0000 4821' : '•••• •••• •••• 4821'; $(el, '[role=status]').textContent = T[k]; did(k); }; }); } },
        { id: 'pay', t: 'Pay the card', s: 'The interest is written on the option, before you choose it.', also: 'minimum balance interest amount', tags: 'cost', why: '#cliff', ds: 'chek', narrow: true,
          try: [['full', 'Choose the full balance', '.ds-choice'], ['go', 'Pay it', '.pad>.ds-btn']], got: 'You saw what the minimum costs before you decided, not on next month’s statement.',
          play(el, did) { const i = e => { if (e.target.value === '1000000') did('full'); }, c = e => { if (e.target.closest('.pad>.ds-btn.wide')) did('go'); }; el.addEventListener('input', i); el.addEventListener('click', c, true); return () => { el.removeEventListener('input', i); el.removeEventListener('click', c, true); }; } },
        { id: 'limit', t: 'Limit and balance', s: 'One number first. The detail when you ask.', also: 'credit available used cutoff due date', tags: 'cost', why: '#d2', narrow: true,
          html: `${bar('Credit limit')}<div class="pad"><div class="ds-stat">Available<b>$2,840</b>of a $4,000 limit</div><div class="ds-prog"><progress max="4000" value="1160" aria-label="Used credit"></progress><span><span>Used $1,160</span></span></div><button type="button" class="ds-btn second" data-d aria-expanded="false">Show the detail</button><div data-x hidden>${facts({ 'Cutoff date': 'Sep 10', 'Due date': 'Sep 25', 'Minimum payment': '$58' })}</div><div class="ds-list" data-q><button type="button">What is a cutoff date?</button></div><p class="ds-sub" role="status"></p></div>`,
          try: [['d', 'Show the detail', '[data-d]'], ['q', 'Ask what a word means', '[data-q]']], got: 'The word that confuses people is explained where they meet it.',
          play(el, did) { const b = $(el, '[data-d]'), x = $(el, '[data-x]'); b.onclick = () => { x.hidden = !x.hidden; b.setAttribute('aria-expanded', !x.hidden); b.textContent = x.hidden ? 'Show the detail' : 'Hide the detail'; did('d'); }; $(el, '[data-q] button').onclick = () => { $(el, '[role=status]').textContent = 'What you buy after this day goes to the next statement.'; did('q'); }; } },
        { id: 'moves', t: 'Movements', s: 'Money in, money out, and the statement next to it.', also: 'transactions history statement download detail', tags: 'cost', why: '#d2', narrow: true,
          html: `${bar('Movements')}<div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Show</legend><label><input type="radio" name="$f" value="m" checked>Movements</label><label><input type="radio" name="$f" value="s">Statements</label></fieldset><ul data-m>${row('in', 'inn', 'Monthly deposit', 'Sep 19, 14:40', '+$350.00')}${row('', 'out', 'Unimarc', 'Sep 18, 12:30', '−$45.20')}${row('', 'out', 'Uber', 'Sep 15, 08:01', '−$12.40')}</ul><div class="ds-list" data-s hidden><button type="button" data-v="August">August statement<span data-i="down"></span></button><button type="button" data-v="July">July statement<span data-i="down"></span></button></div><p class="ds-sub" role="status"></p></div>`,
          try: [['s', 'Open the statements', '.ds-seg'], ['d', 'Download one', '[data-s] button']], got: 'Two presses to a statement, without looking for it in a menu.',
          play(el, did) { $(el, '.ds-seg').onchange = e => { const s = e.target.value === 's'; $(el, '[data-m]').hidden = s; $(el, '[data-s]').hidden = !s; $(el, '[role=status]').textContent = ''; if (s) did('s'); }; all(el, '[data-s] button').forEach(b => { b.onclick = () => { $(el, '[role=status]').textContent = `${b.dataset.v} statement saved.`; did('d'); }; }); } }]],
      ['When something goes wrong', [
        { id: 'help', t: 'I lost my card', s: 'Calm first. Then options, from the one you can undo to the one you cannot.', also: 'security stolen report lost support', tags: 'safe', why: '#d2', narrow: true,
          html: `${bar('Help with my card')}<div class="pad"><h4 class="ds-title">Your money is protected</h4><p class="ds-sub">Tell us what happened.</p><div class="ds-options" data-o>${opt('b', 'lock', 'Block card', 'Temporary, you can undo it', 'warn')}${opt('l', 'search', 'Lost my card', 'Help finding it')}${opt('r', 'alert', 'Report stolen', 'Permanent, we send a new card', 'bad')}</div><div role="status" data-out></div></div>`,
          try: [['b', 'Block the card', '[data-v="b"]'], ['u', 'Undo it', '[data-out] button']], got: 'The option said you could undo it, and you could.',
          play(el, did) { const out = $(el, '[data-out]'); $(el, '[data-o]').onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; if (v === 'b') { out.innerHTML = msg('warn', 'lock', 'Card blocked', 'Nobody can use it until you unblock it.') + '<button type="button" class="ds-btn second wide" style="margin-top:.75rem">Unblock card</button>'; $(out, 'button').onclick = () => { out.innerHTML = msg('ok', 'check', 'Card active', 'Everything works as before.'); did('u'); }; did('b'); } else out.innerHTML = v === 'l' ? msg('', 'info', 'Block it while you look', 'You can unblock it when you find it.') : msg('bad', 'alert', 'This cannot be undone', 'If you only lost it, block it instead.'); }; } },
        { id: 'block', t: 'Block the card', s: 'Hold to block, press to unblock.', also: 'hold security freeze controls', tags: 'safe', why: '#d2', ds: 'block', narrow: true,
          try: [['hold', 'Hold for one second', '[data-hold]'], ['tap', 'Unblock it', '[data-hold]']], got: 'Blocking takes a second of intention. Going back takes one press.',
          play(el, did) { const o = new MutationObserver(() => { const h = $(el, '[data-hold]'); if (!h) return; if (h.getAttribute('aria-pressed') === 'true') { was = true; did('hold'); } else if (was) did('tap'); }); let was = false; o.observe(el, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
            // screens.js ignores the click that ends a hold. A hold with the keyboard has no such click, so send it, or the next press would be lost.
            let clicked = false; const onClick = () => { clicked = true; }, onDown = () => { clicked = false; }, onUp = e => { if (e.key !== ' ' && e.key !== 'Enter') return; setTimeout(() => { const h = $(el, '[data-hold]'); if (h && !clicked && h.getAttribute('aria-pressed') === 'true') h.click(); }); };
            el.addEventListener('click', onClick); el.addEventListener('keydown', onDown); el.addEventListener('keyup', onUp);
            return () => { o.disconnect(); el.removeEventListener('click', onClick); el.removeEventListener('keydown', onDown); el.removeEventListener('keyup', onUp); }; } }]]
    ]
  };

  /* ================= DOLLARCITY ================= */
  // How each screen behaves, and its steps.
  const play = {
    before: {
      try: [['type', 'Type a store', '.ds-field'], ['again', 'Open the tool again', '[data-reopen]']],
      got: 'The store is gone. Reviewers typed the same one again in every session.',
      play(el, did) {
        const f = all(el, 'input'), say = $(el, '[role=status]');
        el.oninput = () => { if (f[0].value) did('type'); };
        $(el, '[data-reopen]').onclick = () => { const had = f.some(x => x.value); f.forEach(x => { x.value = ''; }); say.textContent = 'New session. No filters.'; if (had) did('again'); };
        return () => { el.oninput = null; };
      }
    },
    filters: {
      try: [['set', 'Choose a store', '.ds-field'], ['again', 'Open the tool again', '[data-reopen]']],
      got: 'Still there. The tool remembers, so the reviewer does not have to.',
      play(el, did) {
        const f = all(el, 'select,input'), say = $(el, '[role=status]'), n = () => f.filter(x => x.value).length;
        el.oninput = () => { say.textContent = n() ? `${plural(n(), 'filter')} set.` : 'No filters set.'; if (f[0].value) did('set'); };
        $(el, '[data-reopen]').onclick = () => { say.textContent = n() ? `New session. ${plural(n(), 'filter')} kept.` : 'No filters set.'; if (n()) did('again'); };
        return () => { el.oninput = null; };
      }
    },
    results: {
      try: [['flag', 'Show only flagged', '.ds-seg'], ['pick', 'Pick a sale', '[data-rows]']],
      got: 'The clip came to the sale. No second tab was opened.',
      play(el, did) {
        const rows = all(el, '[data-rows] button'), clip = $(el, '[data-clip]');
        $(el, '.ds-seg').onchange = e => { const v = e.target.value; rows.forEach(r => { r.hidden = v === 'flag' ? !('flag' in r.dataset) : v === 'high' && +r.dataset.score < 130; }); if (v === 'flag') did('flag'); };
        rows.forEach(r => { r.onclick = () => {
          rows.forEach(x => x.setAttribute('aria-pressed', x === r)); const ready = 'flag' in r.dataset;
          $(clip, '.ds-video').innerHTML = `<i>${I(ready ? 'play' : 'down')}</i>`; $(clip, '[data-name]').textContent = r.querySelector('span').firstChild.textContent;
          $(clip, '[role=status]').innerHTML = ready ? '<span class="ds-tag ok">Downloaded</span>' : '<span class="ds-tag">Not requested</span>'; did('pick');
        }; });
      }
    },
    product: {
      try: [['type', 'Type “red”', '.ds-search'], ['pick', 'Pick the item', '.ds-list']],
      got: 'Found by name and picture. Nobody has to know the item number.',
      play(el, did) {
        el.oninput = e => { if (e.target.value) did('type'); };
        all(el, '.ds-list button').forEach(b => { b.onclick = () => { all(el, '.ds-list button').forEach(x => x.setAttribute('aria-pressed', x === b)); $(el, '[data-pic]').innerHTML = `<div>${I('image')}<p><b>${b.querySelector('span').firstChild.textContent}</b></p><p>Picture of the item</p></div>`; did('pick'); }; });
        return () => { el.oninput = null; };
      }
    },
    request: {
      try: [['cam', 'Add a second camera', '[data-cams]'], ['send', 'Send the request', '[data-send]']],
      got: 'One request for several cameras, and it answers right away.',
      play(el, did) {
        const cams = all(el, '[data-cams] input'), go = $(el, '[data-send]'), out = $(el, '[data-out]'), day = $(el, '[data-day]'), n = () => cams.filter(c => c.checked).length;
        el.oninput = () => { out.innerHTML = ''; $(el, '[data-times]').hidden = day.checked; go.disabled = !n(); go.textContent = n() ? `Request ${plural(n(), 'video')}` : 'Choose a camera'; if (n() > 1) did('cam'); };
        go.onclick = () => { out.innerHTML = msg('ok', 'check', `${plural(n(), 'video')} queued`, 'You can keep working. They download in the background.'); did('send'); };
        return () => { el.oninput = null; };
      }
    },
    video: {
      ds: 'dollarcity', narrow: true, // from the design system
      try: [['go', 'Download the video', '.pad>.ds-btn'], ['play', 'Play it when it is ready', '.pad>.ds-btn:not(:disabled)']],
      got: 'Every change had a label. There was nothing to check and nothing to ask twice.',
      play(el, did) {
        const click = e => { if (e.target.closest('.pad>.ds-btn,.ds-video button')) did('go'); };
        el.addEventListener('click', click);
        const seen = new MutationObserver(() => { if ($(el, '.ds-result')) did('play'); }); seen.observe(el, { childList: true, subtree: true });
        return () => { el.removeEventListener('click', click); seen.disconnect(); };
      }
    },
    mine: {
      try: [['ok', 'Show only downloaded', '.ds-seg'], ['play', 'Play one', '.reqs li:not([hidden])']],
      got: 'A finished video no longer looks like a pending one.',
      play(el, did) {
        const L = { ok: 'Downloaded', warn: 'Downloading', none: 'Pending' }, say = $(el, '[role=status]'), ul = $(el, '.reqs');
        ul.innerHTML = [['Dollarama 1187', 'Sep 5, 09:00', 'ok'], ['DollarCity 2020', 'Sep 4, 14:22', 'none'], ['Dollarama 1187', 'Sep 4, 11:05', 'warn'], ['Dollarama 1187', 'Sep 3, 16:40', 'ok'], ['Dollarama 1187', 'Sep 3, 09:18', 'warn'], ['Dollarama 1187', 'Sep 2, 08:52', 'ok']]
          .map(([n, d, k]) => `<li data-k="${k}"><div class="ds-video">${k === 'ok' ? `<button type="button" class="play" aria-label="Play ${n}, ${d}">${I('play')}</button>` : `<i>${I('down')}</i>`}</div><b>${n}</b><small>${d}</small><span class="ds-tag ${k === 'none' ? '' : k}">${L[k]}</span></li>`).join('');
        const li = [...ul.children];
        $(el, '.ds-seg').onchange = e => { const v = e.target.value; li.forEach(x => { x.hidden = v && x.dataset.k !== v; }); say.textContent = plural(li.filter(x => !x.hidden).length, 'video'); if (v === 'ok') did('ok'); };
        ul.onclick = e => { const b = e.target.closest('button'); if (!b) return; li.forEach(x => { x.classList.remove('on'); if (x.dataset.k === 'ok') { $(x, '.ds-tag').className = 'ds-tag ok'; $(x, '.ds-tag').textContent = L.ok; } });
          const me = b.closest('li'); me.classList.add('on'); $(me, '.ds-tag').className = 'ds-tag info'; $(me, '.ds-tag').textContent = 'Playing'; say.textContent = b.getAttribute('aria-label').replace('Play', 'Playing'); did('play'); };
      }
    },
    queue: {
      try: [['ask', 'Ask for Kiosk 1 again', '[data-ask]'], ['cut', 'Cancel one download', '.ds-table [data-cut]']],
      got: 'The queue answers both times, so nobody has to wonder.',
      play(el, did) {
        const body = $(el, 'tbody'), out = $(el, '[data-out]');
        body.innerHTML = [['Kiosk 1', 50, 'Pablo P.'], ['Kiosk 2', 50, 'Jennifer M.'], ['Aisle', 100, 'Pablo C.'], ['ATM', 100, 'Andrea M.'], ['Hallway', 50, 'Pablo P.']]
          .map(([c, p, u]) => `<tr data-c="${c}"><td data-l="Camera">${c}</td><td data-l="Status">${p < 100 ? `<span class="ds-tag warn">Downloading ${p}%</span>` : '<span class="ds-tag ok">Downloaded</span>'}</td><td data-l="Requested by">${u}</td><td>${p < 100 ? `<button type="button" class="ds-btn quiet" data-cut aria-label="Cancel ${c}">Cancel</button>` : ''}</td></tr>`).join('');
        const ask = $(el, '[data-ask]');
        ask.onclick = () => { if (body.querySelector('[data-c="Kiosk 1"]')) out.innerHTML = msg('', 'info', 'Already on its way', 'Kiosk 1 is at 50%. It was not requested twice.'); else { out.innerHTML = msg('ok', 'check', 'Kiosk 1 queued', 'You can keep working.'); body.insertAdjacentHTML('beforeend', '<tr data-c="Kiosk 1"><td data-l="Camera">Kiosk 1</td><td data-l="Status"><span class="ds-tag info">Queued</span></td><td data-l="Requested by">Pablo P.</td><td></td></tr>'); ask.textContent = 'Request Kiosk 1 again'; } did('ask'); };
        body.onclick = e => { const b = e.target.closest('[data-cut]'); if (!b) return; const r = b.closest('tr'), c = r.dataset.c; r.remove(); if (c === 'Kiosk 1') ask.textContent = 'Request Kiosk 1'; out.innerHTML = msg('', 'info', `${c} canceled`, `${plural(body.children.length, 'video')} left in the queue.`); (body.querySelector('[data-cut]') || ask).focus({ preventScroll: true }); did('cut'); };
      }
    },
    review: {
      try: [['line', 'Pick a line of the receipt', '[data-lines]'], ['class', 'Classify the sale', '[data-class]'], ['save', 'Save', '[data-save]']],
      got: 'Footage, receipt and decision, without leaving the video.',
      play(el, did) {
        const lines = all(el, '[data-lines] button'), pick = $(el, '[data-class]'), save = $(el, '[data-save]'), say = $(el, '[role=status]');
        lines.forEach(b => { b.onclick = () => { lines.forEach(x => x.setAttribute('aria-pressed', x === b)); const t = +b.dataset.t; $(el, 'progress').value = t; $(el, '[data-time]').textContent = time(t); say.textContent = `Video at ${time(t)}.`; did('line'); }; });
        pick.onchange = () => { save.disabled = !pick.value; say.textContent = pick.value ? 'Ready to save.' : 'Not classified yet.'; if (pick.value) did('class'); };
        save.onclick = () => { say.textContent = `Saved as “${pick.value}”.`; did('save'); };
      }
    },
    expand: {
      try: [['play', 'Play the clip', '[data-play]'], ['fast', 'Double the speed', '[data-fast]']],
      got: 'The clip grows inside the same screen, so the case stays open.',
      play(el, did) {
        const go = $(el, '[data-play]'), fast = $(el, '[data-fast]'), bar = $(el, 'progress'), say = $(el, '[role=status]'); let on = false, x2 = false, t = 14, timer = 0;
        const paint = () => { go.textContent = on ? 'Pause' : 'Play'; bar.value = t; $(el, '[data-time]').textContent = time(t); };
        const tick = () => { t = Math.min(155, t + (x2 ? 2 : 1)); if (t === 155) { on = false; clearInterval(timer); } paint(); };
        go.onclick = () => { on = !on; clearInterval(timer); if (on) { if (t === 155) t = 0; timer = setInterval(tick, 1000); did('play'); } say.textContent = on ? 'Playing' : 'Paused'; paint(); };
        fast.onclick = () => { x2 = !x2; fast.setAttribute('aria-pressed', x2); if (x2) did('fast'); };
        return () => clearInterval(timer);
      }
    },
    roles: {
      try: [['dir', 'Switch to Directive', '.ds-seg'], ['rev', 'Go back to Reviewer', '.ds-seg']],
      got: 'Same tool, different first screen. A directive gets reports and no video.',
      play(el, did) {
        const R = {
          Reviewer: ['My video requests', 'The next clip, fast', 'Team queue, reports'],
          Senior: ['Team queue', 'Stuck cases, to assign or escalate', 'Company-wide metrics'],
          Auditor: ['Team queue', 'Who closed what, and if the clip is available', 'Deleting requests'],
          Directive: ['Reports', 'Weekly volume and time to close', 'Playing or requesting video']
        }, out = $(el, '[data-role-out]');
        const paint = r => { $(el, '[data-who]').textContent = r; out.innerHTML = `<div class="ds-card"><h4 class="ds-title">Opens in ${R[r][0]}</h4><dl class="ds-facts" style="margin-top:.5rem"><div><dt>Needs</dt><dd>${R[r][1]}</dd></div><div><dt>Does not see</dt><dd>${R[r][2]}</dd></div></dl></div>`; };
        let was = false; paint('Reviewer');
        $(el, '.ds-seg').onchange = e => { const r = e.target.value; paint(r); if (r === 'Directive') { was = true; did('dir'); } if (r === 'Reviewer' && was) did('rev'); };
      }
    }
  };
  CASES.dollarcity = {
    ds: 'dollarcity', hint: 'receipt, camera…',
    beats: [
      { k: 'Problem', d: 3.4, t: 'One fraud case took three or four tabs.', see: ['before', 'See it before'], frame: `<div class="stackv"><div class="piles"><div class="win a" style="--n:0;--at:.15s"><b>POS Search</b><p>Store 42, typed again</p></div><div class="win a" style="--n:1;--at:.75s"><b>Video player</b><p>Downloading, or stuck?</p></div><div class="win a" style="--n:2;--at:1.35s"><b>Notes</b><p>Pending</p></div></div></div>` },
      { k: 'Finding', d: 4, t: 'Of 18 friction points, four waits ate the clock.', frame: `<div class="stackv" style="gap:1.75rem"><div class="pts">${Array.from({ length: 18 }, (_, i) => `<i class="a ${[2, 6, 10, 15].includes(i) ? 'hot' : ''}" style="--at:${i * .04}s"></i>`).join('')}</div><ul class="lines"><li ${at(1.2, 'rise')}>Filters that reset</li><li ${at(1.5, 'rise')}>Too many tabs</li><li ${at(1.8, 'rise')}>Videos asked for twice</li><li ${at(2.1, 'rise')}>Downloads that say nothing</li></ul></div>` },
      { k: 'Fix', d: 4.4, t: 'One screen, where every video says its state.', see: ['mine', 'See it now'], frame: `<div ${at(.1)}><div class="boxed" data-ds="dollarcity"><b>My video requests</b><div class="ds-line"><span class="ds-tag a" style="--at:.6s">Not requested</span><span class="ds-tag warn a" style="--at:1.3s">Downloading</span><span class="ds-tag ok a" style="--at:2s">Downloaded</span><span class="ds-tag info a" style="--at:2.7s">Playing</span></div><div class="ds-prog"><progress max="100" value="100" aria-hidden="true"></progress><span>Store 42, POS 3</span></div></div></div>` },
      { k: 'Result', d: 2.8, t: 'About half the time per case.', frame: `<div class="stackv" style="gap:1.5rem"><p class="say">Time per case</p><div class="vs"><div>Before<i class="was"></i></div><div>After<i class="a wide" style="width:50%;--at:.4s"></i></div></div></div>` }
    ],
    filter: ['Which wait is it about?', { filters: 'Filters that reset', tabs: 'Too many tabs', twice: 'Asked twice', silence: 'Silent downloads' }],
    groups: [
      ['Before', [
        { id: 'before', t: 'One case, three tabs', s: 'The tool as reviewers had it. It forgets.', also: 'old legacy session terminal date notes', tags: 'filters tabs', why: '#waits', html: `<div class="ds-bar"><b>POS Search</b></div><div class="pad"><ul class="tabs3" aria-label="Open tabs"><li class="on">POS Search</li><li>Video player</li><li>Notes</li></ul><div class="ds-form"><div class="ds-field"><label for="$a">Store</label><input id="$a" autocomplete="off" placeholder="Type a store"></div><div class="ds-field"><label for="$b">Terminal</label><input id="$b" autocomplete="off" placeholder="Type a terminal"></div><div class="ds-field"><label for="$c">Date</label><input id="$c" autocomplete="off" placeholder="Type a date"></div></div><p class="ds-sub" role="status">New session. No filters.</p><div class="ds-foot"><button type="button" class="ds-btn second" data-reopen>Close and open the tool again</button></div></div>`, ...play.before }]],
      ['Find the case', [
        { id: 'results', t: 'Search results', s: 'Flagged sales first, with the clip beside them.', also: 'pos transactions exceptions score flagged table amount', tags: 'tabs', why: '#d1', html: `<div class="ds-bar"><b>POS Search and results</b><span class="who">Reviewer</span></div><div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Show</legend><label><input type="radio" name="$f" value="all" checked>All</label><label><input type="radio" name="$f" value="flag">Flagged</label><label><input type="radio" name="$f" value="high">High score</label></fieldset><div class="split"><div class="ds-list" data-rows><button type="button" data-score="145"><span>Store 42, POS 3<small>14:22, $47.50</small></span><b>145</b></button><button type="button" data-flag data-score="132"><span>Store 42, POS 3<small>14:18, $12.00</small></span><b>132</b></button><button type="button" data-flag data-score="151"><span>Store 17, POS 1<small>09:05, $89.99</small></span><b>151</b></button><button type="button" data-score="98"><span>Store 09, POS 2<small>08:44, $5.20</small></span><b>98</b></button><button type="button" data-score="110"><span>Store 33, POS 4<small>08:12, $31.00</small></span><b>110</b></button></div><div class="ds-stack" data-clip><div class="ds-video"><i><span data-i="image"></span></i></div><div><b data-name>No sale selected</b><p class="ds-sub" role="status">Pick a sale to see its clip here.</p></div></div></div></div>`, ...play.results },
        { id: 'filters', t: 'Search filters', s: 'Set them once. They are there next time.', also: 'store cashier register payment date exception', tags: 'filters', why: '#d3', html: `<div class="ds-bar"><b>POS Search filters</b></div><div class="pad"><div class="ds-form"><div class="ds-field"><label for="$a">Store</label><select id="$a"><option value="">Select</option><option>Store 42</option><option>Store 17</option><option>Store 09</option></select></div><div class="ds-field"><label for="$b">Register</label><select id="$b"><option value="">Select</option><option>POS 1</option><option>POS 2</option><option>POS 3</option></select></div><div class="ds-field"><label for="$c">Payment type</label><select id="$c"><option value="">Select</option><option>Cash</option><option>Card</option></select></div><div class="ds-field"><label for="$d">Date</label><input id="$d" type="date"></div><div class="ds-field full"><label for="$e">Exception</label><input id="$e" autocomplete="off" placeholder="Type to search"></div></div><p class="ds-sub" role="status">No filters set.</p><div class="ds-foot"><button type="button" class="ds-btn second" data-reopen>Close and open the tool again</button></div></div>`, ...play.filters },
        { id: 'product', t: 'Product search', s: 'Recognize the item by its picture instead of its number.', also: 'item sku image price', tags: 'tabs filters', why: '#d1', html: `<div class="ds-bar"><b>Product search</b></div><div class="pad"><div class="split" data-filter><div class="ds-stack"><div class="ds-field ds-search"><label for="$a">Item name or number</label><input id="$a" type="search" autocomplete="off" placeholder="Try “red”"><span data-i="search"></span></div><div class="ds-list"><button type="button"><span>Red Skittles<small>Grocery</small></span><b>$2.00</b></button><button type="button"><span>Sour Green Skittles<small>Grocery</small></span><b>$2.00</b></button><button type="button"><span>Yellow Skittles<small>Grocery</small></span><b>$2.00</b></button></div><p class="ds-sub" role="status"></p></div><div class="preview" data-pic><div><b>No preview</b><p>Search for an item.</p></div></div></div></div>`, ...play.product }]],
      ['Get the video', [
        { id: 'request', t: 'New request', s: 'Several cameras, or a full day, in one request.', also: 'camera time full day resolution frame rate new modal form', tags: 'silence', why: '#d1', html: `<div class="ds-bar"><b>New video request</b></div><div class="pad"><div class="ds-form"><div class="ds-field"><label for="$a">Store</label><select id="$a"><option>Dollarama 1187</option><option>DollarCity 2020</option></select></div><div class="ds-field"><label for="$b">Date</label><input id="$b" type="date" value="2021-09-05"></div></div><fieldset data-cams><legend style="padding:0 0 .375rem;font-weight:600;font-size:var(--t-sm)">Cameras</legend><div class="ds-check"><label><input type="checkbox" checked>Kiosk 1</label><label><input type="checkbox">Kiosk 2</label><label><input type="checkbox">Cashier 2</label></div></fieldset><div class="ds-form" data-times><div class="ds-field"><label for="$c">From</label><input id="$c" type="time" value="12:08"></div><div class="ds-field"><label for="$d">To</label><input id="$d" type="time" value="12:38"></div></div><div class="ds-check"><label><input type="checkbox" data-day>Download the full day</label></div><div role="status" data-out></div><button type="button" class="ds-btn wide" data-send>Request 1 video</button></div>`, ...play.request },
        { id: 'video', t: 'Video states', s: 'The request is seen from the first second until it plays.', also: 'state download play ready queued badge', tags: 'silence twice', why: '#d2', ...play.video },
        { id: 'mine', t: 'My video requests', s: 'The reviewer’s own list, and the first thing they see.', also: 'queue home default downloaded pending requests list', tags: 'twice silence', why: '#d3', html: `<div class="ds-bar"><b>My video requests</b><span class="who">Reviewer</span></div><div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Show</legend><label><input type="radio" name="$f" value="" checked>All</label><label><input type="radio" name="$f" value="ok">Downloaded</label><label><input type="radio" name="$f" value="warn">Downloading</label><label><input type="radio" name="$f" value="none">Pending</label></fieldset><p class="ds-sr" role="status"></p><ul class="reqs"></ul></div>`, ...play.mine },
        { id: 'queue', t: 'Download queue', s: 'Downloads run in the background while people work.', also: 'progress background camera user cancel table', tags: 'twice silence', why: '#d2', html: `<div class="ds-bar"><b>Download queue</b></div><div class="pad"><div role="status" data-out><p class="ds-sub">5 videos in the queue. You can keep working.</p></div><div class="ds-tablebox"><table class="ds-table"><thead><tr><th scope="col">Camera</th><th scope="col">Status</th><th scope="col">Requested by</th><th scope="col"><span class="ds-sr">Action</span></th></tr></thead><tbody></tbody></table></div><div class="ds-foot"><button type="button" class="ds-btn" data-ask>Request Kiosk 1 again</button></div></div>`, ...play.queue }]],
      ['Review and decide', [
        { id: 'review', t: 'Video and receipt', s: 'Each line of the receipt takes you to its moment in the video.', also: 'receipt classify void cashier comments save footage', tags: 'tabs', why: '#d1', html: `<div class="ds-bar"><b>Playing: Dollarama 1187</b><span class="who">Receipt 5133</span></div><div class="pad"><div class="split"><div class="ds-stack"><div class="ds-video"><i><span data-i="camera"></span></i><time data-time>0:14</time></div><div class="play"><progress max="155" value="14" aria-label="Position in the video"></progress><span>2:35</span></div><div class="ds-field"><label for="$a">Classify this sale</label><select id="$a" data-class><option value="">Select</option><option>No issue</option><option>Needs a second look</option></select></div><p class="ds-sub" role="status">Not classified yet.</p><button type="button" class="ds-btn wide" data-save disabled>Save</button></div><div class="ds-list receipt" data-lines><button type="button" data-t="14"><span>Scan sale<small>Floral Fire Starter, $1.25</small></span></button><button type="button" data-t="38"><span>Tender<small>Cash, $1.25</small></span></button><button type="button" class="odd" data-t="52"><span>Void transaction<small>Register 11</small></span></button><button type="button" data-t="71"><span>Change<small>$0.25</small></span></button><button type="button" class="odd" data-t="96"><span>Return<small>Floral Fire Starter, $1.25</small></span></button></div></div></div>`, ...play.review },
        { id: 'expand', t: 'Expanded video', s: 'The clip at full width, without opening a window.', also: 'full screen speed player pause', tags: 'tabs', why: '#d1', html: `<div class="ds-bar"><b>Dollarama 1187, Kiosk 1</b></div><div class="pad"><div class="ds-video"><i><span data-i="camera"></span></i><time data-time>0:14</time></div><div class="play"><button type="button" class="ds-btn" data-play>Play</button><progress max="155" value="14" aria-label="Position in the video"></progress><span>2:35</span><button type="button" class="ds-btn second" data-fast aria-pressed="false">2x</button></div><p class="ds-sr" role="status"></p></div>`, ...play.expand }]],
      ['Who sees what', [
        { id: 'roles', t: 'Roles', s: 'The same tool opens in a different place for each role.', also: 'reviewer senior auditor directive permissions reports access', tags: 'filters', why: '#roles', html: `<div class="ds-bar"><b>Video Investigation</b><span class="who" data-who>Reviewer</span></div><div class="pad"><fieldset class="ds-seg"><legend class="ds-sr">Role</legend><label><input type="radio" name="$r" value="Reviewer" checked>Reviewer</label><label><input type="radio" name="$r" value="Senior">Senior</label><label><input type="radio" name="$r" value="Auditor">Auditor</label><label><input type="radio" name="$r" value="Directive">Directive</label></fieldset><div role="status" data-role-out></div></div>`, ...play.roles }]]
    ]
  };
}
