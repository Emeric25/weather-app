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
  0: { text: "Cer senin", icoana: "☀️" },
  1: { text: "Mai mult senin", icoana: "🌤️" },
  2: { text: "Partial noros", icoana: "⛅" },
  3: { text: "Noros", icoana: "☁️" },
  45: { text: "Ceata", icoana: "🌫️" },
  48: { text: "Ceata", icoana: "🌫️" },
  51: { text: "Burnita", icoana: "🌦️" },
  53: { text: "Burnita", icoana: "🌦️" },
  55: { text: "Burnita", icoana: "🌦️" },
  56: { text: "Burnita inghetata", icoana: "🌧️" },
  57: { text: "Burnita inghetata", icoana: "🌧️" },
  61: { text: "Ploaie", icoana: "🌧️" },
  63: { text: "Ploaie", icoana: "🌧️" },
  65: { text: "Ploaie puternica", icoana: "🌧️" },
  66: { text: "Ploaie inghetata", icoana: "🌧️" },
  67: { text: "Ploaie inghetata", icoana: "🌧️" },
  71: { text: "Ninsoare", icoana: "🌨️" },
  73: { text: "Ninsoare", icoana: "🌨️" },
  75: { text: "Ninsoare puternica", icoana: "❄️" },
  77: { text: "Ninsoare marunta", icoana: "🌨️" },
  80: { text: "Averse", icoana: "🌦️" },
  81: { text: "Averse", icoana: "🌦️" },
  82: { text: "Averse puternice", icoana: "⛈️" },
  85: { text: "Averse de ninsoare", icoana: "🌨️" },
  86: { text: "Averse de ninsoare", icoana: "🌨️" },
  95: { text: "Furtuna", icoana: "⛈️" },
  97: { text: "Furtuna", icoana: "⛈️" },
  96: { text: "Furtuna cu grindina", icoana: "⛈️" },
  99: { text: "Furtuna cu grindina", icoana: "⛈️" },
};

function vremeDinCod(cod) {
  return (
    COD_VREME[cod] ?? {
      text: "Necunoscut",
      icoana: "❓",
    }
  );
}

function deseneazaAzi(oras, prognoza) {
  const vreme = vremeDinCod(prognoza.acum.cod);
  const azi = prognoza.zile[0];

  document.querySelector("#azi-oras").textContent = oras;
  document.querySelector("#azi-data").textContent = azi.data;
  document.querySelector("#azi-icoana").textContent = vreme.icoana;
  document.querySelector("#azi-temp").textContent = prognoza.acum.temp + "°C";
  document.querySelector("#azi-descriere").textContent = vreme.text;
  document.querySelector("#azi-min").textContent = azi.min + "°C";
  document.querySelector("#azi-max").textContent = azi.max + "°C";
}

function deseneazaZile(zile) {
  const container = document.querySelector("#zile");

  container.textContent = "";

  const urmatoareleZile = zile.slice(1);

  urmatoareleZile.forEach((zi) => {
    const card = document.createElement("div");
    card.classList.add("card-zi");

    const numeZi = document.createElement("h3");
    const data = new Date(zi.data);

    numeZi.textContent = data
      .toLocaleDateString("ro-RO", {
        weekday: "short",
        timeZone: "UTC",
      })
      .replace(".", "");

    const vreme = vremeDinCod(zi.cod);
    const iconita = document.createElement("p");
    iconita.classList.add("iconita");
    iconita.textContent = vreme.icoana;
    iconita.setAttribute("role", "img");
    iconita.setAttribute("aria-label", vreme.text);

    const temperaturi = document.createElement("p");

    const maxim = document.createElement("strong");
    maxim.classList.add("maxim");
    maxim.textContent = `${zi.max}°`;

    const minim = document.createElement("span");
    minim.classList.add("minim");
    minim.textContent = `${zi.min}°`;

    temperaturi.append(maxim, minim);
    card.append(numeZi, iconita, temperaturi);
    container.append(card);
  });
}

//Sesiunea 24

function deseneazaRecente(orase) {
  const recente = document.querySelector("#recente");

  recente.innerHTML = "";

  const lista = orase ?? citesteOraseRecente();

  lista.forEach(function (oras) {
    const buton = document.createElement("button");

    buton.type = "button";
    buton.className = "recent";
    buton.dataset.oras = oras;
    buton.textContent = oras;

    recente.appendChild(buton);
  });
}
