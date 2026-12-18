/* ============================================================
   PERSOANA 1 · Sesiunea 24: filtrare.js   (funcția filter)

   Filtrarea = păstrezi dintr-un array doar elementele care îndeplinesc o condiție.

   De scris:
   [ ] filtreazaZile(zile, tip)
         zile = array de obiecte { data, max, min, cod }  (ca în ultimaPrognoza.zile)
         tip  = "toate", "ploaie" sau "calde"
         "ploaie": păstrezi zilele al căror cod de vreme e de ploaie
                   (51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82); ajută includes pe un array de coduri
         "calde" : păstrezi zilele cu maxim de cel puțin 10
         "toate" : întorci zilele așa cum sunt
         Funcția întoarce un array NOU și NU schimbă array-ul primit.
   [ ] arataFiltru()
         ia valoarea din #filtru-zile, filtrează ultimaPrognoza.zile (fără prima zi, care e „azi”)
         și scrie numele zilelor găsite în #rezultat-filtru (ajută map și join)
         dacă nu e nicio zi: scrie „Nicio zi.”
   [ ] la evenimentul "change" al select-ului, cheamă arataFiltru

   În index.html (în header): un <select id="filtru-zile"> cu 3 opțiuni (toate, ploaie, calde)
   și un <span id="rezultat-filtru">.

   Test în Console (F12), cu date scrise de mână:
     filtreazaZile([{ data: "2026-11-25", max: 12, min: 5, cod: 61 }], "ploaie")
   ============================================================ */
function filtreazaZile(zile, tip) {
  if (tip === "ploaie") {
    const coduriPloaie = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];
    return zile.filter((zi) => coduriPloaie.includes(zi.cod));
  }

  if (tip === "calde") {
    return zile.filter((zi) => zi.max >= 10);
  }

  return zile.slice();
}

function arataFiltru() {
  const select = document.querySelector("#filtru-zile");
  const rezultat = document.querySelector("#rezultat-filtru");

  if (ultimaPrognoza === null) {
    rezultat.textContent = "Nicio zi.";
    return;
  }

  const zileFiltrate = filtreazaZile(
    ultimaPrognoza.zile.slice(1),
    select.value
  );

  if (zileFiltrate.length === 0) {
    rezultat.textContent = "Nicio zi.";
    return;
  }

  rezultat.textContent = zileFiltrate
    .map((zi) =>
      new Date(zi.data).toLocaleDateString("ro-RO", {
        weekday: "short",
        timeZone: "UTC",
      }).replace(".", "")
    )
    .join(", ");
}

document.querySelector("#filtru-zile").addEventListener("change", arataFiltru);
