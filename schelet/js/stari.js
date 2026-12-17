/* ============================================================
   PERSOANA 3 · Sesiunea 23: stari.js

   De scris:
   [ ] alege elementele #eroare-oras și #stare (o singură dată, sus în fișier)
   [ ] arataEroare(mesaj): pune mesajul sub formular, în #eroare-oras
   [ ] arataStare(mesaj): pune mesajul în #stare („Se încarcă…”, „Nu am găsit orașul…” etc.)

   Atenție: numele de la nivelul de sus (const ...) sunt comune tuturor fișierelor.
   Dacă același nume apare în două fișiere, JavaScript dă eroare.
   ============================================================ */
const eroareOras = document.querySelector("#eroare-oras");
const stareAplicatie = document.querySelector("#stare");

function arataEroare(mesaj) {
  eroareOras.textContent = mesaj;
}

function arataStare(mesaj) {
  stareAplicatie.textContent = mesaj;
}
// arataStare("Se incarca...");
// arataStare("Nu am gasit orasul...");
// arataStare("Date incarcate cu succes!");
