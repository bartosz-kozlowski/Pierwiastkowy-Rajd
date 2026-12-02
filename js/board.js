'use strict';

const ICON = {
  gas:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/></svg>',
  alk:'<svg class="ic" viewBox="0 0 48 48" fill="#fff" aria-hidden="true"><path d="M27 4L10 27h13l-3 17 18-24H25z"/></svg>',
  hal:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L2 20h20z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
  tc:'<svg class="ic" viewBox="0 0 24 24" fill="#92400E" aria-hidden="true"><circle cx="12" cy="12" r="2.4"/><path d="M12 9.2 8.6 3.4A10 10 0 0 0 3.4 12.4h6.7A2 2 0 0 1 12 9.2zM12 9.2l3.4-5.8a10 10 0 0 1 5.2 9h-6.7A2 2 0 0 0 12 9.2zM10.6 14.4l-3.4 5.8a10 10 0 0 0 9.6 0l-3.4-5.8a2.4 2.4 0 0 1-2.8 0z"/></svg>'
};
function buildBoard(){
  const b = $('board'); b.innerHTML='';
  b.insertAdjacentHTML('beforeend','<div class="tag startTag"><b>START</b></div><div class="startPawns pawns" id="p0" style="position:absolute;left:96px;top:-38px;right:auto;bottom:auto"></div>');
  [[1,2,18],[2,3,13],[3,3,13]].forEach(([r,a,z])=>b.insertAdjacentHTML('beforeend',`<div class="dash" style="--r:${r};grid-column:${a}/${z}"><i></i></div>`));
  EL.forEach(([s,r,c],i)=>{
    const t = typeOf(i+1);
    const cls = {gas:'gas',alk:'alk',hal:'hal',tc:'tc',fin:'fin'}[t]||'';
    b.insertAdjacentHTML('beforeend',`<div class="cell ${cls}" style="grid-row:${r};grid-column:${c}" title="${s}">${ICON[t]||''}${s}<div class="pawns" id="p${i+1}"></div></div>`);
  });
  b.insertAdjacentHTML('beforeend','<div class="tag metaTag"><b>META</b></div>');
}
buildBoard();

function render(){
  for(let i=0;i<=LAST;i++){ const el=$('p'+i); if(el) el.innerHTML=''; }
  players.forEach((p,i)=>{
    const el=$('p'+Math.min(p.pos,LAST));
    el.insertAdjacentHTML('beforeend',`<span class="pawn${i===cur&&!over?' cur':''}" style="background:${p.color}" title="${esc(p.name)}"></span>`);
  });
  $('players').innerHTML = players.map((p,i)=>`<div class="pl${i===cur&&!over?' active':''}"><span class="dot" style="background:${p.color}"></span><span class="nm">${esc(p.name)}</span><span class="ps">${symAt(p.pos)}${p.skip?' · pauza':''}</span>${p.cards.map(c=>`<span class="chip">${KEEP_NAMES[c]}</span>`).join('')}</div>`).join('');
  const p = players[cur];
  $('curName').textContent = over ? 'Koniec gry' : p.name;
  $('curName').style.color = over ? 'var(--ink)' : p.color;
  $('rollBtn').disabled = busy || over;
}
function log(t){ $('log').insertAdjacentHTML('afterbegin',`<li>${esc(t)}</li>`); }
