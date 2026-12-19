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
///
function celsiusInFahrenheit(grade) {
  return Math.round((grade * 9) / 5 + 32);
}

function inFahrenheit(zile) {
  return zile.map(function (zi) {
    return {
      data: zi.data,
      max: celsiusInFahrenheit(zi.max),
      min: celsiusInFahrenheit(zi.min),
      cod: zi.cod,
    };
  });
}
let unitate = "C";

function arataInUnitate() {
  if (!ultimaPrognoza) {
    return;
  }

  const oras = document.querySelector("#azi-oras").textContent;

  let prognoza = ultimaPrognoza;

  if (unitate === "F") {
    prognoza = {
      acum: {
        temp: celsiusInFahrenheit(ultimaPrognoza.acum.temp),
        cod: ultimaPrognoza.acum.cod,
      },
      zile: inFahrenheit(ultimaPrognoza.zile),
    };
  }

  deseneazaAzi(oras, prognoza);
  deseneazaZile(prognoza.zile);
}

////Buton ArataUnitate
const butonUnitate = document.querySelector("#unitate");

butonUnitate.addEventListener("click", function () {
  if (unitate === "C") {
    unitate = "F";
    butonUnitate.textContent = "°C";
  } else {
    unitate = "C";
    butonUnitate.textContent = "°F";
  }

  arataInUnitate();
});
