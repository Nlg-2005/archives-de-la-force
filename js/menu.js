// MENU.JS — Bouton menu mobile (trois barres) et flèche retour en haut.
// Mots-clés : const = boîte fixe · function = recette · querySelector = retrouve 1 élément · addEventListener = écoute un événement.
// Retrouve le menu dans la page.
const menuSite = document.querySelector(".menu");
// Si le menu existe, on crée son bouton mobile (sinon, rien ne plante).
if (menuSite) {
    // Crée le bouton trois barres et ses étiquettes d'accessibilité.
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu-mobile";
    // Étiquettes d'accessibilité : nom du bouton et état ouvert/fermé.
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.setAttribute("aria-expanded", "false");
    // Les trois <span> dessinent les trois barres du bouton.
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    // Place le bouton juste avant le menu.
    menuSite.parentNode.insertBefore(boutonMenu, menuSite);
    // Au clic sur le bouton : ouvrir ou fermer le menu.
    boutonMenu.addEventListener("click", () => {
        // toggle ajoute/enlève l'étiquette « menu-ouvert » ; ouvert = vrai ou faux.
        const ouvert = menuSite.classList.toggle("menu-ouvert");
        // Même étiquette sur le bouton, pour l'animer en croix.
        boutonMenu.classList.toggle("menu-ouvert", ouvert);
        // Met à jour l'accessibilité (? : = si ouvert, alors… sinon…).
        boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
        boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
}

// Crée la flèche de retour en haut.
const flecheHaut = document.createElement("button");
flecheHaut.type = "button";
flecheHaut.className = "fleche-haut";
// Texte simple affiché dans le bouton : la flèche ↑.
flecheHaut.textContent = "↑";
flecheHaut.setAttribute("aria-label", "Revenir en haut de la page");
// Ajoute la flèche à la page.
document.body.appendChild(flecheHaut);
// Décide si la flèche est visible selon le défilement.
function majFleche() {
    // Section archives si elle existe sur cette page.
    const sectionArchives = document.getElementById("archives");
    // Seuil d'apparition : haut des archives, sinon 600 pixels.
    const seuil = sectionArchives ? sectionArchives.offsetTop : 600;
    // Affiche la flèche seulement si on a défilé plus bas que le seuil.
    flecheHaut.classList.toggle("visible", window.scrollY > seuil);
}
// À chaque défilement, on rejoue majFleche (sans bloquer le scroll).
window.addEventListener("scroll", majFleche, { passive: true });
// Premier appel dès l'ouverture de la page.
majFleche();
// Au clic sur la flèche : retour en douceur vers le haut.
flecheHaut.addEventListener("click", () => {
    // Cible : la barre d'outils si elle existe, sinon le haut de la page.
    const cible = document.querySelector(".barre-outils") || document.body;
    cible.scrollIntoView({ behavior: "smooth", block: "start" });
});
