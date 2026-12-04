const karten = document.querySelectorAll(".inhaltskarte");
const weiterKnopf = document.querySelector("#weiter-knopf");
const zurueckKnopf = document.querySelector("#zurueck-knopf");
const kopfzeile = document.querySelector("header");

let aktuellerIndex = 0;


// Gelöst mithilfe von KI 
function zeigeKarte(index) {
  karten.forEach((karte, i) => {
    if (i === index) {
      karte.style.display = "flex";
    } else {
      karte.style.display = "none";
    }
  });
//
  
  if (kopfzeile) {
    if (index > 0) {
      kopfzeile.classList.add("versteckt");
    } else {
      kopfzeile.classList.remove("versteckt"); 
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