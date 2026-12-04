const karten = document.querySelectorAll(".inhaltskarte");
const weiterKnopf = document.querySelector("#weiter-knopf");
const zurueckKnopf = document.querySelector("#zurueck-knopf");
const kopfzeile = document.querySelector("header");

let aktuellerIndex = 0;


// Funktion: Zeigt die aktuelle Karte und blendet den Header weich ein/aus
function zeigeKarte(index) {
  karten.forEach((karte, i) => {
    if (i === index) {
      karte.style.display = "flex";
    } else {
      karte.style.display = "none";
    }
  });

  // Kopfzeile weich ein- oder ausblenden
  if (kopfzeile) {
    if (index > 0) {
      kopfzeile.classList.add("versteckt"); // Weich ausblenden & nach oben schieben
    } else {
      kopfzeile.classList.remove("versteckt"); // Weich wieder einblenden
    }
  }
}


weiterKnopf.addEventListener("click", () => {
  aktuellerIndex++;
  if (aktuellerIndex >= karten.length) {
    aktuellerIndex = 0;
  }
  zeigeKarte(aktuellerIndex);
});


zurueckKnopf.addEventListener("click", () => {
  aktuellerIndex--;
  if (aktuellerIndex < 0) {
    aktuellerIndex = karten.length - 1;
  }
  zeigeKarte(aktuellerIndex);
});