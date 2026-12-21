/* ============================================================
   * PLANÈTE.JS — La page d'une planète (ex. planète.html?nom=Tatooine).
   * Il lit le nom dans l'adresse, retrouve la planète dans les données,
   * puis remplit la page : présentation, histoire, lieux, créatures...
   ============================================================ */
// Page de présentation d'une planète : planete.html?nom=Tatooine
// const = une boîte dont on ne remplace pas le contenu.
// Ici on lit les paramètres de l'adresse (ce qu'il y a après le ?).
const parametres = new URLSearchParams(window.location.search);
// On récupère la valeur de "nom" dans l'adresse, par exemple "Tatooine".
const nomPlanete = parametres.get("nom");
// find cherche le premier élément qui correspond. La flèche => est une
// fonction courte : "pour chaque planète p, garde celle dont le nom
// est exactement celui demande".
const planete = planetesGalaxie.find((p) => p.nom === nomPlanete);
// La zone de la page où tout le contenu de la planète va s'afficher.
const zone = document.getElementById("presentation-planete");

// if / else = si / sinon. Si la planète est introuvable (! veut dire
// "pas"), on affiche un message d'erreur. Sinon, on affiche sa fiche.
if (!planete) {
    // innerHTML = remplit le HTML à l'intérieur d'un élément :
    // ici le message "Planète introuvable" dans la zone.
    zone.innerHTML = `
        <h1>Planète introuvable</h1>
        <p>Cette planète n'est pas dans les archives. Retourne à la carte galactique pour en choisir une.</p>`;
} else {
    // Les détails longs de cette planète, ou un objet vide {} s'il n'y en a pas.
    // Le || veut dire "ou" : le premier choix, sinon le second.
    const details = detailsPlanetes[planete.nom] || {};
    // On met le nom de la planète dans le titre de l'onglet du navigateur.
    document.title = planete.nom + " — Archives de la Force";
    // map = transforme chaque élément d'une liste en autre chose :
    // ici chaque identifiant d'archive devient un lien HTML <li>.
    const liens = planete.archives.map((id) => {
        // Pour chaque identifiant, on retrouve l'archive correspondante.
        const archive = archivesSW.find((a) => a.id === id);
        // return = renvoie le résultat de la recette.
        // Les accents graves avec ${} sont un texte avec des trous :
        // chaque ${...} est rempli par la valeur (id, titre, époque).
        // Si l'archive n'existe pas, on renvoie un texte vide.
        return archive ? `<li><a href="fiche.html?id=${archive.id}">${archive.titre}</a> <span>(${nomsEpoques[epoquesArchives[id]]})</span></li>` : "";
    // join("") colle tous les liens bout à bout en un seul texte HTML.
    }).join("");
    // Petite recette courte (flèche =>) qui fabrique une section de la page,
    // seulement si le texte existe ; sinon elle renvoie du vide.
    // Encore un texte avec des trous ${titre} et ${texte}.
    const section = (titre, texte) => texte ? `
        <section class="section-planete">
            <h2>${titre}</h2>
            <p>${texte}</p>
        </section>` : "";
    // On remplit enfin la zone avec toute la fiche de la planète :
    // région, nom, description, puis chaque section fabriquée ci-dessus,
    // et la liste des liens vers les archives qui parlent d'elle.
    zone.innerHTML = `
        <p class="etiquette-planete">${planete.region} · Grille galactique ${planete.grille}</p>
        <h1 class="titre-planete">${planete.nom}</h1>
        <p class="accroche-planete">${planete.description}</p>
        ${section("Présentation", details.presentation)}
        ${section("Ce qui s'y passe dans la saga", details.histoire)}
        ${section("Lieux et peuples emblématiques", details.lieux)}
        ${section("Créatures", details.creatures)}
        ${section("Son rôle dans la saga", details.role)}
        <section class="section-planete">
            <h2>Dans tes archives</h2>
            <ul class="liens-archives">${liens}</ul>
        </section>`;
}
