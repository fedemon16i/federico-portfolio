import {f,s,T,P,clip,person,label,page} from './lib.mjs';
const B=900,D=[60,-36];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function stack(x,w,top,i){
 let y=B,o='';const H=[];
 while(y>top+1){let h=[12,12,18,24,36,48][Math.floor(rnd()*6)];if(y-h<top+12)h=y-top;H.push(h);y-=h;}
 // full side plane
 o+=f('ink',P([x+w,B],[x+w,top],[x+w+D[0],top+D[1]],[x+w+D[0],B+D[1]]));
 y=B;let prev='';
 H.forEach((h,j)=>{const y0=y-h;let c=h<=12?'paper':h<=18?'shade':['field','brick','plane','paper'][Math.floor(rnd()*4)];if(c===prev&&c!=='paper')c='shade';prev=c;
  o+=f(c,`M${x} ${y0}H${x+w}V${y}H${x}Z`)+s('ink',1,`M${x} ${y0}H${x+w}`);
  if(h>=36){ // binder spine label
   o+=f(c==='paper'?'shade':'paper',`M${x+24} ${y0+12}H${x+84}V${y-12}H${x+24}Z`)+s('ink',1,`M${x+36} ${y0+h/2}H${x+72}`);}
  else if(h===24&&c!=='paper')o+=f('paper',`M${x+w-48} ${y0+6}H${x+w-24}V${y-6}H${x+w-48}Z`);
  y=y0;});
 // top plane, a form with lines
 o+=f('paper',P([x,top],[x+w,top],[x+w+D[0],top+D[1]],[x+D[0],top+D[1]]))+s('ink',2,`M${x} ${top}H${x+w}L${x+w+D[0]} ${top+D[1]}H${x+D[0]}Z`);
 o+=s('ink',2,`M${x} ${top}V${B}H${x+w}V${top}`);
 return `<g id="stack-${i}">${o}</g>`;
}
const S=[[-36,216,84],[252,180,300],[504,180,516],[756,180,732]];
const mid=t=>t-18;
let rib=`M0 ${mid(S[0][2])}`;S.forEach(([x,w,t],i)=>{const X=x+w+30;const next=i<3?mid(S[i+1][2]):B-18;rib+=`H${X}V${next}`});rib+='H1116';
const shadow=S.map(([x,w,t])=>{const h=(B-t)*.34;return f('shadow',P([x+w,B],[x+w+60,B-36],[x+w+60+h,B-36],[x+w+h,B]))}).join('');
const her=person({id:'traveler',k:.72,flip:1620,light:1,hip:[1618,650],sh:[1626,474],hem:-.62,
 hd:{hair:'bob',tilt:4},
 armF:[[1578,560],[1572,642],92,true],
 legF:[[1652,778],[1668,914],0],legN:[[1624,784],[1606,914],0],
 armN:[[1712,530],[1806,528],-2]});
const svg=`
<g id="room">
${f('paper','M0 0H1920V852H0Z')}
${f('brick','M1476 852V600A168 168 0 0 1 1812 600V852Z')}
${f('brickshade','M1476 852V600A168 168 0 0 1 1644 432A144 168 0 0 0 1500 600V852Z')}
${f('shade','M0 852H1920V1080H0Z')}
</g>
<g id="cast-shadows">${shadow}
${f('shadow',P([1116,912],[1380,912],[1428,936],[1164,936]))}
${f('shadow',P([1560,936],[1660,936],[1860,972],[1760,972]))}
</g>
${S.map((a,i)=>stack(...a,i+1)).join('\n')}
<g id="red-tape"><path d="${rib}" class="s-attention" stroke-width="16"/></g>
<g id="screen">
${f('field',P([1380,408],[1404,394],[1404,898],[1380,912]))}
${f('ink','M1116 408H1380V912H1116Z')}
${f('paper','M1128 420H1368V840H1128Z')}
${f('ink','M1164 468H1260V480H1164ZM1164 516H1332V519H1164ZM1164 552H1332V555H1164ZM1164 588H1332V591H1164Z')}
${f('valid','M1206 660H1290V744H1206Z')}
<path class="s-onvalid" stroke-width="8" d="M1227 702L1243 718L1270 686"/>
</g>
<g id="labels">${label(252,972,"Before","ink","attention")}${label(1116,972,"After","ink","valid")}</g>
${her}`;
page({file:'02-digital-transformation',n:'02',title:'Digital transformation',head:['Cut the','red tape.'],hx:1108,
desc:'Four stacks of forms and binders step down from left to right, tied by one continuous red tape. The tape ends at a single standing screen that shows a short form and a green check. A woman in a mustard coat finishes it with one touch.',svg});
