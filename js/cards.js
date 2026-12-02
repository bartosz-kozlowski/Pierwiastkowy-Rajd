'use strict';

function useCard(p,c){
  p.cards.splice(p.cards.indexOf(c),1);
  const idx = REACTIONS.findIndex(r=>r.keep===c);
  rDiscard.push(idx); render();
}
function drawReactionIdx(){
  if(!rDeck.length){ rDeck = shuffle(rDiscard); rDiscard=[]; }
  if(!rDeck.length) return null;
  return rDeck.pop();
}

async function reaction(p){
  const idx = drawReactionIdx();
  if(idx===null){ log('Brak kart reakcji w talii.'); return; }
  const c = REACTIONS[idx];
  await ask(`${RICON} ${esc(c.t)}`, `<p>${esc(c.d)}</p>`, [{l:'OK',v:1,p:1}], 'r');
  log(`${p.name} ciągnie kartę „${c.t}”.`);
  if(c.keep){ p.cards.push(c.keep); render(); return; }
  rDiscard.push(idx);
  switch(c.id){
    case 1: await moveBy(p,2); break;
    case 2: extra=true; break;
    case 3: p.skip++; break;
    case 4: await moveBy(p,-3); break;
    case 5: {
      const o = await choosePlayer(p,'Zamiana odczynników','Z kim zamieniasz się miejscami?');
      [p.pos,o.pos]=[o.pos,p.pos]; log(`${p.name} zamienia się miejscami z ${o.name}.`); render(); break;
    }
    case 7: {
      const o = await choosePlayer(p,'Pomóż koledze','Któremu graczowi pomagasz?');
      await moveBy(o,1); await moveBy(p,1); log(`${p.name} pomaga graczowi ${o.name}: obaj +1.`); break;
    }
    case 8: for(const o of players) if(o!==p) await moveBy(o,-1); break;
    case 9: await moveBy(p,3); break;
    case 10: await moveBy(p,-1); break;
    case 11: {
      let t=p.pos+1; while(t<LAST && typeOf(t)!=='gas') t++;
      log(`${p.name} przenosi się na ${symAt(t)}.`); await stepTo(p,t); break;
    }
    case 12: { const ok = await askQuestion(p,'Pytanie za 3'); if(ok){ log(`${p.name}: dobrze, +3 pola!`); await moveBy(p,3);} else log(`${p.name}: źle, bez zmian.`); break; }
    case 13: await moveBy(p,-2); break;
    case 15: { const r=await rollAnim(); const even=r%2===0; log(`${p.name} wyrzuca ${r}: ${even?'+2':'−2'}.`); await moveBy(p, even?2:-2); break; }
    case 16: { const r=await rollAnim(); log(`${p.name} wyrzuca ${r}${r===6?': +4!':': bez zmian.'}`); if(r===6) await moveBy(p,4); break; }
    case 17: await quiz(); break;
    case 18: if(!winner()) await reaction(p); break;
  }
}

async function quiz(){
  const [q, good, ...bad] = drawQuestion();
  const opts = shuffle([good,...bad]);
  await new Promise(res=>{
    openModal(`<div class="mhead r">${RICON} Kartkówka</div><div class="mbody"><p class="small">Pytanie dla wszystkich. Odpowiadajcie na głos!</p><p><b>${esc(q)}</b></p><div class="opts">${opts.map(o=>`<div class="opt" data-ok="${o===good?1:0}">${esc(o)}</div>`).join('')}</div></div><div class="mfoot"><button class="btn primary" id="reveal">Pokaż odpowiedź</button></div>`);
    $('reveal').addEventListener('click',()=>{ $('modal').querySelector('.opt[data-ok="1"]').classList.add('ok'); closeModal(); setTimeout(res,0); }, {once:true});
  });
  const who = await ask(`${RICON} Kartkówka`, `<p><b>${esc(q)}</b></p><p>Poprawna odpowiedź: <b>${esc(good)}</b></p><p>Kto pierwszy odpowiedział dobrze?</p>`, players.map(o=>({l:o.name,v:o})).concat([{l:'Nikt',v:null}]), 'r');
  if(who){ log(`Kartkówkę wygrywa ${who.name}: +2 pola.`); await moveBy(who,2); }
  else log('Nikt nie wygrał kartkówki.');
}
