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
  sum: ['People left the request form. *No data showed where.*', '*Senior UX and product strategist.* Globant, for Ernst & Young, 2024 to 2026.', '*About 45 percentage points* lower exit rate at the Configure step.'],
  role: ['Senior UX and product strategist', 'Globant, for Ernst & Young', '2024 to 2026'],
  res: ['About 45 points', 'lower exit rate', 'Percentage points, at the Configure step. Measured in Pendo before and after the release.'],
  story: [
    { d: 'place', h: 'A catalog of *internal technology*.', p: 'EY staff find licenses, artifacts and code packages, and use them *to build solutions*.' },
    { d: 'form', h: 'Access by *manual form*.', p: 'There was no data on *where people dropped off*.', note: ['Form count, ' + TBC, '“More than 200” is Federico’s count, ' + TBC + ' with EY.'] },
    { d: 'replay', h: 'The cause: *one field*.', p: 'The Pendo funnel located the step, *Configure*. The replays located the field, *Contact person*.', then: { seed: [68, 168, 264, 42], screen: 'picker', say: 'The new field' } },
    { d: 'drop', h: 'Exit rate *down about 45 points*.', p: 'Same step, measured again in Pendo *after the release*.', hi: 1, note: ['How to read it', 'Each dot is one person of 100. The exact figures belong to EY. The period and the number of sessions are ' + TBC + '.'] }],
  research: [
    { d: 'names', h: 'Tagging *first*.', p: 'I named the parts, so Pendo could report *what people do*.', tools: [PENDO, CCODE] },
    { d: 'funnel', h: 'The funnel located *the step*.', p: 'People reached *Configure* and left there.', tools: [PENDO], note: ['Redrawn shape', 'The shape is redrawn. The exact figures belong to EY.'] },
    { d: 'replay', h: 'The replays located *the field*.', p: 'Contact person opened a list *with no guidance*.', tools: [['pendo', 'Pendo session replay']] },
    { d: 'fork', h: 'Hypotheses, then *user groups*.', p: 'With little time, I fixed what the replays *already showed*. What the groups answered: ' + TBC + '.', tools: [['maze', 'Maze'], ['qualtrics', 'Qualtrics'], ['optimal', 'Optimal']] },
    { d: 'ab', h: 'Metrics agreed *with the UX group*.', p: 'For example, a new button *against the previous one*.', note: ['Drawn, not data', 'An example of the comparison. The clicks are drawn, not data.'] }],
  decisions: [
    { h: 'Requirements *before the form*', saw: 'People met those fields *halfway through*.', chose: '*A checklist* confirms the required items first.', was: { screen: 'before' }, now: { screen: 'check', bill: 1 } },
    { h: '*Guidance* in the field', saw: 'A people picker *with no guidance*.', chose: 'The expected role, help in place and *visible progress*.', was: { screen: 'before' }, now: { screen: 'picker' } },
    { h: '*A draft* for publishers', saw: '*Thin descriptions.* Items were hard to compare.', chose: 'AI drafts the text. *The publisher edits it* and publishes.', was: { screen: 'pub1' }, now: { screen: 'pub2', pq: 3 } }],
  flow: { h: 'From publisher to *team*', p: 'Pendo reads every step. People left at *the third one*.', lanes: ['Publisher', 'Team', 'Approver'], n: [[0, 'Publishes an item'], [1, 'Finds it in the catalog'], [1, 'Configures it', 'People left here'], [2, 'Approves the request'], [1, 'Uses it in the project']] },
  measured: { h: 'Exit rate, *before and after*', p: 'The drop came after the change. *Other causes* are not ruled out.', rows: [
    ['Exit rate at Configure', 'Pendo, before and after the release', 'About 45 points lower', 1], ['Average quality of an item', 'After the changes for publishers', 0], ['Period and number of sessions', 'Pendo', 0], ['More than 200 manual forms', 'Federico’s count', 0]] } },

{ id: 'chek', name: 'Chek', kind: 'Digital credit card', plate: '#7a3be0', on: '#ffffff', ink2: ['#6A2BD0', '#BFA3FF'], field: ['#C98D69', '#A2674A', '#171A1C'], film: ['#F4F2ED', '#A2674A', '#8A5A40'],
  sum: ['During onboarding, *people left at the identity check.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*About 20%* better onboarding, Federico’s approximate figure.'],
  role: ['Lead product designer', 'Applaudo Studios, with a team of designers', '2021 to 2023'],
  res: ['About 20%', 'better onboarding, approx.', 'Federico’s approximate figure, for the first version. The starting point and the period are ' + TBC + '.'],
  story: [
    { d: 'card', h: 'A *fully digital* credit card.', p: 'Inside Chek, a wallet acquired by Banco Ripley. It includes *financial education*.' },
    { d: 'jump', h: 'The identity check opened *another website*.', p: 'People *dropped off* at that step.' },
    { d: 'debt', h: 'The cost of the minimum, *before paying*.', p: 'The screen shows *what is still owed* before the payment is confirmed.', note: ['Example amounts', 'Example amounts from the prototype.'], then: { seed: [16, 72, 368, 60], screen: 'pay', pay: 'min', at: '.edu', key: '*Still* $950,000', say: 'Shown before the payment' } },
    { d: 'next', h: '*About 20%* better onboarding.', p: 'Approximate figure, for the *first version*.', hi: 1, note: ['Baseline and period, ' + TBC, 'The starting point and the period are ' + TBC + '.'] }],
  research: [
    { d: 'jump', h: 'Drop-off at *the identity check*.', p: 'The funnel and the tests *matched*. The check opened another website.', tools: [['maze', 'Maze'], PENDO] },
    { d: 'six', h: 'Six tasks, *one set of components*.', p: 'The same parts and the *same words* in each one.', tools: [FIGMA, ['qualtrics', 'Qualtrics']] },
    { d: 'signals', h: '*11 events* defined before the launch.', p: 'Pendo reported drop-off *from the first day*.', tools: [PENDO] }],
  decisions: [
    { h: 'Identity check *inside the app*', saw: 'The check opened *another website*.', chose: 'The same check, *without leaving Chek*.', was: { screen: 'old' }, now: { screen: 'match' } },
    { h: 'Financial education *in the payment*', saw: 'With the minimum, the debt *barely goes down*.', chose: '*What is left*, shown before confirming.', now: { screen: 'pay', pay: 'min' } },
    { h: '*Contactless payment* with the phone', saw: 'The digital card works *only in Ripley stores*.', chose: 'NFC payment *inside Chek*.', now: { cap: 'ck-near', box: [30, 122, 362, 152] } }],
  flow: { h: 'From the check to *the payment*', p: 'The *11 events* follow this path.', lanes: ['Person', 'Chek', 'Ripley store'], n: [[1, 'Checks the ID'], [0, 'Activates the card'], [0, 'Holds the phone near'], [2, 'Accepts the payment'], [1, 'Shows what you owe'], [0, 'Chooses how much to pay']] },
  measured: { h: 'Instrumented *before the launch*', p: 'The financial education work became *Corta y Clara*, a public platform of Banco Ripley.', rows: [
    ['Onboarding of the first version', 'Federico’s approximate figure', 0, 'About 20% better'], ['11 events on the path', 'Pendo, before the launch', 'Working', 1], ['Starting point and period', 'Pendo', 0]] } },

{ id: 'dollarcity', name: 'DollarCity', kind: 'Store investigations', plate: '#00a650', on: '#171A1C', ink2: ['#00763A', '#41C983'], field: ['#DDA23F', '#B57A2A', '#171A1C'], film: ['#F4F2ED', '#B57A2A', '#8F6120'],
  sum: ['One case needed *several open tabs.*', '*Lead product designer.* Applaudo Studios, for DollarCity and Dollarama, 2023.', '*One screen* per case. Time saved: ' + TBC + '.'],
  role: ['Lead product designer', 'Applaudo Studios, for DollarCity and Dollarama', '2023'],
  res: ['One screen', 'per case, not several tabs', 'The time it saves is ' + TBC + '.'],
  story: [
    { d: 'store', h: 'Remote *store monitoring*.', p: 'Agents receive alarms, investigate and *file claims*.' },
    { d: 'tabs', h: 'One case, *several tabs*.', p: 'Sales in one, video in another. The filters *reset every session*.' },
    { d: 'merge', h: 'One case, *one screen*.', p: 'Video, receipt and product *in the same view*.', then: { seed: [60, 22, 280, 238], screen: 'case', v: 'play', say: 'The four sources, together' } },
    { d: 'result', h: 'Several tabs *became one screen*.', p: 'Time saved: ' + TBC + '.' }],
  research: [
    { d: 'people', h: 'Research with *four roles*.', p: 'Interviews and observation of *live shifts*.', tools: [['useberry', 'Useberry'], FIGMA] },
    { d: 'issues', h: 'The old tool, *reviewed by severity*.', p: 'The severity *set the order* of the work.' }],
  decisions: [
    { h: 'One case, *one screen*', saw: '*Several tabs* open for each case.', chose: 'Video, receipt and notes *in the same view*.', was: { screen: 'old' }, now: { cap: 'dc-review' } },
    { h: 'Video state *in writing*', saw: 'No visible state. Agents requested the same video *twice*.', chose: 'Queued, downloading or ready, *always visible*.', now: { cap: 'dc-queued', box: [1184, 584, 224, 146] } },
    { h: 'Own queue *first*', saw: 'The day started with *everybody’s* requests.', chose: 'Reviewers open on *their own*. The global view is one role switch away.', now: { cap: 'dc-queue', box: [56, 340, 1090, 392] } }],
  flow: { h: 'From the alarm to *the claim*', p: '*A person* decides at each step.', lanes: ['Store', 'Reviewer', 'Senior'], n: [[0, 'An alarm arrives'], [1, 'Opens the case'], [1, 'Watches the video'], [1, 'Finds the product'], [1, 'Files the claim'], [2, 'Follows the team']] },
  measured: { h: 'Tested. Time saved, *not confirmed*', p: 'The tasks were timed in *Useberry*. The figure is ' + TBC + '.', rows: [
    ['Problems in the old tool', 'Review, before the redesign', 'Listed by severity', 1], ['Tasks with the new screen', 'Useberry, with a clock', 'Tested', 1], ['Time saved per case', 'Old tool against new tool', 0]] } },

{ id: 'customs', name: 'Customs El Salvador', kind: 'Import procedures', plate: '#e05c4a', on: '#171A1C', ink2: ['#B03A28', '#F29384'], field: ['#AE5038', '#843727', '#F4F2ED'], film: ['#843727', '#5A2418', '#D9A08C'],
  sum: ['To bring a car into the country, people *filled papers by hand.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*5 manual procedures* became digital.'],
  role: ['Lead product designer', 'Applaudo Studios, with a team of designers', '2021 to 2023'],
  res: ['5 procedures', 'from paper to digital'],
  story: [
    { d: 'paper', h: 'Procedures *on paper*.', p: 'Stamps, signatures and folders, until the *digitization under the Bukele government*.' },
    { d: 'gap', h: 'Paper at the border, *status in the office*.', p: 'Checking an approval *took a phone call*.' },
    { d: 'path', h: 'One form, *one record*.', p: 'The importer fills it on the web and the officer approves it. *APIs carry the data.*', tools: [FIGMA, ['miro', 'Miro']], then: { seed: [222, 92, 54, 96], screen: 'pass', at: '.pass footer', key: '*One code* at the border', say: 'The pass that the system makes' } },
    { d: 'gate', h: 'A machine *scans the pass*.', p: '*5 procedures*, from paper to digital. Expansion: ' + TBC + '.' }],
  research: [
    { d: 'actors', h: 'Four people, *one record*.', p: 'Importer, broker, driver and officer, *mapped on one request*.', tools: [FIGMA, ['miro', 'Miro']] },
    { d: 'states', h: 'Three states, *each with a next step*.', p: 'Approved, observed or rejected, *and why*.' },
    { d: 'scan', h: 'The pass *opens the record*.', p: 'The officer scans it *at the border*.' }],
  decisions: [
    { h: 'Data entered *once*', saw: 'The paper at the border, *the status in the office*.', chose: '*One form.* Everybody else reads it.', was: { screen: 'paper' }, now: { screen: 'review' } },
    { h: 'Rejections *with a reason*', saw: 'Finding the error *took a phone call*.', chose: 'The officer marks the field. *Only that* is corrected.', now: { screen: 'back', why: '1' } },
    { h: 'One pass *at the border*', saw: '*Stamps*, signed forms and folders.', chose: '*One code* on the phone. Driver and officer read the same state.', was: { screen: 'paper' }, now: { screen: 'pass' } }],
  flow: { h: '*One path* for 5 procedures', p: 'A rejection returns *with a reason*.', lanes: ['Importer', 'Officer', 'System'], n: [[0, 'Fills the form'], [1, 'Approves or rejects'], [2, 'Makes the pass'], [0, 'Shows it at the border'], [1, 'Scans it']], back: [1, 0] },
  measured: { h: 'Digital. Time saved, *not measured*', p: 'There is *no waiting time* from before and after to compare.', rows: [
    ['5 procedures became digital', 'First version', 'Done', 1], ['Expansion of the project', 'After the first version', 0], ['Time saved for the importer', 'Paper against digital', 0]] } },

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
    { d: 'build', h: 'Figma, Spline, *Unity*.', p: 'Flat, then volume, then running *on real phones*.', tools: [FIGMA, ['spline', 'Spline'], ['unity', 'Unity']] }],
  decisions: [
    { h: 'The map *stays visible*', saw: 'Text *competed* with the streets.', chose: 'The controls *float* over the map.', now: { cap: 'bc-spot', box: [318, 186, 48, 160] } },
    { h: '*No menu* while choosing', saw: 'The menu could take the next tap *by mistake*.', chose: 'The panel *covers it* until the task ends.', now: { cap: 'bc-place', box: [30, 712, 314, 62] } },
    { h: 'Content *added on the map*', saw: 'Adding a video meant *another app*.', chose: 'Place it, add the video and open it *without leaving the map*.', was: { screen: 'flat', dev: 'phone' }, now: { screen: 'live' } }],
  flow: { h: 'From an address to *a post*', p: 'One owner publishes. *Any visitor* can open it.', lanes: ['Owner', 'Map', 'Visitor'], n: [[0, 'Holds a street'], [0, 'Chooses a photo or a video'], [1, 'Stands it in 3D'], [2, 'Taps it on the way'], [2, 'Goes inside the place']] },
  measured: { h: 'Validated, *never released*', p: 'There is *no data* on real use.', rows: [
    ['Prototype on real phones', 'Unity', 'Complete', 1], ['Test with the client', 'Led by the client', 'Validated', 1], ['Use by real people', 'It was never released', 0, 'Not measured']] } },

{ id: 'darwoft', go: 'brain', name: 'Second Brain', kind: 'AI assistant, UX audit', plate: '#ffc4d5', on: '#33071a', ink2: ['#A32F58', '#FFC4D5'], field: ['#DDD6C6', '#BDB39C', '#171A1C'], film: ['#F4F2ED', '#BDB39C', '#8D8570'],
  sum: ['The home, the names and the lists *were not clear.*', '*Senior product designer.* Darwoft, for a fintech company, name withheld, 2026.', '*A proposal*, and a plan to measure it. No results yet.'],
  role: ['Senior product designer', 'Darwoft, for a fintech company, name withheld', '2026'],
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

/* How I work, in six steps. */
window.METHOD = [
  ['Define', 'Users, task and *problem*.', 'User groups, surveys and *observation*.', 'users-three', [['googlesheets', 'Google Sheets'], ['maze', 'Maze']]],
  ['Check', '*Analytics and research*, compared.', 'I decide when *both agree*.', 'chart-bar', [['pendo', 'Pendo'], ['googleanalytics', 'Google Analytics']]],
  ['Prototype', 'Enough detail *to test*.', 'In Figma or in code, then *with users*.', 'cursor-click', [['figma', 'Figma'], ['anthropic', 'Claude Design']]],
  ['Build', 'In code, *with engineering*.', 'I push a branch. *Engineering approves it.*', 'git-branch', [['github', 'GitHub'], ['anthropic', 'Claude Code'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['Release', 'Checks, staging, *production*.', 'Each check runs *before the release*.', 'rocket-launch', []],
  ['Measure', 'The same metric, *after the release*.', 'The next drop-off is *the next task*.', 'repeat', [['pendo', 'Pendo'], ['qualtrics', 'Qualtrics']]]
];
