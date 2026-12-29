/* The six cases. Every fact comes from Federico, his resume or the older case pages.
   What is not confirmed says "to be confirmed", in the text that people read.
   *word* is the key word of a block: the page sets it apart. One per block.
   field  the flat color behind the screens, its darker tone for the shadow, and the ink on it
   film   inside an animation: the face of a panel, its shade, and the thin lines
   then   in the previews of the home: the screen that is born from the drawing. seed: the part of the drawing (400 x 300) it grows from
   sum    the summary at the top of every path: problem, role, result
   story  four scenes in motion graphics: what it was, the problem, what I did, what happened
   detail research, then decisions, then how it works, then what was measured */
window.STORY = [['What it was', 'What'], ['The problem', 'Problem'], ['What I did', 'My part'], ['What happened', 'Result']];
window.DETAIL = [['Research', 'Research'], ['Decisions', 'Decisions'], ['How it works', 'Flow'], ['What was measured', 'Measured']];
const TBC = 'to be confirmed';
const PENDO = ['pendo', 'Pendo'], FIGMA = ['figma', 'Figma'], CCODE = ['anthropic', 'Claude Code'];

window.CASES = [
{ id: 'ey', name: 'EY Fabric', kind: 'Software marketplace', plate: '#ffe600', on: '#171A1C', field: ['#17313F', '#0B1D27', '#F4F2ED'], film: ['#3E5F6B', '#0B1D27', '#A6A7A2'],
  sum: ['People left the request form. *Nobody could see where.*', '*Senior UX and product strategist.* Globant, for Ernst & Young, 2024 to 2026.', '*About 45 percentage points* lower exit rate at the Configure step.'],
  big: ['About 45 points', 'lower exit rate at one step'],
  story: [
    { d: 'place', h: 'A *marketplace* inside EY.', p: 'Software, licenses, artifacts and code packages in *one place*.' },
    { d: 'form', h: 'You filled a *form* by hand.', p: 'More than 200 forms. People *left halfway*.', note: '“More than 200” is Federico’s count, ' + TBC + ' with EY.' },
    { d: 'replay', h: 'I found *one field*.', p: 'Pendo showed the step. The replays showed where they stopped. So the field became *a question*.', then: { seed: [80, 166, 240, 26], screen: 'picker', say: 'The new field' } },
    { d: 'drop', h: '*About 45 fewer* of every 100 leave.', p: 'The *same step*, measured again in Pendo after the release.', note: 'Each line is one person of 100. The exact figures belong to EY.' }],
  research: [
    { d: 'names', h: 'Every part got *a name*.', p: 'With names, Pendo can say *what people do*.', tools: [PENDO, CCODE] },
    { d: 'funnel', h: 'Pendo showed *the step*.', p: 'People reached *Configure*, and left there.', tools: [PENDO], note: 'The shape is redrawn. The exact figures belong to EY.' },
    { d: 'replay', h: 'The replays showed *the field*.', p: 'They stopped at the contact person. The form *never said who* to choose.', tools: [['pendo', 'Pendo session replay']] },
    { d: 'fork', h: 'A hypothesis, then *people*.', p: 'Short of time, we fixed what the replays *already showed*.', tools: [['maze', 'Maze'], ['qualtrics', 'Qualtrics'], ['optimal', 'Optimal']] },
    { d: 'ab', h: 'We chose *what to measure*.', p: 'With the UX group. For example, *a new button* against the previous one.', note: 'An example of the comparison. The clicks are drawn, not data.' }],
  decisions: [
    { h: 'Say what you need *first*', saw: 'Fields that nobody expected, *in the middle* of the form.', chose: '*A short list.* The form opens when everything is ready.', was: { screen: 'before' }, now: { screen: 'check', bill: 1 } },
    { h: 'Ask *a question*', saw: 'A list of names, *with no help*.', chose: '*Plain words*, the reason, and the right people first.', disc: 'One generic block of instructions.', was: { screen: 'before' }, now: { screen: 'picker' } },
    { h: 'Give a *first draft*', saw: '*One line* of description. Nobody could compare.', chose: '*AI writes the draft.* The publisher corrects it and publishes it.', disc: 'An empty text box.', was: { screen: 'pub1' }, now: { screen: 'pub2', pq: 3 } }],
  flow: { h: 'From publisher to *team*', p: 'Pendo reads every step. People used to leave at *the third one*.', lanes: ['Publisher', 'Team', 'Approver'], n: [[0, 'Publishes an item'], [1, 'Finds it in the catalog'], [1, 'Configures it', 'People left here'], [2, 'Approves the request'], [1, 'Uses it in the project']] },
  measured: { h: 'Then the exit rate *went down*', p: 'First the change, then the drop. *Other things* may have helped too.', rows: [
    ['Exit rate at Configure', 'Pendo, before and after the release', 'About 45 points lower', 1], ['Average quality of an item', 'After the changes for publishers', 0], ['Period and number of sessions', 'Pendo', 0], ['More than 200 manual forms', 'Federico’s count', 0]] } },

{ id: 'chek', name: 'Chek', kind: 'Digital credit card', plate: '#7a3be0', on: '#ffffff', field: ['#C98D69', '#A2674A', '#171A1C'], film: ['#F4F2ED', '#A2674A', '#8A5A40'],
  sum: ['In the first credit card, *people left at the identity check.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*About 20%* better onboarding, Federico’s approximate figure.'],
  big: ['About 20%', 'better onboarding, Federico’s approximate figure'],
  story: [
    { d: 'card', h: 'A *digital* credit card.', p: 'Chek is a wallet, acquired by Banco Ripley. This was its *first card*.' },
    { d: 'jump', h: 'It sent you to *another website*.', p: 'To check your identity. *People left there.*' },
    { d: 'debt', h: 'The card *explains itself*.', p: 'Before you pay, it says that the minimum *barely reduces* what you owe.', note: 'Example amounts from the prototype.', then: { seed: [16, 58, 368, 34], screen: 'pay', pay: 'min', at: '.edu', key: '*Still* $950,000', say: 'It says it before you pay' } },
    { d: 'next', h: '*About 20%* better onboarding.', p: 'My *approximate* figure, for the first version.', note: 'The starting point and the period are ' + TBC + '.' }],
  research: [
    { d: 'jump', h: 'People left at *one check*.', p: 'Funnel and tests agreed: the *identity check*. It opened another website.', tools: [['maze', 'Maze'], PENDO] },
    { d: 'six', h: '*Six tasks* for one card.', p: 'The same parts, the *same words*.', tools: [FIGMA, ['qualtrics', 'Qualtrics']] },
    { d: 'signals', h: '*11 signals* before the launch.', p: 'The team could see where people stop, from the *first day*.', tools: [PENDO] }],
  decisions: [
    { h: 'Check *inside* the app', saw: 'The check opened *another website*. People left.', chose: 'The same check, *without leaving Chek*.', was: { screen: 'old' }, now: { screen: 'match' } },
    { h: '*Teach* while people pay', saw: 'With the minimum, the debt *barely goes down*.', chose: '*What is left*, shown before you confirm.', now: { screen: 'pay', pay: 'min' } },
    { h: '*Hold it near*, and pay', saw: 'A digital card that works *only in Ripley stores*.', chose: 'Its own *contactless* payment, inside Chek.', now: { cap: 'ck-near', box: [30, 122, 362, 152] } }],
  flow: { h: 'From the check to *the payment*', p: 'The *11 signals* follow this path.', lanes: ['Person', 'Chek', 'Ripley store'], n: [[1, 'Checks the ID'], [0, 'Activates the card'], [0, 'Holds the phone near'], [2, 'Accepts the payment'], [1, 'Shows what you owe'], [0, 'Chooses how much to pay']] },
  measured: { h: 'Measured from *the first day*', p: 'The financial education work became *Corta y Clara*, a public platform of Banco Ripley.', rows: [
    ['Onboarding of the first version', 'Federico’s approximate figure', 0, 'About 20% better'], ['11 signals on the path', 'Pendo, before the launch', 'Working', 1], ['Starting point and period', 'Pendo', 0]] } },

{ id: 'dollarcity', name: 'DollarCity', kind: 'Store investigations', plate: '#00a650', on: '#171A1C', field: ['#DDA23F', '#B57A2A', '#171A1C'], film: ['#F4F2ED', '#B57A2A', '#8F6120'],
  sum: ['One case needed *many open tabs.*', '*Lead product designer.* Applaudo Studios, for DollarCity and Dollarama, 2023.', '*One screen* per case. Time saved: ' + TBC + '.'],
  big: ['One screen', 'per case. Time saved: ' + TBC],
  story: [
    { d: 'store', h: 'They *watch over* the stores.', p: 'An alarm arrives. They investigate it, and *file a claim*.' },
    { d: 'tabs', h: 'One case, *tab after tab*.', p: 'Sales in one, video in another. The filters were *empty every day*.' },
    { d: 'merge', h: 'The whole case on *one screen*.', p: 'The video, the receipt and the product, *side by side*.', then: { seed: [104, 40, 216, 184], screen: 'case', v: 'play', say: 'The four sources, together' } },
    { d: 'result', h: 'From many tabs to *one*.', p: 'The time it saves: ' + TBC + '.' }],
  research: [
    { d: 'people', h: 'How do they *start the day*?', p: 'Interviews and live shifts, with the *four roles*.', tools: [['useberry', 'Useberry'], FIGMA] },
    { d: 'issues', h: 'The old tool, *part by part*.', p: 'Each problem got a severity. So we knew *what to fix first*.' }],
  decisions: [
    { h: 'One case, *one screen*', saw: '*Many tabs* open for each case.', chose: 'Video, receipt and notes in *the same place*.', was: { screen: 'old' }, now: { cap: 'dc-review' } },
    { h: 'The video says *its state*', saw: 'Ready and not ready looked the same. People *asked twice*.', chose: '*Always written*: in the queue, downloading, or ready.', now: { cap: 'dc-queued', box: [1184, 584, 224, 146] } },
    { h: 'Start from *your queue*', saw: 'Every day began with *everybody’s* requests.', chose: '*Your own first.* The view of everybody is one change of role away.', disc: 'Hiding that view inside a filter.', now: { cap: 'dc-queue', box: [56, 340, 1090, 392] } }],
  flow: { h: 'From the alarm to *the claim*', p: '*A person* always decides.', lanes: ['Store', 'Reviewer', 'Senior'], n: [[0, 'An alarm arrives'], [1, 'Opens the case'], [1, 'Watches the video'], [1, 'Finds the product'], [1, 'Files the claim'], [2, 'Follows the team']] },
  measured: { h: 'Known, and *still open*', p: 'The tests had a clock. The figure needs *its source* before I publish it.', rows: [
    ['Problems in the old tool', 'Review, before the redesign', 'Listed by severity', 1], ['Tasks with the new screen', 'Useberry, with a clock', 'Tested', 1], ['Time saved per case', 'Old tool against new tool', 0]] } },

{ id: 'customs', name: 'Customs El Salvador', kind: 'Paper to digital', plate: '#e05c4a', on: '#171A1C', field: ['#AE5038', '#843727', '#F4F2ED'], film: ['#843727', '#5A2418', '#D9A08C'],
  sum: ['To bring a car into the country, people *filled papers by hand.*', '*Lead product designer*, with a team of designers. Applaudo Studios, 2021 to 2023.', '*5 manual procedures* became digital.'],
  big: ['5 procedures', 'from paper to digital'],
  story: [
    { d: 'paper', h: 'Everything *by hand*.', p: 'Under the government of Nayib Bukele, customs moved to *digital*.' },
    { d: 'gap', h: 'Paper here. *Status there.*', p: 'To know if something was approved, somebody *had to call*.' },
    { d: 'path', h: '*One path* for all of them.', p: 'The data moves through APIs. *Nobody writes it twice.*', tools: [FIGMA, ['miro', 'Miro']], then: { seed: [290, 146, 12, 12], screen: 'pass', at: '.pass footer', key: '*One code* at the border', say: 'The pass that the system makes' } },
    { d: 'open', h: 'The barrier *opens*.', p: '*5 procedures*, from paper to digital. The expansion after it: ' + TBC + '.' }],
  research: [
    { d: 'actors', h: 'Four people, *one record*.', p: 'We mapped *everybody* who touches one request.', tools: [FIGMA, ['miro', 'Miro']] },
    { d: 'states', h: '*Three answers*, no more.', p: 'What happened, why, and *what to do next*.' },
    { d: 'scan', h: 'We followed *the pass*.', p: 'The officer scans it at the border. *The whole record* opens.' }],
  decisions: [
    { h: 'Write it *once*', saw: 'The paper at the border, *the status in the office*.', chose: '*One form*, filled at home. Everybody else reads it.', was: { screen: 'paper' }, now: { screen: 'review' } },
    { h: 'A rejection says *why*', saw: 'To know what was wrong, somebody *had to call*.', chose: 'The officer marks the problem. *Fix only that.*', now: { screen: 'back', why: '1' } },
    { h: 'A pass, *like a flight*', saw: '*Stamps*, signed forms and folders.', chose: '*One code* on the phone. Driver and officer read the same state.', was: { screen: 'paper' }, now: { screen: 'pass' } }],
  flow: { h: '*One path* for 5 procedures', p: 'Rejected? It returns *with a reason*.', lanes: ['Importer', 'Officer', 'System'], n: [[0, 'Fills the form'], [1, 'Approves or rejects'], [2, 'Makes the pass'], [0, 'Shows it at the border'], [1, 'Scans it']], back: [1, 0] },
  measured: { h: 'Digital, but *not timed yet*', p: 'I do not have the waiting time of before and after. So *I do not show one*.', rows: [
    ['5 procedures became digital', 'First version', 'Done', 1], ['Expansion of the project', 'After the first version', 0], ['Time saved for the importer', 'Paper against digital', 0]] } },

{ id: 'blockchain', name: 'Blockchain 3D', kind: 'A map you can visit', plate: '#22d4c8', on: '#171A1C', field: ['#3E5F6B', '#17313F', '#F4F2ED'], film: ['#17313F', '#0B1D27', '#A6A7A2'],
  sum: ['On a flat map, a place is *only a pin.*', '*Product designer.* Globant, for Blockchains Inc., 2023 to 2024.', '*Validated* by the client. Never released.'],
  big: ['Validated', 'by the client. Never released'],
  story: [
    { d: 'lift', h: 'A map became *a world*.', p: 'A city in 3D, where people *leave their moments*.', ms: 5600 },
    { d: 'flat', h: 'A place was *only a pin*.', p: 'The photos and the videos lived in *other apps*.' },
    { d: 'pins', h: 'Leave a moment *on a street*.', p: 'From the phone. Somebody walks by, *taps it*, and it opens.', then: { seed: [276, 16, 108, 230], cap: 'bc-updated', box: [138, 236, 122, 120], key: '*It stands* on the map', say: 'The map, with your place' } },
    { d: 'tested', h: 'The client *validated* it.', p: 'Never released. So there are *no numbers* of real use.' }],
  research: [
    { d: 'sides', h: '*Two kinds* of people.', p: 'One leaves something on the map. The other one *finds it*.' },
    { d: 'build', h: 'Flat, volume, *running*.', p: 'We tried it in the hand, on *real phones*.', tools: [FIGMA, ['spline', 'Spline'], ['unity', 'Unity']] }],
  decisions: [
    { h: 'The city *stays in view*', saw: 'Text and streets *competed*.', chose: 'The controls *float* over the world.', now: { cap: 'bc-spot', box: [318, 186, 48, 160] } },
    { h: '*No menu* while you choose', saw: 'The menu could take the next tap *by mistake*.', chose: 'The panel *covers it* until you finish.', now: { cap: 'bc-place', box: [30, 712, 314, 62] } },
    { h: 'Everything *on the map*', saw: 'To leave a video, you went to *another app*.', chose: 'Place it, add the video, open it. *Never leave the map.*', disc: 'Sending people to another app.', was: { screen: 'flat', dev: 'phone' }, now: { screen: 'live' } }],
  flow: { h: 'From a street to *a story*', p: 'The owner does it once. *Anybody* can open it.', lanes: ['Owner', 'Map', 'Visitor'], n: [[0, 'Holds a street'], [0, 'Chooses a photo or a video'], [1, 'Stands it in 3D'], [2, 'Taps it on the way'], [2, 'Goes inside the place']] },
  measured: { h: 'It works. *Never released.*', p: 'It *never reached* the public. I cannot say how people would use it.', rows: [
    ['Prototype on real phones', 'Unity', 'Complete', 1], ['Test with the client', 'Led by the client', 'Validated', 1], ['Use by real people', 'It was never released', 0, 'Not measured']] } },

{ id: 'darwoft', go: 'brain', name: 'Second Brain', kind: 'Conversational AI', plate: '#ffc4d5', on: '#33071a', field: ['#DDD6C6', '#BDB39C', '#171A1C'], film: ['#F4F2ED', '#BDB39C', '#8D8570'],
  sum: ['The home, the names and the lists *made people guess.*', '*Senior product designer.* Darwoft, for a fintech company, name withheld, 2026.', '*A proposal*, and a plan to measure it. No results yet.'],
  big: ['A proposal', 'and a plan to measure it. No results yet'],
  story: [
    { d: 'ask', h: 'A company built *its own assistant*.', p: 'It works with the tools they already use. I was asked to *audit it*.' },
    { d: 'names', h: 'The names made people *guess*.', p: 'A good idea is lost if its name *does not say* what it is.', note: 'Qualitative observations. The questions are examples, and the new names are a proposal.' },
    { d: 'compare', h: 'I compared it with what people *already know*.', p: 'Claude, Codex, ChatGPT. The proposal begins with *one question*.', then: { seed: [164, 105, 12, 12], screen: 'home', say: 'The proposal' } },
    { d: 'plan', h: 'A direction, and *a plan*.', p: 'It is a proposal. *No results yet.*' }],
  research: [
    { d: 'widgets', h: '*Too many* suggestions.', p: 'People did not know *where to begin*.', note: 'A redrawing of the idea, not the real screen.' },
    { d: 'lists', h: 'Similar things *looked different*.', p: 'Three lists, three filters. With more items, that *does not scale*.' },
    { d: 'compare', h: 'What do people *already know*?', p: 'Public tools like Openclaw or Harness follow *the same principles*: a conversation, skills, routines and permissions.' }],
  decisions: [
    { h: 'Begin with *one question*', saw: 'Many suggestions, *no clear start*.', chose: '*One box.* It shows its work, and it asks before it writes.', was: { screen: 'oldhome' }, now: { screen: 'home' } },
    { h: '*One library* for the three', saw: '*Three* lists, three ways to filter.', chose: '*One list*, one filter. For 10 items or for 1,000.', was: { screen: 'oldlib' }, now: { screen: 'lib' } },
    { h: 'Names that *say what they are*', saw: 'Two names *did not explain* themselves.', chose: '*Conversations*, and *helpers in Slack*.', was: { screen: 'names' }, now: { screen: 'names', n1: 1, n2: 1 } }],
  flow: { h: '*A role* decides the screen', p: 'Who you are, what you need, *what the screen has*. A generic example.', lanes: ['Role', 'Needs to', 'So it has'], pairs: 1, n: [[0, 'Agent'], [1, 'Answer a case'], [2, 'The customer and the reply'], [0, 'Lead'], [1, 'Share the work'], [2, 'Who is busy, who is free']] },
  measured: { h: 'Three questions, *before* the change', p: '*No results.* This is what we will look at.', rows: [
    ['Do people find where to begin?', 'The first thing they press', 0, 'Not measured yet'], ['Do they understand the names?', 'If they open something and go back', 0, 'Not measured yet'], ['Do they come back?', 'If they return the next day', 0, 'Not measured yet']] } }
];
CASES.forEach(c => c.go ||= c.id);

/* How I work, in six steps. */
window.METHOD = [
  ['Define', 'Who is it for, and *what hurts*?', 'Groups, surveys, and *watching people work*.', 'users-three', [['googlesheets', 'Google Sheets'], ['maze', 'Maze']]],
  ['Check', 'What do *data and people* say?', 'Both point to the same place? *Then I decide.*', 'chart-bar', [['pendo', 'Pendo'], ['googleanalytics', 'Google Analytics']]],
  ['Prototype', 'Real enough *to test*.', 'In Figma, or in code. Then, *in front of people*.', 'cursor-click', [['figma', 'Figma'], ['anthropic', 'Claude Design']]],
  ['Build', 'In the code, *with engineering*.', 'I push a branch. *Engineering approves it.*', 'git-branch', [['github', 'GitHub'], ['anthropic', 'Claude Code'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['Release', 'Check, staging, *production*.', 'Each step, *before* it reaches people.', 'rocket-launch', []],
  ['Measure', 'Did it work? *Again.*', 'Where people stop is *the next question*.', 'repeat', [['pendo', 'Pendo'], ['qualtrics', 'Qualtrics']]]
];
