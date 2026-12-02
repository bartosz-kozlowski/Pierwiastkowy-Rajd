'use strict';

function renderNames(){
  const n = +$('count').value, box = $('names');
  const old = [...box.querySelectorAll('input')].map(i=>i.value);
  box.innerHTML = '';
  for(let i=0;i<n;i++){
    box.insertAdjacentHTML('beforeend',
      `<label for="nm${i}">Gracz ${i+1}</label><div class="nameRow"><span class="dot" style="background:${COLORS[i]}"></span><input id="nm${i}" maxlength="18" value="${esc(old[i]||'Gracz '+(i+1))}"></div>`);
  }
}
$('count').addEventListener('change', renderNames);
renderNames();

$('startBtn').addEventListener('click', ()=>{
  const n = +$('count').value;
  players = [];
  for(let i=0;i<n;i++){
    const name = ($('nm'+i).value.trim() || 'Gracz '+(i+1));
    players.push({name, color:COLORS[i], pos:0, skip:0, cards:[]});
  }
  cur=0; busy=false; extra=false; over=false;
  qDeck = shuffle(QUESTIONS.map((_,i)=>i));
  rDeck = shuffle(REACTIONS.map((_,i)=>i)); rDiscard=[];
  $('log').innerHTML='';
  $('setup').classList.add('hidden');
  $('game').classList.remove('hidden');
  drawDice(1);
  log(`Start! Zaczyna ${players[0].name}.`);
  render();
});
$('newBtn').addEventListener('click', async ()=>{
  if(!over){ const ok = await ask('Nowa gra', '<p>Na pewno zacząć od nowa? Obecna gra zostanie przerwana.</p>', [{l:'Anuluj',v:false},{l:'Tak, nowa gra',v:true,p:1}], 'n'); if(!ok) return; }
  $('game').classList.add('hidden'); $('setup').classList.remove('hidden');
});
$('rulesBtn1').addEventListener('click', showRules);
$('rulesBtn2').addEventListener('click', showRules);
$('rollBtn').addEventListener('click', turn);
