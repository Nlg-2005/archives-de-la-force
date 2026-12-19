// Bouton menu trois barres, visible seulement sur téléphone.
const menuSite = document.querySelector(".menu");
if (menuSite) {
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu-mobile";
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    menuSite.parentNode.insertBefore(boutonMenu, menuSite);
    boutonMenu.addEventListener("click", () => {
        const ouvert = menuSite.classList.toggle("menu-ouvert");
        boutonMenu.classList.toggle("menu-ouvert", ouvert);
        boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
        boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
}

// Petite flèche qui suit le défilement pour revenir en haut / à la barre d'outils.
const flecheHaut = document.createElement("button");
flecheHaut.type = "button";
flecheHaut.className = "fleche-haut";
flecheHaut.textContent = "↑";
flecheHaut.setAttribute("aria-label", "Revenir en haut de la page");
document.body.appendChild(flecheHaut);
function majFleche() {
    const sectionArchives = document.getElementById("archives");
    const seuil = sectionArchives ? sectionArchives.offsetTop : 600;
    flecheHaut.classList.toggle("visible", window.scrollY > seuil);
}
window.addEventListener("scroll", majFleche, { passive: true });
majFleche();
flecheHaut.addEventListener("click", () => {
    const cible = document.querySelector(".barre-outils") || document.body;
    cible.scrollIntoView({ behavior: "smooth", block: "start" });
});
