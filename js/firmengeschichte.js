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

// KI Generierter Inhlat
const items = document.querySelectorAll('.timeline-item');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('sichtbar'); });
}, { threshold: 0.2 });
items.forEach(i => observer.observe(i));
//----------------------------------------------------------
