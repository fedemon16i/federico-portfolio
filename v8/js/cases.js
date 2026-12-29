/* The six cases. Every fact comes from Federico, his resume or the older case pages.
   What is not confirmed says "to be confirmed", in the text that people read.
   sum    the summary at the top of every path: problem, role, result
   story  four scenes in motion graphics: what it was, the problem, what I did, what happened
   detail research, then decisions, then how it works, then what was measured */
window.STORY = [['What it was', 'What'], ['The problem', 'Problem'], ['What I did', 'My part'], ['What happened', 'Result']];
window.DETAIL = [['Research', 'Research'], ['Decisions', 'Decisions'], ['How it works', 'Flow'], ['What was measured', 'Measured']];
const TBC = 'to be confirmed';
const PENDO = ['pendo', 'Pendo'], FIGMA = ['figma', 'Figma'], CCODE = ['anthropic', 'Claude Code'];

window.CASES = [
{ id: 'ey', name: 'EY Fabric', kind: 'Software marketplace', plate: '#ffe600', on: '#1a1a1a',
  sum: ['People left the request form, and nobody could see where.', 'Senior UX and product strategist. Globant, for Ernst & Young, 2024 to 2026.', 'About 45 percentage points lower exit rate at the Configure step.'],
  big: ['About 45', 'percentage points lower exit rate'],
  story: [
    { d: 'place', h: 'A marketplace inside EY.', p: 'Publishers put software, licenses, artifacts and code packages in one place. Teams use them to build.' },
    { d: 'form', h: 'To get one, you filled a form by hand.', p: 'There were more than 200 forms. People left halfway.', note: '“More than 200” is Federico’s count, ' + TBC + ' with EY.' },
    { d: 'replay', h: 'I found the step, and then the field.', p: 'Pendo showed the step where people left. The replays showed them stopped at one field.' },
    { d: 'drop', h: 'About 45 fewer of every 100 leave at that step.', p: 'It is the same step, measured again in Pendo after the release.', note: 'Each line is one person of 100. The exact figures belong to EY.' }],
  research: [
    { d: 'names', h: 'First, every part of the screen got a name.', p: 'With names, Pendo can say what people do.', tools: [PENDO, CCODE] },
    { d: 'funnel', h: 'Pendo showed the step.', p: 'People reached Configure, and left there.', tools: [PENDO], note: 'The shape is redrawn. The exact figures belong to EY.' },
    { d: 'replay', h: 'The replays confirmed the field.', p: 'People stopped at the contact person. The form never said who to choose.', tools: [['pendo', 'Pendo session replay']] },
    { d: 'fork', h: 'With a hypothesis, we went to groups of users.', p: 'When time was short, we fixed what the replays already showed.', tools: [['maze', 'Maze'], ['qualtrics', 'Qualtrics'], ['optimal', 'Optimal']] },
    { d: 'ab', h: 'With the UX group, we chose what to measure.', p: 'For example, a new button against the previous one.', note: 'An example of the comparison. The clicks are drawn, not data.' }],
  decisions: [
    { h: 'Say what people need before the form opens', saw: 'People met fields they did not expect, in the middle of the form.', chose: 'A short list first. The form opens when everything is ready.', was: { screen: 'before' }, now: { screen: 'check', bill: 1 } },
    { h: 'Explain the field where people stopped', saw: 'The contact field opened a list of names, with no help.', chose: 'A question in plain words, the reason, and the right people first.', disc: 'One generic block of instructions.', was: { screen: 'before' }, now: { screen: 'picker' } },
    { h: 'Give publishers a first draft', saw: 'Many items had one line of description, so nobody could compare them.', chose: 'AI writes the draft. The publisher corrects it and publishes it.', disc: 'An empty text box.', was: { screen: 'pub1' }, now: { screen: 'pub2', pq: 3 } }],
  flow: { h: 'From the publisher to the team', p: 'Pendo reads every step. The third one is where people used to leave.', lanes: ['Publisher', 'Team', 'Approver'], n: [[0, 'Publishes an item'], [1, 'Finds it in the catalog'], [1, 'Configures it', 'People left here'], [2, 'Approves the request'], [1, 'Uses it in the project']] },
  measured: { h: 'The exit rate went down after the release', p: 'The change came first, and then the drop. Other things may have helped too.', rows: [
    ['Exit rate at Configure', 'Pendo, before and after the release', 'About 45 points lower', 1], ['Average quality of an item', 'After the changes for publishers', 0], ['Period and number of sessions', 'Pendo', 0], ['More than 200 manual forms', 'Federico’s count', 0]] } },

{ id: 'chek', name: 'Chek', kind: 'Digital credit card', plate: '#9b6cff', on: '#140a28',
  sum: ['In the first credit card, people left at the identity check.', 'Lead product designer, with a team of designers. Applaudo Studios, 2021 to 2023.', 'Onboarding improved by about 20%, Federico’s approximate figure.'],
  big: ['About 20%', 'better onboarding. Federico’s approximate figure'],
  story: [
    { d: 'card', h: 'A digital credit card.', p: 'Chek is a wallet, acquired by Banco Ripley. This was its first credit card.' },
    { d: 'jump', h: 'To check your identity, it sent you to another website.', p: 'That is where people left.' },
    { d: 'debt', h: 'I made the card explain itself.', p: 'Before you pay, it tells you that the minimum barely reduces what you owe.', note: 'Example amounts from the prototype.' },
    { d: 'next', h: 'Onboarding improved by about 20%.', p: 'That is my approximate figure, for the first version.', note: 'The starting point and the period are ' + TBC + '.' }],
  research: [
    { d: 'jump', h: 'The funnel and the tests showed where people left.', p: 'It was the identity check. It opened another website.', tools: [['maze', 'Maze'], PENDO] },
    { d: 'six', h: 'We drew everything you do with a card.', p: 'Six tasks, with the same parts and the same words.', tools: [FIGMA, ['qualtrics', 'Qualtrics']] },
    { d: 'signals', h: 'We left 11 signals before the launch.', p: 'So the team could see where people stop from the first day.', tools: [PENDO] }],
  decisions: [
    { h: 'Check the identity inside the app', saw: 'The check opened another website, and people left there.', chose: 'The same check, without leaving Chek.', was: { screen: 'old' }, now: { screen: 'match' } },
    { h: 'Teach while people pay', saw: 'With the minimum payment, the debt barely goes down.', chose: 'The app shows what is left, before you confirm.', now: { screen: 'pay', pay: 'min' } },
    { h: 'Pay with Chek, near the terminal', saw: 'The card is digital, and it works only in Ripley stores.', chose: 'Its own contactless payment, inside Chek.', now: { cap: 'ck-near', box: [30, 122, 362, 152] } }],
  flow: { h: 'From the check to the payment', p: 'The 11 signals follow this path.', lanes: ['Person', 'Chek', 'Ripley store'], n: [[1, 'Checks the ID'], [0, 'Activates the card'], [0, 'Holds the phone near'], [2, 'Accepts the payment'], [1, 'Shows what you owe'], [0, 'Chooses how much to pay']] },
  measured: { h: 'Ready to be measured from the first day', p: 'The financial education work later became Corta y Clara, a public platform of Banco Ripley.', rows: [
    ['Onboarding of the first version', 'Federico’s approximate figure', 0, 'About 20% better'], ['11 signals on the path', 'Pendo, before the launch', 'Working', 1], ['Starting point and period', 'Pendo', 0]] } },

{ id: 'dollarcity', name: 'DollarCity', kind: 'Store investigations', plate: '#00a650', on: '#04160b',
  sum: ['To investigate one case, agents kept many tabs open.', 'Lead product designer. Applaudo Studios, for DollarCity and Dollarama, 2023.', 'One screen per case. Time saved: ' + TBC + '.'],
  big: ['One screen', 'per case. Time saved: ' + TBC],
  story: [
    { d: 'store', h: 'Agents who watch over the stores.', p: 'An alarm arrives. They pick it up, investigate it, and file a claim.' },
    { d: 'tabs', h: 'One case needed tab after tab.', p: 'Sales in one, video in another. The filters were empty again every day.' },
    { d: 'merge', h: 'I put the whole case on one screen.', p: 'The video, the receipt and the product are side by side.' },
    { d: 'result', h: 'From many tabs to one screen.', p: 'The time it saves is still ' + TBC + '.' }],
  research: [
    { d: 'people', h: 'I asked them how they start their day.', p: 'Interviews and live shifts, with the four roles: reviewer, senior, auditor and directive.', tools: [['useberry', 'Useberry'], FIGMA] },
    { d: 'issues', h: 'Then I reviewed the old tool, part by part.', p: 'Each problem got a severity, so we knew what to fix first.' }],
  decisions: [
    { h: 'One screen for one case', saw: 'Agents kept many tabs open for each case.', chose: 'The video, the receipt and the notes in the same place.', was: { screen: 'old' }, now: { cap: 'dc-review' } },
    { h: 'The video always says what it is doing', saw: 'A video that was ready looked the same as one that was not. People asked for it twice.', chose: 'The state is always written: in the queue, downloading, or ready.', now: { cap: 'dc-queued', box: [1184, 584, 224, 146] } },
    { h: 'Start from your own queue', saw: 'Every day began with a list of everybody’s requests.', chose: 'Each reviewer sees their own requests first. The view of everybody is one change of role away.', disc: 'Hiding that view inside a filter.', now: { cap: 'dc-queue', box: [56, 340, 1090, 392] } }],
  flow: { h: 'One case, from the alarm to the claim', p: 'A person always decides.', lanes: ['Store', 'Reviewer', 'Senior'], n: [[0, 'An alarm arrives'], [1, 'Opens the case'], [1, 'Watches the video'], [1, 'Finds the product'], [1, 'Files the claim'], [2, 'Follows the team']] },
  measured: { h: 'What we know, and what is still open', p: 'The tests had a clock. The figure needs its source before I publish it.', rows: [
    ['Problems in the old tool', 'Review, before the redesign', 'Listed by severity', 1], ['Tasks with the new screen', 'Useberry, with a clock', 'Tested', 1], ['Time saved per case', 'Old tool against new tool', 0]] } },

{ id: 'customs', name: 'Customs El Salvador', kind: 'Paper to digital', plate: '#e05c4a', on: '#1c0805',
  sum: ['To bring a car into the country, people filled papers by hand.', 'Lead product designer, with a team of designers. Applaudo Studios, 2021 to 2023.', '5 manual procedures became digital.'],
  big: ['5', 'manual procedures became digital'],
  story: [
    { d: 'paper', h: 'Every procedure was done by hand.', p: 'Under the government of Nayib Bukele, customs moved them to digital.' },
    { d: 'gap', h: 'The border had the paper. The office had the status.', p: 'To know if something was approved, somebody had to call.' },
    { d: 'path', h: 'I drew one path for all of them.', p: 'The data moves by itself, through APIs. Nobody writes it twice.', tools: [FIGMA, ['miro', 'Miro']] },
    { d: 'open', h: 'The barrier opens.', p: '5 procedures went from paper to digital. The size of the expansion after it is ' + TBC + '.' }],
  research: [
    { d: 'actors', h: 'We mapped everybody who touches one request.', p: 'Four people, four different needs, and the same record.', tools: [FIGMA, ['miro', 'Miro']] },
    { d: 'states', h: 'Then we agreed on three answers.', p: 'Each one says what happened, why, and what to do next.' },
    { d: 'scan', h: 'And we followed the pass to the border.', p: 'The officer scans it there, and the whole record opens.' }],
  decisions: [
    { h: 'Write the data only once', saw: 'The paper was at the border and the status was in the office.', chose: 'The importer fills one form at home. Everybody else reads it.', was: { screen: 'paper' }, now: { screen: 'review' } },
    { h: 'A rejection always says why', saw: 'To know what was wrong, somebody had to call.', chose: 'The officer marks the problem. The importer fixes only that.', now: { screen: 'back', why: '1' } },
    { h: 'A pass, like the one of a flight', saw: 'At the border there were stamps, signed forms and folders.', chose: 'One code on the phone. The driver and the officer read the same state.', was: { screen: 'paper' }, now: { screen: 'pass' } }],
  flow: { h: 'One path for 5 procedures', p: 'If the officer rejects it, it returns to the importer with a reason.', lanes: ['Importer', 'Officer', 'System'], n: [[0, 'Fills the form'], [1, 'Approves or rejects'], [2, 'Makes the pass'], [0, 'Shows it at the border'], [1, 'Scans it']], back: [1, 0] },
  measured: { h: 'What changed, and what nobody timed yet', p: 'I do not have the waiting time of before and after, so I do not show one.', rows: [
    ['5 procedures became digital', 'First version', 'Done', 1], ['Expansion of the project', 'After the first version', 0], ['Time saved for the importer', 'Paper against digital', 0]] } },

{ id: 'blockchain', name: 'Blockchain 3D', kind: 'A map you can visit', plate: '#22d4c8', on: '#04201e',
  sum: ['On a flat map, a place is only a pin.', 'Product designer. Globant, for Blockchains Inc., 2023 to 2024.', 'The client tested it and validated it. It was never released.'],
  big: ['Validated', 'by the client. Never released'],
  story: [
    { d: 'lift', h: 'A map that became a world.', p: 'The client had a city in 3D, and wanted people to leave their moments in it.', ms: 5600 },
    { d: 'flat', h: 'On a flat map, a place is only a pin.', p: 'The photos and the videos lived in other apps.' },
    { d: 'pins', h: 'I designed how you leave a moment on a street.', p: 'You do it from the phone. Somebody walks by, taps it, and it opens like a reel.' },
    { d: 'tested', h: 'The client tested it and validated it.', p: 'It was never released, so there are no numbers of real use.' }],
  research: [
    { d: 'sides', h: 'There are two kinds of people here.', p: 'One leaves something on the map. The other one finds it.' },
    { d: 'build', h: 'I drew it flat, gave it volume, and made it run.', p: 'We tried it in the hand, on real phones.', tools: [FIGMA, ['spline', 'Spline'], ['unity', 'Unity']] }],
  decisions: [
    { h: 'The city stays alive under the controls', saw: 'Text and streets competed for attention.', chose: 'The controls float over the world, as glass.', now: { cap: 'bc-spot', box: [318, 186, 48, 160] } },
    { h: 'While you choose, the menu disappears', saw: 'The menu could take the next tap by mistake.', chose: 'The panel covers the menu until you finish.', now: { cap: 'bc-place', box: [30, 712, 314, 62] } },
    { h: 'Everything happens on the map', saw: 'To leave a video, you had to go to another app.', chose: 'Place it, add the video, and open it, without leaving the map.', disc: 'Sending people to another app.', was: { screen: 'flat', dev: 'phone' }, now: { screen: 'live' } }],
  flow: { h: 'From a street to a story', p: 'The owner does it once. Anybody can open it.', lanes: ['Owner', 'Map', 'Visitor'], n: [[0, 'Holds a street'], [0, 'Chooses a photo or a video'], [1, 'Stands it in 3D'], [2, 'Taps it on the way'], [2, 'Goes inside the place']] },
  measured: { h: 'A prototype that works, without real use', p: 'It never reached the public, so I cannot say how people would use it.', rows: [
    ['Prototype on real phones', 'Unity', 'Complete', 1], ['Test with the client', 'Led by the client', 'Validated', 1], ['Use by real people', 'It was never released', 0, 'Not measured']] } },

{ id: 'darwoft', go: 'brain', name: 'Second Brain', kind: 'Conversational AI', plate: '#e8668f', on: '#171A1C',
  sum: ['The home, the names and the lists of an internal assistant made people guess.', 'Senior product designer. Darwoft, for a fintech company, name withheld, 2026.', 'A proposal, and a plan to measure it. No results yet.'],
  big: ['A proposal', 'and a plan to measure it. No results yet'],
  story: [
    { d: 'ask', h: 'A company built its own assistant.', p: 'Employees talk to it, and it works with the tools they already use. I was asked to audit it.' },
    { d: 'names', h: 'Some names made people guess.', p: 'A good idea is lost if its name does not say what it is.', note: 'Qualitative observations. The questions are examples, and the new names are a proposal.' },
    { d: 'compare', h: 'I put it next to Claude, Codex and ChatGPT.', p: 'People already know them. So I compared the navigation, the concepts and the names.' },
    { d: 'plan', h: 'The result is a direction, and a plan to measure it.', p: 'This work is a proposal. There are no results to show yet.' }],
  research: [
    { d: 'widgets', h: 'The home was full of suggestions.', p: 'They added no value, and people did not know where to begin.', note: 'A redrawing of the idea, not the real screen.' },
    { d: 'lists', h: 'Three similar things looked different.', p: 'Skills, routines and connections had their own list and their own filter. With more items, that does not scale.' },
    { d: 'compare', h: 'Then I looked at what people already know.', p: 'Public tools like Openclaw or Harness follow the same principles: a conversation, skills, routines and permissions.' }],
  decisions: [
    { h: 'Begin with one question', saw: 'A home full of suggestions, and no clear start.', chose: 'One box to ask. It shows its work, and it asks before it writes.', was: { screen: 'oldhome' }, now: { screen: 'home' } },
    { h: 'One library for the three', saw: 'Three lists, with three ways to filter.', chose: 'One list and one filter, for 10 items or for 1,000.', was: { screen: 'oldlib' }, now: { screen: 'lib' } },
    { h: 'Names that say what they are', saw: 'Two names did not explain themselves.', chose: 'Conversations, and helpers in Slack.', was: { screen: 'names' }, now: { screen: 'names', n1: 1, n2: 1 } }],
  flow: { h: 'In the support tool, a role decides the screen', p: 'First who you are, then what you need to do, then what the screen has. A generic example.', lanes: ['Role', 'Needs to', 'So it has'], pairs: 1, n: [[0, 'Agent'], [1, 'Answer a case'], [2, 'The customer and the reply'], [0, 'Lead'], [1, 'Share the work'], [2, 'Who is busy, who is free']] },
  measured: { h: 'Three questions, chosen before the change', p: 'There are no results. This is what we will look at.', rows: [
    ['Do people find where to begin?', 'The first thing they press', 0, 'Not measured yet'], ['Do they understand the names?', 'If they open something and go back', 0, 'Not measured yet'], ['Do they come back?', 'If they return the next day', 0, 'Not measured yet']] } }
];
CASES.forEach(c => c.go ||= c.id);

/* How I work, in six steps. */
window.METHOD = [
  ['Define', 'Who is it for, and what hurts?', 'I talk to groups, run surveys and watch people work.', 'users-three', [['googlesheets', 'Google Sheets'], ['maze', 'Maze']]],
  ['Check', 'What do the data and the people say?', 'If both point to the same place, I decide. Not by intuition.', 'chart-bar', [['pendo', 'Pendo'], ['googleanalytics', 'Google Analytics']]],
  ['Prototype', 'Make it real enough to test.', 'I draw in Figma, or build a working prototype and put it in front of people.', 'cursor-click', [['figma', 'Figma'], ['anthropic', 'Claude Design']]],
  ['Build', 'Work in the code, with engineering.', 'I push a branch. Engineering reviews it and approves it.', 'git-branch', [['github', 'GitHub'], ['anthropic', 'Claude Code'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['Release', 'Quality check, staging, production.', 'The change goes through each step before it reaches people.', 'rocket-launch', []],
  ['Measure', 'Did it work? Then, again.', 'I look at where people stop. That is the next question.', 'repeat', [['pendo', 'Pendo'], ['qualtrics', 'Qualtrics']]]
];
