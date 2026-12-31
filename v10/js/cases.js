/* The six cases. Every fact comes from Federico, his resume or the older case pages.
   What is not confirmed says "to be confirmed", in the text that people read.
   *word* is the key word of a block: the page sets it apart. One per block.
   field  the flat color behind the screens, its darker tone for the shadow, and the ink on it
   film   inside an animation: the face of a panel, its shade, and the thin lines
   then   in the previews of the home: the screen that is born from the drawing. seed: the part of the drawing (400 x 300) it grows from
   ink2   the accent as a color for letters and numbers, on light and on dark
   role   what I was, for whom, when
   res    one line for the index: the value, what it is, and what explains it in a tooltip
   sum    the summary at the top of every path: problem, role, result
   note   [short label, what the tooltip says]
   story  four scenes in motion graphics: what it was, the problem, what I did, what happened
   detail research, then decisions, then how it works, then what was measured */
window.STORY = [['What it was', 'What'], ['The problem', 'Problem'], ['What I did', 'My part'], ['What happened', 'Result']];
window.DETAIL = [['Research', 'Research'], ['Decisions', 'Decisions'], ['How it works', 'Flow'], ['What was measured', 'Measured']];
const TBC = 'to be confirmed';
const PENDO = ['pendo', 'Pendo'], FIGMA = ['figma', 'Figma'], CCODE = ['anthropic', 'Claude Code'];

window.CASES = [
{ id: 'ey', name: 'EY Fabric', kind: 'Technology catalog', plate: '#ffe600', on: '#171A1C', ink2: ['#7A6000', '#FFE600'], field: ['#17313F', '#0B1D27', '#F4F2ED'], film: ['#3E5F6B', '#0B1D27', '#A6A7A2'],
  sum: ['People started a form *without knowing its requirements*, and called Service Desk.', '*Senior UX and product strategist.* Globant, for Ernst & Young, October 2023 to July 2026.', '*About 45 percentage points* lower exit rate at the Configure step.'],
  role: ['Senior UX and product strategist', 'Globant, for Ernst & Young', 'October 2023 to July 2026'],
  res: ['About 45 points', 'lower exit rate', 'Percentage points, at the Configure step. Measured in Pendo before and after the release.'],
  story: [
    { d: 'shelf', h: 'Where do users *have problems*?', p: 'EY was moving its people from about five portals into one tool, EY Fabric: licenses, users and more. Each person requested a workspace, a team and a billing account, all tied to an engagement code. EY asked for a Voice of the Customer study, to hear where users had problems.' },
    { d: 'named', h: 'Tagging *every form*, with Pendo.', p: 'After a change in leadership we brought in Pendo. The forms look alike, so each shared part got a tag.' },
    { d: 'blank', h: 'A form with *no requirements*.', p: 'A publisher published the items but did not say what was needed first. Consultants asked for budget approval for licenses, services and bots, and one person often did that paperwork.', then: { seed: [150, 22, 224, 226], screen: 'check', say: 'The requirements, first' } },
    { d: 'desk', h: 'The fix starts *at the publisher*.', p: 'My proposal: say what is needed, and who to contact, before the form starts. An AI check can review a draft. The publisher solutions were not finished.' },
    { d: 'clear', h: 'About 45 points *less exit at Configure*.', p: 'The Configure step was redesigned, and measured in Pendo before and after the release.', hi: 1, note: ['How to read it', 'Measured in Pendo, before and after the release. The exact figures belong to EY.'] }],
  research: [
    { d: 'named', h: 'Tagging *first*.', p: 'Each part of the screen gets a name, and the name goes to the report.', tools: [PENDO, CCODE] },
    { d: 'many', h: 'Where are the problems, in *so many forms*?', p: 'We needed to detect them without opening each form. The count, more than 200, is ' + TBC + '.' },
    { d: 'alike', h: 'Are all users *the same*?', p: 'What does each part measure, and for whom? A first visit and a daily user are not the same.' },
    { d: 'leave', h: 'Funnel: *where they leave*.', p: 'People reached Configure, and left there.', tools: [PENDO], note: ['Redrawn shape', 'The shape is redrawn. The exact figures belong to EY.'] },
    { d: 'watch', h: 'Replay: *how it happened*.', p: 'And how long it took. People stopped at one field, Contact person.', tools: [['pendo', 'Pendo session replay']] },
    { d: 'order', h: 'A hypothesis, and *a quick fix first*.', p: 'It could be a field, or a number they must ask support for. It was a field. We fixed it, watched the replay, and talked with users if there was time.', tools: [['maze', 'Maze'], ['qualtrics', 'Qualtrics']] },
    { d: 'versions', h: 'Two versions, *one measure*.', p: 'The metrics agree with the UX group. For example, a new button against the previous one.', note: ['Drawn, not data', 'An example of the comparison. The clicks are drawn, not data.'] }],
  decisions: [
    { h: 'Requirements *before the form*', saw: 'People met those fields *halfway through*.', chose: '*A checklist* confirms the required items first.', was: { screen: 'before' }, now: { screen: 'check', bill: 1 } },
    { h: '*Guidance* in the field', saw: 'A people picker *with no guidance*.', chose: 'The expected role, help in place and *visible progress*.', was: { screen: 'before' }, now: { screen: 'picker' } },
    { h: '*A draft* for publishers', saw: '*Thin descriptions.* Items were hard to compare.', chose: 'AI drafts the text. *The publisher edits it* and publishes.', was: { screen: 'pub1' }, now: { screen: 'pub2', pq: 3 } }],
  flow: { h: 'From publisher to *team*', p: 'Pendo reads every step. People left at *the third one*.', lanes: ['Publisher', 'Team', 'Approver'], n: [[0, 'Publishes an item'], [1, 'Finds it in the catalog'], [1, 'Configures it', 'People left here'], [2, 'Approves the request'], [1, 'Uses it in the project']] },
  measured: { h: 'Exit rate, *before and after*', p: 'The drop came after the change. *Other causes* are not ruled out.', rows: [
    ['Exit rate at Configure', 'Pendo, before and after the release', 'About 45 points lower', 1], ['Average quality of an item', 'After the changes for publishers', 0], ['Period and number of sessions', 'Pendo', 0], ['More than 200 manual forms', 'Federico’s count', 0]] } },

{ id: 'taxes', name: 'EY Taxes', kind: 'Tax forms, hypothetical', plate: '#ffe600', on: '#171A1C', ink2: ['#7A6000', '#FFE600'], field: ['#17313F', '#0B1D27', '#F4F2ED'], film: ['#3E5F6B', '#0B1D27', '#A6A7A2'],
  sum: ['Tax forms were checked *by hand, one coordinate at a time*.', '*Senior UX and product strategist.* Globant, for Ernst & Young. August to September 2026.', '*One editor* for K1, K2 and KYC. Results: ' + TBC + '.'],
  role: ['Senior UX and product strategist', 'Globant, for Ernst & Young', 'August to September 2026'],
  res: ['One editor', 'for K1, K2 and KYC', 'Hypothetical reconstruction. Results ' + TBC + '.'],
  story: [
    { d: 'tx-stack', h: 'Forms, *one above the other*.', p: 'K1, K2 and KYC were long sheets. Each one was checked by hand.' },
    { d: 'tx-coords', h: 'Coordinates, *moved by hand*.', p: 'Each field was moved by its coordinates. Nobody knew why, or in what order.' },
    { d: 'tx-editor', h: 'One editor, *layers on the left*.', p: 'Fields are layers. The form is in the middle, and the properties are on the right, on one screen.', then: { seed: [120, 80, 160, 140], screen: 'editor', say: 'The editor, one screen' } },
    { d: 'tx-approve', h: 'Approvals, *and delegation*.', p: 'Prepared, reviewed, approved. The approver can delegate to someone with the same role.' },
    { d: 'tx-review', h: 'Design review, *without meetings*.', p: 'Comments sit on the prototype, each with its user story. The design is approved asynchronously.', hi: 1 }],
  research: [
    { d: 'tx-users', h: 'Two kinds of work, *two sides*.', p: 'The one who prepares forms, and the one who approves or delegates. Neither needed to be technical.' },
    { d: 'tx-fields', h: 'Where it stalls: *coordinates and order*.', p: 'People did not know what to do, and asked other people for help.' },
    { d: 'tx-async', h: 'Each change, *a comment with its story*.', p: 'Comments on prototypes, with user stories attached, so the design review runs without meetings.' }],
  decisions: [
    { h: '*The editor*, not coordinates', saw: 'Forms moved *by hand*, by coordinates.', chose: '*Layers and properties* in one editor.', now: { screen: 'editor' } },
    { h: '*Delegation*, in steps', saw: 'A complex flow, with *no clear owner*.', chose: 'Approve, or *delegate to the same role*, shown at each step.', now: { screen: 'delegate' } },
    { h: '*Return one field*', saw: 'A whole form came back for *one error*.', chose: '*Only that field* returns, with the reason.', now: { screen: 'apdet' } }],
  flow: { h: 'From preparing to *approved*', p: 'Each step has *a name*. A return goes back to one field.', lanes: ['Preparer', 'Approver'], n: [[0, 'Opens the form in the editor'], [0, 'Fills and preapproves the fields'], [1, 'Reviews, field by field'], [1, 'Approves, or delegates'], [0, 'Corrects only the returned field']] },
  measured: { h: 'Reconstruction. *Nothing measured*', p: 'No results are shown. The numbers belong to EY.', rows: [
    ['Time to fill a form', 'Before and after', 'To be confirmed', 0, 'Not measured'], ['Forms returned for one field', 'Before and after', 'To be confirmed', 0, 'Not measured']] } },

{ id: 'chek', name: 'Chek', kind: 'Digital credit card', plate: '#7a3be0', on: '#ffffff', ink2: ['#6A2BD0', '#BFA3FF'], field: ['#C98D69', '#A2674A', '#171A1C'], film: ['#F4F2ED', '#A2674A', '#8A5A40'],
  sum: ['During onboarding, *people left at the identity check.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*About 20% better* over 3 months. A product team result.'],
  role: ['Lead product designer', 'Applaudo Studios, with a team of designers', '2021 to 2023'],
  res: ['About 20% better', 'over 3 months, product team result', 'A result of the product team, for the first version of the onboarding.'],
  story: [
    { d: 'card', h: 'In Chile, *a card is needed*.', p: 'The goal: the first 100% digital credit card in Chile. Chek was an emerging fintech, very close to Banco Ripley, which later absorbed it, so it is now part of Ripley.' },
    { d: 'debit', h: 'Not from *the debit onboarding*.', p: 'The debit card onboarding was confusing: it sent people to another page, and the steps were not clear. We did not start there. We started with the credit card itself.' },
    { d: 'outside', h: 'The identity check opened *another website*.', p: 'People left at that step. Now it happens inside the app, and a photo that is not clear is repeated there.', then: { seed: [28, 30, 116, 226], screen: 'match', say: 'The check, inside Chek' } },
    { d: 'debt', h: 'Financial education, *as its own product*.', p: 'A credit card must pay, show past and upcoming statements, block, answer doubts and security issues, offer credit and advance payments. Financial education runs through all of it. Paying the minimum keeps you current, but barely lowers the debt, which keeps growing.', note: ['Example amounts', 'Example amounts from the prototype.'] },
    { d: 'next', h: 'Onboarding, *about 20% better*.', p: 'About 20% better over 3 months (product team result). The same model then moved to the whole Digital Wallet.', hi: 1 }],
  research: [
    { d: 'events', h: 'Each step has a name, *and a measure*.', p: 'Starting point, drop-off and completion. 11 events, defined before the launch. Tagging was set up to measure the onboarding and the card use.', tools: [PENDO] },
    { d: 'inside', h: 'The identity check moved *inside the app*.', p: 'The funnel and the tests matched: that was the step to fix.', tools: [['maze', 'Maze'], PENDO] },
    { d: 'tasks', h: 'Nine tasks, *one set of parts*.', p: 'The same parts and the same words in each one.', tools: [FIGMA, ['qualtrics', 'Qualtrics']] }],
  decisions: [
    { h: 'Identity check *inside the app*', saw: 'The check opened *another website*.', chose: 'The same check, *without leaving Chek*.', was: { screen: 'old' }, now: { screen: 'match' } },
    { h: 'Financial education *in the payment*', saw: 'With the minimum, the debt *barely goes down*.', chose: '*What is left*, shown before confirming.', now: { screen: 'pay', pay: 'min' } },
    { h: '*Contactless payment* with the phone', saw: 'A digital card has *no plastic* to show in a store.', chose: 'NFC payment *inside Chek*, in Ripley stores.', now: { screen: 'near' } }],
  flow: { h: 'From the check to *the payment*', p: 'The *11 events* follow this path.', lanes: ['Person', 'Chek', 'Ripley store'], n: [[1, 'Checks the ID'], [0, 'Activates the card'], [0, 'Holds the phone near'], [2, 'Accepts the payment'], [1, 'Shows what you owe'], [0, 'Chooses how much to pay']] },
  measured: { h: 'Onboarding, *event by event*', p: 'The groups of the 11 events. The exact name of each one is ' + TBC + '. The education work became Corta y Clara, a public platform of Banco Ripley.', rows: [
    ['Starting point', 'The person opens “Turn on your new card”', 'Measured', 1], ['Drop-off, identity', 'The check starts and does not finish', 'Measured', 1], ['Drop-off, activation', 'The activation starts and does not finish', 'Measured', 1], ['Completion', 'The card is active', 'Measured', 1], ['Onboarding of the first version', 'Product team result, over 3 months', 'About 20% better', 1]] } },

{ id: 'dollarcity', name: 'DollarCity', kind: 'Store investigations', plate: '#00a650', on: '#171A1C', ink2: ['#00763A', '#41C983'], field: ['#DDA23F', '#B57A2A', '#171A1C'], film: ['#F4F2ED', '#B57A2A', '#8F6120'],
  sum: ['One case needed *around 50 open tabs.*', '*Lead product designer.* Applaudo Studios, for DollarCity and Dollarama, 2023.', '*Improved work time*, with one screen per case. Time saved: ' + TBC + '.'],
  role: ['Lead product designer', 'Applaudo Studios, for DollarCity and Dollarama', '2023'],
  res: ['Improved work time', 'one screen per case', 'The time it saves is ' + TBC + '.'],
  /* the earlier screens, from the design file. They are never in the product stage */
  gallery: ['dc-filters', 'dc-filters-item', 'dc-results', 'dc-select', 'dc-queued', 'dc-ready', 'dc-review', 'dc-product', 'dc-new', 'dc-queue'],
  story: [
    { d: 'shift', h: 'The day starts with *an alarm*.', p: 'An agent monitors the stores from a desk. Something happened in one of them, and the agent finds out what.' },
    { d: 'sea', h: 'Around *50 tabs* open.', p: 'One tab per video. Another tab to find the product that appears in it, and another to document the evidence.', note: ['An approximate count', 'Around 50 is an approximate count.'], then: { seed: [14, 24, 364, 232], screen: 'case', v: 'play', say: 'The four sources, together' } },
    { d: 'locate', h: 'Everything *in one place*.', p: 'The video, the product search connected to Google, and the evidence, in the same view. For example, a red Skittles, searched without leaving.' },
    { d: 'hours', h: 'The time goes into *looking for things*.', p: 'Videos opened in a separate window each. Now they are saved in one place, and the company AI checks them for theft or accidents. Search, go back, start again.' },
    { d: 'calm', h: 'One case, *one screen*.', p: 'Improved work time: less searching, and each problem has a next step. Time saved: ' + TBC + '.' }],
  research: [
    { d: 'beside', h: 'I watched *live shifts*.', p: 'Context inquiry: interviews, and watching how they used the tool at the desk.', tools: [['useberry', 'Useberry'], FIGMA] },
    { d: 'issues', h: 'The old tool, *reviewed by severity*.', p: 'The severity set the order of the work.' }],
  decisions: [
    { h: 'One case, *one screen*', saw: '*Several tabs* open for each case.', chose: 'Video, receipt and notes *in the same view*.', was: { screen: 'old' }, now: { screen: 'case', v: 'play' } },
    { h: 'Video state *in writing*', saw: 'No visible state. Agents requested the same video *twice*.', chose: 'Queued, downloading, ready, or did not arrive: *always visible*.', now: { screen: 'queue' } },
    { h: 'Own queue *first*', saw: 'The day started with *everybody’s* requests.', chose: 'The day opens on *your own work*, with the filters you left.', now: { screen: 'day' } }],
  flow: { h: 'From the alarm to *the claim*', p: '*A person* decides at each step.', lanes: ['Store', 'Agent'], n: [[0, 'An alarm arrives'], [1, 'Takes the case'], [1, 'Watches the video'], [1, 'Finds the product'], [1, 'Files the claim'], [0, 'Answers, or asks for a change'], [1, 'Closes it']] },
  measured: { h: 'Tested. Time saved, *not confirmed*', p: 'The tasks were timed in *Useberry*. The figure is ' + TBC + '.', rows: [
    ['Problems in the old tool', 'Review, before the redesign', 'Listed by severity', 1], ['Tasks with the new screen', 'Useberry, with a clock', 'Tested', 1], ['Time saved per case', 'Old tool against new tool', 0]] } },

{ id: 'customs', name: 'Customs El Salvador', kind: 'Import procedures', plate: '#e05c4a', on: '#171A1C', ink2: ['#B03A28', '#F29384'], field: ['#AE5038', '#843727', '#F4F2ED'], film: ['#843727', '#5A2418', '#D9A08C'],
  sum: ['To bring a car into the country, people *filled papers by hand.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*The vehicle entry procedure* became digital.'],
  role: ['Lead product designer', 'Applaudo Studios, with a team of designers', '2021 to 2023'],
  res: ['Vehicle entry', 'from paper to digital'],
  story: [
    { d: 'paper', h: 'Everything *by hand*.', p: 'The vehicle form was requested on paper, filled in at a customs office before leaving the country or on arrival, and checked by hand.' },
    { d: 'gap', h: 'Paper at the border, *status in the office*.', p: 'Checking an approval *took a phone call*.' },
    { d: 'path', h: 'One form, *one record*.', p: 'Before arriving, the person registers and loads the data. If everything is right, a *boarding pass* is made. *APIs carry the data.*', tools: [FIGMA, ['miro', 'Miro']], then: { seed: [222, 92, 54, 96], screen: 'pass', at: '.pass footer', key: '*One code* at the border', say: 'The pass that the system makes' } },
    { d: 'gate', h: 'A machine *scans the pass*.', p: 'On arrival, cars, trucks and other vehicles are scanned. If something does not match, it is corrected on the spot, on the phone, together with the officer.' }],
  research: [
    { d: 'actors', h: 'Three user types, *one record*.', p: 'The one who approves and delegates. The one who attends and approves, with someone above. And the end user. *Mapped on one request.*', tools: [FIGMA, ['miro', 'Miro']] },
    { d: 'states', h: 'Three states, *each with a next step*.', p: 'Approved, observed or rejected, *and why*.' },
    { d: 'scan', h: 'The pass *opens the record*.', p: 'The officer scans it *at the border*.' }],
  decisions: [
    { h: 'Data entered *once*', saw: 'The paper at the border, *the status in the office*.', chose: '*One form.* Everybody else reads it.', was: { screen: 'paper' }, now: { screen: 'review' } },
    { h: 'Rejections *with a reason*', saw: 'Finding the error *took a phone call*.', chose: 'The officer marks the field. *Only that* is corrected.', now: { screen: 'back', why: '1' } },
    { h: 'One pass *at the border*', saw: '*Stamps*, signed forms and folders.', chose: '*One code* on the phone. Driver and officer read the same state.', was: { screen: 'paper' }, now: { screen: 'pass' } }],
  flow: { h: '*One path* for the vehicle entry', p: 'A rejection returns *with a reason*.', lanes: ['Importer', 'Officer', 'System'], n: [[0, 'Fills the form'], [1, 'Approves or rejects'], [2, 'Makes the pass'], [0, 'Shows it at the border'], [1, 'Scans it']], back: [1, 0] },
  measured: { h: 'Digital. Time saved, *not measured*', p: 'There is *no waiting time* from before and after to compare.', rows: [
    ['Vehicle entry became digital', 'First version', 'Done', 1], ['Expansion of the project', 'After the first version', 0], ['Time saved for the importer', 'Paper against digital', 0]] } },

{ id: 'blockchain', name: 'Blockchain 3D', kind: '3D map prototype', plate: '#22d4c8', on: '#171A1C', ink2: ['#08746C', '#22D4C8'], field: ['#3E5F6B', '#17313F', '#F4F2ED'], film: ['#17313F', '#0B1D27', '#A6A7A2'],
  sum: ['On a flat map, a place is *only a pin.*', '*Product designer.* Globant, for Blockchains Inc., 2023 to 2024.', '*Validated* by the client. Never released.'],
  role: ['Product designer', 'Globant, for Blockchains Inc.', '2023 to 2024'],
  res: ['Validated', 'by the client. Never released'],
  story: [
    { d: 'lift', h: 'From flat map *to 3D city*.', p: 'Owners place *photos and videos* on a street.', ms: 5600 },
    { d: 'flat', h: 'On a flat map, *only a pin*.', p: 'Photos and videos *lived in other apps*.' },
    { d: 'pins', h: 'Content placed *on a street*.', p: 'It is added from the phone. Visitors *tap it to open it*.', then: { seed: [160, 40, 70, 80], cap: 'bc-updated', box: [138, 236, 122, 120], key: '*Placed* on the map', say: 'The map, with the new place' } },
    { d: 'tested', h: '*Validated* by the client.', p: 'Never released, so there is *no usage data*.', hi: 1 }],
  research: [
    { d: 'sides', h: 'Two user types: *owner and visitor*.', p: 'One publishes on the map. The other one *opens it*.' },
    { d: 'build', h: 'Figma, Spline, *Unity*.', p: 'Flat, then volume, then running *on real phones*. The experience was mainly mobile, and the task was taking it to the web too.', tools: [FIGMA, ['spline', 'Spline'], ['unity', 'Unity']] }],
  decisions: [
    { h: 'The map *stays visible*', saw: 'Text *competed* with the streets.', chose: 'The controls *float* over the map.', now: { cap: 'bc-spot', box: [318, 186, 48, 160] } },
    { h: '*No menu* while choosing', saw: 'The menu could take the next tap *by mistake*.', chose: 'The panel *covers it* until the task ends.', now: { cap: 'bc-place', box: [30, 712, 314, 62] } },
    { h: 'Content *added on the map*', saw: 'Adding a video meant *another app*.', chose: 'Place it, add the video and open it *without leaving the map*.', was: { screen: 'flat', dev: 'phone' }, now: { screen: 'live' } }],
  flow: { h: 'From an address to *a post*', p: 'One owner publishes. *Any visitor* can open it.', lanes: ['Owner', 'Map', 'Visitor'], n: [[0, 'Holds a street'], [0, 'Chooses a photo or a video'], [1, 'Stands it in 3D'], [2, 'Taps it on the way'], [2, 'Goes inside the place']] },
  measured: { h: 'Validated, *never released*', p: 'There is *no data* on real use.', rows: [
    ['Prototype on real phones', 'Unity', 'Complete', 1], ['Test with the client', 'Led by the client', 'Validated', 1], ['Use by real people', 'It was never released', 0, 'Not measured']] } },

{ id: 'darwoft', go: 'brain', name: 'Second Brain', kind: 'AI assistant, UX audit', plate: '#ffc4d5', on: '#33071a', ink2: ['#A32F58', '#FFC4D5'], field: ['#DDD6C6', '#BDB39C', '#171A1C'], film: ['#F4F2ED', '#BDB39C', '#8D8570'],
  sum: ['The home, the names and the lists *were not clear.*', '*Senior product designer.* Darwoft, for a fast-growing fintech, name withheld. Joined in early October 2026, for three months.', '*A proposal*, and a plan to measure it. No results yet.'],
  role: ['Senior product designer', 'Darwoft, for a fast-growing fintech, name withheld', 'Early October 2026, three months'],
  res: ['A proposal', 'and a plan. No results yet'],
  story: [
    { d: 'ask', h: 'An internal *AI assistant*.', p: 'For employees, connected to the tools of the company. I led the *UX audit*.' },
    { d: 'names', h: 'Names that *did not explain themselves*.', p: 'I proposed names that *state the content*.', note: ['Qualitative, with examples', 'Qualitative observations. The new names are a proposal.'] },
    { d: 'audit', h: 'Findings *by severity*.', p: 'Concepts, perceptions and usability. Each finding is *an input for consistency*.', then: { seed: [264, 64, 120, 166], screen: 'home', say: 'The proposal' } },
    { d: 'plan', h: 'Proposal and *measurement plan*.', p: 'Three questions to measure. *No results yet.*' }],
  research: [
    { d: 'widgets', h: 'Too many suggestions *on the home*.', p: 'The starting point was *not clear*.', note: ['A redrawing', 'A redrawing of the idea, not the real screen.'] },
    { d: 'lists', h: 'Three lists, *three patterns*.', p: 'Similar content with different filters. It *does not scale*.' },
    { d: 'compare', h: 'Comparison with *known patterns*.', p: 'Openclaw and Harness, public tools, follow *the same principles*. They are not the client’s product.' }],
  decisions: [
    { h: 'Start from *one question*', saw: 'Many suggestions, *no clear start*.', chose: '*One input.* It shows its steps, and it asks before it writes.', was: { screen: 'oldhome' }, now: { screen: 'home' } },
    { h: '*One library* for three lists', saw: '*Three* lists, three ways to filter.', chose: '*One list*, one filter.', was: { screen: 'oldlib' }, now: { screen: 'lib' } },
    { h: 'Names that *state the content*', saw: 'Two names *did not explain* themselves.', chose: '*Conversations*, and *helpers in Slack*.', was: { screen: 'names' }, now: { screen: 'names', n1: 1, n2: 1 } }],
  flow: { h: '*A role* decides the screen', p: 'Who you are, what you need, *what the screen has*. A generic example.', lanes: ['Role', 'Needs to', 'So it has'], pairs: 1, n: [[0, 'Agent'], [1, 'Answer a case'], [2, 'The customer and the reply'], [0, 'Lead'], [1, 'Share the work'], [2, 'Who is busy, who is free']] },
  measured: { h: 'Three questions, *before* the change', p: '*No results.* This is what we will look at.', rows: [
    ['Do people find where to begin?', 'The first thing they press', 0, 'Not measured yet'], ['Do they understand the names?', 'If they open something and go back', 0, 'Not measured yet'], ['Do they come back?', 'If they return the next day', 0, 'Not measured yet']] } }
];
CASES.forEach(c => c.go ||= c.id);
/* The content of an app can come with the app: its scenes, its story and its facts. The preview of the home needs one scene with "then". */
CASES.forEach(c => { const a = APPS[c.id]; if (a.scenes) Object.assign(DRAW[c.id] ||= {}, a.scenes); if (a.facts) Object.assign(c, a.facts);
  if (a.story) { const t = c.story.find(x => x.then)?.then; c.story = a.story; if (t && !c.story.some(x => x.then)) c.story[Math.min(1, c.story.length - 1)].then = { ...t, seed: [120, 80, 160, 140] }; } });
/* Every flow is the interface rebuilt in code. The old captures are not on the site any more. */
CASES.forEach(({ id }) => { if (APPS[id].feats.some(f => f.side)) FLOWS[id] = APPS[id].feats.map((f, i) => ({ ...f, feat: i })); });
window.CAPS = () => [];

/* How I work, in six steps. */
window.METHOD = [
  ['Define', 'Users, task and *problem*.', 'User groups, surveys and *observation*.', 'users-three', [['googlesheets', 'Google Sheets'], ['maze', 'Maze']]],
  ['Check', '*Analytics and research*, compared.', 'I decide when *both agree*.', 'chart-bar', [['pendo', 'Pendo'], ['googleanalytics', 'Google Analytics']]],
  ['Prototype', 'Enough detail *to test*.', 'In Figma or in code, then *with users*.', 'cursor-click', [['figma', 'Figma'], ['anthropic', 'Claude Design']]],
  ['Build', 'In code, *with engineering*.', 'I push a branch. *Engineering approves it.*', 'git-branch', [['github', 'GitHub'], ['anthropic', 'Claude Code'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['Release', 'Checks, staging, *production*.', 'Each check runs *before the release*.', 'rocket-launch', []],
  ['Measure', 'The same metric, *after the release*.', 'The next drop-off is *the next task*.', 'repeat', [['pendo', 'Pendo'], ['qualtrics', 'Qualtrics']]]
];


/* ---------- the page of a case: the story, the product (before and after), and the detail at the end ----------
   CasePage(main, caso, { path, next }) writes the page and returns { stop }. path: 'product', 'try' and 'ui' go to the product; 'detail' opens the detail.
   Styles: css/films.css, with the prefix cp-. */
(() => {
const $ = (q, r) => r.querySelector(q), $$ = (q, r) => [...r.querySelectorAll(q)];
const OUT = '<svg class="ico" viewBox="0 0 256 256" aria-hidden="true"><path d="M216,48V96a8,8,0,0,1-16,0V67.310l-42.340,42.350a8,8,0,0,1-11.320-11.320L188.690,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM98.340,146.340,56,188.690V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.310l42.350-42.340a8,8,0,0,0-11.320-11.320Z"/></svg>';
const LOOK = c => `--pf:${c.film[0]};--ps:${c.film[1]};--pl2:${c.film[2]};--kt:light-dark(${c.ink2});--fd:${c.field[0]};--fs:${c.field[1]};--fi:${c.field[2]};--pl:${c.plate};--on:${c.on}`;
const need3D = id => id === 'blockchain' ? window.loadWorld() : Promise.resolve(false);
const sized = z => { const f = () => $$('.dr', z).forEach(v => { const k = Math.min(v.clientWidth / 400, v.clientHeight / 300); if (!k) return; v.style.setProperty('--k', k); v.style.setProperty('--ts', Math.min(1.06, Math.max(.62, 1.3 / k))); }); const ro = new ResizeObserver(f); ro.observe(z); return { f, stop: () => ro.disconnect() }; };

/* An animation with its scenes. It runs once when it is on the screen, and any press holds it. With reduced motion it is still from the start. */
function film(host, c, S, { label, unit, end }) {
  const N = S.length; let i = 0, t = 0, on = false, seen = false;
  host.innerHTML = `<div class="cp-tx"><h2 aria-live="off"></h2><p></p><div class="cp-x"></div></div><div class="cp-fr"><div class="cpt"><span><i class="rec"></i>${label} / animation</span><span></span></div><div class="cp-z"></div></div>
  <div class="cp-ct"><button type="button" class="btn cp-i" data-b aria-label="The ${unit.toLowerCase()} before">${I('arrow-left')}</button><button type="button" class="btn cp-i" data-p></button><div class="cp-sg" role="group" aria-label="${unit}s">${S.map((x, k) => `<button type="button" aria-label="${unit} ${k + 1}: ${PLAIN(x.h)}"><i></i></button>`).join('')}</div><button type="button" class="btn pr" data-n></button></div>`;
  const z = $('.cp-z', host), size = sized(z), H = $('h2', host), P = $('.cp-tx>p', host), X = $('.cp-x', host), play = $('[data-p]', host);
  const face = () => { play.innerHTML = I(on ? 'pause' : 'play'); play.setAttribute('aria-label', on ? 'Pause the animation' : 'Play the animation'); H.setAttribute('aria-live', on ? 'off' : 'polite'); };
  const show = n => { clearTimeout(t); i = n; const x = S[n]; z.innerHTML = scene(DRAW[c.id][x.d]); size.f(); if (still.matches) z.classList.add('rest');
    H.innerHTML = KEY(x.h); P.innerHTML = KEY(x.p); X.innerHTML = (x.note ? Read.info(x.note[1], x.note[0]) : '') + (x.tools ? `<div class="tools">${x.tools.map(([l, a]) => `<span>${logo(l)}${a}</span>`).join('')}</div>` : '');
    $('.cpt>:last-child', host).textContent = `${unit} ${n + 1} of ${N}`; $$('.cp-sg button', host).forEach((b, k) => { b.className = k < n ? 'was' : k === n ? 'now' : ''; k === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    $('[data-b]', host).disabled = !n; $('[data-n]', host).innerHTML = (n < N - 1 ? 'Next' : end[0]) + I(n < N - 1 ? 'arrow-right' : 'caret-down');
    if (on) { if (n < N - 1) t = setTimeout(() => show(n + 1), x.ms || 6200); else { on = false; } } face(); };
  const go = n => { on = false; n >= N ? end[1]() : n >= 0 && show(n); };
  $('[data-b]', host).onclick = () => go(i - 1); $('[data-n]', host).onclick = () => go(i + 1); $$('.cp-sg button', host).forEach((b, k) => b.onclick = () => go(k));
  play.onclick = () => { if (on) { on = false; clearTimeout(t); face(); } else { on = true; show(i === N - 1 ? 0 : i); } };
  host.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && i < N - 1) { go(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); } });
  const io = new IntersectionObserver(E => { const v = E[0].isIntersecting; if (v && !seen) { seen = true; on = !still.matches; show(0); } else if (!v && on) { on = false; clearTimeout(t); face(); } }, { threshold: .3 }); show(0); clearTimeout(t); io.observe($('.cp-fr', host));
  return { stop() { clearTimeout(t); io.disconnect(); size.stop(); } };
}

/* The product: one stage. Before and After on top, the flows beside it, all of them in a list, and the full screen. */
function product(host, c, toDetail) {
  const app = APPS[c.id], F = FLOWS[c.id].map(f => f.feat !== undefined ? { ...app.feats[f.feat], ...f } : f).map(f => ({ side: 'after', ...f })), of = s => F.filter(f => f.side === s), main = of('after').filter(f => f.main), KEYF = main.length ? main : of('after').slice(0, 5), hasB = of('before').length > 0;
  let cur = null, g = null, dead = false, back = KEYF[0], dv = 'web';
  host.innerHTML = `<header><h2>The product</h2>${hasB ? `<div class="cp-ba" role="group" aria-label="Before and after"><button type="button" data-s="before">Before</button><button type="button" data-s="after">After</button></div>` : ''}${app.mobile ? `<div class="cp-ba" role="group" aria-label="Frame"><button type="button" data-v="web" aria-pressed="true">Web</button><button type="button" data-v="phone" aria-pressed="false">Phone</button></div>` : ''}</header>
  <div class="cp-g"><div class="cp-l"><ul></ul><label class="cp-al"><span>All flows (${F.length})</span><span class="cp-se"><select>${hasB ? `<optgroup label="Before">${of('before').map(f => `<option value="${f.id}">${f.t}</option>`).join('')}</optgroup>` : ''}<optgroup label="After">${of('after').map(f => `<option value="${f.id}">${f.t}${f.tbc ? ' (to be confirmed)' : ''}</option>`).join('')}</optgroup></select>${I('caret-down')}</span></label></div>
  <div class="cp-sl"><div class="stage cp-s"><div class="cpt"><span></span><span class="cp-r"><span class="cp-w"></span><button type="button" class="cp-f">${OUT}<span>Full screen</span></button></span></div><div class="hst live"></div></div></div></div>
  <dialog class="cp-full" aria-label="${c.name}, full screen"></dialog>`;
  const stage = $('.cp-s', host), H = $('.hst', host), slot = $('.cp-sl', host), D = $('dialog', host), list = $('.cp-l ul', host), sel = $('select', host), full = $('.cp-f', host);
  const kindOf = () => { const s = g?.m?.state.screen, d = s && app.screens[s]; $('.cp-w', host).textContent = cur.tbc || d?.tbc ? 'To be confirmed' : cur.steps ? 'Real capture' : cur.side === 'before' || d?.rec ? 'Reconstructed' : 'Rebuilt in code'; };
  const names = () => { const L = cur.side === 'before' ? of('before') : KEYF.includes(cur) ? KEYF : [...KEYF, cur]; list.innerHTML = L.map(f => `<li><button type="button" data-f="${f.id}" ${f === cur ? 'aria-current="true"' : ''}>${f.t}</button>${f === cur ? `<ol>${f.does.map(d => `<li>${d}</li>`).join('')}</ol>` : ''}</li>`).join(''); };
  function open(f) { if (dead) return; g?.stop(); cur = f; if (f.side === 'after') back = f; host.dataset.side = f.side; names(); sel.value = f.id; $$('.cp-ba button', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.s === f.side));
    $('.cpt>span', stage).textContent = (hasB ? (f.side === 'before' ? 'Before / ' : 'After / ') : '') + f.t; const n = KEYF.indexOf(f), pair = f.side === 'before' && (F.find(x => x.id === f.pair) || KEYF[0]), nx = pair || KEYF[n + 1];
    H.classList.toggle('ph', dv === 'phone' || (f.steps ? !f.steps[0].img.startsWith('dc-') : (app.screens[f.show[0].st?.screen || app.start.screen].dev || app.dev) === 'phone'));
    const o = { last: pair ? 'See it after' : nx ? 'Next flow' : 'See the detail', onStep: () => requestAnimationFrame(() => dead || kindOf()), onEnd: () => { if (nx) open(nx); else { D.open && D.close(); toDetail(); } } };
    g = f.steps ? Tour(H, f, o) : Engine.guide(H, c.id, f.show, { ...o, force: dv === 'phone' ? 'phone' : '' }); kindOf(); }
  host.addEventListener('click', e => { const f = e.target.closest('[data-f]'), s = e.target.closest('[data-s]'), v = e.target.closest('[data-v]'); if (v) { dv = v.dataset.v; $$('[data-v]', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === dv)); open(cur); } else if (f) { open(F.find(x => x.id === f.dataset.f)); $(`[data-f="${cur.id}"]`, host).focus({ preventScroll: true }); } else if (s && s.dataset.s !== cur.side) open(s.dataset.s === 'before' ? of('before').find(x => x.pair === cur.id) || of('before')[0] : F.find(x => x.id === cur.pair) || back); });
  sel.onchange = () => open(F.find(x => x.id === sel.value));
  /* the same stage moves to the dialog, so the flow stays where it was */
  const label = t => { full.lastElementChild.textContent = t; full.firstElementChild.outerHTML = t === 'Close' ? I('x') : OUT; };
  const calm = () => { stage.getAnimations({ subtree: true }).forEach(a => { try { a.finish(); } catch (e) { a.cancel(); } }); $$('.mod', stage).forEach(e => e.remove()); };
  full.onclick = () => { calm(); if (D.open) return D.close(); slot.style.height = slot.offsetHeight + 'px'; D.append(stage); label('Close'); D.showModal(); full.focus(); };
  D.addEventListener('close', () => { slot.append(stage); slot.style.height = ''; label('Full screen'); if (!dead) full.focus({ preventScroll: true }); });
  let first = true; const io = new IntersectionObserver(E => { if (!E[0].isIntersecting || !first) return; first = false; io.disconnect(); open(KEYF[0]); need3D(c.id).then(ok => { if (ok && !dead) g.refresh(); }); }, { rootMargin: '120px' }); io.observe(stage); cur = KEYF[0]; host.dataset.side = 'after'; names(); sel.value = cur.id; $$('.cp-ba button', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.s === 'after')); H.classList.toggle('ph', app.dev === 'phone');
  return { stop() { dead = true; io.disconnect(); D.open && D.close(); g?.stop(); } };
}

/* The detail: only when a person opens it. */
const say = ([, , v, ok, w]) => ok === 1 ? v : ok || w || 'To be confirmed';
const detail = c => `<dl class="cp-ro"><div><dt>Role</dt><dd>${c.role[0]}</dd></div><div><dt>Company</dt><dd>${c.role[1]}</dd></div><div><dt>When</dt><dd>${c.role[2]}</dd></div></dl>
  <section><h3>Research</h3><div class="cp-fm sm"></div></section>
  <section><h3>Decisions</h3><ul class="cp-de">${c.decisions.map(d => `<li><h4>${KEY(d.h)}</h4><dl><div><dt>Before</dt><dd>${PLAIN(d.saw)}</dd></div><div><dt>After</dt><dd>${PLAIN(d.chose)}</dd></div></dl></li>`).join('')}</ul></section>
  <section><h3>How it works</h3><p class="cp-p">${KEY(c.flow.p)}</p><ol class="cp-fl">${c.flow.n.map(([l, t, x]) => `<li><small>${c.flow.lanes[l]}</small><b>${t}</b>${x ? `<em>${x}</em>` : ''}</li>`).join('')}</ol></section>
  <section><h3>What was measured</h3><p class="cp-p">${KEY(c.measured.p)}</p><ul class="cp-ms">${c.measured.rows.map(r => `<li><b>${r[0]}</b><span>${r[1]}</span><em>${KEY(say(r))}</em></li>`).join('')}</ul></section>`;

window.CasePage = (main, c, { path = '', next } = {}) => {
  const live = [], keep = x => (live.push(x), x), nx = next || CASES[(CASES.indexOf(c) + 1) % CASES.length], res = PLAIN(c.name);
  main.innerHTML = `<article class="cp" style="${LOOK(c)}" data-case="${c.id}"><h1 class="cp-n"><i class="sqr"></i>${res}<span>${c.kind}</span></h1><nav class="cp-ix" aria-label="Sections"><button type="button" data-s="story">Story</button><button type="button" data-s="product">Product</button><button type="button" data-s="detail">Detail</button></nav><section class="cp-fm cp-st" aria-label="Story"></section><section class="cp-pr" id="product" aria-label="Product"></section>
  ${c.gallery ? `<details class="cp-dt cp-ga"><summary><h2>Explorations · Wireframes · Figma</h2><span>${c.gallery.length} earlier screens</span>${I('plus')}</summary><ul>${c.gallery.map(k => `<li><button type="button" data-k="${k}" aria-label="${CAPNAME[k]}, open larger"><img src="img/ui/${k}.webp" width="${CAPSIZE[k][0]}" height="${CAPSIZE[k][1]}" loading="lazy" alt="Earlier design: ${CAPNAME[k]}"></button><span>${CAPNAME[k]}</span></li>`).join('')}</ul><dialog class="cp-full cp-big" aria-label="Earlier design"></dialog></details>` : ''}
  <details class="cp-dt" id="detail"><summary><h2>Detail</h2><span>Research, decisions and measures</span>${I('plus')}</summary><div class="cp-db"></div></details><nav class="cp-nx" aria-label="Next case"><a href="#${nx.go}"><small>Next case</small><b>${nx.name}</b>${I('arrow-right')}</a></nav></article>`;
  const P = $('.cp-pr', main), T = $('#detail', main), G = $('.cp-ga', main), to = e => e.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' });
  const fill = () => { const b = $('.cp-db', T); if (b.firstChild) return; b.innerHTML = detail(c); if (c.research?.length) keep(film($('.cp-fm', b), c, c.research, { label: 'Detail', unit: 'Note', end: ['Decisions', () => to($('.cp-de', b).parentNode)] })); $$('.cp-p,.cp-de dd', b).forEach(e => Read.terms(e)); };
  const more = () => { T.open = true; fill(); to(T); };
  if (G) { const D = $('dialog', G); G.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { D.innerHTML = `<div class="cpt"><span>${CAPNAME[b.dataset.k]}</span><button type="button" class="cp-f" data-x>${I('x')}Close</button></div><div class="cp-im">${b.innerHTML}</div>`; D.showModal(); } else if (e.target === D || e.target.closest('[data-x]')) D.close(); }); keep({ stop: () => D.open && D.close() }); }
  T.addEventListener('toggle', () => T.open && fill());
  const IX = { story: $('.cp-st', main), product: P, detail: T }; $$('.cp-ix [data-s]', main).forEach(b => b.addEventListener('click', () => { if (b.dataset.s === 'detail') { T.open = true; fill(); } to(IX[b.dataset.s]); }));
  keep(film($('.cp-st', main), c, c.story, { label: 'Story', unit: 'Scene', end: ['The product', () => to(P)] })); keep(product(P, c, more));
  if (/^(product|try|ui)$/.test(path)) P.scrollIntoView({ block: 'start' }); if (path === 'detail') { T.open = true; fill(); T.scrollIntoView({ block: 'start' }); }
  return { stop() { live.forEach(x => x.stop()); } };
};
})();
