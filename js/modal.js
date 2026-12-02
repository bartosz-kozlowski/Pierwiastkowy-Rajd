'use strict';

let resolver=null;
function openModal(html){ $('modal').innerHTML=html; $('overlay').classList.add('open'); }
function closeModal(){ $('overlay').classList.remove('open'); }
function ask(title, body, buttons, kind='n'){
  return new Promise(res=>{
    openModal(`<div class="mhead ${kind}">${title}</div><div class="mbody">${body}</div><div class="mfoot">${buttons.map((b,i)=>`<button class="btn${b.p?' primary':''}" data-i="${i}">${esc(b.l)}</button>`).join('')}</div>`);
    $('modal').querySelectorAll('.mfoot button').forEach(btn=>btn.addEventListener('click',()=>{ closeModal(); res(buttons[+btn.dataset.i].v); }));
    const f=$('modal').querySelector('.mfoot .primary')||$('modal').querySelector('.mfoot button'); if(f) f.focus();
  });
}
const QICON='<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#1F2A44"/><text x="13" y="18.5" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Space Grotesk">?</text></svg>';
const RICON='<svg width="24" height="24" viewBox="0 0 48 48" fill="#fff" aria-hidden="true"><path d="M27 4L10 27h13l-3 17 18-24H25z"/></svg>';

function drawQuestion(){
  if(!qDeck.length) qDeck = shuffle(QUESTIONS.map((_,i)=>i));
  return QUESTIONS[qDeck.pop()];
}
function askQuestion(p, title){
  const [q, good, ...bad] = drawQuestion();
  const opts = shuffle([good, ...bad]);
  return new Promise(res=>{
    openModal(`<div class="mhead q">${QICON}${esc(title)}</div><div class="mbody"><p class="small">Odpowiada: <b style="color:${p.color}">${esc(p.name)}</b></p><p><b>${esc(q)}</b></p><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><p id="verdict" style="margin:14px 0 0;font-weight:700"></p></div><div class="mfoot"><button class="btn primary hidden" id="qNext">Dalej</button></div>`);
    const btns=[...$('modal').querySelectorAll('.opt')];
    btns.forEach(b=>b.addEventListener('click',()=>{
      const ok = opts[+b.dataset.i]===good;
      btns.forEach(x=>{ x.disabled=true; if(opts[+x.dataset.i]===good) x.classList.add('ok'); });
      if(!ok) b.classList.add('bad');
      $('verdict').textContent = ok ? 'Dobrze!' : `Niestety nie. Poprawna odpowiedź: ${good}.`;
      $('verdict').style.color = ok ? '#15803D' : '#B91C1C';
      const n=$('qNext'); n.classList.remove('hidden'); n.focus();
      n.addEventListener('click',()=>{ closeModal(); res(ok); });
    }));
  });
}
function choosePlayer(p, title, text){
  const others = players.filter(x=>x!==p);
  return ask(title, `<p>${text}</p>`, others.map(o=>({l:o.name,v:o})), 'r');
}
