/* Real captures. A capture is one image of the product inside the frame of the page.
   Only the explanation moves: the camera goes near a part, a line goes around it, and one sentence says what it is.
   box = [x, y, width, height] in pixels of the capture. Each frame has a name, ready for a review in Figma. */
(() => {
const CAPN = window.CAPNAME = {
  'bc-search': 'Search a place', 'bc-place': 'The place', 'bc-form': 'Describe it', 'bc-pin': 'Kind of pin', 'bc-pin-icon': 'Pin with an icon', 'bc-pin-image': 'Pin with an image', 'bc-pin-3d': 'Pin with a 3D object', 'bc-updated': 'The map with buildings', 'bc-map': 'The map', 'bc-spot': 'Add a point of interest', 'bc-feed': 'The feed of a place', 'bc-post': 'A post', 'bc-list': 'All the points', 'bc-park': 'Routines of a place', 'bc-space': 'The space', 'bc-sections': 'Choose a section', 'bc-configure': 'Configure the map',
  'ck-home': 'The card', 'ck-nfc': 'Choose a card', 'ck-near': 'Hold it near', 'ck-credit': 'Credit details', 'ck-due': 'Due dates', 'ck-months': 'Statements', 'ck-moves': 'Movements', 'ck-detail': 'A transaction', 'ck-help': 'Help', 'ck-block': 'Block the card',
  'dc-filters': 'Search filters', 'dc-filters-item': 'Filters with a product', 'dc-results': 'Results', 'dc-select': 'A sale, selected', 'dc-queued': 'Video in the queue', 'dc-ready': 'Video ready', 'dc-review': 'Watch and classify', 'dc-queue': 'Queue of videos', 'dc-new': 'New video request', 'dc-product': 'Find a product'
};
const PRE = { blockchain: 'bc-', chek: 'ck-', dollarcity: 'dc-' };
window.CAPS = id => PRE[id] ? Object.keys(CAPN).filter(k => k.startsWith(PRE[id])) : [];
const phone = k => !k.startsWith('dc-');

/* The frame, sized to fit its host. It can show one part (box) with a line around it. */
window.Shot = (host, k, { box = null, tap = null, pad = null, scroll = false, born = true, first = true, delay = 0, left = false } = {}) => {
  pad ??= innerWidth > 900 ? 56 : 18;
  const [W, H] = CAPSIZE[k], d = document.createElement('div'); d.className = 'dev shot' + (scroll ? ' long' : ''); d.dataset.dev = phone(k) ? 'phone' : 'web'; d.dataset.frame = k;
  d.innerHTML = `<div class="chrome" aria-hidden="true"><b>${CAPN[k]}</b></div><div class="app"><img src="img/ui/${k}.webp" width="${W}" height="${H}" alt="Real capture: ${CAPN[k]}" draggable="false">${box ? `<${tap ? 'button type="button" aria-label="Next step"' : 'i'} class="tgt" style="left:${box[0] / W * 100}%;top:${box[1] / H * 100}%;width:${box[2] / W * 100}%;height:${box[3] / H * 100}%"></${tap ? 'button' : 'i'}>` : ''}</div>`;
  host.append(d); let z = 1; if (left) d.classList.add('left');
  const fit = () => { const w = host.clientWidth - pad, h = host.clientHeight - pad; if (w <= 0 || h <= 0) return; z = scroll ? phone(k) ? Math.min((w - 2) / W, 1.05 * 375 / W) : Math.max(.62, (w - 2) / W) : Math.min((w - 2) / W, (h - 38) / H, phone(k) ? 1.05 * 375 / W : 1.1); d.style.width = W * z + 2 + 'px'; d.style.height = H * z + 38 + 'px'; };
  const ro = new ResizeObserver(fit); ro.observe(host); fit(); const ready = performance.now() + (born ? Birth.capture(d, k, z, { first, delay }) : 0); if (tap) d.querySelector('.tgt').addEventListener('click', tap);
  return { d, get wait() { return Math.max(0, ready - performance.now()); }, stop() { ro.disconnect(); d.remove(); }, rect: () => box && [d.offsetLeft - d.offsetWidth / 2 + 1 + box[0] * z, d.offsetTop - d.offsetHeight / 2 + 37 + box[1] * z, box[2] * z, box[3] * z], get z() { return z; } };
};

/* A flow of captures: Next, the step before, or a tap on the part with the line. */
window.Tour = (host, flow, { onStep, onEnd, last = 'Continue' } = {}) => {
  const L = Engine.lens(host), S = flow.steps, N = S.length, A = Aside(L.el.parentNode); let i = 0, t = 0, over = false, shot = null, dead = false;
  const near = cut => { const r = shot?.rect(); if (dead || !r) return; if (cut) L.el.classList.add('cut'); L.to(r, Math.max(1, (phone(S[i].img) ? 1.35 * 375 / CAPSIZE[S[i].img][0] : 1.15) / shot.z)); if (cut) { void L.el.offsetWidth; L.el.classList.remove('cut'); } };
  /* Where there is a margin, the part is shown larger there and the camera does not move. On a phone the view is already near when the screen is built. */
  const margin = () => phone(S[i].img) && host.clientWidth > 760;
  const tell = d => A.show({ dev: shot.d, y: () => { const r = shot.rect(); return r[1] + r[3] / 2; }, key: (S[i].say.match(/\*([^*]+)\*/) || [])[1], crop: { k: S[i].img, box: S[i].box }, delay: d });
  const B = Engine.bar(host, { prev: () => go(i - 1), next: () => next(), zoom: () => { clearTimeout(t); if (L.near) { L.whole(); margin() && tell(400); } else { A.hide(); near(); } B.zoom(L.near, true); } });
  const next = () => { if (i === N - 1) return onEnd && onEnd(); go(i + 1); };
  function go(n) {
    if (n < 0) return; clearTimeout(t); A.hide(); const was = shot, same = was && S[n].img === was.d.dataset.frame, W = host.clientWidth; i = n; over = i === N - 1; Sound.tick();
    if (!same) { L.el.classList.add('cut'); L.whole(); }
    shot = Shot(L.el, S[i].img, { box: S[i].box, tap: next, born: !same, first: !was, left: margin() }); shot.d.dataset.name = flow.id + '/' + String(i + 1).padStart(2, '0') + '-' + S[i].img; was?.stop();
    if (same) shot.d.classList.add('same'); else { void L.el.offsetWidth; L.el.classList.remove('cut'); if (W <= 760) near(true); }
    shot.d.style.setProperty('--hd', shot.wait + 'ms'); B.say(S[i].say, over ? N : i, N, over, over ? last : 'Next', i > 0); B.zoom(L.near, true);
    if (margin()) tell(shot.wait + (same ? 100 : 60)); else if (W > 760 || same) t = setTimeout(() => { near(); B.zoom(L.near, true); }, still.matches ? 0 : same ? 60 : shot.wait + 240);
    onStep && onStep(i, S[i], { lost: false, over });
  }
  go(0);
  return { get over() { return over; }, again: () => go(0), show: next, refresh() {}, stop() { dead = true; clearTimeout(t); A.stop(); shot?.stop(); host.innerHTML = ''; } };
};

/* The flows of the Try path. cap: a tour of captures. feat: a prototype rebuilt in code (number in APPS[id].feats).
   Names: case/flow/number-screen. They are the names of the frames when this goes to Figma. */
window.FLOWS = {
ey: [{ id: 'configure', feat: 1 }, { id: 'license', feat: 2 }, { id: 'publish', feat: 4 }, { id: 'find-the-drop', feat: 6 }],
chek: [
  { id: 'card', t: 'Read your card', does: ['The card first, then what you can use.', 'The four actions are always in the same place.', 'The two dates that matter are on the first screen.'], steps: [
    { img: 'ck-home', box: [30, 215, 472, 272], say: 'The digital card, with its *number hidden*.' }, { img: 'ck-home', box: [30, 510, 472, 126], say: '*Four actions*: show the data, pay, block, and more.' }, { img: 'ck-home', box: [28, 697, 478, 236], say: 'What you *can use*, and what you already used.' }, { img: 'ck-home', box: [28, 964, 478, 94], say: 'The next statement, and *the day to pay* it.' }] },
  { id: 'pay-by-phone', t: 'Pay with the phone', does: ['You choose the card.', 'You hold the phone near the terminal.', 'You see how much time you have.'], steps: [
    { img: 'ck-nfc', box: [18, 330, 384, 74], say: '*Choose the card* you want to pay with.' }, { img: 'ck-near', box: [30, 122, 362, 152], say: 'Hold the phone near the terminal. There are *50 seconds*.' }, { img: 'ck-near', box: [36, 425, 350, 224], say: 'The card *stays in view* the whole time.' }] },
  { id: 'what-you-owe', t: 'Know what you owe', does: ['How much is available, and how much is used.', 'This month, and the next ones.', 'Each movement opens its own receipt.'], steps: [
    { img: 'ck-credit', box: [20, 160, 382, 82], say: '*Available* on the left, used on the right.' }, { img: 'ck-credit', box: [22, 322, 380, 310], say: 'Each limit has *its own line*, and a help icon.' }, { img: 'ck-due', box: [20, 186, 380, 306], say: 'What you pay *this month*: everything, or the minimum.' }, { img: 'ck-months', box: [0, 112, 419, 84], say: 'Older statements, *one for each month*.' }, { img: 'ck-moves', box: [0, 430, 420, 400], say: 'Every movement: *green* came in, red went out.' }, { img: 'ck-detail', box: [22, 210, 378, 186], say: 'One movement, with its *number to copy*.' }] },
  { id: 'block', t: 'Block the card', does: ['Help starts with what happened to you.', 'You can block the card, and undo it.'], steps: [
    { img: 'ck-help', box: [18, 294, 390, 88], say: 'Something is wrong. The first option is to *block the card*.' }, { img: 'ck-block', box: [20, 220, 382, 220], say: 'One switch. It also says that you can *undo it*.' }] },
  { id: 'new-card', feat: 0 }, { id: 'pay-your-debt', feat: 2 }],
dollarcity: [
  { id: 'search-a-sale', t: 'Search a sale', does: ['All the filters are on one screen.', 'You can also search by product.', 'Each result says if its video is ready.'], steps: [
    { img: 'dc-filters', box: [40, 128, 566, 404], say: 'Store, date, cashier, receipt, total. All in *one place*.' }, { img: 'dc-filters-item', box: [640, 376, 316, 60], say: 'Or start from *the product*: “Red Skittles”.' }, { img: 'dc-results', box: [72, 226, 1024, 262], say: 'Each sale says *why it is here*: the exceptions it triggered.' }, { img: 'dc-results', box: [976, 284, 122, 618], say: '*Green* means that there is a video to watch.' }] },
  { id: 'watch-the-video', t: 'Get and watch the video', does: ['You ask for the video from the sale.', 'It says if it is downloading or ready.', 'You watch it next to the receipt.'], steps: [
    { img: 'dc-select', box: [1184, 370, 226, 206], say: 'You choose a sale. *Its video* can be downloaded here.' }, { img: 'dc-queued', box: [60, 538, 1054, 94], say: 'It goes to a queue, and the screen *says so*.' }, { img: 'dc-queued', box: [1184, 584, 224, 146], say: 'The progress stays *in view*. You keep working.' }, { img: 'dc-ready', box: [1184, 538, 226, 182], say: 'It is *ready*. Play it.' }, { img: 'dc-review', box: [864, 266, 336, 640], say: 'The receipt, line by line. In red, *what does not fit*.' }, { img: 'dc-review', box: [36, 600, 828, 60], say: 'The video goes *with it*. In the design file, its area is empty.' }, { img: 'dc-review', box: [48, 680, 816, 230], say: 'You *classify* the sale, and you leave a comment.' }] },
  { id: 'ask-for-a-video', t: 'Ask for another video', does: ['You choose the store, the day and the camera.', 'You choose the hours, or the whole day.', 'All the requests are in one queue.'], steps: [
    { img: 'dc-queue', box: [938, 84, 208, 48], say: 'You need a video that is *not on the list*.' }, { img: 'dc-new', box: [46, 118, 816, 72], say: 'Which store, which day, *which camera*.' }, { img: 'dc-new', box: [46, 206, 554, 106], say: 'From one hour to another, or *the whole day*.' }, { img: 'dc-new', box: [658, 504, 206, 38], say: 'And you *request it*.' }, { img: 'dc-queue', box: [56, 340, 1090, 392], say: 'Every request, with *how much is left*.' }] },
  { id: 'find-the-product', t: 'Find the product', does: ['You search by name or number.', 'You narrow it by cost and category.'], steps: [
    { img: 'dc-product', box: [392, 146, 552, 146], say: '*By name*, cost or category.' }, { img: 'dc-product', box: [40, 108, 318, 308], say: '*The image* of the product shows here.' }] },
  { id: 'file-the-claim', feat: 3 }, { id: 'four-roles', feat: 4 }],
customs: [{ id: 'fill-the-form', feat: 0 }, { id: 'reject-with-a-reason', feat: 1 }, { id: 'make-the-pass', feat: 2 }, { id: 'scan-the-pass', feat: 3 }, { id: 'correct-it', feat: 4 }],
blockchain: [
  { id: 'add-a-place', t: 'Add a place to the map', does: ['You search the place and describe it.', 'You choose how it stands on the map.', 'It appears there, for everybody.'], steps: [
    { img: 'bc-search', box: [25, 318, 326, 58], say: '*Search* the place.' }, { img: 'bc-place', box: [30, 712, 314, 62], say: 'It is *this one*. Add it.' }, { img: 'bc-form', box: [22, 270, 330, 286], say: 'Say *what happens there*.' }, { img: 'bc-pin', box: [22, 208, 252, 218], say: 'Choose *how it looks*: an icon, an image, or a 3D object.' }, { img: 'bc-pin-icon', box: [26, 336, 330, 234], say: 'An icon, with *its color*.' }, { img: 'bc-pin-image', box: [22, 266, 330, 440], say: '*A photo* of the place.' }, { img: 'bc-pin-3d', box: [0, 412, 375, 130], say: 'Or *an object* from the library.' }, { img: 'bc-updated', box: [138, 236, 122, 120], say: 'Now it *stands on the map*.' }] },
  { id: 'visit-a-place', t: 'Visit a place', does: ['The places are on the map.', 'Each one opens over the map, not in another app.', 'You can also see them in a list.'], steps: [
    { img: 'bc-map', box: [128, 358, 122, 114], say: 'Somebody left *a workout* here. Tap it.' }, { img: 'bc-feed', box: [0, 440, 375, 258], say: 'What people left *in this place*.' }, { img: 'bc-post', box: [0, 404, 375, 282], say: 'One post. The map is *still there*, behind.' }, { img: 'bc-park', box: [28, 438, 332, 346], say: 'Some places have *a routine* to follow.' }, { img: 'bc-list', box: [22, 190, 330, 164], say: 'And all the places, in *one list*.' }] },
  { id: 'set-up-the-space', t: 'Set up the space', does: ['The map is an object in a room.', 'You choose a part of the object, and you change it.', 'The map has a name, tags and its own color.'], steps: [
    { img: 'bc-space', box: [2, 368, 372, 142], say: 'The map is *a table* in this room.' }, { img: 'bc-sections', box: [22, 554, 332, 54], say: 'The object has *six parts*. You choose one.' }, { img: 'bc-sections', box: [24, 660, 330, 124], say: 'Then *its color*, its texture, or its actions.' }, { img: 'bc-configure', box: [20, 112, 334, 220], say: 'The map has *a name* and a description.' }, { img: 'bc-configure', box: [20, 450, 334, 172], say: 'And *the color* of its signs.' }] },
  { id: 'open-a-story', feat: 1 }, { id: 'leave-a-moment', feat: 0 }, { id: 'go-inside', feat: 2 }],
darwoft: [{ id: 'ask-and-approve', feat: 0 }, { id: 'one-library', feat: 1 }, { id: 'support-by-role', feat: 4 }, { id: 'helpers-in-slack', feat: 2 }]
};
})();
