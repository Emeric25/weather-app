# Cine atinge ce, pe sesiuni

Regula de bază: **scrii doar în fișierele tale.** Cine scrie în fișierul altcuiva strică munca lui și riscă un conflict la unirea muncii. Dacă ai nevoie de o schimbare în fișierul altcuiva, îi spui, iar el o face.

Detalii pentru fiecare etapă: [`GHID-ECHIPA.md`](GHID-ECHIPA.md) (sesiunea 22) și [`GHID-SESIUNI.md`](GHID-SESIUNI.md) (sesiunile 23 și 24).

---

## Sesiunea 22 · pagina (HTML și CSS)

| | Atingi | **Nu** atingi |
|---|---|---|
| **Persoana 1** | în `index.html`: `<header>` și `<footer>` · `css/header.css` | `#azi`, `#prognoza`, `azi.css`, `prognoza.css`, `js/` |
| **Persoana 2** | în `index.html`: `<section id="azi">` · `css/azi.css` | `<header>`, `#prognoza`, `header.css`, `prognoza.css`, `js/` |
| **Persoana 3** | în `index.html`: `<section id="prognoza">` · `css/prognoza.css` | `<header>`, `#azi`, `header.css`, `azi.css`, `js/` |

**Împreună (echipa):**
- Persoana 1 creează repo-ul, îi invită pe colegi și urcă scheletul; ceilalți acceptă invitația și fac `git clone`.
- Sincronizare la fiecare ~20 de minute: commit, push, Pull Request, merge, pull.
- Verificați id-urile din `SPECIFICATIE.md` (în Console, cu `document.querySelector`).
- Etapa 4: comparați pagina cu pozele și reparați diferențele, fiecare în fișierul lui.
- Persoana 1 scrie `README.md`: numele echipei și cine a făcut ce.

**Nu facem încă:**
- JavaScript (fișierele din `js/` rămân goale).
- Nu schimbăm id-urile din specificație.
- Nu schimbăm `css/baza.css` (culorile comune) fără să ne înțelegem toți trei.

---

## Sesiunea 23 · pagina prinde viață (JavaScript)

| | Atingi | **Nu** atingi |
|---|---|---|
| **Persoana 1** | `js/validare.js` · `js/app.js` | `api.js`, `cautare.js`, `randare.js`, `stari.js`, `stocare.js` |
| **Persoana 2** | `js/api.js` · `js/cautare.js` | `validare.js`, `app.js`, `randare.js`, `stari.js`, `stocare.js` |
| **Persoana 3** | `js/randare.js` · `js/stari.js` | `validare.js`, `app.js`, `api.js`, `cautare.js`, `stocare.js` |

**Împreună (echipa):**
- **Înainte de cod**: vă puneți de acord pe numele funcțiilor și pe ce întoarce fiecare (tabelul din `GHID-SESIUNI.md`). Un nume scris altfel înseamnă „is not defined” la colegul tău.
- Fiecare își testează funcția în Console, apoi ne sincronizăm.
- Etapa de lipire: `app.js`, `cautare.js` și `stari.js` leagă funcțiile între ele.
- Testăm împreună cele 5 scenarii („Cluj”, câmp gol, „Cluj2”, „xqzxqz”, fără internet).

**Nu facem încă:**
- `js/stocare.js`, `filtrare.js`, `gasire.js` și `conversie.js` rămân goale (sunt pentru sesiunea 24).
- Nu schimbăm HTML-ul și CSS-ul decât dacă ne înțelegem toți trei, și niciodată id-urile.
- Nu schimbăm numele funcțiilor din fișă fără să anunțăm echipa.

---

## Sesiunea 24 · bug-uri, prelucrarea datelor, orașe recente, livrare

| | Atingi | **Nu** atingi |
|---|---|---|
| **Persoana 1** | `js/filtrare.js` (filtrare) · `js/app.js` (listener pe lista de orașe, pornirea paginii) · în `index.html`: `<div id="recente">` și `<select id="filtru-zile">` din header · `css/header.css` | `gasire.js`, `conversie.js`, `stocare.js`, `randare.js`, `cautare.js` |
| **Persoana 2** | `js/gasire.js` (căutare) · `js/stocare.js` · `js/cautare.js` · în `index.html`: `<p id="cea-mai-calda">` din `#azi` · `css/azi.css` | `filtrare.js`, `conversie.js`, `app.js`, `randare.js`, `header.css` |
| **Persoana 3** | `js/conversie.js` (mapare) · `js/randare.js` (`deseneazaRecente`) · în `index.html`: `<button id="unitate">` din `#prognoza` · `css/prognoza.css` · `README.md` · `images/` (captura de ecran) | `filtrare.js`, `gasire.js`, `app.js`, `stocare.js`, `cautare.js`, `header.css` |

**Împreună (echipa):**
- **Strică și repară**: fiecare strică **doar fișierul lui**, pe un branch separat (`bug-ana`), iar colegul următor (1 → 2 → 3 → 1) îl repară. Bug-urile **nu intră în `main`**.
- **Contractul etapei de prelucrare** (în `GHID-SESIUNI.md`): `ultimulOras` și `ultimaPrognoza` se pun doar în `cautare.js`, iar ceilalți le citesc. Funcțiile se cheamă după o căutare, în ordine: `arataInUnitate`, `arataFiltru`, `arataCeaMaiCalda`.
- Funcțiile de prelucrare sunt pure: primesc un array și întorc altceva, fără să schimbe array-ul primit. Se testează întâi în Console.
- Sincronizare la fiecare ~20 de minute, ca până acum.
- Livrarea: README complet, captura de ecran, ultimul Pull Request, verificat de un coleg.

**Nu facem:**
- Nu punem bug-uri pe `main`.
- Nu schimbăm contractul funcțiilor din sesiunea 23, nici numele din etapa de prelucrare.
- Nu adăugăm alte funcții noi în afara celor din ghid (funcția extra de la temă o faci singur, după ce proiectul e livrat).

---

## Regula pentru toate sesiunile

| Da | Nu |
|---|---|
| Scrii în fișierele tale, pe branch-ul tău | Scrii în fișierul altcuiva |
| Te sincronizezi la ~20 de minute | Lucrezi o oră fără commit și push |
| Întrebi echipa, apoi AI-ul în modul Ask | Copiezi cod pe care nu îl poți explica |
| Verifici în Console și în browser | Presupui că merge |
