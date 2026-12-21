/* ============================================================
   * VÉHICULES.JS — La page Véhicules.
   * Recherche par nom, filtres par catégorie (Spatial / Terrestre /
   * Maritime), grille de cartes cliquables et fiche complète.
   ============================================================ */
// Page Véhicules : recherche, filtres par catégorie, fiche complète.
// const = une boîte dont on ne remplace pas le contenu :
// ici la couleur associée à chaque catégorie de véhicule.
const couleursCategories = { "Spatial": "#38bdf8", "Terrestre": "#f97316", "Maritime": "#14b8a6" };
// On retrouve dans la page les zones dont on va se servir : le champ
// de recherche, les filtres, la grille, la fiche et le compteur.
// getElementById retrouve un élément par son identifiant unique.
const champRechercheVeh = document.getElementById("recherche-vehicule");
const zoneFiltresVeh = document.getElementById("filtres-categorie");
const grilleVeh = document.getElementById("grille-vehicules");
const ficheVeh = document.getElementById("fiche-vehicule");
// Le compteur « x / total affichés » au-dessus de la grille.
const compteurVeh = document.getElementById("compteur-vehicules");
// let = une boîte qu'on peut changer : la catégorie choisie changera
// à chaque clic sur un filtre. Au depart, "Toutes" (aucun filtre).
let categorieChoisie = "Toutes";
// La liste des catégories proposees dans les boutons de filtre.
const categories = ["Toutes", "Spatial", "Terrestre", "Maritime"];
// On fabrique les boutons de filtre et on les met dans la zone prévue.
// innerHTML = remplit le HTML d'un élément ; map = transforme chaque
// élément (chaque catégorie) en un bouton ; => = fonction courte.
zoneFiltresVeh.innerHTML = categories.map((c) => {
    // On compte combien de véhicules sont dans cette catégorie.
    // filter = garde seulement ceux qui correspondent à la condition.
    // Le ? : veut dire "si Toutes, alors le total, sinon le compte filtré".
    const nombre = c === "Toutes" ? vehiculesGalaxie.length : vehiculesGalaxie.filter((v) => v.categorie === c).length;
    // return = renvoie le résultat : le bouton HTML de cette catégorie.
    // Les accents graves avec ${} : un texte avec des trous remplis
    // par les valeurs (nom de la catégorie, nombre, couleur).
    return `<button type="button" class="bouton-faction" data-categorie="${c}" aria-pressed="${c === "Toutes"}" style="--couleur-faction:${couleursCategories[c] || "#e10600"}">${c} (${nombre})</button>`;
}).join("");
// function = une recette réutilisable. Celle-ci renvoie la liste des
// véhicules à afficher selon le filtre et la recherche.
function vehiculesVisibles() {
    // Le texte tapé dans la recherche, nettoyé (sans accents, en minuscules)
    // pour comparer facilement.
    const recherche = nettoyerTexte(champRechercheVeh.value);
    // filter garde seulement ceux qui passent les deux conditions :
    // bonne catégorie ET (&&) nom/catégorie/affiliation qui contient
    // le texte cherché. return renvoie cette liste filtrée.
    return vehiculesGalaxie.filter((v) =>
        (categorieChoisie === "Toutes" || v.categorie === categorieChoisie)
        && (!recherche || nettoyerTexte(v.nom + " " + v.categorie + " " + v.affiliation).includes(recherche)));
}
// Recette qui dessine la grille de cartes à partir de la liste visible.
function afficherGrilleVeh() {
    // On récupère la liste filtrée grâce à la recette ci-dessus.
    const visibles = vehiculesVisibles();
    // textContent = le texte simple affiché dans un élément :
    // ici le compteur, par exemple "12 / 239 véhicules affichés".
    // Encore un texte avec des trous ${...}.
    compteurVeh.textContent = `${visibles.length} / ${vehiculesGalaxie.length} véhicules affichés`;
    // On remplit la grille : map transforme chaque véhicule visible
    // en une carte-bouton cliquable, join colle toutes les cartes.
    // Si la liste est vide, on affiche "Aucun véhicule trouvé".
    grilleVeh.innerHTML = visibles.map((v) => `
        <button type="button" class="carte-personnage" data-nom="${v.nom}" style="--couleur-faction:${couleursCategories[v.categorie]}">
            <span class="etiquette-planete">${v.categorie} · ${v.affiliation}</span>
            <strong>${v.nom}</strong>
            <span>${v.arme}</span>
        </button>`).join("") || "<p>Aucun véhicule trouvé.</p>";
    // querySelectorAll = retrouve TOUS les éléments HTML qui correspondent
    // (ici toutes les cartes). forEach = pour chaque élément de la liste,
    // on fait la même chose : ici brancher un clic sur chaque carte.
    grilleVeh.querySelectorAll(".carte-personnage").forEach((carte) => {
        // addEventListener = écoute un clic : au clic, on ouvre la fiche
        // du véhicule dont le nom est rangé dans la carte (dataset.nom).
        carte.addEventListener("click", () => afficherFicheVeh(carte.dataset.nom));
    });
}
// Recette qui affiche la fiche complète d'un véhicule, à partir de son nom.
function afficherFicheVeh(nom) {
    // find retrouve le premier véhicule dont le nom correspond.
    const v = vehiculesGalaxie.find((x) => x.nom === nom);
    // if = si : si on n'a rien trouvé, return sans valeur arrête la
    // recette tout de suite (on n'affiche rien).
    if (!v) return;
    // On donne à la fiche la couleur de la catégorie (variable CSS).
    ficheVeh.style.setProperty("--couleur-faction", couleursCategories[v.categorie]);
    // On remplit la fiche en HTML : catégorie, nom, citation si elle
    // existe, présentation, histoire, armement, boutons précédent/suivant.
    // Les ${...} sont les trous remplis par les données du véhicule.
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
    // On retrouve la position du véhicule dans la liste visible,
    // pour savoir qui sont le précédent et le suivant.
    // Le % fait boucler : après le dernier, on revient au premier.
    const visibles = vehiculesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    // On branche les clics des boutons précédent / suivant :
    // chacun rouvre la fiche du véhicule voisin.
    document.getElementById("veh-precedent").addEventListener("click", () => afficherFicheVeh(precedent.nom));
    document.getElementById("veh-suivant").addEventListener("click", () => afficherFicheVeh(suivant.nom));
    // On défile en douceur jusqu'à la fiche pour la montrer.
    ficheVeh.scrollIntoView({ behavior: "smooth", block: "start" });
}
// On branche les clics des boutons de filtre (pour chaque bouton).
zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic sur un filtre : on change la boîte let de la catégorie,
    // on marque ce bouton comme actif (aria-pressed), et on redessine
    // la grille avec le nouveau filtre.
    bouton.addEventListener("click", () => {
        categorieChoisie = bouton.dataset.categorie;
        // forEach : pour chaque bouton de filtre, aria-pressed vaut vrai
        // seulement pour le bouton cliqué, faux pour tous les autres.
        zoneFiltresVeh.querySelectorAll(".bouton-faction").forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrilleVeh();
    });
});
// addEventListener "input" = écoute chaque saisie dans la recherche :
// à chaque lettre tapée, la grille est redessinée.
champRechercheVeh.addEventListener("input", afficherGrilleVeh);
// Premier affichage de la grille dès l'ouverture de la page.
afficherGrilleVeh();
