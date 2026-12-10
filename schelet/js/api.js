/* ============================================================
   PERSOANA 2 · Sesiunea 23: api.js

   Adresele serverului și cum arată răspunsurile: vezi FISA-API.md

   De scris:
   [ ] cautaOras(nume)
         cere serverului de orașe coordonatele unui oraș
         întoarce { nume, tara, lat, lon }, sau null dacă orașul nu există
   [ ] aduPrognoza(lat, lon)
         cere serverului de vreme prognoza pentru acele coordonate
         întoarce { acum: { temp, cod }, zile: [{ data, max, min, cod }, ...] }, sau null
         ("daily" vine ca patru liste paralele; tu le pui într-un array de obiecte)
         temperaturile le rotunjești cu Math.round, ca să apară „3°”, nu „2.5°”

   Ajutor: o funcție mică, aduJson(adresa), care face fetch și întoarce null când raspuns.ok e false.

   Test în Console (F12): await cautaOras("Cluj")  și  await cautaOras("xqzxqz")
   ============================================================ */
