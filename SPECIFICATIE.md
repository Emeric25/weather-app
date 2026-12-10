# Weather App: cum arată pagina

Nu primești pagina gata făcută: o scrii tu, în echipă. Aici ai tot ce trebuie ca să știi **ce** se folosește, **cum** sunt grupate piesele și **ce culori** are. Cât de mari sunt literele și cât spațiu e între ele, decizi singur uitându-te la poze.

## Pozele

| Pe laptop (1280px) | Pe telefon (390px) |
|---|---|
| ![Weather App pe laptop](images/arata-laptop.png) | ![Weather App pe telefon](images/arata-telefon.png) |

## Cele 3 părți ale paginii

```
pagina
├── header                          PERSOANA 1   css/header.css
│    ├── logo                        „☁️ Vremea”
│    ├── formular                    [ câmp de text ] [ Caută ]
│    ├── mesaj de eroare             sub formular (gol la început)
│    └── mesaj de stare              sub formular (are de la început un text)
│
├── main
│    ├── card AZI                    PERSOANA 2   css/azi.css
│    │     oraș, dată
│    │     iconiță + temperatură     una lângă alta, foarte mari
│    │     descriere
│    │     minim · maxim
│    │
│    └── PROGNOZA                    PERSOANA 3   css/prognoza.css
│          titlu „Următoarele 5 zile”
│          5 carduri de zi           fiecare: nume, iconiță, maxim, minim
│
└── footer                           PERSOANA 1   „Date: Open-Meteo.com · Proiect de echipă, IT School 2026”
```

## Cum sunt grupate cardurile

**Pe laptop** (de la 700px în sus): cardul „Azi” pe toată lățimea, iar sub el cele 5 carduri de zi pe **un singur rând**, de aceeași lățime.

```
┌──────────────────────────────────────────┐
│                  AZI                     │
└──────────────────────────────────────────┘
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│ mie  │ │ joi  │ │ vin  │ │ sâm  │ │ dum  │
└──────┘ └──────┘ └──────┘ └──────┘ └──────┘
```

**Pe telefon** (sub 700px): cardul „Azi” pe toată lățimea, iar cardurile de zi se **împachetează**, două pe rând (ultimul rămâne singur).

```
┌──────────────────┐
│       AZI        │
└──────────────────┘
┌────────┐ ┌────────┐
│  mie   │ │  joi   │
└────────┘ └────────┘
┌────────┐ ┌────────┐
│  vin   │ │  sâm   │
└────────┘ └────────┘
┌────────────────────┐
│        dum         │
└────────────────────┘
```

## Culorile

Sunt deja în `css/baza.css`, ca variabile. Le folosești cu `var(...)`.

```
text principal         = #201e1d   var(--culoare-text)
text discret           = #5f5b5b   var(--culoare-text-slab)
accent (coral)         = #c9250d   var(--culoare-accent)
fundalul paginii       = #f7f5f4   var(--culoare-fundal)
card de zi (fundal)    = #ffffff   var(--culoare-card)
marginea cardurilor    = #dddada   var(--culoare-bordura)
cardul „Azi” (fundal)  = #e3f1f8   var(--culoare-cer)
mesaj de eroare        = #ff9d8f   var(--culoare-eroare)
```

Cine ce culoare folosește:

```
header            fundal  = text principal (închis)      text = alb
buton „Caută”     fundal  = accent                      text = alb
mesaj de eroare   text    = eroare (coral deschis, se vede pe fundalul închis)
mesaj de stare    text    = #c9c5c4 (gri deschis)
card „Azi”        fundal  = cer                          margine = bordura
card de zi        fundal  = card (alb)                   margine = bordura, iar la hover = accent
temperatura minimă, data, numele zilei, footerul   = text discret
```

## Id-uri obligatorii

JavaScript (sesiunile 23 și 24) găsește elementele după id. **Un id scris altfel strică aplicația**, așa că verificați-le la sfârșitul etapei 1.

| Persoana | Id-uri |
|---|---|
| 1 | `formular-oras` (formularul), `camp-oras` (câmpul de text), `eroare-oras`, `stare` |
| 2 | `azi` (secțiunea), `azi-oras`, `azi-data`, `azi-icoana`, `azi-temp`, `azi-descriere`, `azi-min`, `azi-max` |
| 3 | `prognoza` (secțiunea), `zile` (containerul celor 5 carduri) |

`azi-temp`, `azi-min` și `azi-max` stau pe elementul care conține **doar numărul**: în „Minim -1°”, id-ul e doar pe „-1°”. Altfel JavaScript șterge și cuvântul „Minim”.

**Cum verifici un id:** apasă F12, fila Console, scrie `document.querySelector("#azi-temp")` și Enter. Dacă vezi elementul, e bine. Dacă vezi `null`, id-ul lipsește sau e scris greșit.

## Ce se adaugă mai târziu (sesiunea 24)

Pozele arată pagina din sesiunile 22 și 23. În sesiunea 24 apar, în secțiunea fiecăruia, trei elemente noi (nu le scrie acum):

| Persoana | Element nou | Id |
|---|---|---|
| 1 | filtrul de zile: un select („toate”, „cu ploaie”, „cu maxim de la 10° în sus”) și rezultatul lui; lista orașelor recente | `filtru-zile`, `rezultat-filtru`, `recente` |
| 2 | un rând în cardul „Azi”: „Cea mai caldă zi: joi, 6°C” | `cea-mai-calda` |
| 3 | un buton lângă titlul „Următoarele 5 zile”, care schimbă °C în °F | `unitate` |

## Textele din imagine

```
logo:          ☁️ Vremea
câmp (gol):    Ex: Cluj-Napoca        buton: Caută
mesaj stare:   Scrie un oraș și apasă „Caută”.
card „Azi”:    Cluj-Napoca · marți, 24 noiembrie · ⛅ 3° · Parțial noros · Minim -1° · Maxim 4°
titlu:         Următoarele 5 zile
carduri:       mie · joi · vin · sâm · dum   (cu iconiță, maxim îngroșat și minim discret)
```

Datele sunt scrise de mână, pentru că abia în sesiunea 23 vin de pe un server.

## De unde iei iconițele

**Iconițele sunt emoji**: caractere de text, ca literele. Nu descarci imagini și nu instalezi nimic. Le copiezi din tabel și le lipești în HTML, ca orice text.

| Vremea | Emoji | | Vremea | Emoji |
|---|---|---|---|---|
| senin | ☀️ | | ploaie | 🌧️ |
| mai mult senin | 🌤️ | | ninsoare | 🌨️ |
| parțial noros | ⛅ | | furtună | ⛈️ |
| noros | ☁️ | | ceață | 🌫️ |

- Un emoji arată puțin diferit pe Windows, pe Mac și pe telefon. E normal.
- Iconița din pagină e un simplu `<span>` cu un emoji în el. O poți mări cu `font-size`, ca pe orice text.
- La sesiunea 23, JavaScript-ul pune singur emoji-ul potrivit, după codul vremii primit de la server (tabelul complet e în `FISA-API.md`).

## Regulile paginii

1. **Mai întâi telefonul.** Scrii stilul de bază pentru ecran îngust, apoi adaugi `@media (min-width: 700px)` pentru ecran lat.
2. **Un fișier CSS pentru fiecare persoană.** Culorile comune sunt doar în `baza.css`.
3. **Folosești `background-color`**, nu `background`.
4. **Verifici în DevTools** (F12, iconița de telefon) la 390px și la 1280px. Nu trebuie să apară scroll pe lateral.
