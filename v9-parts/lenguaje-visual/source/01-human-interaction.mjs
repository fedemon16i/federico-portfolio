import {f,s,T,P,cap,limb,form,clip,person,label,page} from './lib.mjs';
const C=[1404,372],R=288;
const pol=(a,r,c=C)=>[c[0]+r*Math.sin(a*Math.PI/180),c[1]-r*Math.cos(a*Math.PI/180)].map(v=>+v.toFixed(1));
const sector=(a0,a1,r,c=C)=>{const p=pol(a0,r,c),q=pol(a1,r,c);return `M${c[0]} ${c[1]}L${p[0]} ${p[1]}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]}Z`};
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const FL=852;
// phone, local coords (facing right)
const phone=`<g transform="translate(1326 500) rotate(-62) scale(1.15)">${f('ink','M-60 -8H60V8H-60Z')}${f('paper','M-54 -8H54V-2H-54Z')}${f('attention','M30 -8H54V-2H30Z')}</g>`;
const her=person({id:'traveler',k:1.16,flip:1200,light:1,hip:[1066,676],sh:[1138,412],
 hd:{hair:'bob',tilt:20},
 legF:[[1276,690],[1392,901],0],legN:[[1282,672],[1236,872],22],
 armF:[[1232,586],[1318,528],-52,true],armN:[[1206,592],[1316,540],-34,true],held:phone,hem:-.16,hemB:[1000,712],hemF:[1150,712]});
const svg=`
<g id="room">
${f('field','M0 0H1920V852H0Z')}
${f('plane','M0 0H0V852H0Z')}
${f('brick','M0 852H1920V1080H0Z')}
${f('brickshade','M0 852H1920V876H0Z')}
</g>
<g id="door">
${f('warm','M612 420H780V852H612Z')}
${f('paper','M636 420H780V852H636Z')}
${f('ink',P([612,420],[540,396],[540,888],[612,852]))}
${f('warm',P([612,852],[780,852],[1330,1080],[700,1080]))}
</g>
<g id="clock">
${f('ink',circ(C[0]+24,C[1]+24,R))}
${f('paper',circ(C[0],C[1],R))}
${f('attention',sector(306,360,R))}
${s('ink',4,`M${C[0]} ${C[1]}L${pol(306,R-24).join(' ')}`)}
${s('ink',4,`M${C[0]} ${C[1]}V${C[1]-R}`)}
${Array.from({length:12},(_,i)=>i*30).filter(a=>a<300&&a>0).map(a=>s('ink',2,`M${pol(a,R-36).join(' ')}L${pol(a,R-12).join(' ')}`)).join('')}
${f('ink',circ(C[0],C[1],12))}
</g>
<g id="cast-shadows">
${f('brickshade',P([946,936],[1048,936],[1150,972],[1048,972]))}
${f('brickshade',P([1100,936],[1200,900],[1330,952],[1200,972]))}
</g>
<g id="bench">
${f('brickshade','M1020 948H1056L1100 972H1692V948H1728L1772 972H1920V1020H1150Z')}
${f('ink','M1020 756H1056V948H1020ZM1692 756H1728V948H1692Z')}
${f('paper','M960 720H1920V744H960Z')}
${f('shade','M960 744H1920V768H960Z')}
</g>
<g id="bag">
${f('brick','M1632 576H1800L1824 720H1608Z')}${f('brickshade','M1740 576H1800L1824 720H1764Z')}
${s('paper',4,'M1668 576V528H1752V576')}
</g>
${her}
<g id="labels">${label(1668,96,'Time left','paper','attention')}</g>`;
page({file:'01-human-interaction',n:'01',title:'Human interaction',head:['Any minute','now.'],hc:'paper',cap:'paper',
desc:'A woman in a mustard coat sits on a long bench and looks at her phone. One heel is raised. Behind her, a large clock is almost full: only a red slice is left. A door has opened on the left and its light reaches her feet.',svg});
