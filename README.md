# Nawyki i Talerz 5.1

Elastyczne nawyki (Mini / Plus / Elita, pamiętnik, cele, projekty, mentor AI) i Talerz (licznik kalorii ze zdjęć, płyny, kroki, waga) w jednej aplikacji.

## Co daje połączenie
- **Zakładka 🍽️ Jedzenie**: cały Talerz z podzakładkami Dziś, Historia i Profil.
- **Nawyki ⚡ zaliczają się same** z danych Jedzenia. Na start:
  - „Wypicie 2 litrów wody”: płyny 1000 / 1500 / 2000 ml;
  - „Owoc i warzywo”: 100 / 250 / 400 g;
  - „Spacer (kroki)”: 4000 / 7000 / 10 000 kroków;
  - „Szklanka wody rano / białko”: 50 / 75 / 100% dziennej normy białka.
  W „✏️ Edytuj nawyki” możesz zmienić progi albo podpiąć inny nawyk do: wody, warzyw, kroków, cukrów wolnych lub „jedzenie zapisane i w limicie”. Nawyk zawsze możesz też zaznaczyć ręcznie, a liczy się wyższy z dwóch poziomów.
- **Karta Jedzenia na ekranie Dziś**: kalorie / limit, płyny, warzywa i kroki, z szybkimi przyciskami 📷 Posiłek, 💧 Woda i 👟 Kroki. Posiłek i wodę dodasz też przyciskiem ＋.
- **Mentor AI widzi jedzenie, płyny, kroki i wagę.** Możesz to wyłączyć w Ustawieniach → Prywatność.
- **Postęp**: karta „Jedzenie – ostatnie 7 dni” (dni w limicie, cel płynów, warzywa, kroki, zmiana wagi).
- **Wspólne klucze AI** (Gemini i Claude): klucz dodany w jednym miejscu działa w obu częściach.
- **Kopia zapasowa** (Więcej → Kopie i dane) zawiera także dane Jedzenia.

## Nowości w 5.1: zakładka 🌿 Plan i czytelniejsze okno posiłku
- **Jedzenie – okno „Nowy posiłek”** (z Talerzyka 2.7): lista „🧾 Twój posiłek” (rozpoznane produkty, gramy, kcal, „Zakończ posiłek”) jest teraz **zaraz pod kafelkami „Z AI”**, nad sekcją „Bez AI”. Dane i zapisy bez zmian.
- **Nowa zakładka 🌿 Plan** (na dole, przed „Więcej”), zrobiona na wzór pliku „Plan zdrowych nawyków” (materiały „Feynman o Ciele”):
  - **Mój plan na dziś**: lista nawyków do odhaczania, filtry „Wszystkie / Do zrobienia / Wykonane”, usuwanie, własne nawyki (nazwa, kiedy, minuty, pora, cel) oraz 3 gotowe zestawy (Poranek pełen energii, Profil 50+/60+, Kręgosłup i spokojny sen);
  - **Podsumowanie dnia**: wykonane / wszystkie, czas planu, seria pełnych dni z rzędu i pasek z celem 70–100%;
  - **Filtr celu**: więcej energii, kręgosłup i stawy, lepszy sen, profil 50+/60+ (działa na plan i przewodnik);
  - **Naturalny rytm dnia**: 6 pór (6:00–22:30) z krótką wskazówką i skokiem do pasujących nawyków;
  - **Co robić / Czego unikać**: 5 kategorii, 31 nawyków („kiedy i jak długo”, dlaczego, źródło) i 15 kart „czego unikać → zamiast tego”, z wyszukiwarką;
  - ramka „Kiedy dopasować nawyki z lekarzem?” i lista materiałów źródłowych.
- **Dzień sam zaczyna się od czystej listy** – nie trzeba „kończyć dnia”. Odhaczenia są pamiętane według daty, więc seria pełnych dni liczy się automatycznie.
- Zapis: `zp` w danych `nawyki-v3` (plan, odhaczenia, pełne dni) – wchodzi do **Kopie i dane** i do eksportu. Dotychczasowe dane (nawyki, pamiętnik, Jedzenie) zostają nietknięte.
- Treści planu są w nowym pliku **`plan.js`** (`window.PLAN`). Zmiana treści = edycja tego pliku, potem podniesienie `VER` w `app.js` i `VERSION` w `sw.js`.
- Dolny pasek ma teraz 7 zakładek (mniejsza czcionka na wąskich telefonach). Przy zapisanej wcześniej kolejności zakładek „Plan” ustawia się przed „Więcej”; kolejność można zmienić przytrzymaniem.
- Zmienione pliki: `app.js`, `style.css`, `index.html`, `sw.js`, `talerz.html`, nowy `plan.js`, `README.md`.

## Nowości w 5.0: Jedzenie z nowościami z Talerzyka
Zakładka 🍽️ Jedzenie (`talerz.html`) dostała wszystko, co powstało w publicznej aplikacji Talerzyk (talerzyk.radomskolastminute.pl, wersje 1.1–2.6). **Twoje dane zostają** – Jedzenie zapisuje je pod tymi samymi nazwami (`talerz:…`) i w tym samym układzie co dotąd, a nowe pola są tylko dopisywane.

- **🛒 Kasa samoobsługowa – posiłek bez AI**:
  - okno „Nowy posiłek” ma dwie części: **🤖 Z AI** (zdjęcie, mowa, opis słowami) i **🛒 Bez AI**;
  - w części Bez AI wybierasz kategorię (pieczywo, warzywa, owoce, mięso, ryby, nabiał, zupy, dania…), a potem produkt;
  - każde dotknięcie dodaje porcję, a przyciski „Dodaj kolejny produkt do posiłku” i „Zakończ posiłek” prowadzą dalej;
  - jest też wyszukiwarka.
- **📋 Lista ponad 200 polskich produktów i dań** (`produkty.js`):
  - opis i mowa liczą się bez klucza AI, np. „2 jajka, kromka chleba z masłem”;
  - gdy AI nie odpowie, Jedzenie samo policzy z listy.
- **🎨 Około 120 własnych ikon produktów** (`ikony.js`), zgodnych z nazwami; działają też na starszych telefonach.
- **🔑 Przewodnik „darmowy klucz Gemini w 2 minuty”.**
- **💧 Napoje dodane w posiłku trafiają do Płynów.** Lista „Napoje dzisiaj” pozwala je usuwać.
- **☕ Kawa nie liczy się do nawodnienia** – tak jak alkohol. Dotyczy to też nawyku ⚡ „Woda i płyny” i karty Jedzenia w Nawykach.
- **🍽️ Lista posiłków**: pełne nazwy w dwóch liniach, a posiłek bez zdjęcia ma ikonę głównego produktu.
- **🥕 Witaminy i minerały – 7 dni** (Historia):
  - błonnik, witamina C, wapń, żelazo i B12 z oceną dobrze / średnio / za mało i podpowiedzią;
  - ramka o witaminie D z liczbą porcji ryb w tygodniu.
  - Wartości są w nowym pliku `skladniki.js`.
- **🌈 Kolorowy talerz – 7 dni** (Historia): ile kolorów warzyw i owoców zjadłeś w tygodniu.
- **⬆️ Wczytanie kopii z Talerzyka**: w Jedzenie → Profil → Kopia danych możesz wczytać plik kopii z publicznego Talerzyka. Przeniesie posiłki, płyny, wagę i profil.

Bez zmian zostają: tryb zakładki w Nawykach, cel przerwy nocnej z nawyku „post”, wspólne klucze AI, kopie w Więcej → Kopie i dane oraz aktualizacje sterowane przez `VER` w `app.js`.
Nie ma tu elementów publicznego Talerzyka: zakładki Poleć, strony startowej, filmu ani powitania.

**Nowe pliki do wgrania:** `ikony.js`, `produkty.js`, `skladniki.js` (razem z nowymi `talerz.html`, `app.js`, `sw.js` i `README.md`).

## Nowości w 4.9: koniec z „brakiem miejsca” przy zdjęciach posiłków
- **Przyczyna:** przeglądarka daje szybkiej pamięci (localStorage) tylko ok. 5 MB na cały adres motywacjakornaszka-svg.github.io, wspólne dla wszystkich aplikacji pod tym adresem. Miniatury zdjęć posiłków były zapisywane w każdym dniu, więc z czasem zapełniły to miejsce.
- **Miniatury posiłków** (też w ulubionych) są teraz w dużej pamięci przeglądarki (IndexedDB), a w zapisie dnia zostaje tylko odnośnik. Stare miniatury przenoszą się same przy pierwszym uruchomieniu.
- **Kopie bezpieczeństwa** (sprzed importu i z przejścia z wersji 2) przenoszą się do archiwum w IndexedDB. Nic nie jest usuwane, a „Cofnij ostatni import” działa dalej.
- **Gdy pamięć jest pełna przy zapisie**, aplikacja sama zwalnia miejsce i zapisuje jeszcze raz. Jeśli to nie wystarczy, pokazuje wyraźne ostrzeżenie „Nie zapisano – pamięć pełna”, którego nie zasłoni inny komunikat.
- **Więcej → Kopie i dane → 📦 Pamięć** pokazuje:
  - ile miejsca zajmują Nawyki, Jedzenie, kopie, dzienniki AI, dane starej aplikacji Nawyki (wersja 2) i inne aplikacje pod tym adresem;
  - przycisk „🧹 Zwolnij miejsce”;
  - przycisk przeniesienia danych wersji 2 do archiwum.
- **Pełna kopia** zawiera też zdjęcia posiłków. Wczytanie kopii (także starszej, z miniaturami w środku) zapisuje je od razu do IndexedDB.
- Nowy plik: `pamiec.js` – wgraj go razem z resztą.

## Nowości w 4.8: przesuwanie kart w Jedzeniu
- **🌙 Przerwa nocna** jest teraz domyślnie pod **🍽️ Posiłkami**.
- Wszystkie karty w Jedzeniu (Podsumowanie dnia, Jakość jedzenia, Płyny, Posiłki, Przerwa nocna, Seria i odznaki) można przesuwać:
  - przytrzymaj tytuł albo puste miejsce karty przez ok. pół sekundy;
  - karty zwiną się do samych tytułów, a wybrana uniesie się pod palcem;
  - przesuń ją w nowe miejsce i puść.
- Przyciski, pola i lista posiłków działają jak dotąd, a przewijanie niczego nie przestawia.
- Kolejność zapisuje się w profilu Talerza, więc trafia też do kopii zapasowej.
- Domyślną kolejność przywrócisz linkiem „Przywróć domyślną” pod kartami albo w Ustawieniach → ↕️ Kolejność.

## Nowości w 4.7: własna kolejność kafelków i zakładek
- **Przytrzymaj** kafelek w Więcej albo zakładkę na dolnym pasku przez ok. pół sekundy. Element uniesie się (krótka wibracja). Przesuń go palcem w nowe miejsce i puść.
- Zwykłe dotknięcie dalej otwiera kafelek lub zakładkę, a przewijanie niczego nie przestawia.
- Kolejność zapisuje się w ustawieniach (także w kopii zapasowej). Ustawienia → ↕️ Kolejność → „↺ Przywróć domyślną kolejność”.

## Nowości w 4.6: przerwa nocna (post)
- **🌙 Przerwa nocna w Jedzeniu.** Karta pokazuje:
  - godzinę ostatniego posiłku poprzedniego dnia i pierwszego posiłku dnia;
  - odstęp między nimi w porównaniu z celem postu z Nawyków (16 h), z paskiem i oceną ✅ albo „do celu zabrakło …”;
  - przed pierwszym posiłkiem: trwający post na żywo i godzinę, od której można jeść;
  - okno jedzenia (od pierwszego do ostatniego posiłku);
  - kiedy jutro minie 16 h, jeśli dzisiejszy posiłek był ostatni.
- Liczą się posiłki i napoje z kaloriami (od ok. 20 kcal). Woda, czarna kawa i herbata nie przerywają postu.
- **Godzinę posiłku poprawisz**, dotykając jej na liście posiłków (✎), np. gdy zapisujesz posiłek później.
- **W Nawykach:**
  - wieczorny bilans podaje, o której minie post;
  - Postęp pokazuje średnią przerwę nocną z tygodnia;
  - mentor widzi okno jedzenia i przerwę;
  - w „✏️ Edytuj nawyki” można podpiąć nawyk pod miarę ⚡ „Przerwa nocna” (domyślnie 12 / 14 / 16 h).

## Nowości w 4.5: rozciąganie w Rozruchu
- **🧘 Rozciąganie** to nowy kafelek w Więcej → Rozruch. Zestaw ma 10 ćwiczeń (ok. 9 min) na:
  - biodra: wykrok w klęku, czwórka na plecach;
  - kręgosłup: koci grzbiet – krowa, skręt w leżeniu;
  - tylną taśmę: tył uda z ręcznikiem, swobodny zwis w skłonie;
  - klatkę i powięź piersiową: otwarcie w drzwiach, leżenie na zwiniętym ręczniku;
  - ramiona: ramię przed klatką, triceps za głową.
- **Każde ćwiczenie ma rysunek** z zaznaczonym rozciąganym miejscem i kierunkiem ruchu, opis „jak wykonać” i łatwiejszą wersję (przycisk „Łatwiej”).
- **Ćwiczenia „na obie strony”** dają w połowie czasu sygnał dźwiękowy i wibrację: „↔️ Zmień stronę”.
- **📚 Katalog 11 dodatkowych ćwiczeń**, dodawanych jednym dotknięciem: pozycja dziecka, motyl, łydka przy ścianie, przód uda, sfinks, skłon w bok, nawlekanie igły, anioły przy ścianie, głęboki przysiad, szyja, nadgarstki.
- **W edycji Rozruchu** każde ćwiczenie (także Twoje z fazy siedzącej i stojącej) może dostać rysunek i znacznik „obie strony”. Możesz też wybrać, który nawyk zalicza rozciąganie.
- Twoje ćwiczenia i ich zmiany (nazwy, opisy, czasy, kolejność, uwagi, rysunki) są w kopii zapasowej i wracają po jej wczytaniu.

## Nowości w 4.4: aktualizacje same się wczytują
- Aplikacja sprawdza, czy jest nowa wersja, przy starcie, przy każdym powrocie do niej i co 30 minut. Gdy ją znajdzie, przeładowuje się sama i pokazuje „✨ Zaktualizowano do wersji …”.
- Gdy akurat coś piszesz albo mentor odpowiada, aplikacja się nie przeładowuje. Pokazuje baner „Nowa wersja jest gotowa – Odśwież”.
- Więcej → stopka „🔄 Sprawdź aktualizację” i Kopie i dane → „🧹 Wczytaj od nowa”. Ten drugi przycisk usuwa tylko zapamiętane pliki programu, dane zostają.
- Nową wersję rozpoznaje numer `VER` na początku `app.js`. Przy każdej zmianie podbij go, a dla porządku także `VERSION` w `sw.js`.

## Poprawki w 4.3.1
- Kopia zapasowa nie zawiera żadnych kluczy API. Lista kluczy usuniętych w Ustawieniach zapisuje teraz tylko ich skrót, z którego nie da się odtworzyć klucza. Wcześniej zapisywała pełne klucze.
- Usunięty klucz nie wraca już po ponownym uruchomieniu z Jedzenia.

## Nowości w 4.3: diagnostyka kluczy AI
- **🔧 Diagnostyka AI** (Więcej → Diagnostyka AI albo Ustawienia → „Test i diagnostyka kluczy”) sprawdza każdy klucz z obu części, Mentora i Jedzenia, krok po kroku:
  - format klucza;
  - połączenie i to, czy dostawca przyjmuje klucz;
  - prawdziwą odpowiedź modelu (który model odpowiedział i jak szybko);
  - obsługę zdjęć i nagrań.
- Każdy problem ma wyjaśnienie po polsku i podpowiedź „Co zrobić”. Rozpoznawane problemy to m.in.: zły lub usunięty klucz, wyczerpany limit dzienny lub chwilowy (dla Gemini z godziną odnowienia), brak środków, przeciążone serwery, blokada regionu lub VPN, ograniczenia klucza i brak internetu.
- Udany test zapamiętuje działający model i odblokowuje w Jedzeniu klucz błędnie oznaczony jako nieprawidłowy.
- **📋 Ostatnie zapytania AI**: wspólny dziennik Mentora i Jedzenia (czas, dostawca, model, błąd).
- **📋 Kopiuj raport** kopiuje wyniki bez pełnych kluczy, do wklejenia w wiadomości z prośbą o pomoc.
- Gdy mentor nie odpowie, przy „Ponów” jest też przycisk „🔧 Sprawdź klucze”.

## Nowości w 4.2: zakładka Mentor
- **Wszystkie rozmowy z AI są w zakładce Mentor.** Pozostałe zakładki pokazują same fakty. Przyciski „🧭 Omów z mentorem” (pamiętnik), „🧭 Co zjeść jutro?” (wieczorny bilans) i „🧭 Zapisz i zapytaj mentora o zdjęcie” (wpis) przenoszą do Mentora i tam zadają pytanie. Wcześniejsze odpowiedzi AI z pamiętnika są w archiwum rozmów.
- **Pole pytania jest na górze.** Zaraz pod nim widać „Mentor myśli…”, a potem dzisiejszą rozmowę, z najnowszą wymianą u góry.
- **Rozmowy z poprzednich dni trafiają do zwiniętego „🗂️ Archiwum rozmów”**, podzielonego na dni.
- **Naprawiony błąd:** po odpowiedzi mentora przycisk „Wyślij” zostawał nieaktywny. Tekst wpisany w trakcie czekania już nie znika.
- **🔊 Czytanie na głos.** Gdy pytanie jest podyktowane (🎤), mentor czyta odpowiedź, żeńskim głosem, jeśli telefon taki ma. Przy każdej odpowiedzi jest 🔊 (przeczytaj) i 📋 (kopiuj). Tryb (gdy pytam głosem, zawsze, nigdy), głos i tempo ustawisz w Ustawienia → Mentor AI.
- Gdy odpowiedź nie przyjdzie (np. brak internetu), pojawia się przycisk „Ponów”.

## Nowości w 4.1
- **⚡ Szybko dodaj posiłek**: w „＋ Posiłek” na górze są ⭐ ulubione i posiłki, które jesz często, z wyborem porcji (½, 1, 1½, 2). Gwiazdka ☆ przy posiłku na liście dodaje go do ulubionych.
- **Napoje w kaloriach**: przy „Zjedzone” widać, ile kalorii pochodzi z napojów. Napoje zawsze się wliczały, teraz jest to widoczne.
- **Trend wagi**: średnia z 7 dni (przerywana linia na wykresie), tempo w kg na tydzień i przewidywany czas do celu.
- **Nawyk ⚡ białko**: „Szklanka wody rano / białko” zalicza się sam: 50 / 75 / 100% dziennej normy białka.
- **🌆 Wieczorny bilans o 18:00**: karta na ekranie Dziś i powiadomienie. Pokazuje, ile zostało kalorii, ile brakuje płynów, warzyw, białka i kroków oraz które serie warto chronić.
- **🔥 Ochrona serii o 21:00**: przypomnienie, gdy nawyk z serią 3+ dni nie jest jeszcze dziś zaliczony.
- **🎯 Cel żywieniowy tygodnia**: jeden cel (np. 400 g warzyw przez 5 dni), liczony sam z danych Jedzenia.
- **🧭 Co zjeść jutro?**: mentor analizuje posiłki z ostatnich dni i proponuje jadłospis z listą zakupów.
- **🧠 Podpowiedź mentora w pamiętniku**: analiza odpowiedzi na pytania dnia pod kątem zdrowego myślenia. Przegląd tygodnia ma też sekcje o jedzeniu i myśleniu.
- **Moduły**: post przerywany, rytm dnia i projekty są ukryte. Włączysz je w Ustawienia → 🧩 Moduły, a ich dane zostają.
- Przypomnienia (bilans, serie, pamiętnik, eksport do kalendarza) są teraz w Ustawienia → 🔔 Przypomnienia.

## Uruchomienie na GitHub Pages
1. Na koncie **motywacjakornaszka-svg** utwórz nowe repozytorium, np. `nawyki-talerz`, z widocznością **Public**.
2. Wgraj **wszystkie pliki z tego folderu** do głównego folderu repozytorium, bez podfolderu.
3. Wejdź w Settings → Pages → Source: „Deploy from a branch”, wybierz gałąź `main`, folder `/ (root)` i kliknij Save.
4. Po 1–2 minutach aplikacja będzie pod adresem `https://motywacjakornaszka-svg.github.io/nawyki-talerz/`. Otwórz go w Chrome na telefonie i zainstaluj (⋮ → Zainstaluj aplikację).

## Twoje dane przejdą same
Przeglądarka przechowuje dane osobno dla każdego adresu bazowego. Adres bazowy to tu `motywacjakornaszka-svg.github.io`, a nie folder repozytorium. Stare aplikacje i nowa mają ten sam adres bazowy, więc nowa aplikacja **od razu widzi** Twoje nawyki, pamiętnik, zdjęcia, posiłki, wagę i klucze AI. Nie trzeba niczego przenosić.

Warunek: używasz **tej samej przeglądarki na tym samym telefonie**. Dla bezpieczeństwa przed pierwszym uruchomieniem zrób kopie w starych aplikacjach (Nawyki: Raport → 💾 Kopia JSON, Talerz: Profil → Eksportuj dane).

Po przejściu korzystaj już tylko z nowej aplikacji. Stare możesz zostawić na jakiś czas jako zapas, bo pracują na tych samych danych.

## Aktualizacje
Po wgraniu nowych plików aplikacja zaktualizuje się sama przy najbliższym otwarciu (od wersji 4.4). Przy zmianach w plikach podbij `VER` w `app.js` i `VERSION` w `sw.js`. Przejście z wersji starszej niż 4.4 wymaga jednego ręcznego zamknięcia i otwarcia aplikacji.

## Pliki
- `index.html`, `app.js`, `data.js`, `style.css`: Nawyki (aplikacja główna);
- `talerz.html`: Jedzenie (Talerz), wyświetlane w zakładce;
- `sw.js`: działanie offline;
- `manifest.webmanifest`: instalacja i skróty z ikony (Dodaj posiłek / Dodaj wodę);
- ikony.

Klucze API zostają tylko na telefonie. Nie trafiają do repozytorium ani do kopii zapasowej. Po przeniesieniu na nowy telefon wklej klucz ponownie: jeden klucz Gemini wystarczy dla obu części. **Nigdy nie wpisuj klucza do plików.**
