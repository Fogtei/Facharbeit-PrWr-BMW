const menueKnopf = document.getElementById("menuknopf");
const schliessKnopf = document.getElementById("schliessknopf");
const seitennavigation = document.getElementById("firmengeschichte-seitennavigation");

// 2. Funktion zum Öffnen
function oeffneMenue() {
    seitennavigation.classList.add("offen");
}

// 3. Funktion zum Schließen
function schliesseMenue() {
    seitennavigation.classList.remove("offen");
}

// 4. Die Klicks verknüpfen
menueKnopf.addEventListener("click", oeffneMenue);
schliessKnopf.addEventListener("click", schliesseMenue);
