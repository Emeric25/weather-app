/* ============================================================
   PERSOANA 2 · Sesiunea 23: cautare.js

   De scris: async function cautaVremea(text)
   [ ] arată starea „Se încarcă…”
   [ ] într-un try: cautaOras(text)  ->  dacă e null, spune „Nu am găsit orașul” și oprește-te
   [ ] aduPrognoza(lat, lon)         ->  dacă e null, spune că serverul nu răspunde și oprește-te
   [ ] deseneazaAzi(...) și deseneazaZile(...)
   [ ] golește mesajul de stare
   [ ] într-un catch (greseala): „Nu merge conexiunea la internet.”
       și, tot acolo, console.error(greseala). Atenție: catch prinde și greșelile din codul
       vostru; fără linia asta nu mai apare nimic roșu în Console

   Sesiunea 24:
   [ ] două variabile la nivelul de sus, ultimulOras și ultimaPrognoza (inițial null);
       după ce cererile au mers, le pui pe cele noi, ca să le poată citi și ceilalți
   [ ] în loc de deseneazaAzi și deseneazaZile, cheamă arataInUnitate() (Persoana 3),
       apoi arataFiltru() (Persoana 1) și arataCeaMaiCalda() (tu)
   [ ] după ce a mers, salvează orașul (salveazaOras) și redesenează butoanele (deseneazaRecente)
   ============================================================ */

   let ultimulOras = null;
   let ultimaPrognoza = null;

   async function cautaVremea(text) {
    try {
        arataStare("Se incarca...");

        const orasGasit = await cautaOras(text);

        if (orasGasit === null) {
            arataStare("Nu am gasit orasul.");
            return;
        }

        const prognozaPrimita = await aduPrognoza(orasGasit.lat, orasGasit.lon);

        if (prognozaPrimita = null) {
            arataStare("Serverul de vreme nu raspunde.");
            return;
        }

        ultimulOras = orasGasit;
        ultimaPrognoza = prognozaPrimita;

        arataInUnitate();
        arataFiltru();
        arataCeaMaiCalda();

        salveazaOras(orasGasit.nume);

        deseneazaRecente();

        arataStare("");
    }   catch (eroarePrinsa) {
        arataStare("Nu merge conexiunea la internet.");

        console.error(eroarePrinsa);
    }
   }