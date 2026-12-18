// Page Espèces et créatures : recherche, filtres par catégorie, fiche complète.
const couleursCategories = { "Espèce": "#38bdf8", "Créature": "#65a30d" };
const champRechercheEsp = document.getElementById("recherche-espece");
const zoneFiltresEsp = document.getElementById("filtres-categorie");
const grilleEsp = document.getElementById("grille-especes");
const ficheEsp = document.getElementById("fiche-espece");
const compteurEsp = document.getElementById("compteur-especes");
let categorieChoisie = "Toutes";
const categories = ["Toutes", "Espèce", "Créature"];
zoneFiltresEsp.innerHTML = categories.map((c) => {
    const nombre = c === "Toutes" ? especesGalaxie.length : especesGalaxie.filter((v) => v.categorie === c).length;
    return `<button type="button" class="bouton-faction" data-categorie="${c}" aria-pressed="${c === "Toutes"}" style="--couleur-faction:${couleursCategories[c] || "#e10600"}">${c} (${nombre})</button>`;
}).join("");
function especesVisibles() {
    const recherche = nettoyerTexte(champRechercheEsp.value);
    return especesGalaxie.filter((v) =>
        (categorieChoisie === "Toutes" || v.categorie === categorieChoisie)
        && (!recherche || nettoyerTexte(v.nom + " " + v.categorie + " " + v.affiliation).includes(recherche)));
}
function afficherGrilleEsp() {
    const visibles = especesVisibles();
    compteurEsp.textContent = `${visibles.length} / ${especesGalaxie.length} espèces et créatures affichés`;
    grilleEsp.innerHTML = visibles.map((v) => `
        <button type="button" class="carte-personnage" data-nom="${v.nom}" style="--couleur-faction:${couleursCategories[v.categorie]}">
            <span class="etiquette-planete">${v.categorie} · ${v.affiliation}</span>
            <strong>${v.nom}</strong>
            <span>${v.arme}</span>
        </button>`).join("") || "<p>Aucun espèce ou créature trouvé.</p>";
    grilleEsp.querySelectorAll(".carte-personnage").forEach((carte) => {
        carte.addEventListener("click", () => afficherFicheEsp(carte.dataset.nom));
    });
}
function afficherFicheEsp(nom) {
    const v = especesGalaxie.find((x) => x.nom === nom);
    if (!v) return;
    ficheEsp.style.setProperty("--couleur-faction", couleursCategories[v.categorie]);
    ficheEsp.innerHTML = `
        <div class="cadre-image-faction fiche-hologramme">
            <p class="etiquette-planete">${v.categorie} · ${v.affiliation}</p>
            <h2 class="titre-faction">${v.nom}</h2>
            ${v.citation ? `<blockquote class="citation-personnage">« ${v.citation} »</blockquote>` : ""}
            <section class="section-planete"><h2>Présentation</h2><p>${v.presentation}</p></section>
            <section class="section-planete"><h2>Histoire</h2><p>${v.histoire}</p></section>
            <section class="section-planete"><h2>Planète, traits et capacités</h2><p>${v.arme}</p></section>
            <div class="nav-fiche">
                <button type="button" class="bouton-faction" id="esp-precedent">← Précédent</button>
                <button type="button" class="bouton-faction" id="esp-suivant">Suivant →</button>
            </div>
            <span class="particules"></span>
        </div>`;
    const visibles = especesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    document.getElementById("esp-precedent").addEventListener("click", () => afficherFicheEsp(precedent.nom));
    document.getElementById("esp-suivant").addEventListener("click", () => afficherFicheEsp(suivant.nom));
    ficheEsp.scrollIntoView({ behavior: "smooth", block: "start" });
}
zoneFiltresEsp.querySelectorAll(".bouton-faction").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        categorieChoisie = bouton.dataset.categorie;
        zoneFiltresEsp.querySelectorAll(".bouton-faction").forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrilleEsp();
    });
});
champRechercheEsp.addEventListener("input", afficherGrilleEsp);
afficherGrilleEsp();
