'use strict';

function showRules(){
  ask('Zasady gry', `
  <p><b>Cel:</b> jako pierwszy dojść pionkiem od wodoru (H) do ksenonu (Xe).</p>
  <p><b>Ruch:</b> rzucasz kostką i idziesz po kolei liczbami atomowymi: H → He → Li → Be → B… Puste miejsca w układzie się pomija (przerywane linie), a na końcu rzędu wracasz na początek następnego.</p>
  <p><b>Zwykłe pole:</b> odpowiadasz na pytanie. Dobra odpowiedź: zostajesz. Zła: pionek idzie tylko 1 pole dalej niż przed rzutem (pół kroku).</p>
  <p><b>Gaz szlachetny</b> (He, Ne, Ar, Kr): bezpieczne pole bez pytania.<br>
  <b>Metal alkaliczny</b> (Li, Na, K, Rb): ciągniesz kartę reakcji.<br>
  <b>Halogen</b> (F, Cl, Br, I): cofasz się o 2 pola.<br>
  <b>Tc</b> (promieniotwórczy): cofasz się o 3 pola.</p>
  <p>Po cofnięciu lub przesunięciu przez kartę nie wykonujesz akcji nowego pola.</p>
  <p><b>Karty do zachowania</b> (Okulary ochronne, Asystent profesora) gra zaproponuje sama, gdy można ich użyć.</p>
  <p><b>Wygrywa</b> ten, kto pierwszy dojdzie do Xe (nie trzeba dokładnej liczby oczek).</p>`,
  [{l:'Rozumiem',v:1,p:1}], 'n');
}
