// Karten der Technik-Seite durchschalten
const karten = document.querySelectorAll(".inhaltskarte");
const weiterKnopf = document.querySelector("#weiter-knopf");
const zurueckKnopf = document.querySelector("#zurueck-knopf");
const kopfzeile = document.querySelector("header");

let aktuellerIndex = 0;

function zeigeKarte(index) {
  karten.forEach(function (karte, i) {
    karte.style.display = i === index ? "flex" : "none";
  });

  // Kopfzeile ab der zweiten Karte ausblenden
  if (index > 0) {
    kopfzeile.classList.add("versteckt");
  } else {
    kopfzeile.classList.remove("versteckt");
  }
}

weiterKnopf.addEventListener("click", function () {
  aktuellerIndex = (aktuellerIndex + 1) % karten.length;
  zeigeKarte(aktuellerIndex);
});

zurueckKnopf.addEventListener("click", function () {
  aktuellerIndex = (aktuellerIndex - 1 + karten.length) % karten.length;
  zeigeKarte(aktuellerIndex);
});
