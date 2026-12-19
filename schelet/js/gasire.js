/* ============================================================
   PERSOANA 2 · Sesiunea 24: gasire.js   (căutare)

   Căutarea = găsești într-un array elementul (sau elementele) care te interesează.

   De scris:
   [x] ziCeaMaiCalda(zile)
         întoarce ziua cu cel mai mare maxim, dintr-un array de obiecte { data, max, min, cod }
         (ajută un forEach cu if, care ține minte cea mai bună zi de până acum)
   [x] arataCeaMaiCalda()
         scrie în #cea-mai-calda un text ca „Cea mai caldă zi: joi, 6°C”
         (ultimaPrognoza.zile e array-ul; numele zilei îl faci cu toLocaleDateString, ca în randare.js)
   [x] cautaInRecente(text)
         întoarce orașele recente care CONȚIN textul scris, fără să conteze literele mari / mici
         (ajută citesteOraseRecente, toLowerCase, filter și includes)
   [x] cât scrii în câmpul de oraș (evenimentul "input"), arată doar orașele recente găsite:
         deseneazaRecente(cautaInRecente(...))

   În index.html (în <section id="azi">): un <p id="cea-mai-calda">.

   Test în Console (F12):
     ziCeaMaiCalda([{ data: "2026-11-25", max: 4, min: 0, cod: 3 }, { data: "2026-11-26", max: 9, min: 2, cod: 1 }])
     cautaInRecente("cl")
   ============================================================ */

   const elementCeaMaiCalda = document.querySelector("#cea-mai-calda");

   function ziCeaMaiCalda(zile) {
      
      let ceaMaiCalda = zile[0];

      zile.forEach(function(ziCurenta) {

            if (ziCurenta.max > ceaMaiCalda.max) {
                  ceaMaiCalda = ziCurenta;
            }
      });

      return ceaMaiCalda;
   }

   function arataCeaMaiCalda() {

      if (ultimaPrognoza === null) {
            return;
      }

      const ziGasita = ziCeaMaiCalda(ultimaPrognoza.zile);

      const numeZi = new Date(ziGasita.data).toLocaleDateString("ro", { weekday: "long"});

      elementCeaMaiCalda.textContent = "Cea mai calda zi: " + numeZi + ", " + ziGasita.max + "°C";
   }

   function cautaInRecente(text) {

      const toateOrasele = citesteOraseRecente();

      const textMic = text.toLowerCase();

      const oraseGasite = toateOrasele.filter(function(oras) {
            return oras.toLowerCase().includes(textMic);
      });

      return oraseGasite;
   }

   document.querySelector("#camp-oras").addEventListener("input", function() {
      const textScris = document.querySelector("#camp-oras").value;

      const oraseGasite = cautaInRecente(textScris);

      deseneazaRecente(oraseGasite);
   });
