'use strict';

const REACTIONS = [
 {id:1, t:'Udany eksperyment!', d:'Idziesz 2 pola do przodu.'},
 {id:2, t:'Katalizator', d:'Rzucasz kostką jeszcze raz.'},
 {id:3, t:'Zbita probówka', d:'Tracisz następną kolejkę.'},
 {id:4, t:'Wybuch w laboratorium', d:'Cofasz się o 3 pola.'},
 {id:5, t:'Zamiana odczynników', d:'Zamieniasz się miejscami z dowolnym graczem.'},
 {id:6, t:'Okulary ochronne', d:'Zachowujesz tę kartę. Raz anulujesz złą odpowiedź albo cofnięcie na polu halogenu.', keep:'okulary'},
 {id:7, t:'Pomóż koledze', d:'Wybrany gracz idzie 1 pole do przodu, ty też.'},
 {id:8, t:'Reakcja egzotermiczna', d:'Wszyscy pozostali gracze cofają się o 1 pole.'},
 {id:9, t:'Nagroda Nobla!', d:'Idziesz 3 pola do przodu.'},
 {id:10, t:'Zapomniany fartuch', d:'Cofasz się o 1 pole.'},
 {id:11, t:'Reakcja łańcuchowa', d:'Idziesz do najbliższego gazu szlachetnego przed tobą.'},
 {id:12, t:'Pytanie za 3', d:'Dostajesz pytanie: dobra odpowiedź to 3 pola do przodu, zła nic nie zmienia.'},
 {id:13, t:'Pomylone odczynniki', d:'Cofasz się o 2 pola.'},
 {id:14, t:'Asystent profesora', d:'Zachowujesz tę kartę. Raz pomijasz pytanie i zostajesz na polu bez odpowiadania.', keep:'asystent'},
 {id:15, t:'Reakcja odwracalna', d:'Rzucasz kostką: parzysta liczba oczek to 2 pola do przodu, nieparzysta to 2 pola do tyłu.'},
 {id:16, t:'Probówka z niespodzianką', d:'Rzucasz kostką: szóstka to 4 pola do przodu, każdy inny wynik nic nie zmienia.'},
 {id:17, t:'Kartkówka', d:'Pytanie dla wszystkich! Kto pierwszy odpowie dobrze, idzie 2 pola do przodu.'},
 {id:18, t:'Nowy odczynnik', d:'Ciągniesz jeszcze jedną kartę reakcji.'}
];
const KEEP_NAMES = {okulary:'Okulary ochronne', asystent:'Asystent profesora'};
