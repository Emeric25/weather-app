/* ============================================================
   PERSOANA 2 · Sesiunea 23: api.js

   Adresele serverului și cum arată răspunsurile: vezi FISA-API.md

   De scris:
   [x] cautaOras(nume)
         cere serverului de orașe coordonatele unui oraș
         întoarce { nume, tara, lat, lon }, sau null dacă orașul nu există
   [x] aduPrognoza(lat, lon)
         cere serverului de vreme prognoza pentru acele coordonate
         întoarce { acum: { temp, cod }, zile: [{ data, max, min, cod }, ...] }, sau null
         ("daily" vine ca patru liste paralele; tu le pui într-un array de obiecte)
         temperaturile le rotunjești cu Math.round, ca să apară „3°”, nu „2.5°”

   Ajutor: o funcție mică, aduJson(adresa), care face fetch și întoarce null când raspuns.ok e false.

   Test în Console (F12): await cautaOras("Cluj")  și  await cautaOras("xqzxqz")
   ============================================================ */


async function aduJson(adresa) {
      const raspunsServer = await fetch(adresa);

      if (!raspunsServer.ok) {
            return null;
      }
      
      const obiectPrimit = await raspunsServer.json();
      
      return obiectPrimit;
}

async function cautaOras(nume) {

      const adresaGeocode = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(nume) + "&count=1&language=ro";

      const rezultatGeo = await aduJson(adresaGeocode);

      if (rezultatGeo === null) {
            return null;
      }

      if (!rezultatGeo.results) {
            return null;
      }      

      const orasGasit = rezultatGeo.results[0];

      return {
            nume: orasGasit.name,
            tara: orasGasit.country,
            lat: orasGasit.latitude,
            lon: orasGasit.longitude
      };
}

async function aduPrognoza(lat, lon) {

      const adresaVreme = "https://api.open-meteo.com/v1/forecast?"
            + "latitude=" + lat
            + "&longitude=" + lon
            + "&current=temperature_2m,weather_code"
            + "&daily=temperature_2m_max,temperature_2m_min,weather_code"
            + "&timezone=auto"
            + "&forecast_days=6";

      const rezultatVreme = await aduJson(adresaVreme);

      if (rezultatVreme === null) {
            return null;
      }

      const listaZile = [];

      for (let i = 0; i < rezultatVreme.daily.time.length; i++) {
            listaZile.push({
                  data: rezultatVreme.daily.time[i],
                  max: Math.round(rezultatVreme.daily.temperature_2m_max[i]),
                  min: Math.round(rezultatVreme.daily.temperature_2m_min[i]),
                  cod: rezultatVreme.daily.weather_code[i]
            });
      }

      return {
            acum: {
                  temp: Math.round(rezultatVreme.current.temperature_2m),
                  cod: rezultatVreme.current.weather_code
            },
            zile: listaZile
      };
}
