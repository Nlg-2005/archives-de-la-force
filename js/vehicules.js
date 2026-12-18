// Page Véhicules : recherche, filtres par catégorie, fiche complète.
const couleursCategories = { "Spatial": "#38bdf8", "Terrestre": "#f97316", "Maritime": "#14b8a6" };
const champRechercheVeh = document.getElementById("recherche-vehicule");
const zoneFiltresVeh = document.getElementById("filtres-categorie");
const grilleVeh = document.getElementById("grille-vehicules");
const ficheVeh = document.getElementById("fiche-vehicule");
const compteurVeh = document.getElementById("compteur-vehicules");
let categorieChoisie = "Toutes";
const categories = ["Toutes", "Spatial", "Terrestre", "Maritime"];
zoneFiltresVeh.innerHTML = categories.map((c) => {
    const nombre = c === "Toutes" ? vehiculesGalaxie.length : vehiculesGalaxie.filter((v) => v.categorie === c).length;
    return `<button type="button" class="bouton-faction" data-categorie="${c}" aria-pressed="${c === "Toutes"}" style="--couleur-faction:${couleursCategories[c] || "#e10600"}">${c} (${nombre})</button>`;
}).join("");
function vehiculesVisibles() {
    const recherche = nettoyerTexte(champRechercheVeh.value);
    return vehiculesGalaxie.filter((v) =>
        (categorieChoisie === "Toutes" || v.categorie === categorieChoisie)
        && (!recherche || nettoyerTexte(v.nom + " " + v.categorie + " " + v.affiliation).includes(recherche)));
}
function afficherGrilleVeh() {
    const visibles = vehiculesVisibles();
    compteurVeh.textContent = `${visibles.length} / ${vehiculesGalaxie.length} véhicules affichés`;
    grilleVeh.innerHTML = visibles.map((v) => `
        <button type="button" class="carte-personnage" data-nom="${v.nom}" style="--couleur-faction:${couleursCategories[v.categorie]}">
            <span class="etiquette-planete">${v.categorie} · ${v.affiliation}</span>
            <strong>${v.nom}</strong>
            <span>${v.arme}</span>
        </button>`).join("") || "<p>Aucun véhicule trouvé.</p>";
    grilleVeh.querySelectorAll(".carte-personnage").forEach((carte) => {
        carte.addEventListener("click", () => afficherFicheVeh(carte.dataset.nom));
    });
}
function afficherFicheVeh(nom) {
    const v = vehiculesGalaxie.find((x) => x.nom === nom);
    if (!v) return;
    ficheVeh.style.setProperty("--couleur-faction", couleursCategories[v.categorie]);
    ficheVeh.innerHTML = `
        <div class="cadre-image-faction fiche-hologramme">
            <p class="etiquette-planete">${v.categorie} · ${v.affiliation}</p>
            <h2 class="titre-faction">${v.nom}</h2>
            ${v.citation ? `<blockquote class="citation-personnage">« ${v.citation} »</blockquote>` : ""}
            <section class="section-planete"><h2>Présentation</h2><p>${v.presentation}</p></section>
            <section class="section-planete"><h2>Histoire</h2><p>${v.histoire}</p></section>
            <section class="section-planete"><h2>Armement et capacités</h2><p>${v.arme}</p></section>
            <div class="nav-fiche">
                <button type="button" class="bouton-faction" id="veh-precedent">← Précédent</button>
                <button type="button" class="bouton-faction" id="veh-suivant">Suivant →</button>
            </div>
            <span class="particules"></span>
        </div>`;
    const visibles = vehiculesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    document.getElementById("veh-precedent").addEventListener("click", () => afficherFicheVeh(precedent.nom));
    document.getElementById("veh-suivant").addEventListener("click", () => afficherFicheVeh(suivant.nom));
    ficheVeh.scrollIntoView({ behavior: "smooth", block: "start" });
}
zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        categorieChoisie = bouton.dataset.categorie;
        zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrilleVeh();
    });
});
champRechercheVeh.addEventListener("input", afficherGrilleVeh);
afficherGrilleVeh();
