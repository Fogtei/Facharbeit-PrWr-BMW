const karten = document.querySelectorAll(".inhaltskarte");
const weiterKnopf = document.querySelector("#weiter-knopf");
const zurueckKnopf = document.querySelector("#zurueck-knopf");
const kopfzeile = document.querySelector("header");

let aktuellerIndex = 0;

// 2. Funktion: Zeigt nur die aktuelle Karte und blendet ab Karte 2 die Kopfzeile aus
function zeigeKarte(index) {
  karten.forEach((karte, i) => {
    if (i === index) {
      karte.style.display = "flex";
    } else {
      karte.style.display = "none";
    }
  });

  // Kopfzeile ausblenden, wenn man weitergeklickt hat (und bei Karte 1 wieder zeigen)
  if (kopfzeile) {
    kopfzeile.hidden = (index > 0);
  }
}

// 3. Klick auf den Pfeil nach unten (Weiter)
weiterKnopf.addEventListener("click", () => {
  aktuellerIndex++;
  if (aktuellerIndex >= karten.length) {
    aktuellerIndex = 0;
  }
  zeigeKarte(aktuellerIndex);
});

// 4. Klick auf den Pfeil nach oben (Zurück)
zurueckKnopf.addEventListener("click", () => {
  aktuellerIndex--;
  if (aktuellerIndex < 0) {
    aktuellerIndex = karten.length - 1;
  }
  zeigeKarte(aktuellerIndex);
});