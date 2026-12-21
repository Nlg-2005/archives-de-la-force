/* ============================================================
   * MENU.JS — Le menu du site sur téléphone + la flèche retour en haut.
   * Ce fichier est chargé sur les pages : il crée le bouton trois barres
   * (visible en petit écran) et la flèche qui apparaît quand on descend.
   ============================================================ */
// Bouton menu trois barres, visible seulement sur téléphone.
// const = une boîte dont on ne remplace pas le contenu : ici, la boîte
// "menuSite" garde le menu trouvé dans la page.
// querySelector = retrouve UN élément HTML (le premier qui correspond),
// ici celui qui porte la classe "menu".
const menuSite = document.querySelector(".menu");
// if = "si" : si le menu existe bien dans la page, on fait le bloc ci-dessous.
// Sinon (else, absent ici), on ne fait rien et le site ne plante pas.
if (menuSite) {
    // On fabrique un nouveau bouton en mémoire (pas encore visible),
    // on lui donne sa classe de style et ses étiquettes pour l'accessibilité.
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu-mobile";
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.setAttribute("aria-expanded", "false");
    // innerHTML = remplit le HTML à l'intérieur d'un élément :
    // ici les trois <span> qui dessinent les trois barres du bouton.
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    // On place enfin le bouton juste avant le menu dans la page.
    menuSite.parentNode.insertBefore(boutonMenu, menuSite);
    // addEventListener = écoute un événement : ici un clic sur le bouton.
    // La flèche => est une fonction courte : "quand on clique, fais ceci".
    boutonMenu.addEventListener("click", () => {
        // classList = les étiquettes de style d'un élément : toggle ajoute
        // l'étiquette "menu-ouvert" si elle est absente, l'enlève si elle est là.
        // Le résultat (ouvert ou fermé) est rangé dans la boîte "ouvert".
        const ouvert = menuSite.classList.toggle("menu-ouvert");
        // Même étiquette sur le bouton lui-même, pour l'animer en croix quand
        // le menu est ouvert (ouvert vaut vrai/faux selon l'état du menu).
        boutonMenu.classList.toggle("menu-ouvert", ouvert);
        // On met à jour les étiquettes d'accessibilité selon l'état ouvert/fermé.
        // Le ? : veut dire "si ouvert, alors true, sinon false".
        boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
        boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
}

// Petite flèche qui suit le défilement pour revenir en haut / à la barre d'outils.
// On fabrique la flèche de retour en haut : un bouton, sa classe de style,
// et son texte visible.
const flecheHaut = document.createElement("button");
flecheHaut.type = "button";
flecheHaut.className = "fleche-haut";
// textContent = le texte simple affiché dans un élément (ici la flèche ↑),
// sans HTML dedans, contrairement à innerHTML vu plus haut.
flecheHaut.textContent = "↑";
flecheHaut.setAttribute("aria-label", "Revenir en haut de la page");
// On ajoute la flèche tout en bas du corps de la page (body).
document.body.appendChild(flecheHaut);
// function = une recette réutilisable : on l'ecrit une fois, on peut
// l'appelér autant de fois qu'on veut. Celle-ci décide si la flèche
// doit être visible selon la position de défilement.
function majFleche() {
    // On cherche la section archives dans la page (getElementById = par son
    // identifiant unique) ; elle peut ne pas exister sur certaines pages.
    const sectionArchives = document.getElementById("archives");
    // Le seuil = le haut de la section archives si elle existe, sinon 600 pixels.
    const seuil = sectionArchives ? sectionArchives.offsetTop : 600;
    // classList.toggle avec un 2e argument : ajoute "visible" seulement
    // si on a défilé plus bas que le seuil, sinon l'enlève.
    flecheHaut.classList.toggle("visible", window.scrollY > seuil);
}
// On écoute le défilement (scroll) de la fenêtre : à chaque défilement,
// la recette majFleche est rejouée. passive: true = on ne bloque pas le scroll.
window.addEventListener("scroll", majFleche, { passive: true });
// Premier appel tout de suite, pour le bon etat dès l'ouverture de la page.
majFleche();
// Au clic sur la flèche : on retrouve la barre d'outils (querySelector,
// rappel : retrouve un élément HTML), ou à défaut le haut de la page,
// puis on y défile en douceur (smooth).
flecheHaut.addEventListener("click", () => {
    const cible = document.querySelector(".barre-outils") || document.body;
    cible.scrollIntoView({ behavior: "smooth", block: "start" });
});
