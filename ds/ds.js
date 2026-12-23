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
})();
