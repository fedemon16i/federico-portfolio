import fs from 'node:fs';
import {f,s,T,person,PAL,OUT,resetIds} from './lib.mjs';
fs.mkdirSync(OUT+'/figures',{recursive:true});
const p=PAL[1];
const css=Object.entries(p).map(([k,v])=>`.f-${k}{fill:${v}}.s-${k}{stroke:${v};fill:none}`).join('')+`.w1{stroke-width:1.5}.w4{stroke-width:4}.t28{font:400 20px Inter,sans-serif}`;
const G=648,k=.76,a=G-29*k;
const poses={
 waiting:X=>({k,c:{shoe:'brick'},light:1,hip:[X-60,a-222*k],sh:[X-6,a-450*k],hem:-.14,hemB:[X-104,G-196],hemF:[X+4,G-196],hd:{hair:'bob',tilt:20},
  legF:[[X+82,a-214*k],[X+158,a],0],legN:[[X+86,a-226*k],[X+56,a-22],22],armF:[[X+52,a-316*k],[X+112,a-362*k],-52,true],armN:[[X+38,a-306*k],[X+108,a-350*k],-34,true],
  held:`<g transform="translate(${X+116} ${a-378*k}) rotate(-62) scale(.75)">${f('ink','M-60 -8H60V8H-60Z')}</g>`}),
 deciding:X=>({k,c:{shoe:'brick'},hip:[X,a-385*k],sh:[X+4*k,a-625*k],hem:-.62,hd:{hair:'bob',tilt:-4},legF:[[X+22*k,a-200*k],[X+34*k,a],0],legN:[[X+6*k,a-196*k],[X-22*k,a],0],
  armF:[[X+10*k,a-439*k],[X+120*k,a-448*k],-8],armN:[[X+102*k,a-459*k],[X+71*k,a-617*k],-112,true]}),
 walking:X=>({k,c:{shoe:'brick'},hip:[X,a-378*k],sh:[X+16*k,a-618*k],hem:-.5,hd:{hair:'bob',tilt:0},legF:[[X+16*k,a-190*k],[X-122*k,a-34*k],30],legN:[[X+80*k,a-196*k],[X+104*k,a],-6],
  armF:[[X+74*k,a-452*k],[X+134*k,a-380*k],42],armN:[[X-34*k,a-444*k],[X-52*k,a-330*k],96]})};
const names={waiting:'Waiting, using a phone',deciding:'Deciding',walking:'Walking'};
let i=0;for(const [n,fn] of Object.entries(poses)){i++;
 const solid=x=>x.replace(/class="f-[a-z]+"/g,'class="f-ink"').replace(/class="s-ink w4"/g,'class="s-ink w4"').replace(/"c(\d+)"/g,'"z$1"').replace(/#c(\d+)/g,'#z$1');
 const guide=Array.from({length:9},(_,h)=>s('mist',1,`M48 ${G-h*76}H912`)+`<text class="t28 f-ink" x="20" y="${G-h*76+6}">${h}</text>`).join('');
 const seat=n==='waiting'?x=>f('shade',`M${x-150} ${G-196+4}H${x+20}V${G-172}H${x-150}Z`):()=>'';
 fs.writeFileSync(`${OUT}/figures/silhouette-0${i}-${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 696" role="img" aria-label="${names[n]}: solid silhouette on the left, dressed figure on the right, over a grid of head units"><style>${css}</style><rect class="f-paper" width="960" height="696"/>${guide}${seat(260)}<g>${solid(person(fn(260)))}</g>${seat(700)}${person(fn(700))}</svg>\n`);
}
