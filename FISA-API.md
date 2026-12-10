# Fișa API · Weather App (Open-Meteo, fără cheie și fără cont)

Două cereri, una după alta. Răspunsul primei dă datele pentru a doua.

## Cererea 1 · numele orașului → coordonate

```
https://geocoding-api.open-meteo.com/v1/search?name=Cluj&count=1&language=ro
```

Răspuns (pe scurt):

```json
{ "results": [ { "name": "Cluj-Napoca", "country": "România", "latitude": 46.76667, "longitude": 23.6 } ] }
```

- Orașul inexistent nu dă eroare: răspunsul nu are cheia `results`.
- Numele cu spații sau diacritice se trimite cu `encodeURIComponent(nume)`.

## Cererea 2 · coordonate → vremea

```
https://api.open-meteo.com/v1/forecast?latitude=46.77&longitude=23.6&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=6
```

Răspuns (pe scurt):

```json
{
  "current": { "temperature_2m": 2.5, "weather_code": 1 },
  "daily": {
    "time": ["2026-11-24", "2026-11-25", "..."],
    "temperature_2m_max": [2.5, 2.2, "..."],
    "temperature_2m_min": [-0.3, -3.0, "..."],
    "weather_code": [1, 3, "..."]
  }
}
```

- `daily` are **liste paralele**: elementul `i` din fiecare listă e aceeași zi.
- `forecast_days=6` dă azi + 5 zile.

## Funcțiile pe care le scrie fiecare (numele sunt „contractul” echipei)

| Fișier | Persoana | Funcții |
|---|---|---|
| `js/validare.js` | 1 | `valideazaOras(text)` întoarce `""` sau mesajul de eroare |
| `js/api.js` | 2 | `cautaOras(nume)` întoarce `{ nume, tara, lat, lon }` sau `null`; `aduPrognoza(lat, lon)` întoarce `{ acum: { temp, cod }, zile: [{ data, max, min, cod }] }` sau `null`, cu temperaturile rotunjite |
| `js/randare.js` | 3 | `deseneazaAzi(oras, prognoza)`, `deseneazaZile(zile)`, `vremeDinCod(cod)` |
| `js/stari.js` | 3 | `arataEroare(mesaj)`, `arataStare(mesaj)` |
| `js/cautare.js` | 2 | `cautaVremea(text)` |
| `js/app.js` | 1 | ascultă `submit` și cheamă restul |

Ordinea scripturilor în `index.html` (cu `defer`, deja scrisă în schelet): `validare`, `api`, `randare`, `stari`, `cautare`, `stocare`, `filtrare`, `gasire`, `conversie`, `app`. Fișierele `stocare`, `filtrare`, `gasire` și `conversie` se completează în sesiunea 24.

## Codurile de vreme (weather_code)

| Cod | Text | Iconiță |
|---|---|---|
| 0 | Cer senin | ☀️ |
| 1 | Mai mult senin | 🌤️ |
| 2 | Parțial noros | ⛅ |
| 3 | Noros | ☁️ |
| 45, 48 | Ceață | 🌫️ |
| 51, 53, 55 | Burniță | 🌦️ |
| 56, 57 | Burniță înghețată | 🌧️ |
| 61, 63 | Ploaie | 🌧️ |
| 65 | Ploaie puternică | 🌧️ |
| 66, 67 | Ploaie înghețată | 🌧️ |
| 71, 73 | Ninsoare | 🌨️ |
| 75 | Ninsoare puternică | ❄️ |
| 77 | Ninsoare măruntă | 🌨️ |
| 80, 81 | Averse | 🌦️ |
| 82 | Averse puternice | ⛈️ |
| 85, 86 | Averse de ninsoare | 🌨️ |
| 95, 97 | Furtună | ⛈️ |
| 96, 99 | Furtună cu grindină | ⛈️ |

Orice alt cod: „Necunoscut” cu ❓.
