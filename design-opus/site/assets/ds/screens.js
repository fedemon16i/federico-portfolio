/* The five prototypes, working, built only with ds- components. DS.play(el) connects a screen; it returns a stop function. */
(function(){
const {I,msg,step}=DS,$=(e,s)=>e.querySelector(s),money=n=>'$'+n.toLocaleString('en-US');
const LIMIT=1000000;
DS.play=function(el){
  const start=el.innerHTML;let timers=[];
  const later=(f,ms)=>timers.push(setTimeout(f,ms)),clear=()=>{timers.forEach(clearTimeout);timers=[]};
  const reset=()=>{clear();el.innerHTML=start;wire()};
  const done=(box,t,p,again)=>{box.innerHTML=`<div class="ds-result"><i>${I('check')}</i><h2 class="ds-title" tabindex="-1">${t}</h2><p>${p}</p><button type="button" class="ds-btn second" data-reset>${again}</button></div>`;$(box,'h2').focus({preventScroll:true})};
  function wire(){
    for(const b of el.querySelectorAll('[data-block]')){
      const card=$(b,'[data-card]'),hold=$(b,'[data-hold]'),st=$(b,'[role=status]'),rep=$(b,'[data-report]'),box=$(b,'[data-confirm-box]');
      let blocked=false,t0=0,raf=0,timer=0,skip=false;
      const paint=()=>{card.classList.toggle('off',blocked);hold.setAttribute('aria-pressed',blocked);hold.textContent=blocked?'Tap to unblock card':'Hold to block card';hold.style.setProperty('--p',0);st.textContent=blocked?'Card blocked. Tap the button to unblock it.':'Card active.'};
      const grow=()=>{const p=Math.min(100,(performance.now()-t0)/10);hold.style.setProperty('--p',p);if(p<100)raf=requestAnimationFrame(grow)};
      const begin=()=>{t0=performance.now();grow();timer=setTimeout(()=>{blocked=true;skip=true;paint()},1000)};
      const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf);if(!blocked)hold.style.setProperty('--p',0)};
      hold.addEventListener('pointerdown',e=>{if(blocked||e.button)return;skip=false;begin()});
      ['pointerup','pointerleave','pointercancel'].forEach(t=>hold.addEventListener(t,stop));
      hold.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!blocked){e.preventDefault();if(!e.repeat&&!timer)begin()}});
      hold.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')stop()});
      hold.addEventListener('click',()=>{if(skip){skip=false;return}if(blocked){blocked=false;paint()}});
      rep.onclick=()=>{box.hidden=false;rep.hidden=true;st.textContent='Reporting is permanent. Confirm or cancel.';$(box,'[data-confirm]').focus()};
      $(box,'[data-cancel]').onclick=()=>{box.hidden=true;rep.hidden=false;rep.focus()};
      $(box,'[data-confirm]').onclick=()=>done(b,'Card reported','The card is closed for good. A new one is issued.','Back to controls');
      paint();
    }
    for(const b of el.querySelectorAll('[data-pay]')){
      const go=$(b,'.ds-btn'),other=$(b,'.ds-field'),amt=$(other,'input'),note=$(b,'[role=status]');
      const val=()=>{const v=+$(b,'[type=radio]:checked').value;return v||+amt.value.replace(/\D/g,'')||0};
      const paint=()=>{const free=$(b,'[type=radio]:checked').value==='0',v=val(),bad=v<50000||v>LIMIT;
        other.hidden=!free;amt.setAttribute('aria-invalid',free&&bad);go.disabled=bad;go.textContent=bad?'Pay':'Pay '+money(v);
        note.textContent=!free?'':bad?`Choose between $50,000 and ${money(LIMIT)}.`:v===LIMIT?'No interest.':`Interest applies on ${money(LIMIT-v)}.`};
      b.oninput=paint;go.onclick=()=>{const v=val();done(b,money(v)+' paid',v===LIMIT?'Nothing left to pay this month.':`${money(LIMIT-v)} stays on the card, with interest.`,'Start again')};
    }
    for(const b of el.querySelectorAll('[data-ready]')){
      const c=[...b.querySelectorAll('input')],go=$(b,'.ds-btn'),note=$(b,'[role=status]');
      b.oninput=()=>{const n=c.filter(x=>!x.checked).length;go.disabled=!!n;note.textContent=n?`${n} thing${n>1?'s':''} left.`:'Everything the form will ask for is ready.'};
      go.onclick=()=>{b.innerHTML=`<ol class="ds-steps">${step(1,'Prepare','done')}${step(2,'Request','now')}${step(3,'Confirm')}</ol><h2 class="ds-title" tabindex="-1">Configure instance</h2><div class="ds-field"><label for="svc-x">Required service</label><select id="svc-x"><option>Compute, approved list</option><option>Storage, approved list</option></select></div><div class="ds-field"><label for="cc-x">Chargeback code</label><input id="cc-x" value="CC-0418"></div><div class="ds-foot"><button type="button" class="ds-btn second" data-reset>Back</button><button type="button" class="ds-btn" data-send>Send request</button></div>`;
        $(b,'h2').focus({preventScroll:true});$(b,'[data-send]').onclick=()=>done(b,'Request sent','You will get the answer by email.','Start again')};
    }
    for(const b of el.querySelectorAll('[data-video]')){
      const go=$(b,'.ds-btn'),tag=$(b,'.ds-tag'),box=$(b,'.ds-prog'),bar=$(b,'progress'),say=$(b,'[role=status]'),v=$(b,'.ds-video'),ic=$(v,'button');
      const set=(k,t)=>{tag.className='ds-tag '+k;tag.textContent=t;say.textContent='Kiosk 1: '+t};
      const run=()=>{go.disabled=true;go.textContent='Downloading';ic.replaceWith(Object.assign(document.createElement('i'),{innerHTML:I('down')}));set('info','Queued');box.hidden=false;
        later(()=>set('warn','Downloading'),900);
        [25,50,75,100].forEach((n,i)=>later(()=>bar.value=n,1100+i*600));
        later(()=>{set('ok','Ready');box.hidden=true;go.disabled=false;go.textContent='Play video';$(v,'i').outerHTML=`<button type="button" class="play" aria-label="Play Kiosk 1">${I('play')}</button>`;
          const end=()=>{clear();done(b,'Playing Kiosk 1','Here the video opens with its receipt next to it.','Start again')};go.onclick=end;$(v,'button').onclick=end},3700)};
      go.onclick=run;ic.onclick=run;
    }
    for(const b of el.querySelectorAll('[data-place]')){
      b.querySelectorAll('.ds-option').forEach(o=>o.onclick=()=>{
        b.innerHTML=`<h2 class="ds-title" tabindex="-1">Recents</h2><fieldset class="ds-media"><legend class="ds-sr">Recents</legend>${[1,2,3,4,5,6].map(n=>`<label><input type="checkbox" aria-label="Photo ${n}"><span>${I('image')}</span></label>`).join('')}</fieldset><button type="button" class="ds-btn wide" disabled>Add</button>`;
        $(b,'h2').focus({preventScroll:true});const go=$(b,'.ds-btn'),n=()=>b.querySelectorAll(':checked').length;
        b.oninput=()=>{go.disabled=!n();go.textContent=n()?`Add ${n()}`:'Add'};
        go.onclick=()=>{const k=n();b.oninput=null;el.dataset.role='visitor';done(b,'Your place is live',`${k} ${k===1?'photo':'photos'} added. This is how a visitor sees it.`,'Back to editing')}});
    }
    for(const b of el.querySelectorAll('[data-gate]')){
      const go=$(b,'.ds-btn'),say=$(b,'[role=status]'),tag=$(b,'.ds-tag'),bars=$(b,'.ds-bars');let n=0;
      go.onclick=()=>{if(n===2)return done(b,'Vehicle released','P 985-722 can move to the next area.','Start again');
        go.disabled=true;go.textContent='Scanning';bars.classList.add('scan');
        later(()=>{bars.classList.remove('scan');go.disabled=false;n++;
          if(n===1){tag.className='ds-tag bad';tag.textContent='Rejected';say.innerHTML=msg('bad','alert','Entry blocked','There is an open incident on the transport document.');go.textContent='Retry scan'}
          else{tag.className='ds-tag ok';tag.textContent='Approved';say.innerHTML=msg('ok','check','Second scan approved','The vehicle may proceed.');go.textContent='Release vehicle'}},1300)};
    }
  }
  const again=e=>{if(e.target.closest('[data-reset]')){delete el.dataset.role;reset()}};
  el.addEventListener('click',again);wire();
  return ()=>{clear();el.removeEventListener('click',again)};
};
})();
