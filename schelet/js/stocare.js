/* ============================================================
   PERSOANA 2 · Sesiunea 24: stocare.js

   Orașele căutate rămân salvate în browser (localStorage), ca listă JSON.

   De scris:
   [x] citesteOraseRecente(): întoarce lista salvată, sau [] dacă nu e nimic salvat
   [x] salveazaOras(nume): scoate orașul din listă dacă e deja acolo (fără dubluri),
       îl pune primul, păstrează cel mult 5 orașe și salvează lista

   Ajutor: unshift pune un element la începutul unui array.
   Test: deschide DevTools, fila Application, Local Storage.
   ============================================================ */

   const CHEIE_RECENTE = "oraseRecente";

   function citesteOraseRecente() {
    const textSalvat = localStorage.getItem(CHEIE_RECENTE);

    if (textSalvat === null) {
        return[];
    }

    const listaSalvata = JSON.parse(textSalvat);
    return listaSalvata;
   }

   function salveazaOras(nume) {
    const listaOrase = citesteOraseRecente();

    const pozitieExistenta = listaOrase.indexOf(nume);

    if (pozitieExistenta !== -1) {
        listaOrase.splice(pozitieExistenta, 1);
    }

    listaOrase.unshift(nume);

    if (listaOrase.length > 5) {
        listaOrase.splice(5);
    }

    localStorage.setItem(CHEIE_RECENTE, JSON.stringify(listaOrase));
   }
