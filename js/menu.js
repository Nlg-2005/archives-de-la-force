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
