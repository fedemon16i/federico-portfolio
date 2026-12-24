/* Behaviour. Delegated, so it works on markup added later. No dependencies. */
(function(){
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');
  if(o){const d=document.getElementById(o.dataset.open);if(d)d.showModal();return}
  if(e.target.matches('dialog.ds-dialog')){const r=e.target.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)e.target.close();return}
  const one=e.target.closest('[data-one] button');
  if(one){one.closest('[data-one]').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===one));return}
  const act=e.target.closest('.ds-act[aria-pressed]');
  if(act)act.parentNode.querySelectorAll('.ds-act').forEach(b=>b.setAttribute('aria-pressed',b===act));
});
document.addEventListener('input',e=>{
  const f=e.target.closest('[data-filter]');if(!f||e.target.type!=='search')return;
  const q=e.target.value.trim().toLowerCase();let n=0;
  f.querySelectorAll('.ds-list>*').forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(q);if(!b.hidden)n++});
  f.querySelector('.ds-list').hidden=!n;
  f.querySelector('[role=status]').textContent=q?(n?n+(n===1?' result':' results'):'Nothing with that name. Try the category.'):'';
});

/* Payment card: a light tilt that follows the mouse (touch and reduced motion skip it). */
const still=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('.ds-paycard');
  if(!c||e.pointerType!=='mouse'||still.matches)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--ry',((x-.5)*12).toFixed(2)+'deg');
  c.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');
  c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');
});
document.addEventListener('pointerout',e=>{
  const c=e.target.closest&&e.target.closest('.ds-paycard');
  if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}
});
})();
