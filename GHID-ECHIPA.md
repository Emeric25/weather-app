# Weather App (1): ghidul echipei

Lucrați în echipe de **3 persoane**. Construiți pagina unei aplicații de vreme, fără JavaScript încă.

Proiectul are 3 sesiuni. Cine atinge ce fișier, pe fiecare sesiune, e în [`IMPARTIREA.md`](IMPARTIREA.md). Acesta e ghidul sesiunii 22. Pentru sesiunile 23 și 24 (JavaScript, bug-uri, livrare) vezi [`GHID-SESIUNI.md`](GHID-SESIUNI.md) și [`FISA-API.md`](FISA-API.md).

În acest folder:

- `SPECIFICATIE.md` cum arată pagina: poze pe laptop și pe telefon, cum sunt grupate cardurile, culorile și id-urile obligatorii. **Pagina o scrieți voi.**
- `images/` pozele din specificație.
- `schelet/` punctul de pornire: `index.html` cu cele 3 părți goale, `css/baza.css` (culorile) și fișierele CSS și JavaScript pregătite, cu comentarii despre ce are de făcut fiecare persoană.

## Cine face ce

Alegeți între voi numerele 1, 2 și 3. Fiecare are **o secțiune în `index.html` și un fișier CSS**. Comentariile din `schelet/` spun exact ce are de făcut fiecare (căutați `PERSOANA 1`, `PERSOANA 2`, `PERSOANA 3`).

| Persoana | În `index.html` | Fișier CSS |
|---|---|---|
| 1 | `<header>`: logo, formularul, mesajele de sub formular, footerul | `css/header.css` |
| 2 | `<section id="azi">`: cardul „Azi” | `css/azi.css` |
| 3 | `<section id="prognoza">`: titlul și cele 5 carduri de zi | `css/prognoza.css` |

Culorile sunt în `css/baza.css`, ca variabile CSS: `var(--culoare-accent)`.
**Id-urile din `SPECIFICATIE.md` trebuie scrise exact la fel** (`azi-oras`, `azi-temp`, `zile`...), pentru că JavaScript-ul din sesiunea următoare le caută după nume.

## Pornirea (~15 minute)

### Pasul 0 · toți: aduceți materialele

În folderul `curs-campus-hub` (cel din care copiați de fiecare dată):

```
git pull
```

Apare folderul `22-proiect-weather-app`. **Nu lucrați în el**: doar copiați din el, ca în celelalte sesiuni. Repo-ul vostru de echipă e un proiect nou, în alt folder.

### Persoana 1 · pregătește proiectul (o singură dată)

**1. Copiază scheletul.** Creează un folder nou, `weather-app`, **în afara** lui `curs-campus-hub` (de exemplu lângă `campus-hub`) și copiază în el **tot conținutul** folderului `schelet/`: `index.html`, `css/`, `js/` și `images/`.

**2. Creează repo-ul pe GitHub.**
- GitHub, butonul verde **New** (sau „+” din dreapta sus, apoi „New repository”).
- Numele: `weather-app`. Alege **Public** (rămâne în portofoliul tău).
- **Nu bifa** „Add a README”, „.gitignore” sau „license”: repo-ul trebuie să fie gol.
- Apasă **Create repository**. Pe pagina care se deschide copiază adresa repo-ului (se termină cu `.git`).

**3. Invită-i pe colegi.** Ai nevoie de numele lor de utilizator de pe GitHub: cere-le-l pe Discord.
- În repo: **Settings**, apoi în meniul din stânga **Collaborators**.
- Butonul **Add people**, scrii numele de utilizator al colegului, îl alegi din listă și apeși **Add**.
- Repetă pentru al doilea coleg.
- Fără invitație acceptată, un coleg poate citi un repo public, dar **nu poate face push**.

**4. Urcă scheletul.** În folderul `weather-app`:

```
git init -b main
git add .
git commit -m "Schelet"
git remote add origin adresa-repo
git push origin main
```

Reîncarcă pagina repo-ului pe GitHub: vezi fișierele. Anunță-i pe colegi pe Discord.

### Persoanele 2 și 3 · acceptați invitația și luați proiectul

1. **Acceptați invitația.** GitHub vă trimite un email, iar în GitHub apare o notificare (clopoțelul de sus). Apăsați **Accept invitation**.
   Nu o găsiți? Deschideți `https://github.com/NUME-UTILIZATOR-PERSOANA-1/weather-app/invitations` (cu numele real al Persoanei 1).
2. **Luați proiectul pe calculator**, într-un folder în afara lui `curs-campus-hub`:
   ```
   git clone adresa-repo
   ```
   Adresa o aveți pe pagina repo-ului, la butonul verde **Code**.

### Toți · ultimii pași

Deschideți folderul `weather-app` în VS Code, porniți Live Server pe `index.html` și deschideți `SPECIFICATIE.md` și pozele într-un tab nou. Ghidurile `.md` rămân în `curs-campus-hub/22-proiect-weather-app`: comentariile din cod trimit la ele. Apoi branch-ul vostru:

```
git checkout -b numele-tau-partea-ta
```

Exemple: `ana-header`, `bogdan-azi`, `carmen-prognoza`.

### Dacă ceva nu merge

| Ce vezi | Ce înseamnă |
|---|---|
| `remote: Permission denied` sau `403` la `git push` | Încă nu ai acceptat invitația, sau Persoana 1 nu te-a adăugat la Collaborators |
| `Repository not found` la `git clone` | Adresa e greșită, sau repo-ul e privat și nu ai acceptat invitația |
| `rejected ... non-fast-forward` la primul push | Repo-ul de pe GitHub nu era gol (s-a bifat README). Cereți ajutor |
| `remote origin already exists` | Ai rulat deja `git remote add`. Verifică adresa cu `git remote -v` |

## Ritmul de 20 de minute

Lucrați 20 de minute în paralel, fiecare pe branch-ul lui. Apoi vă sincronizați:

```
git add .
git commit -m "Ce ai făcut, pe scurt"
git push origin numele-tau-partea-ta
```

Pe GitHub: deschizi un **Pull Request** (o cerere de a uni munca ta cu `main`). Un coleg se uită și apasă **Merge**. Apoi toți:

```
git checkout main
git pull
git checkout -b numele-tau-partea-ta-2
```

Dacă doi oameni au schimbat același rând din `index.html`, Git vă cere să alegeți ce rămâne (ca în sesiunea 12).

## Etapele

| Etapa | Timp | Ce faci |
|---|---|---|
| 1 · HTML | ~25 min | Scrii HTML-ul părții tale, fără stil, după pozele și structura din `SPECIFICATIE.md`. Verifici id-urile în Console. Apoi prima sincronizare. |
| 2 · CSS | ~25 min | Scrii CSS-ul în fișierul tău, mai întâi pentru telefon (mobile-first). Folosești `display: flex` și variabilele din `baza.css`. Apoi a doua sincronizare. |
| 3 · Responsive | ~20 min | Adaugi `@media (min-width: 700px)`: header-ul pe un rând, cardul „Azi” mai mare, cele 5 carduri pe un singur rând. Verifici în DevTools, modul telefon (390px) și laptop (1280px). A treia sincronizare. |
| 4 · Lipim piesele | ~14 min | Toți pe `main`, cu `git pull`. Comparați pagina cu pozele din `SPECIFICATIE.md` și notați 3 diferențe. Fiecare repară în fișierul lui. Persoana 1 scrie `README.md`: numele echipei și cine a făcut ce. |

## Când te blochezi

1. **Întrebi echipa.** Spui ce ai vrut să faci și ce s-a întâmplat.
2. **Întrebi AI-ul, în modul Ask.** Modul Ask explică, nu scrie codul în locul tău. Pui o întrebare despre rândul tău („ce face `display: flex`?”, „de ce nu stau pe un rând?”) și ceri explicație, nu soluția gata („nu-mi da codul, vreau să înțeleg”). Apoi scrii tu linia și verifici în browser. Dacă nu poți explica linia echipei, nu o păstrezi: întrebi din nou în Ask „ce face linia asta?” sau o ștergi.
3. **Mă chemi pe Discord**, cu numele echipei.

Mică regulă: dacă nu se vede nimic din CSS, verifică întâi dacă fișierul CSS e legat în `index.html`, apoi apasă F12 și vezi ce stil se aplică pe element.

## Tema

- Compari partea ta cu pozele din `SPECIFICATIE.md` la 390px și la 1280px și repari diferențele.
- Toate Pull Request-urile tale sunt unite în `main`.
- După `git pull`, pagina întreagă a echipei merge cu Live Server.
- În `README.md`, o linie despre partea ta: ce ai făcut și un lucru care ți s-a părut greu.
- Trimiți pe Discord linkul repo-ului echipei.
