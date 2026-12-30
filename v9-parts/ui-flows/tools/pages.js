// Writes one page per flow from assets/data, and prints the counts. Run: node tools/pages.js
const fs=require('fs'),path=require('path'),vm=require('vm');const U=path.join(__dirname,'..')+'/';
const ctx={console,document:{currentScript:{src:'assets/icons.js'}}};ctx.window=ctx;vm.createContext(ctx);for(const f of ['icons','captures','kit','data/ey','data/chek','data/dollarcity','data/customs','data/blockchain','data/brain'])vm.runInContext(fs.readFileSync(U+'assets/'+f+'.js','utf8'),ctx,{filename:f});
const {UI}=ctx,esc=s=>s.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g,'$1').replace(/\*/g,'');
const shell=f=>{const c=UI.caseList.find(c=>c.id===f.cs);return `<!DOCTYPE html>
<html lang="en" data-case="${f.cs}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${f.t}, ${c.name}. UI flows</title>
<meta name="description" content="${esc(f.does)}">
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../../assets/flows.css">
<script>try{const t=localStorage.getItem('fm-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="top"><a href="../../index.html">UI flows</a><button type="button" class="ib" id="theme" aria-label="Dark theme" aria-pressed="false"></button></header>
<main id="main" tabindex="-1"><h1 class="vh">${f.t}, ${c.name}</h1></main>
<noscript>${f.t}. ${esc(f.does)} The screens need JavaScript.</noscript>
<script src="../../assets/icons.js"></script>
<script src="../../assets/captures.js"></script>
<script src="../../assets/kit.js"></script>
<script src="../../assets/data/${f.cs}.js"></script>
<script src="../../assets/flows.js"></script>
<script>UI.open(document.getElementById('main'), '${f.id}')</script>
</body>
</html>
`};
fs.rmSync(U+'flows',{recursive:true,force:true});
let T=[0,0,0];for(const c of UI.caseList){let r=0,q=0,u=new Set;fs.mkdirSync(U+'flows/'+c.id,{recursive:true});for(const k of c.flows){const f=UI.flows[k];fs.writeFileSync(U+'flows/'+k+'.html',shell(f));for(const s of f.steps){s.cap?(r++,u.add(s.cap)):(s.v(),q++);if(s.cap&&!UI.caps[s.cap])console.log('NO CAP',s.cap)}}
console.log(c.id,c.flows.length,'flows',r+q,'screens',r,'real',u.size,'unique',q,'rec');T[0]+=c.flows.length;T[1]+=r;T[2]+=q}console.log(T);
for(const k in UI.flows){const x=JSON.stringify(UI.flows[k],(a,b)=>typeof b=='function'?b():b);const ms=[...x.matchAll(/data-i|undefined/g)];if(ms.length)console.log('undef',k)}
