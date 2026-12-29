import fs from 'node:fs';
import {f,s,T,P,clip,person,label,page,REPO} from './lib.mjs';
const src=fs.readFileSync(REPO+'/motion/customs-direccion-arte/style-frame.html','utf8');
const QR=src.match(/<path id="qr"[^>]*? d="([^"]+)"/)[1];
const BODY=src.match(/stroke-linejoin="round" d="(M52\.600[^"]+)"/)[1];
const GLASS='M318 -112.600 C300 -125.500 278 -139 258 -148.600 C240 -156 218 -158.600 194 -159.200 C152 -160 108 -158.400 78 -154.400 C70 -153.200 65 -150.400 60 -145 L42 -121.500 C40.500 -119.500 41.500 -118.200 44 -118 C130 -116.400 230 -114.600 318 -112.600 Z';
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const node=(x,y,c='paper')=>f(c,`M${x-9} ${y-9}h18v18h-18Z`);
const VX=684,VS=1.44;
const driver=person({id:'traveler',k:.27,hip:[214,-62],sh:[222,-121],hem:0,hd:{hair:'bob',tilt:0},armF:[[252,-108],[284,-116],-10]});
const wheel=x=>`<g class="wheel" transform="translate(${x} -36)"><circle class="f-ink" r="36"/><circle class="f-shade" r="22"/><path class="s-ink" stroke-width="4" d="M-22 0H22M0 -22V22"/><circle class="f-ink" r="6"/></g>`;
const rows=[['Document',96],['Vehicle',156],['Plate',216],['Customs',276]];
const mods=[[540,1],[612,2],[696,1],[768,3],[876,1],[960,2],[1056,1],[1116,1],[1200,3],[1308,1]];
const A=80,HX=1716,HY=756,LEN=336;
const svg=`
<g id="sky">${f('brick','M0 0H1920V852H0Z')}
${f('brickshade',P([396,852],[852,432],[900,456],[960,426],[1476,852]))}
</g>
<g id="road">${f('field','M0 852H1920V1080H0Z')}
${f('ink',P([1500,852],[1740,852],[1884,936],[1644,936]))}
${s('paper',4,'M684 984H1920','  stroke-dasharray="48 24"')}
</g>
<g id="network">
${s('paper',2,'M1260 420V96')}
${rows.map(([t,y])=>s('paper',2,`M1260 ${y}H1536L1644 186`)+node(1260,y)+node(1536,y)+T(1284,y-12,t,{c:'paper'})).join('')}
</g>
<g id="approval">
${f('brickshade',circ(1764,210,108))}${f('paper',circ(1740,186,108))}
${f('valid','M1698 144h84v84h-84Z')}<path class="s-onvalid" stroke-width="8" d="M1719 186L1735 202L1762 170"/>
${s('paper',4,`M1774 288V${HY-LEN+8}`)}
</g>
<g id="post">
${f('ink',P([1644,480],[1680,462],[1680,834],[1644,852]))}
${f('plane','M1500 468H1644V852H1500Z')}
${f('warm','M1524 540H1620V672H1524Z')}
${clip('M1524 540H1620V672H1524Z',person({id:'officer',k:.42,flip:1572,light:1,hip:[1562,756],sh:[1570,644],hem:-.1,c:{coat:'field',coatS:'ink',top:'paper'},hd:{hair:'cap',tilt:4}}))}
${f('ink','M1512 672H1632V684H1512Z')}
${s('field',2,'M1500 744H1644M1572 744V852')}
${f('ink',P([1188,456],[1692,456],[1644,492],[1260,492]))}
${f('field',P([1188,444],[1692,396],[1692,456],[1188,456]))}
${f('plane',P([1188,444],[1260,426],[1728,378],[1692,396]))}
${f('ink',P([1692,396],[1728,378],[1728,438],[1692,456]))}
</g>
<g id="barrier">
<g transform="translate(${HX} ${HY}) rotate(${-A})">${f('paper',`M0 -9H${LEN}V9H0Z`)}${[60,132,204,276].map(x=>f('attention',`M${x} -9h36v18h-36Z`)).join('')}</g>
${f('ink',P([1740,732],[1758,723],[1758,843],[1740,852]))}${f('paper','M1692 732H1740V852H1692Z')}${f('ink',circ(1716,756,9))}
</g>
<g id="vehicle" transform="translate(${VX} 852) scale(${VS})">
${f('ink',P([30,0],[430,0],[482,25],[82,25]))}
${f('ink',circ(95,-36,46)+circ(365,-36,46))}
${clip(BODY,f('paper',BODY)+f('shade','M0 -62C160 -52 320 -56 460 -66V0H0Z')+f('warm','M446 -79 C436 -83.500 420 -86.500 402 -87.500 C408 -80.500 424 -76 447.500 -74Z')+f('brick','M4 -96 C24 -98 40 -98.400 56 -96.500 C48 -89.500 30 -87.500 4 -88Z'))}
${f('field',GLASS)}
${clip(GLASS,f('plane',P([60,-170],[120,-170],[90,-100],[30,-100]))+driver)}
<path class="s-paper" stroke-width="6" d="M213.500 -160L211 -112M119.500 -159L107 -114"/>
<g class="s-shadow w1"><path d="M210.500 -115.200 L211 -62 C211 -48 209 -38 205 -30M306 -112.800 C312 -92 313 -72 309 -52 L303 -30M107 -116.800 C113 -104 128 -92 137 -76 C143 -64 142 -44 145 -30"/></g>
${f('ink','M141 -97h15v4.600h-15zM219 -96.800h15v4.600h-15z')}
${f('ink','M46 -28A49 49 0 1 1 144 -28ZM316 -28A49 49 0 1 1 414 -28Z')}
${f('field','M283 -114 L281 -124 C281 -127 283 -128 286 -128 L297 -127 C301 -126.400 302 -124 302 -121 L301 -114 Z')}
${wheel(95)}${wheel(365)}
</g>
<g id="link">
${s('paper',4,'M480 624V564H1404V648')}
${mods.map(([x,n])=>f('paper',`M${x} 555h${n*18}v18h${-n*18}Z`)).join('')}${node(480,624)}
</g>
<g id="scanner">
${f('ink','M1398 780H1410V840H1398ZM1380 840H1428V852H1380Z')}
${f('ink',P([1452,648],[1470,639],[1470,771],[1452,780]))}
${f('ink','M1356 648H1452V780H1356Z')}${f('paper','M1362 654H1446V774H1362Z')}
<path class="f-ink" transform="translate(1373 672) scale(3)" d="${QR}"/>
</g>
<g id="pass">
${f('ink','M132 648H684V996H132Z')}
${f('paper','M108 624H303A9 9 0 0 0 321 624H660V972H321A9 9 0 0 0 303 972H108Z')}
<path class="s-ink w1" stroke-dasharray="6 6" d="M312 639V960"/>
${[['Vehicle','Mazda CX-5',666],['Plate','P 985-722',774],['Post','Land border',882]].map(([a,b,y],i)=>T(124,y,a)+T(124,y+36,b,{w:6})+(i?s('mist',1,`M124 ${y-39}H288`):'')).join('')}
<path id="qr" class="f-ink" transform="translate(360 672) scale(12)" d="${QR}"/>
</g>
<g id="labels">${label(108,600,'Boarding pass','paper')}</g>`;
page({file:'04-customs-mobility',n:'04',title:'Customs and mobility',head:['The code','crosses first.'],hc:'paper',cap:'paper',
desc:'A car driven by the woman in the mustard coat arrives at a customs post. A line carries the code from her digital boarding pass to the reader before the car gets there. Four checks meet at a green mark and the barrier is already open.',svg});
