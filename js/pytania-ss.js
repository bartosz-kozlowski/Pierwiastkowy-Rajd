'use strict';

const Q = [["Ile wynosi masa molowa wody (H = 1, O = 16)?", "18 g/mol"], ["Ile cząsteczek zawiera 1 mol substancji?", "6,02 · 10²³ (liczba Avogadra)"], ["Jaką objętość zajmuje 1 mol gazu w warunkach normalnych?", "22,4 dm³"], ["Ile moli stanowi 64 g tlenu O₂ (O = 16)?", "2 mole"], ["Jaki stopień utlenienia ma siarka w H₂SO₄?", "+VI"], ["Jaki stopień utlenienia ma mangan w KMnO₄?", "+VII"], ["Jaki stopień utlenienia ma tlen w H₂O₂?", "−I"], ["Jakie wiązanie występuje w chlorku sodu NaCl?", "jonowe"], ["Jakie wiązanie występuje w cząsteczce Cl₂?", "kowalencyjne niespolaryzowane"], ["Jakie wiązanie występuje w cząsteczce HCl?", "kowalencyjne spolaryzowane"], ["Który pierwiastek ma największą elektroujemność?", "fluor"], ["Jaka jest konfiguracja elektronowa sodu (Z = 11)?", "1s² 2s² 2p⁶ 3s¹"], ["Ile elektronów maksymalnie mieści podpowłoka d?", "10"], ["Ile neutronów ma izotop węgla ¹⁴C?", "8"], ["Jak nazywamy atomy tego samego pierwiastka o różnej liczbie neutronów?", "izotopy"], ["Co to jest okres półtrwania?", "czas, po którym rozpada się połowa jąder"], ["Co emituje jądro w przemianie α?", "cząstkę α, czyli jądro helu"], ["Jakie pH ma roztwór, w którym [H⁺] = 10⁻³ mol/dm³?", "3"], ["Jakie pH ma roztwór NaOH o stężeniu 0,01 mol/dm³?", "12"], ["Co to jest katalizator?", "substancja przyspieszająca reakcję, która się nie zużywa"], ["Jak nazywa się proces oddawania elektronów?", "utlenianie"], ["Co jest utleniaczem w reakcji Zn + CuSO₄ → ZnSO₄ + Cu?", "jony Cu²⁺ (CuSO₄)"], ["Jak zmieni się szybkość reakcji po podwyższeniu temperatury?", "wzrośnie"], ["Jaki jest ogólny wzór alkanów?", "CₙH₂ₙ₊₂"], ["Jaki jest wzór półstrukturalny etanolu?", "C₂H₅OH"], ["Jaka grupa funkcyjna występuje w kwasach karboksylowych?", "grupa karboksylowa –COOH"], ["Jak nazywa się najprostszy alken?", "eten (etylen)"], ["Co powstaje w reakcji kwasu karboksylowego z alkoholem?", "ester i woda"], ["Jak nazywa się reakcja tłuszczu z NaOH?", "zmydlanie"], ["Czym wykryjesz skrobię?", "jodem (płynem Lugola), barwa granatowa"], ["Jaki gaz wydziela się w reakcji cynku z kwasem solnym?", "wodór"], ["Jak nazywa się występowanie pierwiastka w kilku odmianach, np. diament i grafit?", "alotropia"], ["Jaką hybrydyzację ma atom węgla w metanie?", "sp³"], ["Jaki kształt ma cząsteczka wody?", "kątowy"], ["Jakie jest stężenie procentowe roztworu z 20 g soli i 80 g wody?", "20%"], ["Ile wynosi iloczyn jonowy wody w 25 °C?", "10⁻¹⁴"], ["Jak nazywa się łączenie wielu małych cząsteczek w polimer?", "polimeryzacja"], ["Który tlenek jest główną przyczyną kwaśnych deszczy?", "tlenek siarki(IV), SO₂"], ["Czy reakcja zobojętniania jest egzo- czy endotermiczna?", "egzotermiczna"], ["Jak nazywa się roztwór, w którym nie da się rozpuścić więcej substancji?", "nasycony"], ["Jakie wiązanie łączy aminokwasy w białkach?", "peptydowe"], ["Jaki cukier powstaje w fotosyntezie?", "glukoza"], ["Na której elektrodzie zachodzi redukcja podczas elektrolizy?", "na katodzie"], ["Jak nazywa się reguła, wg której elektrony najpierw pojedynczo zajmują orbitale?", "reguła Hunda"], ["Ile wiązań π jest w cząsteczce N₂?", "2"]];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function load(){try{const v=JSON.parse(localStorage.getItem('ss-order')||'null');if(Array.isArray(v)&&v.length)return v;}catch(e){}return null;}
function save(v){try{localStorage.setItem('ss-order',JSON.stringify(v));}catch(e){}}
let order = load() || shuffle(Q.map((_,i)=>i));
function draw(){
  if(!order.length) order = shuffle(Q.map((_,i)=>i));
  const i = order.pop(); save(order);
  document.getElementById('text').textContent = Q[i][0];
  document.getElementById('a').textContent = Q[i][1];
  document.getElementById('num').textContent = 'nr ' + (i+1);
  document.getElementById('ans').classList.add('hidden');
  document.getElementById('show').textContent = 'Pokaż odpowiedź';
}
document.getElementById('show').addEventListener('click',()=>{
  const el=document.getElementById('ans'); el.classList.toggle('hidden');
  document.getElementById('show').textContent = el.classList.contains('hidden') ? 'Pokaż odpowiedź' : 'Ukryj odpowiedź';
});
document.getElementById('next').addEventListener('click',draw);
draw();
