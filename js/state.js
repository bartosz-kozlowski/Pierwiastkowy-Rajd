'use strict';

const COLORS = ['#DC2626','#16A34A','#D97706','#7C3AED'];

let players=[], cur=0, busy=false, extra=false, over=false;
let qDeck=[], rDeck=[], rDiscard=[];

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r=>setTimeout(r,ms));
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
