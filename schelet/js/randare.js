/* ============================================================
   PERSOANA 3 · Sesiunea 23: randare.js

   De scris:
   [ ] COD_VREME: un obiect, codul vremii -> { text, icoana } (lista de coduri e în FISA-API.md)
   [ ] vremeDinCod(cod): întoarce intrarea din COD_VREME; dacă nu există, { text: "Necunoscut", icoana: "❓" }
   [ ] deseneazaAzi(oras, prognoza): pune în cardul „Azi” orașul, data, iconița, temperatura,
       descrierea, minimul și maximul (cu querySelector și textContent)
   [ ] deseneazaZile(zile): golește #zile, apoi creează câte un card pentru fiecare dintre
       următoarele 5 zile (prima zi din listă e „azi”, deci o sari)
       Ajutor: zile.slice(1) dă lista fără primul element (slice merge și pe liste, ca pe texte)

   Test în Console (F12): cheamă deseneazaAzi(...) cu date scrise de mână și vezi cardul schimbându-se.

   Sesiunea 24:
   [ ] deseneazaRecente(orase): golește #recente și face câte un buton pentru fiecare oraș din listă,
       cu class="recent" (stilul e în header.css) și atributul data-oras.
       Dacă nu primește nicio listă, folosește toate orașele recente
       (ajută operatorul ??)
   ============================================================ */
