console.log("JavaScript funktioniert!");

const technikKopfzeile = document.querySelector("header");
const zurueckKnopf = document.querySelector("#zurueck-knopf");
const weiterKnopf = document.querySelector("#weiter-knopf");

weiterKnopf.addEventListener("click", () => {
  console.log("Weiter wurde geklickt!");
  // technikKopfzeile.style.display = "none";
  technikKopfzeile.hidden = true;
});
