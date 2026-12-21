/* ============================================================
   * PERSONNAGES.JS — La page Personnages.
   * Recherche par nom, filtres par affiliation (Jedi, Sith, Empire...),
   * grille de cartes cliquables et fiche complète du personnage choisi.
   ============================================================ */
// Page Personnages : recherche, filtres par affiliation, fiche complète.
// const = une boîte dont on ne remplace pas le contenu :
// ici la couleur associée à chaque affiliation.
const couleursAffiliations = {
    "Jedi": "#38bdf8", "Sith": "#ff2a1f", "Empire": "#e10600",
    "Rébellion": "#f97316", "République": "#b91c1c", "Séparatistes": "#2563eb",
    "Mandaloriens": "#9ca3af", "Chasseurs de primes": "#b45309", "Cartels": "#65a30d",
    "Résistance": "#f59e0b", "Premier Ordre": "#dc2626", "Nouvelle République": "#60a5fa",
    "Indépendants": "#c7ccd4"
};

// On retrouve dans la page les zones dont on va se servir : le champ
// de recherche, les filtres, la grille, la fiche et le compteur.
// getElementById retrouve un élément par son identifiant unique.
const champRecherchePerso = document.getElementById("recherche-personnage");
const zoneFiltres = document.getElementById("filtres-affiliation");
const grillePerso = document.getElementById("grille-personnages");
const fiche = document.getElementById("fiche-personnage");
// Le compteur « x / total affichés » au-dessus de la grille.
const compteurPerso = document.getElementById("compteur-personnages");
// let = une boîte qu'on peut changer : l'affiliation choisie changera
// à chaque clic sur un filtre. Au depart, "Toutes" (aucun filtre).
let affiliationChoisie = "Toutes";

// La liste des affiliations à proposer : "Toutes" plus celles qui ont
// au moins un personnage. filter = garde seulement celles qui... ;
// la flèche => est une fonction courte ; some = "au moins un correspond".
const affiliations = ["Toutes", ...Object.keys(couleursAffiliations).filter(
    (a) => personnagesGalaxie.some((p) => p.affiliation === a))];

// On fabrique les boutons de filtre et on les met dans la zone prévue.
// innerHTML = remplit le HTML d'un élément ; map = transforme chaque
// élément (chaque affiliation) en un bouton.
zoneFiltres.innerHTML = affiliations.map((a) => {
    // On compte combien de personnages sont dans cette affiliation.
    // Le ? : veut dire "si Toutes, alors le total, sinon le compte filtré".
    const nombre = a === "Toutes" ? personnagesGalaxie.length
        : personnagesGalaxie.filter((p) => p.affiliation === a).length;
    // return = renvoie le résultat : le bouton HTML de cette affiliation.
    // Les accents graves avec ${} : un texte avec des trous remplis
    // par les valeurs (nom de l'affiliation, nombre, couleur).
    return `<button type="button" class="bouton-faction" data-affiliation="${a}" aria-pressed="${a === "Toutes"}" style="--couleur-faction:${couleursAffiliations[a] || "#e10600"}">${a} (${nombre})</button>`;
}).join("");

// function = une recette réutilisable. Celle-ci renvoie la liste des
// personnages à afficher selon le filtre et la recherche.
function personnagesVisibles() {
    // Le texte tapé dans la recherche, nettoyé (sans accents, en minuscules)
    // pour comparer facilement.
    const recherche = nettoyerTexte(champRecherchePerso.value);
    // filter garde seulement ceux qui passent les deux conditions :
    // bonne affiliation ET (&&) nom/titre/affiliation qui contient
    // le texte cherché. return renvoie cette liste filtrée.
    return personnagesGalaxie.filter((p) =>
        (affiliationChoisie === "Toutes" || p.affiliation === affiliationChoisie)
        && (!recherche || nettoyerTexte(p.nom + " " + p.titre + " " + p.affiliation).includes(recherche)));
}

// Recette qui dessine la grille de cartes à partir de la liste visible.
function afficherGrille() {
    // On récupère la liste filtrée grâce à la recette ci-dessus.
    const visibles = personnagesVisibles();
    // textContent = le texte simple affiché dans un élément :
    // ici le compteur, par exemple "12 / 248 personnages affichés".
    // Encore un texte avec des trous ${...}.
    compteurPerso.textContent = `${visibles.length} / ${personnagesGalaxie.length} personnages affichés`;
    // On remplit la grille : map transforme chaque personnage visible
    // en une carte-bouton cliquable, join colle toutes les cartes.
    // Si la liste est vide, on affiche "Aucun personnage trouvé".
    grillePerso.innerHTML = visibles.map((p) => `
        <button type="button" class="carte-personnage" data-nom="${p.nom}" style="--couleur-faction:${couleursAffiliations[p.affiliation]}">
            <span class="etiquette-planete">${p.affiliation}</span>
            <strong>${p.nom}</strong>
            <span>${p.titre}</span>
        </button>`).join("") || "<p>Aucun personnage trouvé.</p>";
    // querySelectorAll = retrouve TOUS les éléments HTML qui correspondent
    // (ici toutes les cartes). forEach = pour chaque élément de la liste,
    // on fait la même chose : ici brancher un clic sur chaque carte.
    grillePerso.querySelectorAll(".carte-personnage").forEach((carte) => {
        // addEventListener = écoute un clic : au clic, on ouvre la fiche
        // du personnage dont le nom est rangé dans la carte (dataset.nom).
        carte.addEventListener("click", () => afficherFiche(carte.dataset.nom));
    });
}

// Recette qui affiche la fiche complète d'un personnage, à partir de son nom.
function afficherFiche(nom) {
    // find retrouve le premier personnage dont le nom correspond.
    const p = personnagesGalaxie.find((x) => x.nom === nom);
    // if = si : si on n'a rien trouvé, return sans valeur arrête la
    // recette tout de suite (on n'affiche rien).
    if (!p) return;
    // On donne à la fiche la couleur de l'affiliation (variable CSS).
    fiche.style.setProperty("--couleur-faction", couleursAffiliations[p.affiliation]);
    // On remplit la fiche en HTML : affiliation, nom, titre, citation
    // si elle existe, présentation, histoire, arme, boutons précédent/suivant.
    // Les ${...} sont les trous remplis par les données du personnage.
    fiche.innerHTML = `
        <div class="cadre-image-faction fiche-hologramme">
            <p class="etiquette-planete">${p.affiliation}</p>
            <h2 class="titre-faction">${p.nom}</h2>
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
    // On retrouve la position du personnage dans la liste visible,
    // pour savoir qui sont le précédent et le suivant.
    // Le % fait boucler : après le dernier, on revient au premier.
    const visibles = personnagesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    // On branche les clics des boutons précédent / suivant :
    // chacun rouvre la fiche du personnage voisin.
    document.getElementById("perso-precedent").addEventListener("click", () => afficherFiche(precedent.nom));
    document.getElementById("perso-suivant").addEventListener("click", () => afficherFiche(suivant.nom));
    // On défile en douceur jusqu'à la fiche pour la montrer.
    fiche.scrollIntoView({ behavior: "smooth", block: "start" });
}

// On branche les clics des boutons de filtre (pour chaque bouton).
zoneFiltres.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic sur un filtre : on change la boîte let de l'affiliation,
    // on marque ce bouton comme actif (aria-pressed), et on redessine
    // la grille avec le nouveau filtre.
    bouton.addEventListener("click", () => {
        affiliationChoisie = bouton.dataset.affiliation;
        // forEach : pour chaque bouton de filtre, aria-pressed vaut vrai
        // seulement pour le bouton cliqué, faux pour tous les autres.
        zoneFiltres.querySelectorAll(".bouton-faction").forEach((b) =>
            b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrille();
    });
});
// addEventListener "input" = écoute chaque saisie dans la recherche :
// à chaque lettre tapée, la grille est redessinée.
champRecherchePerso.addEventListener("input", afficherGrille);
// Premier affichage de la grille dès l'ouverture de la page.
afficherGrille();
