# Weather App (2): ghidul sesiunilor 23 și 24

Cine atinge ce fișier, pe fiecare sesiune: [`IMPARTIREA.md`](IMPARTIREA.md).

Aceeași echipă de 3, același repo `weather-app`, aceleași reguli de lucru din sesiunea 22 (branch-ul tău, commit, push, Pull Request, merge, pull). Aici sunt doar ideile principale; restul îl descoperiți voi, cu echipa, cu fișa API și cu AI-ul. Soluția completă o arăt eu la final, după ce ați încercat voi.

- Adresele serverelor și forma răspunsurilor: [`FISA-API.md`](FISA-API.md).

## Contractul echipei

Părțile se leagă doar prin numele funcțiilor. **Vă puneți de acord pe nume înainte să scrieți cod.**

| Persoana | Fișiere | Funcții |
|---|---|---|
| 1 | `validare.js`, `app.js` | `valideazaOras(text)`, apoi ascultă formularul |
| 2 | `api.js`, `cautare.js` | `cautaOras(nume)`, `aduPrognoza(lat, lon)`, `cautaVremea(text)` |
| 3 | `randare.js`, `stari.js` | `deseneazaAzi(oras, prognoza)`, `deseneazaZile(zile)`, `arataEroare(mesaj)`, `arataStare(mesaj)` |

În sesiunea 24 se folosesc și `filtrare.js` (Persoana 1), `gasire.js` (Persoana 2) și `conversie.js` (Persoana 3), pregătite tot în schelet.

Fișierele din `js/` există deja în schelet și sunt legate în `index.html` cu `<script src="js/..." defer>`, în ordinea corectă (**app.js ultimul**). Fiecare fișier începe cu un comentariu care spune ce are de scris persoana lui.

---

## Sesiunea 23: pagina prinde viață

**Ținta:** scrii un oraș, apeși „Caută”, iar cardurile se schimbă cu vremea adevărată.

1. **Pornire (~20 min):** toți `git checkout main`, `git pull`, apoi un branch nou. Citiți comentariile din fișierele `js/` și vă puneți de acord pe numele funcțiilor.
2. **Etapa 1 · fiecare în fișierul lui (~30 min):**
   - **Persoana 1:** `valideazaOras` întoarce `""` când textul e bun, sau mesajul de eroare (gol, sub 2 litere, cu cifră).
   - **Persoana 2:** două cereri în lanț: numele dă coordonatele, coordonatele dau vremea. `aduPrognoza` face din cele patru liste paralele un array de obiecte.
   - **Persoana 3:** desenezi cu date scrise de mână: `COD_VREME`, `vremeDinCod`, `deseneazaAzi`, `deseneazaZile`.
   - Fiecare își testează funcția în Console, apoi sincronizare.
3. **Etapa 2 · lipim piesele (~25 min):** Persoana 1 scrie `app.js` (pe `submit`: `preventDefault`, validare, apoi `cautaVremea`). Persoana 2 scrie `cautare.js` (`try` / `catch`, „Se încarcă…”). Persoana 3 scrie `stari.js`. Sincronizare.
4. **Etapa 3 · testăm împreună (~14 min):**
   - „Cluj” arată carduri.
   - Câmp gol arată un mesaj de eroare.
   - „Cluj2” arată un mesaj de eroare.
   - „xqzxqz” arată „Nu am găsit orașul”.
   - Fără internet (DevTools, Network, Offline) arată „Nu merge conexiunea”.

**Tema:** toți caută „Cluj”, „Viena” și „Tokyo”. Pentru fiecare test care nu iese, o linie în `README.md`. Persoana 1 adaugă o regulă nouă în `valideazaOras`. Persoana 2 notează în README statusul celor 2 cereri (DevTools, Network). Persoana 3 completează `COD_VREME` cu toate codurile din fișă.

---

## Sesiunea 24: bug-uri, prelucrarea datelor, orașe recente, livrare

**Ținta:** aplicația filtrează, caută și transformă datele prognozei, ține minte ultimele 5 orașe și e livrată pe GitHub, cu README și captură de ecran.

| Etapa | Timp |
|---|---|
| 1 · Pornire și uneltele de căutat bug-uri | ~10 min |
| 2 · Strică și repară | ~20 min |
| 3 · Prelucrăm datele: filtrare, căutare, mapare | ~45 min |
| 4 · Orașe recente | ~20 min |
| 5 · Livrăm | ~14 min |

### Etapa 1 · Pornire și uneltele (~10 min)

`git checkout main`, `git pull`. Notați testele din sesiunea 23 care n-au ieșit. Apoi uneltele din DevTools (F12):
- **Console:** erorile roșii (tipul, mesajul, fișierul și rândul).
- **Network:** cererile, cu adresa și statusul lor (200, 404...).
- **Sources:** un breakpoint oprește codul pe un rând și vezi valorile variabilelor.

### Etapa 2 · Strică și repară (~20 min)

Fiecare strică **fișierul lui**, pe un branch separat (`bug-ana`), și îl trimite pe GitHub. Colegul următor (1 → 2 → 3 → 1) îl repară, citind eroarea din Console. Bug-urile nu intră în `main`. Tabelul cu bug-urile clasice e mai jos.

### Etapa 3 · Prelucrăm datele (~45 min)

Datele prognozei sunt un **array de obiecte**, `zile`, cu forma `{ data, max, min, cod }`. Fiecare scrie câte o funcție care lucrează pe el:

| Persoana | Ce exersează | Fișier | Funcții |
|---|---|---|---|
| **1 · filtrare** | `filter` | `filtrare.js` | `filtreazaZile(zile, tip)` (tipuri: „toate”, „ploaie”, „calde”) și `arataFiltru()` |
| **2 · căutare** | `forEach` cu `if`, `filter` cu `includes` | `gasire.js` | `ziCeaMaiCalda(zile)`, `arataCeaMaiCalda()` și `cautaInRecente(text)` |
| **3 · mapare** | `map` | `conversie.js` | `celsiusInFahrenheit(grade)`, `inFahrenheit(zile)` și `arataInUnitate()` |

- **Filtrarea** păstrează doar elementele care îndeplinesc o condiție. **Căutarea** găsește elementul (sau elementele) care te interesează. **Maparea** face din fiecare element altceva și dă un array nou.
- Funcțiile sunt **pure**: primesc un array și întorc altceva, fără să schimbe array-ul primit. Le testezi întâi în Console, cu date scrise de mână, și abia apoi le legi de pagină.
- Fiecare persoană adaugă în `index.html`, **în secțiunea ei**, elementul de care are nevoie:

| Persoana | În `index.html` |
|---|---|
| 1 | în header: `<select id="filtru-zile">` (toate, ploaie, calde) și `<span id="rezultat-filtru">` |
| 2 | în `#azi`: `<p id="cea-mai-calda">` |
| 3 | în `#prognoza`, lângă titlu: `<button id="unitate" type="button">` |

**Contractul etapei 3** (numele se stabilesc înainte de cod):

- `cautare.js` (Persoana 2) păstrează la nivelul de sus două variabile, `ultimulOras` și `ultimaPrognoza`, puse după fiecare căutare reușită. Ceilalți doar le **citesc**.
- După o căutare, `cautaVremea` cheamă, în ordine: `arataInUnitate()` (Persoana 3, în locul lui `deseneazaAzi` și `deseneazaZile`), `arataFiltru()` (Persoana 1) și `arataCeaMaiCalda()` (Persoana 2).
- `deseneazaRecente(orase)` (Persoana 3) primește lista de orașe de desenat. Fără listă, desenează toate orașele recente.
- Cât scrii în câmpul de oraș, `gasire.js` (Persoana 2) arată doar orașele recente care conțin textul.

**Test pentru fiecare:** după ce funcția merge în Console, caută un oraș și verifică în pagină: filtrul arată zilele cu ploaie, apare „Cea mai caldă zi”, butonul schimbă temperaturile în °F și înapoi.

### Etapa 4 · Orașe recente (~20 min)

O listă salvată în `localStorage`, desenată ca butoane sub formular.

- **Persoana 1:** `<div id="recente">` în `index.html`, un singur listener pe lista de butoane (`data-oras`), căutarea orașului salvat la pornire și stilul de pastilă al butoanelor (în `header.css`).
- **Persoana 2:** `citesteOraseRecente()` și `salveazaOras(nume)` în `stocare.js` (fără dubluri, maximum 5).
- **Persoana 3:** `deseneazaRecente(orase)`, care face butoanele (cu `class="recent"` și `data-oras`).

### Etapa 5 · Livrăm (~14 min)

Persoana 3 scrie `README.md` (ce face aplicația, cum o pornești, cine a făcut ce) și pune o captură de ecran în `images/`. Ultimul Pull Request îl verifică un coleg și apasă Merge.

### Bug-urile clasice (ce vezi în Console și de unde vine)

| Ce vezi | De obicei înseamnă |
|---|---|
| `TypeError ... of null` | id-ul din JavaScript nu e cel din HTML |
| `x is not defined` | numele e scris altfel, sau scriptul e legat în ordine greșită |
| `SyntaxError: Unexpected token` | o paranteză, o acoladă sau o virgulă lipsește sau e în plus |
| `Promise {<pending>}` | ai uitat `await` |
| „Nu merge conexiunea”, deși ai internet | o greșeală în cod prinsă de `catch`: citește ce a scris `console.error` |
| `has already been declared` | același `const` în două fișiere (numele de sus sunt comune tuturor) |

**Tema:** o funcție extra la alegere, scrisă pe același array `zile`: `ziCeaMaiRece(zile)`, `primaZiCuPloaie(zile)` (cu `find`), media maximelor (cu `forEach`) sau o opțiune nouă în filtru („zile cu minim sub 0°”). În `README` scrii cum se folosește, în Console nu mai apar erori roșii, Pull Request-ul e unit în `main`, iar linkul repo-ului ajunge pe Discord.
