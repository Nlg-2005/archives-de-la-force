// PERSONNAGES.JS — Page Personnages : recherche, filtres par affiliation, grille et fiche complète.
// Mots-clés : const/let = boîte fixe/changeante · function = recette · querySelectorAll = retrouve tous · addEventListener = écoute un événement.
// Couleur associée à chaque affiliation.
const couleursAffiliations = {
    "Jedi": "#38bdf8", "Sith": "#ff2a1f", "Empire": "#e10600",
    "Rébellion": "#f97316", "République": "#b91c1c", "Séparatistes": "#2563eb",
    "Mandaloriens": "#9ca3af", "Chasseurs de primes": "#b45309", "Cartels": "#65a30d",
    "Résistance": "#f59e0b", "Premier Ordre": "#dc2626", "Nouvelle République": "#60a5fa",
    "Indépendants": "#c7ccd4"
};

// Zones de la page : recherche, filtres, grille, fiche (par identifiant).
const champRecherchePerso = document.getElementById("recherche-personnage");
const zoneFiltres = document.getElementById("filtres-affiliation");
const grillePerso = document.getElementById("grille-personnages");
const fiche = document.getElementById("fiche-personnage");
// Compteur « x / total affichés » au-dessus de la grille.
const compteurPerso = document.getElementById("compteur-personnages");
// Affiliation choisie : changera à chaque clic sur un filtre.
let affiliationChoisie = "Toutes";

// Affiliations proposées : « Toutes » + celles ayant au moins un personnage.
const affiliations = ["Toutes", ...Object.keys(couleursAffiliations).filter(
    (a) => personnagesGalaxie.some((p) => p.affiliation === a))];

// Fabrique les boutons de filtre (un bouton par affiliation).
zoneFiltres.innerHTML = affiliations.map((a) => {
    // Nombre de personnages de l'affiliation (? : = si Toutes, total, sinon compte filtré).
    const nombre = a === "Toutes" ? personnagesGalaxie.length
        : personnagesGalaxie.filter((p) => p.affiliation === a).length;
    // Renvoie le bouton HTML de cette affiliation.
    return `<button type="button" class="bouton-faction" data-affiliation="${a}" aria-pressed="${a === "Toutes"}" style="--couleur-faction:${couleursAffiliations[a] || "#e10600"}">${a} (${nombre})</button>`;
}).join("");

// Renvoie la liste à afficher selon filtre et recherche.
function personnagesVisibles() {
    // Texte cherché, nettoyé (sans accents, minuscules) pour comparer.
    const recherche = nettoyerTexte(champRecherchePerso.value);
    // Garde ceux qui passent les deux conditions : affiliation ET recherche.
    return personnagesGalaxie.filter((p) =>
        (affiliationChoisie === "Toutes" || p.affiliation === affiliationChoisie)
        && (!recherche || nettoyerTexte(p.nom + " " + (p.acteur || "") + " " + p.titre + " " + p.affiliation).includes(recherche)));
}

// Dessine la grille : nom + acteur entre parenthèses si connu.
function afficherGrille() {
    // Liste filtrée à afficher.
    const visibles = personnagesVisibles();
    // Met à jour le compteur de personnages affichés.
    compteurPerso.textContent = `${visibles.length} / ${personnagesGalaxie.length} personnages affichés`;
    // Remplit la grille : une carte cliquable par personnage, ou message si vide.
    grillePerso.innerHTML = visibles.map((p) => `
        <button type="button" class="carte-personnage" data-nom="${p.nom}" style="--couleur-faction:${couleursAffiliations[p.affiliation]}">
            <span class="etiquette-planete">${p.affiliation}</span>
            <strong>${p.nom}${p.acteur ? ` <span class="acteur-personnage">(${p.acteur})</span>` : ""}</strong>
            <span>${p.titre}</span>
        </button>`).join("") || "<p>Aucun personnage trouvé.</p>";
    // Pour chaque carte de la grille…
    grillePerso.querySelectorAll(".carte-personnage").forEach((carte) => {
        // …brancher un clic qui ouvre sa fiche (dataset.nom = nom rangé dans la carte).
        carte.addEventListener("click", () => afficherFiche(carte.dataset.nom));
    });
}

// Affiche la fiche complète d'un personnage, à partir de son nom.
function afficherFiche(nom) {
    // Retrouve le personnage de ce nom.
    const p = personnagesGalaxie.find((x) => x.nom === nom);
    // Si introuvable, on arrête la recette sans rien afficher.
    if (!p) return;
    // Donne à la fiche la couleur de l'affiliation.
    fiche.style.setProperty("--couleur-faction", couleursAffiliations[p.affiliation]);
    // Remplit la fiche : nom, titre, citation, présentation, histoire, arme, navigation.
    fiche.innerHTML = `
        <div class="cadre-image-faction fiche-hologramme">
            <p class="etiquette-planete">${p.affiliation}</p>
            <h2 class="titre-faction">${p.nom}${p.acteur ? ` <span class="acteur-personnage acteur-fiche">(${p.acteur})</span>` : ""}</h2>
            <p class="accroche-planete">${p.titre}</p>
            ${p.citation ? `<blockquote class="citation-personnage">« ${p.citation} »</blockquote>` : ""}
            <section class="section-planete"><h2>Présentation</h2><p>${p.presentation}</p></section>
            <section class="section-planete"><h2>Histoire</h2><p>${p.histoire}</p></section>
            <section class="section-planete"><h2>Arme et style</h2><p>${p.arme}</p></section>
            <div class="nav-fiche">
                <button type="button" class="bouton-faction" id="perso-precedent">← Précédent</button>
                <button type="button" class="bouton-faction" id="perso-suivant">Suivant →</button>
            </div>
            <span class="particules"></span>
        </div>`;
    // Position dans la liste visible, pour précédent/suivant.
    const visibles = personnagesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    // Précédent et suivant (% fait boucler : après le dernier, le premier).
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    // Branche les clics précédent / suivant.
    document.getElementById("perso-precedent").addEventListener("click", () => afficherFiche(precedent.nom));
    document.getElementById("perso-suivant").addEventListener("click", () => afficherFiche(suivant.nom));
    // Défile en douceur jusqu'à la fiche.
    fiche.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Branche les clics des boutons de filtre.
zoneFiltres.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic sur un filtre…
    bouton.addEventListener("click", () => {
        // …on change l'affiliation choisie,
        affiliationChoisie = bouton.dataset.affiliation;
        // …on marque ce bouton comme actif, puis on redessine la grille.
        zoneFiltres.querySelectorAll(".bouton-faction").forEach((b) =>
            b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrille();
    });
});
// À chaque lettre tapée dans la recherche, grille redessinée.
champRecherchePerso.addEventListener("input", afficherGrille);
// Premier affichage dès l'ouverture de la page.
afficherGrille();
