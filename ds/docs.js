(function(){
const {C,S,I}=DS,$=s=>document.querySelector(s);
const PR=[['chek','Chek'],['ey','EY Fabric'],['dollarcity','DollarCity'],['blockchains','Blockchains'],['customs','Customs'],['all','All five']];
const BASE=[['start','Start here'],['colour','Colour'],['type','Type and shape'],['fixes','What I corrected']];
const V=[...BASE.map(b=>({id:b[0],g:'Base',n:b[1]})),...S.map(s=>({id:'screen-'+s[0],g:'Screens',n:s[1],s})),...C.map(c=>({id:c[0],g:c[1],n:c[2],c}))];
let v=V[0],p='chek',stop=null,uid=0;
const unique=h=>{uid++;return h.replace(/\$([a-z])\b(?=["\s])/g,(m,k)=>k+uid)};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const lum=h=>{h=h.trim().slice(1);if(h.length===3)h=[...h].map(x=>x+x).join('');const r=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4);return .2126*r[0]+.7152*r[1]+.0722*r[2]};
const ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return ((x+.05)/(y+.05)).toFixed(1)};
const themes=()=>p==='all'?PR.slice(0,5):[PR.find(x=>x[0]===p)];
const token=(t,n)=>{const e=document.createElement('div');e.dataset.ds=t;document.body.append(e);const r=n.map(k=>getComputedStyle(e).getPropertyValue(k).trim());e.remove();return r};

const FIX=[
['Chek','Secondary text','#888888','#ffffff','#6b6675','#ffffff','Dates and help were too light to read.'],
['Chek','Interest warning','#f59e0b','#ffffff','#8a4b00','#fff7e6','The line that costs money was the hardest to read.'],
['DollarCity','Brand green on white','#0f8a4d','#ffffff','#0b7a43','#ffffff','A slightly deeper green. It still reads as the brand.'],
['DollarCity','Secondary text','#888888','#ffffff','#5f635f','#ffffff','Used in every form label.'],
['Customs','Approved','#0b8a4a','#e8f6ee','#08713c','#e8f6ee','This word lets a vehicle through.'],
['Customs','Rejected','#d92727','#ffeded','#c21f1f','#ffeded','Same reason, the other way.'],
['Blockchains','Main button','#ffffff','#4aa3d4','#0a1220','#4aa3d4','Dark text on the same blue.']];

const VIEW={
start:()=>`<header><h1 tabindex="-1">Five products, one system</h1><p>I took the interface out of my five prototypes, kept what repeats and gave it one structure. Each product keeps its own look.</p></header>
<div class="wide all">${PR.slice(0,5).map(t=>`<figure><div class="live" data-ds="${t[0]}"><div class="in"><h2 class="ds-title">${t[1]}</h2><div class="ds-line"><button type="button" class="ds-btn">Continue</button><span class="ds-tag ok">Ready</span></div><div class="ds-field"><label for="s-${t[0]}">Name</label><input id="s-${t[0]}" placeholder="Write a name"></div></div></div></figure>`).join('')}</div>
<div class="wide side"><div><h2>How it works</h2><p>A component only knows roles: action, surface, warning. The product says which colour, font and shape each role has.</p></div><div><h2>How to use it</h2><p>Load <code>tokens.css</code> and <code>ds.css</code>, then write <code>data-ds="chek"</code> on any container.</p></div><div><h2>What is inside</h2><p>${C.length} components, each with the prototype it comes from, and ${S.length} working screens made only with them.</p></div></div>`,
colour:()=>`<header><h1 tabindex="-1">Colour</h1><p>Colours have a job, not a name. The number is the contrast of the text you are reading: 4.5 is the minimum.</p></header>
<div class="wide all">${themes().map(t=>{const R=[['Action','--on-action','--action'],['Text','--ink','--bg'],['Secondary text','--ink-2','--surface'],['Link and selection','--accent-ink','--tint'],['Good','--ok','--ok-bg'],['Careful','--warn','--warn-bg'],['Wrong','--bad','--bad-bg'],['Information','--info','--info-bg']];
return `<section class="${p==='all'?'':'wide'}"${p==='all'?'':' style="grid-column:1/-1"'} aria-label="${t[1]}">${p==='all'?`<p style="margin-bottom:.5rem">${t[1]}</p>`:''}<div class="roles" data-ds="${t[0]}" style="background:none">${R.map(r=>{const f=x=>{let q=token(t[0],[x])[0];return q};const a=f(r[1]),b=f(r[2]);return `<div class="role" style="color:${a};background:${b}"><b>${r[0]}</b><span><span>${b}</span><span>${ratio(a,b)}</span></span></div>`}).join('')}</div></section>`}).join('')}</div>`,
type:()=>`<header><h1 tabindex="-1">Type and shape</h1><p>The sizes are shared. The font, the corners and the height of the controls belong to each product.</p></header>
<div class="wide all">${themes().map(t=>`<figure><div class="live" data-ds="${t[0]}"><div class="in lines"><div><span style="font:700 var(--t-value)/1.1 var(--font-head)">$780,000</span></div><div><span class="ds-title">Title, 20</span></div><div><span>Body text, 16</span></div><div><span class="ds-sub">Help and labels, 14</span></div><div><span class="box" style="border-radius:var(--r-s)">Field</span><span class="box" style="border-radius:var(--r-m)">Button</span><span class="box" style="border-radius:var(--r-l)">Card</span></div></div></div><figcaption>${t[1]}: ${token(t[0],['--font'])[0].split(',')[0].replace(/['"]/g,'')}</figcaption></figure>`).join('')}</div>`,
fixes:()=>`<header><h1 tabindex="-1">What I corrected</h1><p>Rebuilding my own work showed me what I would not ship today. The brand stays, the reading improves.</p></header>
<div class="wide"><table class="fix"><thead><tr><th scope="col">Where</th><th scope="col">Before</th><th scope="col">Now</th><th scope="col">Why</th></tr></thead><tbody>${FIX.map(f=>`<tr><td><b>${f[0]}</b><br>${f[1]}</td><td><span class="sw" style="color:${f[2]};background:${f[3]}" aria-hidden="true">Aa</span> ${ratio(f[2],f[3])}</td><td><span class="sw" style="color:${f[4]};background:${f[5]}">Aa</span> ${ratio(f[4],f[5])}</td><td>${f[6]}</td></tr>`).join('')}</tbody></table></div>
<div class="wide side"><div><h2>Real size</h2><p>The prototypes were small drawings of a screen. Here body text is 16 pixels and nothing goes under 12.</p></div><div><h2>Field borders</h2><p>They were decorative and hard to see. Now they pass 3 to 1 in the five products.</p></div><div><h2>Native controls</h2><p>Radios, checkboxes and dialogs are the browser’s own, so keyboard and screen reader work without extra code.</p></div></div>`
};
function code(c){return c[6].replace(/<svg[\s\S]*?<\/svg>/g,'<svg>…</svg>').replace(/\$([a-z])\b/g,'$1').replace(/></g,'>\n<')}
function draw(focus){
  if(stop){stop();stop=null}
  const box=$('#view'),i=V.indexOf(v),nx=V[(i+1)%V.length];
  let h;
  if(v.s)h=`<header><h1 tabindex="-1">${v.n}</h1><p>${v.s[3]}</p></header><div class="live phone"><div class="screen" data-ds="${v.s[5]||v.s[0]}">${unique(v.s[4])}</div></div><div class="side"><div><h2>Product</h2><p>${v.s[2]}</p></div><div><h2>Made with</h2><ul>${[...new Set([...v.s[4].matchAll(/ds-(bar|choice|field|btn|steps|check|video|prog|tag|options|pass|msg|bars)\b/g)].map(m=>({bar:'App bar',choice:'Choice',field:'Field',btn:'Button',steps:'Stepper',check:'Checklist',video:'Video frame',prog:'Progress',tag:'Status',options:'Option',pass:'Boarding pass',msg:'Message',bars:'Boarding pass'}[m[1]])))].map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`;
  else if(v.c){const c=v.c;
    const demo=p==='all'?`<div class="all">${PR.slice(0,5).map(t=>`<figure><div class="live" data-ds="${t[0]}"><div class="in">${unique(c[6]).replace('aria-label="Catalog"',`aria-label="Catalog, ${t[1]}"`)}</div></div><figcaption>${t[1]}</figcaption></figure>`).join('')}</div>`:`<div class="live" data-ds="${p}"><div class="in">${unique(c[6])}</div></div>`;
    const from={};c[4].forEach(f=>(from[f[0]]=from[f[0]]||[]).push(f[1]));
    h=`<header><h1 tabindex="-1">${c[2]}</h1><p>${c[3]}</p></header>${demo}<div class="side"><div><h2>Rule</h2><p>${c[5]}</p></div><div><h2>Taken from</h2><ul>${Object.entries(from).map(([k,a])=>`<li>${k} <code>${a.map(x=>/ /.test(x)&&!x.includes('.')?x:'.'+x).join(', ')}</code></li>`).join('')}</ul></div><details><summary>Code</summary><pre tabindex="0" aria-label="Code">${esc(code(c))}</pre><button type="button" class="copy">Copy</button></details></div>`}
  else h=VIEW[v.id]();
  box.innerHTML=h+`<button type="button" class="next" data-v="${nx.id}">Next: ${nx.n}</button>`;
  if(v.s)stop=DS.play(box.querySelector('.screen'));
  document.title=v.n+' · Design system';
  document.querySelectorAll('.menu button').forEach(b=>b.dataset.v===v.id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  document.querySelectorAll('.prod button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));
  $('#sv').value=v.id;$('#sp').value=p;
  const lock=!!v.s||v.id==='start'||v.id==='fixes';$('#sp').hidden=lock;$('.pick').classList.toggle('solo',lock);$('.prod').hidden=lock;
  if(focus){box.scrollTop=0;scrollTo(0,0);box.querySelector('h1').focus({preventScroll:true})}
}
function go(id,push){const n=V.find(x=>x.id===id);if(!n)return;v=n;if(v.c&&v.c[7])p=v.c[7];if(push)history.pushState(null,'','#'+hash());draw(true)}
const hash=()=>v.id+(v.c||v.id==='colour'||v.id==='type'?'-'+p:'');
function read(){let h=location.hash.slice(1);const m=PR.find(x=>h.endsWith('-'+x[0]));if(m&&!h.startsWith('screen-')){p=m[0];h=h.slice(0,-m[0].length-1)}const n=V.find(x=>x.id===h);if(n)v=n}
const setP=k=>{p=k;history.replaceState(null,'','#'+hash());draw()};
const groups=[...new Set(V.map(x=>x.g))];
$('.menu').innerHTML=groups.map(g=>`<p>${g}</p>`+V.filter(x=>x.g===g).map(x=>`<button type="button" data-v="${x.id}">${x.n}</button>`).join('')).join('');
$('#sv').innerHTML=groups.map(g=>`<optgroup label="${g}">${V.filter(x=>x.g===g).map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</optgroup>`).join('');
$('.prod').innerHTML=PR.map(t=>`<button type="button" data-p="${t[0]}">${t[0]==='all'?'':`<i data-ds="${t[0]}" style="background:var(--accent)"></i>`}${t[1]}</button>`).join('');
$('#sp').innerHTML=PR.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('');
$('#sv').onchange=e=>go(e.target.value,true);$('#sp').onchange=e=>setP(e.target.value);
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-v]');if(a)return go(a.dataset.v,true);
  const b=e.target.closest('[data-p]');if(b)return setP(b.dataset.p);
  if(e.target.closest('.live a'))return e.preventDefault();
  if(e.target.matches('.copy')){const t=e.target;navigator.clipboard.writeText(v.c[6].replace(/\$([a-z])\b/g,'$1')).then(()=>t.textContent='Copied',()=>t.textContent='Select the code and copy it')}
});
addEventListener('popstate',()=>{read();draw(true)});
read();draw();
})();
