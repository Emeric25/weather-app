# Weather App

Aplicația caută coordonatele unui oraș cu Open-Meteo, afișează vremea curentă și prognoza pentru următoarele cinci zile, filtrează prognoza, schimbă unitățile și păstrează ultimele cinci orașe căutate.

## Pornire

Din folderul `schelet`, pornește un server local:

```powershell
python -m http.server 4173
```

Apoi deschide `http://127.0.0.1:4173`.

## Funcționalități

- validarea numelui orașului;
- cereri către API-ul de geocodare și API-ul meteo;
- cardul vremii curente și cele cinci carduri de prognoză;
- filtrarea zilelor după ploaie sau temperatură;
- conversia temperaturilor dintre °C și °F;
- afișarea celei mai calde zile;
- orașe recente salvate în `localStorage`.
