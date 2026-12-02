'use strict';

const PIPS = {1:[[36,36]],2:[[20,20],[52,52]],3:[[20,20],[36,36],[52,52]],4:[[20,20],[52,20],[20,52],[52,52]],5:[[20,20],[52,20],[36,36],[20,52],[52,52]],6:[[20,18],[52,18],[20,36],[52,36],[20,54],[52,54]]};
function drawDice(n){ $('dice').innerHTML = `<rect x="3" y="3" width="66" height="66" rx="14" fill="#fff" stroke="#1F2A44" stroke-width="4"/>`+PIPS[n].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#1F2A44"/>`).join(''); }
async function rollAnim(){
  let n=1;
  for(let i=0;i<9;i++){ n=1+Math.floor(Math.random()*6); drawDice(n); await sleep(60+i*12); }
  return n;
}
