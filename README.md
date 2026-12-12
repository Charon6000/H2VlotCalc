# H2VlotCalc

Kalkulator fotowoltaiki dla firmy H2Volt. Aplikacja webowa w React, w której użytkownik podaje dane o zużyciu energii i swoim dachu, a kalkulator na bieżąco wylicza parametry instalacji fotowoltaicznej: dostępną powierzchnię, moc, maksymalną liczbę paneli i roczne zużycie energii.

Dokumentacja projektu: [Notion](https://www.notion.so/25a64286e620806e86ebefd2980aadcd?v=25a64286e62080e9bad5000cd6f3dab6)

> **Status: projekt w trakcie rozwoju.** Obliczenia mocy i powierzchni działają. Pozycje dotyczące oszczędności, kosztów instalacji i okresu zwrotu są w podsumowaniu jeszcze puste (wyświetlają „-”).

## Spis treści

- [Funkcje](#funkcje)
- [Jak to działa](#jak-to-działa)
- [Stos technologiczny](#stos-technologiczny)
- [Uruchomienie](#uruchomienie)
- [Dostępne skrypty](#dostępne-skrypty)
- [Struktura projektu](#struktura-projektu)
- [Plan rozwoju](#plan-rozwoju)

## Funkcje

- Formularz konfiguracji z polami zależnymi od wcześniejszych wyborów (np. pola dachu pochyłego pojawiają się tylko dla takiego dachu).
- Dwa sposoby podania kosztu energii: rachunek za prąd (miesiąc, kwartał lub rok) albo liczba mieszkańców budynku.
- Podsumowanie kalkulacji aktualizowane na żywo podczas wypełniania formularza.
- Pasek postępu wypełnienia formularza.
- Przycisk „Stwórz ofertę”: gdy formularz jest kompletny (100%), uruchamia konfetti, w przeciwnym razie prosi o jego uzupełnienie.
- Interfejs po polsku, oparty na Bootstrapie.

## Jak to działa

**Dane wejściowe:** typ użytkownika (gospodarstwo domowe lub firma), województwo, sposób podania kosztu, powierzchnia dachu, zacienienie, orientacja paneli, miejsce zabudowy (dach płaski, pochyły lub grunt), dla dachu pochyłego kąt nachylenia i pokrycie, moc pojedynczego panelu (400-950 W) oraz opcjonalna modyfikacja instalacji (liczba paneli i typ inwertera).

**Obliczenia:**

| Wynik | Sposób wyliczenia |
| --- | --- |
| Roczne zużycie energii | z rachunku: zużycie w okresie × liczba okresów w roku; z liczby mieszkańców: mieszkańcy × 820 kWh |
| Roczny koszt brutto | kwota z rachunku × liczba okresów w roku |
| Koszt kWh brutto | kwota z rachunku ÷ zużycie w okresie |
| Średnia suma energii słonecznej | wartość zależna od województwa (1000-1100 kWh/m²) |
| Powierzchnia użytkowa dachu | 70% powierzchni, a przy zacienieniu dodatkowo × 0,8 |
| Moc szczytowa | powierzchnia użytkowa × 230 W |
| Maksymalna liczba paneli | moc szczytowa ÷ moc wybranego panelu |
| Moc szacowana | zależna od kosztu rocznego i orientacji paneli (wschód/zachód wymagają większej mocy) |

Wzory są w pliku `src/_Calc.js`.

## Stos technologiczny

- React 19 (Create React App, `react-scripts` 5)
- React Bootstrap i Bootstrap 5
- canvas-confetti
- Jest i React Testing Library (konfiguracja testów z CRA)

## Uruchomienie

Wymagany jest [Node.js](https://nodejs.org/) wraz z npm.

```bash
cd h2volt_calc
npm install
npm start
```

Aplikacja uruchomi się pod adresem [http://localhost:48663](http://localhost:48663). Port jest ustawiony w pliku `h2volt_calc/.env` (`PORT=48663`), a zmienisz go, edytując ten plik.

Wersja produkcyjna:

```bash
npm run build
```

Zbudowana aplikacja trafi do katalogu `h2volt_calc/build`.

## Dostępne skrypty

Wszystkie skrypty uruchamiaj w katalogu `h2volt_calc`.

| Skrypt | Działanie |
| --- | --- |
| `npm start` | serwer deweloperski z odświeżaniem na żywo |
| `npm test` | testy w trybie interaktywnym |
| `npm run build` | build produkcyjny do katalogu `build` |

## Struktura projektu

```
.
└── h2volt_calc/
    ├── public/            # index.html, ikony, manifest
    └── src/
        ├── index.js       # główny komponent App i stan formularza
        ├── _Form.js       # formularz konfiguracji i pasek postępu
        ├── _Calc.js       # obliczenia i tabela podsumowania
        └── App.test.js
```
