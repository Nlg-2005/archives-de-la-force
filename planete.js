// Page de présentation d'une planète : planete.html?nom=Tatooine
const parametres = new URLSearchParams(window.location.search);
const nomPlanete = parametres.get("nom");
const planete = planetesGalaxie.find((p) => p.nom === nomPlanete);
const zone = document.getElementById("presentation-planete");

if (!planete) {
    zone.innerHTML = `
        <h1>Planète introuvable</h1>
        <p>Cette planète n'est pas dans les archives. Retourne à la carte galactique pour en choisir une.</p>`;
} else {
    const details = detailsPlanetes[planete.nom] || {};
    document.title = planete.nom + " — Archives de la Force";
    const liens = planete.archives.map((id) => {
        const archive = archivesSW.find((a) => a.id === id);
        return archive ? `<li><a href="fiche.html?id=${archive.id}">${archive.titre}</a> <span>(${nomsEpoques[epoquesArchives[id]]})</span></li>` : "";
    }).join("");
    const section = (titre, texte) => texte ? `
        <section class="section-planete">
            <h2>${titre}</h2>
            <p>${texte}</p>
        </section>` : "";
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
