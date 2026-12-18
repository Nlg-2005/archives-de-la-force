// Page Personnages : recherche, filtres par affiliation, fiche complète.
const couleursAffiliations = {
    "Jedi": "#38bdf8", "Sith": "#ff2a1f", "Empire": "#e10600",
    "Rébellion": "#f97316", "République": "#b91c1c", "Séparatistes": "#2563eb",
    "Mandaloriens": "#9ca3af", "Chasseurs de primes": "#b45309", "Cartels": "#65a30d",
    "Résistance": "#f59e0b", "Premier Ordre": "#dc2626", "Nouvelle République": "#60a5fa",
    "Indépendants": "#c7ccd4"
};

const champRecherchePerso = document.getElementById("recherche-personnage");
const zoneFiltres = document.getElementById("filtres-affiliation");
const grillePerso = document.getElementById("grille-personnages");
const fiche = document.getElementById("fiche-personnage");
const compteurPerso = document.getElementById("compteur-personnages");
let affiliationChoisie = "Toutes";

const affiliations = ["Toutes", ...Object.keys(couleursAffiliations).filter(
    (a) => personnagesGalaxie.some((p) => p.affiliation === a))];

zoneFiltres.innerHTML = affiliations.map((a) => {
    const nombre = a === "Toutes" ? personnagesGalaxie.length
        : personnagesGalaxie.filter((p) => p.affiliation === a).length;
    return `<button type="button" class="bouton-faction" data-affiliation="${a}" aria-pressed="${a === "Toutes"}" style="--couleur-faction:${couleursAffiliations[a] || "#e10600"}">${a} (${nombre})</button>`;
}).join("");

function personnagesVisibles() {
    const recherche = nettoyerTexte(champRecherchePerso.value);
    return personnagesGalaxie.filter((p) =>
        (affiliationChoisie === "Toutes" || p.affiliation === affiliationChoisie)
        && (!recherche || nettoyerTexte(p.nom + " " + p.titre + " " + p.affiliation).includes(recherche)));
}

function afficherGrille() {
    const visibles = personnagesVisibles();
    compteurPerso.textContent = `${visibles.length} / ${personnagesGalaxie.length} personnages affichés`;
    grillePerso.innerHTML = visibles.map((p) => `
        <button type="button" class="carte-personnage" data-nom="${p.nom}" style="--couleur-faction:${couleursAffiliations[p.affiliation]}">
            <span class="etiquette-planete">${p.affiliation}</span>
            <strong>${p.nom}</strong>
            <span>${p.titre}</span>
        </button>`).join("") || "<p>Aucun personnage trouvé.</p>";
    grillePerso.querySelectorAll(".carte-personnage").forEach((carte) => {
        carte.addEventListener("click", () => afficherFiche(carte.dataset.nom));
    });
}

function afficherFiche(nom) {
    const p = personnagesGalaxie.find((x) => x.nom === nom);
    if (!p) return;
    fiche.style.setProperty("--couleur-faction", couleursAffiliations[p.affiliation]);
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
    const visibles = personnagesVisibles();
    const index = visibles.findIndex((x) => x.nom === nom);
    const precedent = visibles[(index - 1 + visibles.length) % visibles.length];
    const suivant = visibles[(index + 1) % visibles.length];
    document.getElementById("perso-precedent").addEventListener("click", () => afficherFiche(precedent.nom));
    document.getElementById("perso-suivant").addEventListener("click", () => afficherFiche(suivant.nom));
    fiche.scrollIntoView({ behavior: "smooth", block: "start" });
}

zoneFiltres.querySelectorAll(".bouton-faction").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        affiliationChoisie = bouton.dataset.affiliation;
        zoneFiltres.querySelectorAll(".bouton-faction").forEach((b) =>
            b.setAttribute("aria-pressed", String(b === bouton)));
        afficherGrille();
    });
});
champRecherchePerso.addEventListener("input", afficherGrille);
afficherGrille();
