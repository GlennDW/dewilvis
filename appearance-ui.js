import {chooseAppearance} from './appearance.js';
const icons={
  system:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path fill="currentColor" stroke="none" d="M12 4a8 8 0 0 0 0 16Z"/></svg>',
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/></svg>',
  dark:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5a8.5 8.5 0 1 0 11.7 11.7Z"/></svg>'
};
const current=()=>document.cookie.split('; ').find(x=>x.startsWith('dewilvis_theme='))?.slice('dewilvis_theme='.length)||'light';
let dialog,trigger;
function sync(){const chosen=current();dialog.querySelectorAll('[data-appearance-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.appearanceOption===chosen)));}
function ensureDialog(){
 if(dialog)return;
 dialog=document.createElement('dialog');dialog.className='dw-appearance-dialog';dialog.setAttribute('aria-labelledby','dw-appearance-title');
 dialog.innerHTML=`<div class="dw-appearance-body"><div class="dw-appearance-head"><h2 id="dw-appearance-title">Weergave</h2><button class="dw-appearance-close" type="button" aria-label="Sluit weergave">×</button></div><p>Kies hoe De WilVis eruitziet op dit toestel.</p><div role="radiogroup" aria-label="Kies weergave">${[['light','Licht'],['dark','Donker'],['system','Systeem']].map(([key,label])=>`<button type="button" role="radio" data-appearance-option="${key}" aria-checked="false">${icons[key]}<span>${label}</span><span class="dw-appearance-check" aria-hidden="true">✓</span></button>`).join('')}</div></div>`;
 document.body.append(dialog);
 dialog.addEventListener('click',event=>{const option=event.target.closest('[data-appearance-option]');if(option){chooseAppearance(option.dataset.appearanceOption);sync();dialog.close()}else if(event.target===dialog||event.target.closest('.dw-appearance-close'))dialog.close()});
 dialog.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
}
export function mountAppearance(head,before){
 ensureDialog();const button=document.createElement('button');button.className='dw-appearance-trigger';button.type='button';button.setAttribute('aria-label','Kies weergave');button.setAttribute('aria-haspopup','dialog');button.innerHTML=icons.system;
 head.insertBefore(button,before);button.addEventListener('click',()=>{trigger=button;sync();dialog.showModal();dialog.querySelector('[aria-checked="true"]')?.focus({preventScroll:true})});return button;
}
