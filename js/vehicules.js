// VÉHICULES.JS — Page Véhicules : recherche, filtres par catégorie, grille et fiche complète.
// Mots-clés : const/let = boîte fixe/changeante · function = recette · querySelectorAll = retrouve tous · addEventListener = écoute un événement.
// Couleur associée à chaque catégorie.
const couleursCategories = { "Spatial": "#38bdf8", "Terrestre": "#f97316", "Maritime": "#14b8a6" };
// Zones de la page : recherche, filtres, grille, fiche (par identifiant).
const champRechercheVeh = document.getElementById("recherche-vehicule");
const zoneFiltresVeh = document.getElementById("filtres-categorie");
const grilleVeh = document.getElementById("grille-vehicules");
const ficheVeh = document.getElementById("fiche-vehicule");
// Compteur « x / total affichés » au-dessus de la grille.
const compteurVeh = document.getElementById("compteur-vehicules");
// Catégorie choisie : changera à chaque clic sur un filtre.
let categorieChoisie = "Toutes";
// Catégories proposées dans les boutons de filtre.
const categories = ["Toutes", "Spatial", "Terrestre", "Maritime"];
// Fabrique les boutons de filtre (un bouton par catégorie).
zoneFiltresVeh.innerHTML = categories.map((c) => {
    // Nombre de véhicules de la catégorie (? : = si Toutes, total, sinon compte filtré).
    const nombre = c === "Toutes" ? vehiculesGalaxie.length : vehiculesGalaxie.filter((v) => v.categorie === c).length;
    // Renvoie le bouton HTML de cette catégorie.
    return `<button type="button" class="bouton-faction" data-categorie="${c}" aria-pressed="${c === "Toutes"}" style="--couleur-faction:${couleursCategories[c] || "#e10600"}">${c} (${nombre})</button>`;
}).join("");
// Renvoie la liste à afficher selon filtre et recherche.
function vehiculesVisibles() {
    // Texte cherché, nettoyé (sans accents, minuscules) pour comparer.
    const recherche = nettoyerTexte(champRechercheVeh.value);
    // Garde ceux qui passent les deux conditions : catégorie ET recherche.
    return vehiculesGalaxie.filter((v) =>
        (categorieChoisie === "Toutes" || v.categorie === categorieChoisie)
        && (!recherche || nettoyerTexte(v.nom + " " + v.categorie + " " + v.affiliation).includes(recherche)));
}
// Dessine la grille de cartes à partir de la liste visible.
function afficherGrilleVeh() {
    // Liste filtrée à afficher.
    const visibles = vehiculesVisibles();
    // Met à jour le compteur de véhicules affichés.
    compteurVeh.textContent = `${visibles.length} / ${vehiculesGalaxie.length} véhicules affichés`;
    // Remplit la grille : une carte cliquable par véhicule, ou message si vide.
    grilleVeh.innerHTML = visibles.map((v) => `
        <button type="button" class="carte-personnage" data-nom="${v.nom}" style="--couleur-faction:${couleursCategories[v.categorie]}">
            <span class="etiquette-planete">${v.categorie} · ${v.affiliation}</span>
            <strong>${v.nom}</strong>
            <span>${v.arme}</span>
        </button>`).join("") || "<p>Aucun véhicule trouvé.</p>";
    // Pour chaque carte de la grille…
    grilleVeh.querySelectorAll(".carte-personnage").forEach((carte) => {
        // …brancher un clic qui ouvre sa fiche (dataset.nom = nom rangé dans la carte).
        carte.addEventListener("click", () => afficherFicheVeh(carte.dataset.nom));
    });
}
// Affiche la fiche complète d'un véhicule, à partir de son nom.
function afficherFicheVeh(nom) {
    // Retrouve le véhicule de ce nom.
    const v = vehiculesGalaxie.find((x) => x.nom === nom);
    // Si introuvable, on arrête la recette sans rien afficher.
    if (!v) return;
    // Donne à la fiche la couleur de la catégorie.
    ficheVeh.style.setProperty("--couleur-faction", couleursCategories[v.categorie]);
    // Remplit la fiche : nom, citation, présentation, histoire, armement, navigation.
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
    // Position dans la liste visible, pour précédent/suivant.
    const visibles = vehiculesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    // Précédent et suivant (% fait boucler : après le dernier, le premier).
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    // Branche les clics précédent / suivant.
    document.getElementById("veh-precedent").addEventListener("click", () => afficherFicheVeh(precedent.nom));
    document.getElementById("veh-suivant").addEventListener("click", () => afficherFicheVeh(suivant.nom));
    // Défile en douceur jusqu'à la fiche.
    ficheVeh.scrollIntoView({ behavior: "smooth", block: "start" });
}
// Branche les clics des boutons de filtre.
zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic sur un filtre…
    bouton.addEventListener("click", () => {
        // …on change la catégorie choisie,
        categorieChoisie = bouton.dataset.categorie;
        // …on marque ce bouton comme actif, puis on redessine la grille.
        zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrilleVeh();
    });
});
// À chaque lettre tapée dans la recherche, grille redessinée.
champRechercheVeh.addEventListener("input", afficherGrilleVeh);
// Premier affichage dès l'ouverture de la page.
afficherGrilleVeh();
