/* ============================================================
   PERSOANA 1 · Sesiunea 23: validare.js

   De scris: valideazaOras(text)
   - primește ce a scris omul în câmpul de oraș
   - întoarce "" (șir gol) dacă textul e bun
   - întoarce mesajul de eroare dacă nu e bun

   Reguli de verificat, în ordine, fiecare cu mesajul ei clar:
   [x] câmp gol (după ce scoți spațiile de la capete)
   [x] mai puțin de 2 litere
   [x] conține o cifră
       Ajutor: un for de la 0 la 9; la fiecare pas verifici cu includes dacă textul are cifra

   Test în Console (F12): valideazaOras("") și valideazaOras("Cluj")
   Fișa funcțiilor echipei: vezi GHID-SESIUNI.md
   ============================================================ */
function valideazaOras(text) {
  const textCuratat = text.trim();

  if (textCuratat === "") {
    return "Introdu un oraș.";
  }

  if (textCuratat.length < 2) {
    return "Numele orașului trebuie să aibă cel puțin 2 litere.";
  }

  for (let cifra = 0; cifra <= 9; cifra++) {
    if (textCuratat.includes(String(cifra))) {
      return "Numele orașului nu poate conține cifre.";
    }
  }

  return "";
}