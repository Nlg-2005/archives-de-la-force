// ESPÈCES.JS — Page Espèces : recherche, filtres par catégorie, grille et fiche complète.
// Mots-clés : const/let = boîte fixe/changeante · function = recette · querySelectorAll = retrouve tous · addEventListener = écoute un événement.
// Couleur associée à chaque catégorie.
const couleursCategories = { "Espèce": "#38bdf8", "Créature": "#65a30d" };
// Zones de la page : recherche, filtres, grille, fiche (par identifiant).
const champRechercheEsp = document.getElementById("recherche-espece");
const zoneFiltresEsp = document.getElementById("filtres-categorie");
const grilleEsp = document.getElementById("grille-especes");
const ficheEsp = document.getElementById("fiche-espece");
// Compteur « x / total affichés » au-dessus de la grille.
const compteurEsp = document.getElementById("compteur-especes");
// Catégorie choisie : changera à chaque clic sur un filtre.
let categorieChoisie = "Toutes";
// Catégories proposées dans les boutons de filtre.
const categories = ["Toutes", "Espèce", "Créature"];
// Fabrique les boutons de filtre (un bouton par catégorie).
zoneFiltresEsp.innerHTML = categories.map((c) => {
    // Nombre d'éléments de la catégorie (? : = si Toutes, total, sinon compte filtré).
    const nombre = c === "Toutes" ? especesGalaxie.length : especesGalaxie.filter((v) => v.categorie === c).length;
    // Renvoie le bouton HTML de cette catégorie.
    return `<button type="button" class="bouton-faction" data-categorie="${c}" aria-pressed="${c === "Toutes"}" style="--couleur-faction:${couleursCategories[c] || "#e10600"}">${c} (${nombre})</button>`;
}).join("");
// Renvoie la liste à afficher selon filtre et recherche.
function especesVisibles() {
    // Texte cherché, nettoyé (sans accents, minuscules) pour comparer.
    const recherche = nettoyerTexte(champRechercheEsp.value);
    // Garde ceux qui passent les deux conditions : catégorie ET recherche.
    return especesGalaxie.filter((v) =>
        (categorieChoisie === "Toutes" || v.categorie === categorieChoisie)
        && (!recherche || nettoyerTexte(v.nom + " " + v.categorie + " " + v.affiliation).includes(recherche)));
}
// Dessine la grille de cartes à partir de la liste visible.
function afficherGrilleEsp() {
    // Liste filtrée à afficher.
    const visibles = especesVisibles();
    // Met à jour le compteur d'éléments affichés.
    compteurEsp.textContent = `${visibles.length} / ${especesGalaxie.length} espèces et créatures affichés`;
    // Remplit la grille : une carte cliquable par élément, ou message si vide.
    grilleEsp.innerHTML = visibles.map((v) => `
        <button type="button" class="carte-personnage" data-nom="${v.nom}" style="--couleur-faction:${couleursCategories[v.categorie]}">
            <span class="etiquette-planete">${v.categorie} · ${v.affiliation}</span>
            <strong>${v.nom}</strong>
            <span>${v.arme}</span>
        </button>`).join("") || "<p>Aucun espèce ou créature trouvé.</p>";
    // Pour chaque carte de la grille…
    grilleEsp.querySelectorAll(".carte-personnage").forEach((carte) => {
        // …brancher un clic qui ouvre sa fiche (dataset.nom = nom rangé dans la carte).
        carte.addEventListener("click", () => afficherFicheEsp(carte.dataset.nom));
    });
}
// Affiche la fiche complète d'un élément, à partir de son nom.
function afficherFicheEsp(nom) {
    // Retrouve l'élément de ce nom.
    const v = especesGalaxie.find((x) => x.nom === nom);
    // Si introuvable, on arrête la recette sans rien afficher.
    if (!v) return;
    // Donne à la fiche la couleur de la catégorie.
    ficheEsp.style.setProperty("--couleur-faction", couleursCategories[v.categorie]);
    // Remplit la fiche : nom, citation, présentation, histoire, traits, navigation.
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
    // Position dans la liste visible, pour précédent/suivant.
    const visibles = especesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    // Précédent et suivant (% fait boucler : après le dernier, le premier).
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    // Branche les clics précédent / suivant.
    document.getElementById("esp-precedent").addEventListener("click", () => afficherFicheEsp(precedent.nom));
    document.getElementById("esp-suivant").addEventListener("click", () => afficherFicheEsp(suivant.nom));
    // Défile en douceur jusqu'à la fiche.
    ficheEsp.scrollIntoView({ behavior: "smooth", block: "start" });
}
// Branche les clics des boutons de filtre.
zoneFiltresEsp.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic sur un filtre…
    bouton.addEventListener("click", () => {
        // …on change la catégorie choisie,
        categorieChoisie = bouton.dataset.categorie;
        // …on marque ce bouton comme actif, puis on redessine la grille.
        zoneFiltresEsp.querySelectorAll(".bouton-faction").forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrilleEsp();
    });
});
// À chaque lettre tapée dans la recherche, grille redessinée.
champRechercheEsp.addEventListener("input", afficherGrilleEsp);
// Premier affichage dès l'ouverture de la page.
afficherGrilleEsp();
