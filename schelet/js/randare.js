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
const COD_VREME = {
   0: { text: "Cer senin", icoana:"☀️"},
   1: { text: "Mai mult senin", icoana:"🌤️"},
   2: { text: "Partial noros", icoana:"⛅"},
   3: { text: "Noros", icoana:"☁️"},
   45: { text: "Ceata", icoana:"🌫️"},
   48: { text: "Ceata", icoana:"🌫️"},
   51,53,55: { text: "Burnita", icoana:"🌦️"},
   53,57: { text: "Burnita inghetata", icoana:"🌧️"},
   61,63: { text: "Ploaie", icoana:"🌧️"},
   65: { text: "Ploaie puternica", icoana:"🌧️"},
   66,67: { text: "Ploaie inghetata", icoana:"🌧️"},
   71,73: { text: "Ninsoare", icoana:"🌨️"},
   75: { text: "Ninsoare puternica", icoana:"❄️"},
   77: { text: "Ninsoare marunta", icoana:"🌨️"},
   80,81: { text: "Averse", icoana:"🌦️"},
   82: { text: "Averse puternice", icoana:"⛈️"},
   85,86: { text: "Averse de ninsoare", icoana:"🌨️"},
   95,97: { text: "Furtuna", icoana:"⛈️"},
   0: { text: "Furtuna cu grindina", icoana:"⛈️"},
};

function vremeDinCod(cod) {
   return COD_VREME[cod] ?? {
      text: "Necunoscut",
      icoana:"❓"
   };
}

function deseneazaAzi(oras,prognoza) {
   const vreme = vremeDinCod(prognoza,cod);

   document.querySelector("#oras").textContent = oras;
   document.querySelector("#data").textContent = prognoza.data;
   document.querySelector("#icoana").textContent = vreme.icoana;
   document.querySelector("#temperatura").textContent = prognoza.temp + "C";
   document.querySelector("#descriere").textContent = vreme.text;
   document.querySelector("#min").textContent = prognoza.min + "C";
   document.querySelector("#max").textContent = prognoza.max + "C";

   function deseneazaZile(zile)
   
   
   
