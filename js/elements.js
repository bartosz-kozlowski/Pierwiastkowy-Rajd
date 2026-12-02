'use strict';

const ROW4 = 'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const ROW5 = 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ');
const EL = [['H',1,1],['He',1,18],['Li',2,1],['Be',2,2],['B',2,13],['C',2,14],['N',2,15],['O',2,16],['F',2,17],['Ne',2,18],
  ['Na',3,1],['Mg',3,2],['Al',3,13],['Si',3,14],['P',3,15],['S',3,16],['Cl',3,17],['Ar',3,18]]
  .concat(ROW4.map((s,i)=>[s,4,i+1]), ROW5.map((s,i)=>[s,5,i+1]));
const LAST = EL.length;
const GAS = ['He','Ne','Ar','Kr'], ALK = ['Li','Na','K','Rb'], HAL = ['F','Cl','Br','I'];
function typeOf(pos){
  if(pos<=0) return 'start';
  const s = EL[pos-1][0];
  if(s==='Xe') return 'fin';
  if(GAS.includes(s)) return 'gas';
  if(ALK.includes(s)) return 'alk';
  if(HAL.includes(s)) return 'hal';
  if(s==='Tc') return 'tc';
  return 'q';
}
const symAt = pos => pos<=0 ? 'START' : EL[pos-1][0];
