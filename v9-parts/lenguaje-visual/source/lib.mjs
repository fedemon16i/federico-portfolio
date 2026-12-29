// Builds the four style frames and the figures. Run each file with node, no dependencies.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
export const OUT=fileURLToPath(new URL('..',import.meta.url)).replace(/\/$/,'');
export const REPO=OUT+'/../..';
export const PAL={
 1:{paper:'#F4F2ED',shade:'#DDD6C6',ink:'#171A1C',field:'#17313F',plane:'#3E5F6B',mist:'#A6A7A2',shadow:'#BDB39C',attention:'#D93D2B',valid:'#257F6A',onvalid:'#F4F2ED',warm:'#DDA23F',warmshade:'#B57A2A',brick:'#AE5038',brickshade:'#843727',skin:'#C98D69',skinshade:'#A2674A'},
 2:{paper:'#EDE6D2',shade:'#D3C8AC',ink:'#100A22',field:'#354A76',plane:'#6C82AE',mist:'#A9B4C9',shadow:'#B5A985',attention:'#D93D2B',valid:'#68A98B',onvalid:'#100A22',warm:'#E0A93F',warmshade:'#B9802C',brick:'#A54B32',brickshade:'#7A3424',skin:'#CE9270',skinshade:'#A66B50'}
};
const r=n=>Math.round(n*10)/10;
export const P=(...a)=>a.map(([x,y],i)=>(i?'L':'M')+r(x)+' '+r(y)).join('')+'Z';
export const pt=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
// tapered capsule
export function cap(a,ra,b,rb){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
 const c=(ra-rb)/d,s=Math.sqrt(Math.max(0,1-c*c));
 const n1=[ux*c-uy*s,uy*c+ux*s],n2=[ux*c+uy*s,uy*c-ux*s];
 const p=(o,R,n)=>`${r(o[0]+n[0]*R)} ${r(o[1]+n[1]*R)}`;
 return `M${p(a,ra,n1)}A${r(ra)} ${r(ra)} 0 ${ra>rb?1:0} 1 ${p(a,ra,n2)}L${p(b,rb,n2)}A${r(rb)} ${r(rb)} 0 ${ra>rb?0:1} 1 ${p(b,rb,n1)}Z`;
}
// segment with a round start and a flat end: used for cuffs and trouser hems
export function flat(a,ra,b,rb){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,n=[-dy/d,dx/d];
 const q=(o,R)=>`${r(o[0]+n[0]*R)} ${r(o[1]+n[1]*R)}`;
 return `M${q(a,ra)}A${r(ra)} ${r(ra)} 0 0 1 ${q(a,-ra)}L${q(b,-rb)}L${q(b,rb)}Z`;
}
export const limb=(...js)=>js.slice(1).map((j,i)=>(i===js.length-2?flat:cap)(js[i][0],js[i][1],j[0],j[1])).join('');
let uid=0;
export const resetIds=()=>uid=0;
// Two-tone form: base tone with a hard-edged shade on the side away from the light
export function form(d,c,sh,dx=-10,dy=-4,extra=''){
 const id='c'+(++uid);
 return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path class="f-${sh}" d="${d}"/><path class="f-${c}" transform="translate(${dx} ${dy})" d="${d}"/>${extra}</g>`;
}
export const clip=(d,inner)=>{const id='c'+(++uid);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`};
const f=(c,d,x='')=>`<path class="f-${c}" d="${d}"${x}/>`;
export {f};
export const s=(c,w,d,x='')=>`<path class="s-${c} w${w}" d="${d}"${x}/>`;
export const T=(x,y,t,o={})=>`<text class="t${o.z||28}${o.w?' b'+o.w:''} f-${o.c||'ink'}" x="${x}" y="${y}"${o.a?` text-anchor="${o.a}"`:''}>${t}</text>`;
// Head, 100 units = 1 head, facing right. Origin at base of neck joint (atlas) ~ (44,86)
export function head(o){
 const {hair='bob',hc='ink',tilt=0,at=[0,0],k=1,skin='skin',ss='skinshade',lx=-1,lid=true,hs='field'}=o;
 const face='M22 30 L78 22 L84 46 L97 64 L87 68 L88 78 L85 82 L85 92 C84 99 78 102 70 101 L52 96 L40 84 Z';
 const H={
  bob:'M8 96 C-6 40 6 2 50 0 C76 -1 88 12 87 34 L60 36 C58 52 56 72 58 99 L30 108 Z',
  crop:'M14 74 C0 34 16 2 50 0 C78 -1 92 14 86 32 L62 34 L58 52 L48 52 L44 78 L24 82 Z',
  bun:'M16 72 C4 34 18 2 52 0 C78 -1 90 14 86 32 C72 34 60 42 56 58 L44 78 L22 78 Z M2 40 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0Z',
  curl:'M46 32 m-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0Z M14 66 m-22 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0Z',
  scarf:'M10 104 C-8 40 6 0 50 -2 C80 -3 90 14 86 34 L66 40 L60 74 L74 100 L56 118 L18 118 Z',
  cap:'M12 60 C4 20 22 -2 52 -2 C78 -2 90 14 88 28 L112 34 L112 40 L60 38 L52 60 L40 76 L22 76 Z'
 }[hair];
 const ear=hair==='bob'||hair==='scarf'?'':`<circle class="f-${ss}" cx="50" cy="62" r="9"/>`;
 return `<g class="head" transform="translate(${r(at[0])} ${r(at[1])}) scale(${r(k*1000)/1000}) rotate(${tilt}) translate(-46 -92)">${form(face,skin,ss,lx>0?10:-8,lx>0?-2:-4)}${lid?`<path class="s-ink w4" d="M72 55 L83 57"/>`:''}${f(hc,H)}${ear}</g>`;
}
// Hand: palm + thumb, pointing along angle
export const hand=(p,a,k,c='skin',c2='skinshade',grip=false)=>`<g transform="translate(${r(p[0])} ${r(p[1])}) rotate(${a}) scale(${k})">${f(c2,'M-4 -10 L14 -20 L24 -16 L16 -4 Z')}${f(c,grip?'M-10 -12 L16 -13 C28 -12 32 -4 30 4 C28 12 20 14 12 14 L-10 11 Z':'M-10 -12 L18 -12 L40 -6 L42 0 L20 12 L-10 11 Z')}</g>`;
export const shoe=(p,a,k,c='paper',sole='ink')=>`<g transform="translate(${r(p[0])} ${r(p[1])}) rotate(${a}) scale(${k})">${f(c,'M-20 -16 L12 -18 L26 -4 L52 4 C62 7 66 13 66 20 L-22 20 Z')}${f(sole,'M-23 20 H67 V29 H-23Z')}</g>`;
// Person. joints in canvas units, facing right in local space.
export function person(o){
 const k=o.k; // px per unit (1 head = 100 units)
 const c={coat:'warm',coatS:'warmshade',leg:'plane',legS:'field',legF:'ink',shoe:'paper',sole:'ink',skin:'skin',skinS:'skinshade',top:'brick',...o.c};
 const R=n=>n*k,{hip,sh}=o,lx=o.light??-1;
 const off=lx<0?[-R(11),-R(3)]:[R(11),-R(3)];
 const [ax,ay]=[sh[0]-hip[0],sh[1]-hip[1]],L=Math.hypot(ax,ay),u=[ax/L,ay/L],n=[-u[1],u[0]]; // n = front
 const at=(t,w)=>[hip[0]+ax*t+n[0]*R(w),hip[1]+ay*t+n[1]*R(w)];
 const g=(...p)=>p.map(q=>r(q[0])+' '+r(q[1])).join(' ');
 let out='';
 const leg=(l,col,colS)=>{const[kn,an,fa]=l;
   return cap2(an,[kn[0],kn[1]],c,k)+`${shoe(an,fa,k*1.0,c.shoe,c.sole)}`+form(limb([l[3]||hip,R(l[4]||40)],[kn,R(31)],[pt(kn,an,.86),R(22)]),col,colS,off[0],off[1]);};
 function cap2(an,kn){return f(c.skinS,limb([an,R(11)],[pt(an,kn,.3),R(12)]));}
 const arm=(a,col,colS,far)=>{if(!a)return'';const[el,ha,hang,grip]=a;const w=pt(el,ha,.84);
   return f(far?c.skinS:c.skin,cap(pt(el,ha,.8),R(12),ha,R(11)))+hand(ha,hang,k*1.02,far?c.skinS:c.skin,c.skinS,grip)+form(limb([a[4]||at(.93,2),R(29)],[el,R(23)],[w,R(18)]),col,colS,off[0]*.8,off[1]);};
 if(o.armF)out+=arm(o.armF,c.coatS,c.coatS,true)+(o.held&&o.heldFar?o.held:'');
 if(o.legF)out+=leg(o.legF,c.legF,c.legF);
 if(o.legN)out+=leg(o.legN,c.leg,c.legS);
 // neck
 const nb=at(1.02,-2),hd=o.head||[sh[0]+u[0]*R(40)+n[0]*R(16),sh[1]+u[1]*R(40)+n[1]*R(16)];
 out+=f(c.skinS,limb([nb,R(22)],[hd,R(19)]));
 // coat body
 const hem=o.hem??-.5; // below hip, in torso lengths
 const hb=o.hemB||at(hem,-56),hf=o.hemF||at(hem,58);
 const body=`M${g(at(1.1,-22))}C${g(at(1.08,-50),at(.92,-72),at(.66,-70))}C${g(at(.4,-68),at(.15,-60),hb)}L${g(hf)}C${g(at(.1,54),at(.4,52),at(.66,50))}C${g(at(.86,48),at(1,34),at(1.1,18))}Z`;
 const armShadow=o.armN?`<path class="f-${c.coatS}" transform="translate(${r(-off[0]*1.1)} ${r(R(14))})" d="${limb([o.armN[4]||at(.93,2),R(29)],[o.armN[0],R(23)],[pt(o.armN[0],o.armN[1],.84),R(18)])}"/>`:'';
 out+=form(body,c.coat,c.coatS,off[0]*1.6,off[1],armShadow);
 // collar
 out+=f(c.top,`M${g(at(1.2,-22))}L${g(at(1.2,24))}L${g(at(1.04,32))}L${g(at(1.0,-34))}Z`);
 out+=head({...o.hd,at:hd,k:k,skin:c.skin,ss:c.skinS,lx});
 if(o.held&&!o.heldFar)out+=o.held;
 out+=arm(o.armN,c.coat,c.coatS);
 return `<g class="person"${o.id?` id="${o.id}"`:''}${o.flip?` transform="translate(${2*o.flip} 0) scale(-1 1)"`:''}>${out}</g>`;
}
export const CSS=`
/* Option 1 extends the approved palette. Option 2 adopts the new one. Change data-palette on <html>, or open the file with ?palette=2 */
:root,:root[data-palette="1"]{${Object.entries(PAL[1]).map(([a,b])=>`--${a}:${b}`).join(';')}}
:root[data-palette="2"]{${Object.entries(PAL[2]).map(([a,b])=>`--${a}:${b}`).join(';')}}
*{box-sizing:border-box;margin:0}
body{background:var(--paper);min-height:100vh;display:grid;place-items:center;overflow:hidden}
svg{display:block;width:min(100vw,177.778vh);height:auto;font-family:Inter,sans-serif}
.skip-link{position:fixed;left:8px;top:-60px;z-index:2;padding:8px 12px;font:500 16px Inter,sans-serif;background:var(--ink);color:var(--paper);text-decoration:none}
.skip-link:focus{top:8px}
`+Object.keys(PAL[1]).map(k=>`.f-${k}{fill:var(--${k})}.s-${k}{stroke:var(--${k});fill:none}`).join('\n')+`
.w1{stroke-width:1.5}.w2{stroke-width:2}.w4{stroke-width:4}
.t28{font-size:28px;font-weight:400;letter-spacing:-.02em}
.t144{font-size:144px;font-weight:600;letter-spacing:-.05em}
.b6{font-weight:600}
.grid{display:none}.on .grid{display:block}
`;
const cols=Array.from({length:12},(_,i)=>108+144*i),rows=[72,312,552,792];
const GRID=`<g class="grid" aria-hidden="true">${rows.map(y=>cols.map(x=>`<rect class="s-attention w1" x="${x}" y="${y}" width="120" height="216"/>`).join('')).join('')}</g>`;
export function label(x,y,t,c='ink',mk=c){return `<rect class="f-${mk}" x="${x}" y="${y-18}" width="18" height="18"/>`+T(x+30,y,t,{c});}
export function page({file,n,title,desc,svg,cap='ink',head,hx=100,hc='ink'}){
 const lines=head.map((l,i)=>T(hx,186+144*i,l,{z:144,c:hc})).join('');
 const html=`<!DOCTYPE html>
<html lang="en" data-palette="${DEF}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${n} / ${title}</title>
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<style>${CSS}</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<main id="main">
<svg id="frame" viewBox="0 0 1920 1080" role="img" aria-labelledby="ti de" xmlns="http://www.w3.org/2000/svg">
<title id="ti">${title}</title>
<desc id="de">${desc}</desc>
${svg}
<g id="headline">${lines}</g>
<g id="caption">${T(108,1050,`${n} / ${title}`,{c:cap,w:6})}</g>
${GRID}
</svg>
</main>
<script>
const q=new URLSearchParams(location.search).get('palette');if(q==='1'||q==='2')document.documentElement.dataset.palette=q;
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='g'&&!e.ctrlKey&&!e.metaKey)document.getElementById('frame').classList.toggle('on')});
</script>
</body>
</html>
`;
 fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(`${OUT}/${file}.html`,html);
}
export const DEF=1;
