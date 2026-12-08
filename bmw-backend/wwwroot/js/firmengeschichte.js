// Seitenmenü öffnen und schliessen
const menueKnopf = document.getElementById("menuknopf");
const schliessKnopf = document.getElementById("schliessknopf");
const seitennavigation = document.getElementById("firmengeschichte-seitennavigation");

function oeffneMenue() {
    seitennavigation.classList.add("offen");
}

function schliesseMenue() {
    seitennavigation.classList.remove("offen");
}

menueKnopf.addEventListener("click", oeffneMenue);
schliessKnopf.addEventListener("click", schliesseMenue);

// Epochen beim Scrollen einblenden
const items = document.querySelectorAll(".timeline-item");
const observer = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (eintrag) {
        if (eintrag.isIntersecting) {
            eintrag.target.classList.add("sichtbar");
        }
    });
}, { threshold: 0.2 });

items.forEach(function (item) {
    observer.observe(item);
});
