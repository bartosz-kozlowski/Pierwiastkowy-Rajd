# 🧪 Wyścig przez układ okresowy

Przeglądarkowa gra planszowa o chemii dla 2-4 graczy przy jednym ekranie. Planszą jest układ okresowy: rzucasz kostką, odpowiadasz na pytania i ścigasz się od wodoru do ksenonu.

### ▶️ [Zagraj online](https://bartosz-kozlowski.github.io/Pierwiastkowy-Rajd/)

![Plansza gry](docs/plansza.png)

## Zasady gry

**Cel:** jako pierwszy dojść pionkiem od wodoru (H) do ksenonu (Xe).

1. Rzuć kostką i idź po kolei liczbami atomowymi: H → He → Li → Be → B…
2. Puste miejsca w układzie się pomija (przerywane linie), a na końcu rzędu wracasz na początek następnego.
3. Wykonaj akcję pola, na którym stoisz.
4. Wygrywa ten, kto pierwszy dojdzie do Xe. Nie trzeba wyrzucić dokładnej liczby oczek.

### Pola

| Pole | Pierwiastki | Co się dzieje |
| --- | --- | --- |
| ⬜ Zwykłe | pozostałe | Pytanie. Dobra odpowiedź: zostajesz. Zła: idziesz tylko 1 pole dalej niż przed rzutem. |
| 🛡️ Gaz szlachetny | He, Ne, Ar, Kr | Bezpieczne pole, bez pytania. |
| ⚡ Metal alkaliczny | Li, Na, K, Rb | Ciągniesz kartę reakcji. |
| ⚠️ Halogen | F, Cl, Br, I | Cofasz się o 2 pola. |
| ☢️ Promieniotwórczy | Tc | Cofasz się o 3 pola. |
| 🏁 Meta | Xe | Wygrywasz! |

Po cofnięciu lub przesunięciu przez kartę nie wykonujesz akcji nowego pola.

### Karty reakcji

W talii jest 18 kart. Mogą przesunąć pionek, zamienić graczy miejscami, zabrać kolejkę albo ogłosić kartkówkę dla wszystkich. Dwie z nich zachowujesz na później, a gra sama zaproponuje ich użycie:

- **Okulary ochronne:** raz anulują złą odpowiedź albo cofnięcie na polu halogenu.
- **Asystent profesora:** raz pozwala pominąć pytanie i zostać na polu.

## Zrzuty ekranu

| Pytanie | Karta reakcji |
| --- | --- |
| ![Okno z pytaniem](docs/pytanie.png) | ![Karta reakcji](docs/karta-reakcji.png) |

Gra działa też na telefonie:

![Gra na telefonie](docs/telefon.png)

## Uruchomienie lokalne

Pobierz repozytorium i otwórz `index.html` w przeglądarce. Niczego nie trzeba instalować.

```bash
git clone https://github.com/bartosz-kozlowski/Pierwiastkowy-Rajd.git
```

## Własne pytania

Pytania (obecnie 45) są w pliku `js/questions.js`. Po treści pytania podaj najpierw poprawną odpowiedź, a potem błędne. Gra sama je potasuje:

```js
['Jaki jest wzór wody?', 'H₂O', 'H₂O₂', 'CO₂', 'HO₂'],
```

## Technologie

HTML, CSS i czysty JavaScript, bez frameworków i bez budowania.
