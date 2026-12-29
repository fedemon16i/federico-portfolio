import {f,s,T,P,clip,person,label,page} from './lib.mjs';
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const disc=(x,y,r,c)=>f('warmshade',circ(x+24,y+24,r))+f(c,circ(x,y,r));
const node=(x,y,c='paper')=>f(c,`M${x-12} ${y-12}h24v24h-24Z`)+s('ink',4,`M${x-12} ${y-12}h24v24h-24Z`);
const G=852;
// standing pose helper: feet on y, facing right, x is the hip in local space
const stand=(x,y,k,o)=>{const a=y-29*k;return {k,hip:[x,a-385*k],sh:[x+(o.lean||6)*k,a-625*k],hem:-.5,legF:[[x+22*k,a-200*k],[x+34*k,a],0],legN:[[x+6*k,a-196*k],[x-22*k,a],0],...o};};
const shoulder=(x,y,k,l=6)=>[x+l*k,y-(29+625-18)*k];
const sh=(x,y,k)=>f('ink',P([x-40*k,y],[x+70*k,y],[x+70*k+70,y+30],[x-40*k+70,y+30]));

// 1 people
const k1=.6;
const a1=[300,G],a2=[540,G];
const pA=person(stand(228,G,k1,{id:'colleague-a',lean:16,c:{coat:'paper',coatS:'shade',top:'brick',leg:'shade',legS:'shadow',legF:'shadow',skin:'skinshade',skinS:'brickshade',shoe:'paper'},hd:{hair:'curl',tilt:10},
  hem:-.12,armF:[[284,560],[340,610],20],armN:[[266,584],[346,622],14]}));
const pB=person({...stand(228,G,k1,{id:'colleague-b',lean:10,flip:384,c:{coat:'brick',coatS:'brickshade',top:'paper',leg:'plane',legS:'field',legF:'ink',shoe:'paper'},hd:{hair:'crop',tilt:6},
  hem:-.12,armF:[[280,540],[330,500],-40],armN:[[262,580],[336,618],10]})});
const table=f('paper','M300 636H468V648H300Z')+f('shade','M300 648H468V654H300Z')+f('ink','M378 654H390V852H378Z')+f('ink','M354 636L366 588H438L426 636Z')+f('paper','M372 594H378V600H372Z');

// 2 traveler at the decision
const k=.8,X=1116,sN=shoulder(X,G,k);
const her=person(stand(X,G,k,{id:'traveler',lean:4,hem:-.62,hd:{hair:'bob',tilt:-4},
 armF:[[X+8,470],[X+96,462],-8],armN:[[X+82,452],[X+57,331],-112,true]}));

// 3 walker and officer
const k3=.36,W=1636,yU=612;
const a=yU-29*k3;
const walker=person({id:'walker',k:k3,hip:[W,a-378*k3],sh:[W+14*k3,a-618*k3],hem:-.12,c:{coat:'paper',coatS:'shade',top:'plane',leg:'field',legS:'ink',legF:'ink',skin:'skinshade',skinS:'brickshade'},hd:{hair:'bun',lid:false,tilt:0},
 legF:[[W+6,a-190*k3],[W-44,a-14],28],legN:[[W+30,a-196*k3],[W+40,a],-6],armF:[[W+26,a-450*k3],[W+48,a-390*k3],40],armN:[[W-10,a-440*k3],[W-22,a-340*k3],90]});
const O=1656,yL=1008,b=yL-29*k3;
const officer=person({id:'officer',k:k3,hip:[O,b-250*k3],sh:[O+20*k3,b-490*k3],hem:-.02,c:{coat:'field',coatS:'ink',top:'paper',leg:'brick',legS:'brickshade',legF:'brickshade'},hd:{hair:'cap',lid:false,tilt:14},
 legF:[[O+78,b-250*k3],[O+84,b],0],legN:[[O+74,b-245*k3],[O+66,b],0],armF:[[O+44,b-320*k3],[O+96,b-262*k3],20],armN:[[O+34,b-306*k3],[O+86,b-256*k3],16]});
const band=(c,dx=0,dy=0)=>`<path class="s-${c}" stroke-width="36" stroke-linejoin="miter" transform="translate(${dx} ${dy})" d="M0 870H1332L1572 630H1920M1332 870L1488 1026H1920"/>`;
const bars=[36,66,48,102,78];
const svg=`
<g id="ground">${f('warm','M0 0H1920V1080H0Z')}</g>
<g id="discs">
${disc(348,600,204,'field')}
${disc(1140,516,276,'paper')}
${disc(1692,168,108,'brick')}
</g>
<g id="connectors">
${s('ink',4,'M552 600H648')}
${s('ink',4,'M792 600H877')}
${s('ink',4,'M1584 168H1388V396')}
${node(877,600)}${node(1388,396)}${node(1584,168)}
</g>
<g id="data">${bars.map((h,i)=>f(i===3?'paper':'shade',`M${1626+i*27} ${216-h}h21v${h}h-21Z`)+f('brickshade',P([1647+i*27,216-h],[1653+i*27,210-h],[1653+i*27,210],[1647+i*27,216]))).join('')}${s('ink',2,'M1614 216H1770')}</g>
<g id="tool">
${f('warmshade',P([792,480],[816,504],[816,744],[672,744],[648,720]))}
${f('ink','M648 468H792V720H648Z')}${f('paper','M654 474H786V690H654Z')}
${f('ink','M672 498H720V506H672ZM672 528H768V530H672ZM672 552H768V554H672ZM672 576H744V578H672Z')}
${f('field','M672 612H768V648H672Z')}
${f('ink','M714 720H726V852H714Z')}
</g>
<g id="path">${band('warmshade',12,24)}${band('ink')}<path class="s-paper w2" stroke-dasharray="24 24" d="M0 870H1332L1572 630H1920M1332 870L1488 1026H1920"/>${f('attention','M1314 852h36v36h-36Z')}</g>
<g id="gate">
${f('brickshade','M1752 612V480A72 72 0 0 1 1896 480V612Z')}
${f('paper','M1764 612V480A72 72 0 0 1 1908 480V612Z')}
${f('valid','M1806 474h60v60h-60Z')}<path class="s-onvalid" stroke-width="6" d="M1821 504L1832 515L1852 492"/>
</g>
<g id="review" transform="translate(84 0)">
${f('paper','M1644 924H1764V934H1644Z')}${f('ink','M1656 934H1664V1008H1656ZM1744 934H1752V1008H1744Z')}
${f('ink','M1554 924H1596V932H1554ZM1572 932H1580V1008H1572Z')}
${f('paper','M1674 912H1722V924H1674Z')}${f('attention','M1674 912H1680V924H1674Z')}
</g>
${pA}${pB}
<g id="table">${table}</g>
${her}${walker}${officer}
<g id="labels">
${label(108,966,'People')}${label(648,444,'Tools')}${label(1401,150,'Data')}${label(1410,886,'Decision','ink','attention')}
</g>`;
page({file:'03-connected-systems',n:'03',title:'Connected systems',head:['It all meets','in someone.'],
desc:'People, a tool and a set of data connect to one large disc. In front of it, the woman in the mustard coat stops where the path splits in two. One branch leads to an open gate with a green check, the other to an officer who reviews a document.',svg});
