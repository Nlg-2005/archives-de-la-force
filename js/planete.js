// PLANÈTE.JS — Page d'une planète : lit ?nom= dans l'adresse, puis remplit sa fiche.
// Mots-clés : const = boîte fixe · find = premier qui correspond · map = transforme une liste · innerHTML = remplit le HTML.
// Lit les paramètres de l'adresse (après le ?).
const parametres = new URLSearchParams(window.location.search);
// Récupère le nom demandé, ex. « Tatooine ».
const nomPlanete = parametres.get("nom");
// Retrouve la planète de ce nom dans les données (=> = fonction courte).
const planete = planetesGalaxie.find((p) => p.nom === nomPlanete);
// Zone de la page où la fiche va s'afficher.
const zone = document.getElementById("presentation-planete");

// Si la planète est introuvable (! = pas), message d'erreur.
if (!planete) {
    // Affiche le message « Planète introuvable ».
    zone.innerHTML = `
        <h1>Planète introuvable</h1>
        <p>Cette planète n'est pas dans les archives. Retourne à la carte galactique pour en choisir une.</p>`;
// Sinon : on affiche la fiche de la planète.
} else {
    // Détails longs de la planète, ou objet vide {} s'il n'y en a pas.
    const details = detailsPlanetes[planete.nom] || {};
    // Nom de la planète dans le titre de l'onglet.
    document.title = planete.nom + " — Archives de la Force";
    // Transforme chaque archive liée en lien HTML.
    const liens = planete.archives.map((id) => {
        // Retrouve l'archive correspondant à cet identifiant.
        const archive = archivesSW.find((a) => a.id === id);
        // Renvoie le lien (${…} = trous remplis par les valeurs), ou vide si absente.
        return archive ? `<li><a href="fiche.html?id=${archive.id}">${archive.titre}</a> <span>(${nomsEpoques[epoquesArchives[id]]})</span></li>` : "";
    // join colle tous les liens en un seul texte HTML.
    }).join("");
    // Fabrique une section seulement si son texte existe, sinon vide.
    const section = (titre, texte) => texte ? `
        <section class="section-planete">
            <h2>${titre}</h2>
            <p>${texte}</p>
        </section>` : "";
    // Remplit la zone : présentation, sections, puis liens vers les archives.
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
