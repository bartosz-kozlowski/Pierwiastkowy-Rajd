'use strict';

async function stepTo(p,target){
  target = Math.max(0,Math.min(LAST,target));
  const dir = target>p.pos?1:-1;
  while(p.pos!==target){ p.pos+=dir; render(); await sleep(210); }
}
const moveBy = (p,n)=>stepTo(p,p.pos+n);
const winner = ()=>players.find(p=>p.pos>=LAST);

async function turn(){
  if(busy||over) return;
  busy=true; render();
  const p = players[cur];
  const prev = p.pos;
  const r = await rollAnim();
  log(`${p.name} wyrzuca ${r}.`);
  await moveBy(p,r);
  extra=false;
  if(!winner()) await resolveField(p, prev);
  if(winner()) return finish(winner());
  nextPlayer();
  busy=false; render();
}

async function resolveField(p, prev){
  const t = typeOf(p.pos), s = symAt(p.pos);
  if(t==='gas'){
    log(`${p.name} staje na ${s}: gaz szlachetny, bezpiecznie.`);
    await ask('Gaz szlachetny', `<p><b>${s}</b> to gaz szlachetny. Nie reaguje, więc to bezpieczne pole. Zostajesz bez pytania.</p>`, [{l:'OK',v:1,p:1}], 'q');
  } else if(t==='alk'){
    log(`${p.name} staje na ${s}: metal alkaliczny, karta reakcji!`);
    await reaction(p);
  } else if(t==='hal'){
    if(p.cards.includes('okulary') && await ask('Halogen!', `<p><b>${s}</b> to trujący halogen, więc cofasz się o 2 pola.</p><p>Masz <b>Okulary ochronne</b>. Użyć ich, żeby zostać na miejscu?</p>`, [{l:'Nie',v:false},{l:'Użyj okularów',v:true,p:1}], 'q')){
      useCard(p,'okulary'); log(`${p.name} używa Okularów ochronnych i zostaje na ${s}.`);
    } else {
      if(!p.cards.includes('okulary')) await ask('Halogen!', `<p><b>${s}</b> to trujący halogen. Cofasz się o 2 pola.</p>`, [{l:'Cofam się',v:1,p:1}], 'q');
      log(`${p.name} staje na ${s}: halogen, cofa się o 2.`);
      await moveBy(p,-2);
    }
  } else if(t==='tc'){
    await ask('Pierwiastek promieniotwórczy!', '<p><b>Tc</b> (technet) jest promieniotwórczy i nastąpił rozpad. Cofasz się o 3 pola.</p>', [{l:'Cofam się',v:1,p:1}], 'q');
    log(`${p.name} staje na Tc: rozpad promieniotwórczy, cofa się o 3.`);
    await moveBy(p,-3);
  } else if(t==='q'){
    if(p.cards.includes('asystent') && await ask('Pytanie', `<p>Masz kartę <b>Asystent profesora</b>. Użyć jej, żeby pominąć pytanie i zostać na <b>${s}</b>?</p>`, [{l:'Nie, odpowiem',v:false},{l:'Użyj asystenta',v:true,p:1}], 'q')){
      useCard(p,'asystent'); log(`${p.name} używa Asystenta profesora i zostaje na ${s}.`); return;
    }
    const ok = await askQuestion(p, `Pytanie (pole ${s})`);
    if(ok){ log(`${p.name} odpowiada dobrze i zostaje na ${s}.`); return; }
    if(p.cards.includes('okulary') && await ask('Zła odpowiedź', '<p>Masz <b>Okulary ochronne</b>. Użyć ich, żeby anulować złą odpowiedź i zostać na polu?</p>', [{l:'Nie',v:false},{l:'Użyj okularów',v:true,p:1}], 'q')){
      useCard(p,'okulary'); log(`${p.name} używa Okularów ochronnych i zostaje na ${s}.`); return;
    }
    const target = Math.min(prev+1, LAST);
    log(`${p.name} odpowiada źle: pół kroku, tylko na ${symAt(target)}.`);
    await stepTo(p, target);
  }
}

function nextPlayer(){
  if(extra){ log(`${players[cur].name} rzuca jeszcze raz!`); extra=false; return; }
  cur=(cur+1)%players.length;
  let guard=0;
  while(players[cur].skip>0 && guard++<10){
    players[cur].skip--; log(`${players[cur].name} pauzuje tę kolejkę.`);
    cur=(cur+1)%players.length;
  }
}

async function finish(p){
  over=true; busy=false; render();
  log(`${p.name} dociera do Xe i wygrywa!`);
  const again = await ask('Mamy zwycięzcę!', `<p style="font-size:24px;font-weight:700;color:${p.color}">${esc(p.name)}</p><p>Dociera do ksenonu (Xe) i wygrywa wyścig przez układ okresowy!</p>`, [{l:'Zostań przy planszy',v:false},{l:'Nowa gra',v:true,p:1}], 'w');
  if(again){ $('game').classList.add('hidden'); $('setup').classList.remove('hidden'); }
}
