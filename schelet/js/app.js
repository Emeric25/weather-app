/* ============================================================
   PERSOANA 1 · Sesiunea 23: app.js (ultimul fișier din index.html)

   De scris:
   [x] alege formularul (#formular-oras) și câmpul (#camp-oras)
   [x] pe evenimentul "submit": oprește reîncărcarea paginii
   [x] verifică textul cu valideazaOras și arată mesajul cu arataEroare
   [x] dacă mesajul nu e "", oprește-te; altfel cheamă cautaVremea cu textul curățat

   Sesiunea 24:
   [ ] în index.html, sub formular: <div id="recente"></div> (aici se desenează butoanele)
   [ ] un singur listener pe #recente (delegare): citește data-oras de pe butonul apăsat
       și caută din nou orașul
   [ ] la pornirea paginii: desenează butoanele recente și caută ultimul oraș salvat
       (sau un oraș la alegere, dacă nu e niciunul)
   ============================================================ */

const formularOras = document.querySelector("#formular-oras");
const campOras = document.querySelector("#camp-oras");
const listaRecente = document.querySelector("#recente");

formularOras.addEventListener("submit", (event) => {
  event.preventDefault();

  const textCuratat = campOras.value.trim();
  const mesajEroare = valideazaOras(textCuratat);
  arataEroare(mesajEroare);

  if (mesajEroare !== "") {
    arataStare("");
    return;
  }

  cautaVremea(textCuratat);
});

listaRecente.addEventListener("click", (event) => {
  const buton = event.target.closest("button[data-oras]");

  if (buton === null) {
    return;
  }

  const numeOras = buton.dataset.oras;
  campOras.value = numeOras;
  cautaVremea(numeOras);
});

const oraseRecente = citesteOraseRecente();
deseneazaRecente(oraseRecente);

if (oraseRecente.length > 0) {
  campOras.value = oraseRecente[0];
  cautaVremea(oraseRecente[0]);
} else {
  cautaVremea("Cluj-Napoca");
}
