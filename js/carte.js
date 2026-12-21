// ==================================================
// GUIDE DE LECTURE — carte.js (carte galactique)
// Ce fichier dessine la carte des planètes et gère recherche, filtres,
// zoom, déplacement au doigt/souris et petits événements animés.
// Il réutilise des données/fonctions d'autres fichiers : planetesGalaxie,
// archivesSW, epoquesArchives, nomsEpoques et nettoyerTexte.
// SVG = dessin vectoriel dans la page : cercles, lignes et textes placés
// avec des coordonnées x/y (ici une zone de 1000 x 1000), pas une image.
// ==================================================
// ==================================================
// CARTE GALACTIQUE
// Positions selon la grille galactique standard :
// colonnes A à U (ouest vers est), lignes 1 à 21 (nord vers sud).
// Coruscant est en L-9, Tatooine en R-16, Mandalore en O-7.
// ==================================================

// const crée une variable qu'on ne réassigne pas : ici le raccourci
// « planetes » désigne la liste venue de planetes-data.js.
// (On peut lire ses éléments ; const bloque seulement le remplacement.)
const planetes = planetesGalaxie;

// Chaque paire [départ, arrivée] devient une ligne sur la carte.
// On écrit les noms, le code retrouvera les coordonnées des planètes.
// Les grandes routes hyperspatiales, en noms de planètes.
const routesHyperspatiales = [
    ["Coruscant", "Mandalore"],
    ["Coruscant", "Kashyyyk"],
    ["Kashyyyk", "Yavin 4"],
    ["Coruscant", "Corellia"],
    ["Corellia", "Naboo"],
    ["Naboo", "Tatooine"],
    ["Coruscant", "Ghorman"],
    ["Ghorman", "Mustafar"],
    ["Coruscant", "Dantooine"],
    ["Mandalore", "Dathomir"],
    ["Tatooine", "Scarif"],
    ["Hoth", "Endor"]
];

// document.getElementById(...) va chercher dans le HTML l'élément
// qui porte cet id, pour pouvoir le remplir ou écouter ses clics.
// svg = la zone de dessin ; les autres = fiche, recherche, filtres, compteur.
const svg = document.getElementById("carte-galaxie");
const fichePlanete = document.getElementById("fiche-planete");
const champRecherchePlanete = document.getElementById("recherche-planete");
const filtreRegion = document.getElementById("filtre-region");
const filtreEpoqueCarte = document.getElementById("filtre-epoque-carte");
const compteurPlanetes = document.getElementById("compteur-planetes");

// function crée un bloc réutilisable : on l'appelle avec une valeur
// entre parenthèses, et return renvoie le résultat à l'appelant.
// Ici : "R-16" entre, [x, y] sort, prêt à placer un point SVG.
// Convertit une case de grille, par exemple "R-16", en coordonnées SVG.
function coordonneesGrille(grille) {
    const colonne = grille.charCodeAt(0) - 65; // A = 0, U = 20
    const ligne = parseInt(grille.slice(2), 10) - 1; // 1 = 0, 21 = 20
    return [62 + colonne * 43.8, 62 + ligne * 43.8];
}

// if = « si » : si la planète est hors carte (Peridea), on renvoie
// directement sa place dans l'encadré, sinon on calcule depuis sa grille.
// decalage sert à écarter légèrement des planètes trop proches.
function positionPlanete(planete) {
    if (planete.horsCarte) return [862, 112];
    const [x, y] = coordonneesGrille(planete.grille);
    const [dx, dy] = planete.decalage || [0, 0];
    return [x + dx, y + dy];
}

// Vrai seulement si recherche + région + époque correspondent toutes.
// => est une fonction fléchée, forme courte de function ; .some(...)
// répond vrai dès qu'au moins une archive de la planète a la bonne époque.
function planeteVisible(planete) {
    const recherche = nettoyerTexte(champRecherchePlanete.value);
    const bonneRecherche = !recherche || nettoyerTexte(planete.nom).includes(recherche);
    const bonneRegion = filtreRegion.value === "toutes" || planete.region === filtreRegion.value;
    const bonneEpoque = filtreEpoqueCarte.value === "toutes"
        || planete.archives.some((id) => epoquesArchives[id] === filtreEpoqueCarte.value);
    return bonneRecherche && bonneRegion && bonneEpoque;
}

// let crée une variable modifiable : « fond » grandit morceau par morceau.
// Les `...${valeur}...` (template literals) insèrent des valeurs dans du texte.
// Math regroupe les calculs : Math.PI, Math.cos/sin (positions), Math.hypot (distance).
// Le fond de la carte : grille, régions en anneaux, routes.
function fondCarte() {
    let fond = "";
    // La galaxie spirale en hologramme rouge : des centaines d'étoiles
    // placées le long de bras spiraux autour du Noyau.
    const [centreX, centreY] = coordonneesGrille("L-9");
    let graine = 42;
    const hasard = () => {
        graine = (graine * 1103515245 + 12345) % 2147483648;
        return graine / 2147483648;
    };
    fond += `<circle cx="${centreX}" cy="${centreY}" r="58" class="lueur-noyau"/>`;
    fond += `<circle cx="${centreX}" cy="${centreY}" r="20" class="coeur-galaxie"/>`;
    fond += `<g class="spirale-galaxie">`;
    for (let bras = 0; bras < 4; bras++) {
        for (let i = 0; i < 190; i++) {
            const t = hasard();
            const rayon = 35 + t * 452;
            const angle = bras * (Math.PI / 2) + t * 2.6 + (hasard() - 0.5) * 0.55;
            const x = centreX + Math.cos(angle) * rayon;
            const y = centreY + Math.sin(angle) * rayon * 0.92;
            if (x < 30 || x > 970 || y < 30 || y > 970) continue;
            const taille = 0.7 + hasard() * 1.9;
            const opacite = (0.16 + hasard() * 0.62) * (1 - t * 0.45);
            fond += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${taille.toFixed(1)}" class="etoile-hologramme" opacity="${opacite.toFixed(2)}"/>`;
        }
    }
    fond += `</g>`;
    // Anneaux de projection qui tournent lentement, comme un vrai hologramme.
    fond += `<g class="anneaux-projection"><circle cx="${centreX}" cy="${centreY}" r="438" class="anneau-projection"/><circle cx="${centreX}" cy="${centreY}" r="454" class="anneau-projection anneau-projection-2"/></g>`;
    // Anneaux des régions, centrés sur le Noyau (Coruscant, L-9).
    const [cx, cy] = coordonneesGrille("L-9");
    const anneaux = [70, 130, 195, 265, 340, 450];
    for (const rayon of anneaux) {
        fond += `<circle cx="${cx}" cy="${cy}" r="${rayon}" class="anneau-region"/>`;
    }
    const nomsRegions = [
        [cx - 150, cy + 96, "Noyau"], [cx - 300, cy - 132, "Colonies"],
        [cx - 330, cy + 150, "Bordure Intérieure"], [cx + 150, cy + 300, "Expansion"],
        [cx - 330, cy + 300, "Bordure Médiane"]
    ];
    for (const [x, y, nom] of nomsRegions) {
        fond += `<text x="${x}" y="${y}" class="nom-region">${nom}</text>`;
    }
    fond += `<text x="82" y="300" class="nom-region">Régions Inconnues</text>`;
    fond += `<text x="938" y="${cy + 392}" text-anchor="end" class="nom-region">Bordure Extérieure</text>`;
    // Grille A-U / 1-21.
    for (let i = 0; i <= 20; i++) {
        const p = 62 + i * 43.8;
        fond += `<line x1="${p}" y1="62" x2="${p}" y2="938" class="ligne-grille"/>`;
        fond += `<line x1="62" y1="${p}" x2="938" y2="${p}" class="ligne-grille"/>`;
        fond += `<text x="${p}" y="42" class="etiquette-grille">${String.fromCharCode(65 + i)}</text>`;
        fond += `<text x="34" y="${p + 4}" class="etiquette-grille">${i + 1}</text>`;
    }
    // Routes hyperspatiales.
    for (const [depart, arrivee] of routesHyperspatiales) {
        const a = planetes.find((p) => p.nom === depart);
        const b = planetes.find((p) => p.nom === arrivee);
        if (!a || !b) continue;
        const [x1, y1] = positionPlanete(a);
        const [x2, y2] = positionPlanete(b);
        fond += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="route-hyperspatiale"/>`;
        // Un vaisseau en vitesse lumière voyage sur chaque route, en permanence.
        const duree = 6 + Math.hypot(x2 - x1, y2 - y1) / 45;
        fond += `<g class="vaisseau-route"><circle r="3.2" class="vaisseau-point"/><line x1="-26" y1="0" x2="-4" y2="0" class="vaisseau-trainee"/><animateMotion dur="${duree.toFixed(1)}s" repeatCount="indefinite" rotate="auto" path="M ${x1} ${y1} L ${x2} ${y2}"/></g>`;
        fond += `<g class="vaisseau-route vaisseau-retour"><circle r="2.4" class="vaisseau-point"/><line x1="-18" y1="0" x2="-3" y2="0" class="vaisseau-trainee"/><animateMotion dur="${(duree * 1.4).toFixed(1)}s" begin="-${(duree / 2).toFixed(1)}s" repeatCount="indefinite" rotate="auto" path="M ${x2} ${y2} L ${x1} ${y1}"/></g>`;
    }
    // Encadré hors galaxie pour Peridea.
    fond += `<rect x="778" y="58" width="168" height="104" class="encadre-hors-carte"/>`;
    fond += `<text x="862" y="82" class="nom-region nom-region-centre">Hors galaxie</text>`;
    return fond;
}

// Nom de la planète sélectionnée (null = aucune pour l'instant).
// let car ce choix change quand on clique une autre planète.
let planeteChoisie = null;

// filter garde les planètes visibles ; map transforme chacune en morceau de SVG, join("") les colle.
// querySelectorAll retrouve tous les points, forEach passe sur chacun.
// addEventListener écoute clic/Entrée sur un point pour ouvrir la page de la planète.
function afficherCarte() {
    const visibles = planetes.filter(planeteVisible);
    compteurPlanetes.textContent = `${visibles.length} / ${planetes.length} planètes affichées`;
    const points = visibles.map((planete) => {
        const [x, y] = positionPlanete(planete);
        const choisie = planeteChoisie === planete.nom ? " planete-choisie" : "";
        const etiquettes = {
            "Coruscant": [12, -12, "start"], "Chandrila": [-12, 4, "end"],
            "Alderaan": [12, 16, "start"], "Kuat": [14, -10, "start"],
            "Tython": [-12, 16, "end"], "Dathomir": [-12, -10, "end"],
            "Mandalore": [0, 24, "middle"], "Akiva": [12, 10, "start"],
            "Tatooine": [-12, 16, "end"], "Géonosis": [12, -12, "start"],
            "Kamino": [12, 18, "start"], "Scarif": [12, -12, "start"],
            "Mustafar": [-12, -10, "end"], "Dagobah": [0, 24, "middle"],
            "Utapau": [12, -8, "start"], "Hoth": [-12, 16, "end"],
            "Bespin": [12, -12, "start"], "Mimban": [-12, 4, "end"],
            "Pasaana": [12, 4, "start"],
            "Kessel": [-12, -8, "end"],
            "Nal Hutta": [-12, -8, "end"], "Kamino": [-12, 20, "end"],
            "Nevarro": [12, 16, "start"], "Peridea": [0, 30, "middle"],
            "Cantonica": [0, -16, "middle"], "Korriban / Moraband": [0, 28, "middle"],
            "Felucia": [-12, 20, "end"], "Atollon": [12, -14, "start"],
            "Jabiim": [-12, 20, "end"], "Lothal": [0, -16, "middle"],
            "Ilum / Base Starkiller": [0, 30, "middle"], "Ord Mantell": [0, 28, "middle"],
            "Dantooine": [-12, -12, "end"], "Bogano": [12, -14, "start"],
            "Yavin 4": [-12, 22, "end"], "Korriban / Moraband": [14, -14, "start"],
            "Exegol": [0, -18, "middle"], "Hosnian Prime": [0, -18, "middle"],
            "Mimban": [0, 30, "middle"], "Scarif": [-12, -14, "end"],
            "Géonosis": [14, 6, "start"], "Kamino": [14, 22, "start"],
            "Tatooine": [-12, 22, "end"]
        };
        const [ex, ey, ancre] = etiquettes[planete.nom] || [10, -8, "start"];
        return `
            <g class="point-planete${choisie}" data-planete="${planete.nom}" tabindex="0" role="button" aria-label="${planete.nom}, ${planete.region}, grille ${planete.grille}">
                <circle cx="${x}" cy="${y}" r="13" class="halo-planete"/>
                <circle cx="${x}" cy="${y}" r="5" class="coeur-planete"/>
                <text x="${x + ex}" y="${y + ey}" text-anchor="${ancre}" class="nom-planete">${planete.nom}</text>
            </g>`;
    }).join("");
    svg.innerHTML = fondCarte() + points + `<g id="evenements-carte"></g>`;
    svg.querySelectorAll(".point-planete").forEach((point) => {
        const choisir = () => {
            window.location.href = "planete.html?nom=" + encodeURIComponent(point.dataset.planete);
        };
        point.addEventListener("click", choisir);
        point.addEventListener("keydown", (evenement) => {
            if (evenement.key === "Enter" || evenement.key === " ") {
                evenement.preventDefault();
                choisir();
            }
        });
    });
}

// Remplit la fiche sous la carte : infos de la planète + liens vers ses archives.
// map fabrique un <li> par archive ; defiler=false évite de faire défiler au chargement.
function choisirPlanete(nom, defiler = true) {
    const planete = planetes.find((p) => p.nom === nom);
    if (!planete) return;
    planeteChoisie = nom;
    const liens = planete.archives.map((id) => {
        const archive = archivesSW.find((a) => a.id === id);
        return archive ? `<li><a href="fiche.html?id=${archive.id}">${archive.titre}</a> <span>(${nomsEpoques[epoquesArchives[id]]})</span></li>` : "";
    }).join("");
    fichePlanete.innerHTML = `
        <h3>${planete.nom}</h3>
        <p class="fiche-planete-meta"><strong>Région :</strong> ${planete.region}<br>
        <strong>Grille galactique :</strong> ${planete.grille}</p>
        <p>${planete.description}</p>
        <h4>Dans tes archives</h4>
        <ul class="liens-archives">${liens}</ul>`;
    if (defiler) {
        fichePlanete.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    afficherCarte();
}

// Dès qu'on tape ou change un filtre, on redessine la carte.
// "input" = à chaque lettre tapée ; "change" = quand le menu change.
champRecherchePlanete.addEventListener("input", afficherCarte);
filtreRegion.addEventListener("change", afficherCarte);
filtreEpoqueCarte.addEventListener("change", afficherCarte);

// Zoom et déplacement : on change la fenêtre visible du SVG.
// vue = fenêtre visible du SVG (coin x/y + taille) ; let car elle change au zoom.
let vue = { x: 0, y: 0, taille: 1000 };
// Applique la fenêtre au SVG via viewBox : plus taille est petite, plus on est zoomé.
function appliquerVue() {
    svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.taille} ${vue.taille}`);
}
// Multiplie la taille par facteur (<1 zoome, >1 dézoome), bornée entre 180 et 1000.
// Math.min/Math.max servent de limites : jamais trop zoomé ni hors carte.
function zoomer(facteur) {
    const nouvelle = Math.min(1000, Math.max(180, vue.taille * facteur));
    const centreX = vue.x + vue.taille / 2;
    const centreY = vue.y + vue.taille / 2;
    vue.taille = nouvelle;
    vue.x = Math.min(1000 - nouvelle, Math.max(0, centreX - nouvelle / 2));
    vue.y = Math.min(1000 - nouvelle, Math.max(0, centreY - nouvelle / 2));
    appliquerVue();
}
// Boutons + / − / retour à la vue entière, branchés sur zoomer().
document.getElementById("zoom-plus").addEventListener("click", () => zoomer(0.7));
document.getElementById("zoom-moins").addEventListener("click", () => zoomer(1.4));
document.getElementById("zoom-reset").addEventListener("click", () => {
    vue = { x: 0, y: 0, taille: 1000 };
    appliquerVue();
});
// Molette : preventDefault empêche la page de défiler pendant le zoom.
// deltaY < 0 = molette vers le haut = zoom avant.
svg.addEventListener("wheel", (evenement) => {
    evenement.preventDefault();
    zoomer(evenement.deltaY < 0 ? 0.85 : 1.18);
}, { passive: false });

// Glisser-déplacer : on mémorise le départ du pointeur et de la vue (null = pas de glissement).
let glissement = null;
// Au toucher/clic maintenu, on note le départ du pointeur et de la vue.
svg.addEventListener("pointerdown", (evenement) => {
    glissement = { x: evenement.clientX, y: evenement.clientY, vueX: vue.x, vueY: vue.y };
});
// Pendant le glissement, la vue suit le pointeur (converti à l'échelle du zoom).
svg.addEventListener("pointermove", (evenement) => {
    if (!glissement) return;
    const echelle = vue.taille / svg.clientWidth;
    vue.x = Math.min(1000 - vue.taille, Math.max(0, glissement.vueX - (evenement.clientX - glissement.x) * echelle));
    vue.y = Math.min(1000 - vue.taille, Math.max(0, glissement.vueY - (evenement.clientY - glissement.y) * echelle));
    appliquerVue();
});
// Relâcher le pointeur termine le glissement.
window.addEventListener("pointerup", () => { glissement = null; });

// Pincement deux doigts sur téléphone et double-clic sur ordinateur.
// Map mémorise les doigts posés (par identifiant) pour mesurer leur écart.
// Écarter/rapprocher les doigts zoome ; le double-clic zoome aussi.
const doigts = new Map();
let distanceDoigts = 0;
svg.addEventListener("pointerdown", (e) => { doigts.set(e.pointerId, e); if (doigts.size === 2) { const [a,b]=[...doigts.values()]; distanceDoigts = Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); glissement = null; }});
svg.addEventListener("pointermove", (e) => { if (!doigts.has(e.pointerId)) return; doigts.set(e.pointerId, e); if (doigts.size === 2) { const [a,b]=[...doigts.values()]; const d = Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); if (distanceDoigts > 0) zoomer(distanceDoigts / d); distanceDoigts = d; }});
// Quand un doigt se lève, on l'oublie et on repart de zéro pour l'écart.
const oublierDoigt = (e) => { doigts.delete(e.pointerId); distanceDoigts = 0; };
svg.addEventListener("pointerup", oublierDoigt);
svg.addEventListener("pointercancel", oublierDoigt);
// Double-clic : zoom rapide sur ordinateur.
svg.addEventListener("dblclick", () => zoomer(0.6));

// Au chargement : dessiner la carte, puis afficher la fiche de Coruscant
// sans faire défiler la page (false).
afficherCarte();
choisirPlanete("Coruscant", false);

// else if / else = « sinon si / sinon » : un seul événement est choisi selon le hasard.
// createElementNS crée un groupe SVG et appendChild l'ajoute à la carte.
// setTimeout attend puis agit une fois (retirer après 8 s) ; setInterval, absent ici, répéterait.
// Événements temporaires : batailles, comètes et signaux, au hasard.
function evenementCarte() {
    const couche = document.getElementById("evenements-carte");
    if (!couche) return;
    const type = Math.random();
    let html = "";
    if (type < 0.35) {
        // Bataille près d'une planète : éclairs rouges et bleus qui s'échangent.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        for (let i = 0; i < 7; i++) {
            const dx = (Math.random() - 0.5) * 70, dy = (Math.random() - 0.5) * 70;
            html += `<line x1="${x + dx}" y1="${y + dy}" x2="${x - dx}" y2="${y - dy}" class="tir-bataille ${i % 2 ? "tir-bleu" : "tir-rouge"}" style="animation-delay:${(i * 0.22).toFixed(2)}s"/>`;
        }
        html += `<circle cx="${x}" cy="${y}" r="16" class="explosion-bataille"/><text x="${x}" y="${y - 26}" text-anchor="middle" class="texte-bataille">⚔ BATAILLE — ${planete.nom}</text>`;
    } else if (type < 0.60) {
        // Menace : une flotte sombre approche d'une planète.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        html += `<circle cx="${x}" cy="${y}" r="34" class="menace-zone"/><text x="${x}" y="${y - 46}" text-anchor="middle" class="texte-menace">⚠ MENACE — ${planete.nom}</text>`;
        for (let i = 0; i < 5; i++) {
            const dx = -120 + i * 26, dy = -70 + (i % 2) * 22;
            html += `<g class="vaisseau-menace"><polygon points="0,-6 16,0 0,6 -5,0" class="menace-coque"/><animateMotion dur="8s" repeatCount="1" rotate="auto" path="M ${x + dx} ${y + dy} L ${x - 24} ${y - 10}"/></g>`;
        }
    } else if (type < 0.85) {
        // Signal de détresse qui clignote sur une planète.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        html += `<circle cx="${x}" cy="${y}" r="10" class="signal-detresse"/><circle cx="${x}" cy="${y}" r="20" class="signal-detresse signal-2"/><text x="${x}" y="${y - 30}" text-anchor="middle" class="texte-signal">SOS — ${planete.nom}</text>`;
    } else if (type < 1.01) {
        // Comète qui traverse la galaxie.
        const y = 120 + Math.random() * 700;
        html += `<g class="comete"><circle r="3.5" class="vaisseau-point"/><line x1="-70" y1="14" x2="-4" y2="0" class="comete-trainee"/><animateMotion dur="7.5s" repeatCount="1" path="M -80 ${y} L 1080 ${y - 180}"/></g>`;
    } else {
        // Signal de détresse qui clignote sur une planète.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        html += `<circle cx="${x}" cy="${y}" r="10" class="signal-detresse"/><circle cx="${x}" cy="${y}" r="20" class="signal-detresse signal-2"/><text x="${x}" y="${y - 30}" text-anchor="middle" class="texte-signal">SOS — ${planete.nom}</text>`;
    }
    const groupe = document.createElementNS("http://www.w3.org/2000/svg", "g");
    groupe.innerHTML = html;
    couche.appendChild(groupe);
    setTimeout(() => groupe.remove(), 8000);
}
// Enchaînement : un événement dure 8 secondes, le suivant apparaît ailleurs
// au bout de 5 secondes, avant que le premier se termine, et ainsi de suite.
// Elle se rappelle elle-même via setTimeout : nouvel événement toutes les 5 s,
// sans bloquer le reste de la page pendant l'attente.
function boucleEvenements() {
    evenementCarte();
    setTimeout(boucleEvenements, 5000);
}
// Premier événement après 2,5 s, le temps de voir la carte.
setTimeout(boucleEvenements, 2500);
