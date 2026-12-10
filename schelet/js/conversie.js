/* ============================================================
   PERSOANA 3 · Sesiunea 24: conversie.js   (funcția map)

   Maparea = faci din fiecare element al unui array altceva și obții un array NOU.

   De scris:
   [ ] celsiusInFahrenheit(grade): formula e  grade * 9 / 5 + 32, rotunjită cu Math.round
   [ ] inFahrenheit(zile)
         întoarce un array nou de obiecte { data, max, min, cod }, cu max și min în Fahrenheit
         (ajută map; array-ul primit rămâne neschimbat)
   [ ] o variabilă unitate, care ține minte dacă acum afișăm "C" sau "F"
   [ ] arataInUnitate()
         desenează cardul „Azi” și cele 5 carduri din ultimaPrognoza, în unitatea aleasă
         (pentru F: și temperatura de acum trebuie convertită; folosește deseneazaAzi și deseneazaZile)
   [ ] butonul #unitate: la click schimbă unitatea, schimbă textul butonului și cheamă arataInUnitate

   În index.html (în <section id="prognoza">, lângă titlu): un <button id="unitate" type="button">.

   Test în Console (F12):
     inFahrenheit([{ data: "2026-11-25", max: 10, min: 0, cod: 3 }])   // max trebuie să fie 50
   ============================================================ */
