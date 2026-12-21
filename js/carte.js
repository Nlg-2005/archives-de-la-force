// carte.js — carte galactique : recherche, filtres, zoom, déplacement
// doigt/souris et petits événements animés.
// SVG = dessin vectoriel dans la page (cercles, lignes, textes en x/y,
// zone 1000 x 1000), pas une image.
// Réutilise planetesGalaxie, archivesSW, epoquesArchives, nomsEpoques, nettoyerTexte.
// Grille standard : colonnes A-U (ouest vers est), lignes 1-21 (nord vers sud).
// Exemples : Coruscant en L-9, Tatooine en R-16, Mandalore en O-7.

// Raccourci vers la liste de planetes-data.js (const = variable non réassignable).
const planetes = planetesGalaxie;

// Routes hyperspatiales : chaque paire [départ, arrivée] devient une ligne sur la carte.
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

// Éléments HTML récupérés par leur id : dessin, fiche, recherche, filtres, compteur.
const svg = document.getElementById("carte-galaxie");
const fichePlanete = document.getElementById("fiche-planete");
const champRecherchePlanete = document.getElementById("recherche-planete");
const filtreRegion = document.getElementById("filtre-region");
// filtreEpoqueCarte = menu des époques ; compteurPlanetes = texte au-dessus de la carte.
const filtreEpoqueCarte = document.getElementById("filtre-epoque-carte");
const compteurPlanetes = document.getElementById("compteur-planetes");

// function = bloc réutilisable, return = renvoie le résultat à l'appelant.
// Convertit une case de grille, par exemple "R-16", en coordonnées SVG [x, y].
function coordonneesGrille(grille) {
    const colonne = grille.charCodeAt(0) - 65; // A = 0, U = 20
    const ligne = parseInt(grille.slice(2), 10) - 1; // 1 = 0, 21 = 20
    return [62 + colonne * 43.8, 62 + ligne * 43.8];
}

// Position SVG d'une planète (Peridea hors carte ; decalage écarte les trop proches).
function positionPlanete(planete) {
    if (planete.horsCarte) return [862, 112];
    // Position de base depuis la grille, plus le décalage éventuel (dx, dy).
    const [x, y] = coordonneesGrille(planete.grille);
    const [dx, dy] = planete.decalage || [0, 0];
    return [x + dx, y + dy];
}

// Vrai si recherche + région + époque correspondent toutes (.some = au moins une archive).
function planeteVisible(planete) {
    // Trois conditions : nom contient la recherche, bonne région, bonne époque.
    const recherche = nettoyerTexte(champRecherchePlanete.value);
    const bonneRecherche = !recherche || nettoyerTexte(planete.nom).includes(recherche);
    const bonneRegion = filtreRegion.value === "toutes" || planete.region === filtreRegion.value;
    // Bonne époque : menu sur « toutes », ou une archive de la planète a cette époque.
    const bonneEpoque = filtreEpoqueCarte.value === "toutes"
        || planete.archives.some((id) => epoquesArchives[id] === filtreEpoqueCarte.value);
    return bonneRecherche && bonneRegion && bonneEpoque;
}

// Fond de la carte : spirale d'étoiles, anneaux de régions, grille, routes.
// let = variable modifiable (le fond grandit morceau par morceau, += ajoute).
// ${...} insère une valeur dans le texte ; Math = calculs (PI, cos/sin, hypot).
function fondCarte() {
    let fond = "";
    // Spirale d'étoiles en hologramme autour du Noyau (Coruscant, L-9).
    const [centreX, centreY] = coordonneesGrille("L-9");
    // Faux hasard stable (graine) : les étoiles restent à la même place à chaque chargement.
    let graine = 42;
    const hasard = () => {
        graine = (graine * 1103515245 + 12345) % 2147483648;
        return graine / 2147483648;
    };
    // Lueur et cœur lumineux du Noyau, puis ouverture du groupe spirale.
    fond += `<circle cx="${centreX}" cy="${centreY}" r="58" class="lueur-noyau"/>`;
    fond += `<circle cx="${centreX}" cy="${centreY}" r="20" class="coeur-galaxie"/>`;
    fond += `<g class="spirale-galaxie">`;
    // 4 bras de spirale, 190 étoiles par bras (for = boucle qui répète).
    for (let bras = 0; bras < 4; bras++) {
        for (let i = 0; i < 190; i++) {
            // Étoile : rayon et angle autour du Noyau, taille/opacité au hasard, plus faibles au loin.
            const t = hasard();
            const rayon = 35 + t * 452;
            const angle = bras * (Math.PI / 2) + t * 2.6 + (hasard() - 0.5) * 0.55;
            const x = centreX + Math.cos(angle) * rayon;
            const y = centreY + Math.sin(angle) * rayon * 0.92;
            // Étoile hors carte : continue saute ce tour de boucle.
            if (x < 30 || x > 970 || y < 30 || y > 970) continue;
            const taille = 0.7 + hasard() * 1.9;
            const opacite = (0.16 + hasard() * 0.62) * (1 - t * 0.45);
            fond += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${taille.toFixed(1)}" class="etoile-hologramme" opacity="${opacite.toFixed(2)}"/>`;
        }
    }
    fond += `</g>`;
    // Anneaux de projection qui tournent lentement, effet hologramme.
    fond += `<g class="anneaux-projection"><circle cx="${centreX}" cy="${centreY}" r="438" class="anneau-projection"/><circle cx="${centreX}" cy="${centreY}" r="454" class="anneau-projection anneau-projection-2"/></g>`;
    // Anneaux des régions, centrés sur le Noyau.
    const [cx, cy] = coordonneesGrille("L-9");
    const anneaux = [70, 130, 195, 265, 340, 450];
    // Un cercle par anneau de région (for...of = pour chaque valeur de la liste).
    for (const rayon of anneaux) {
        fond += `<circle cx="${cx}" cy="${cy}" r="${rayon}" class="anneau-region"/>`;
    }
    // Où écrire le nom de chaque région : [x, y, nom].
    const nomsRegions = [
        [cx - 150, cy + 96, "Noyau"], [cx - 300, cy - 132, "Colonies"],
        [cx - 330, cy + 150, "Bordure Intérieure"], [cx + 150, cy + 300, "Expansion"],
        [cx - 330, cy + 300, "Bordure Médiane"]
    ];
    // Pour chaque région, on écrit son nom à sa place x/y.
    for (const [x, y, nom] of nomsRegions) {
        fond += `<text x="${x}" y="${y}" class="nom-region">${nom}</text>`;
    }
    fond += `<text x="82" y="300" class="nom-region">Régions Inconnues</text>`;
    fond += `<text x="938" y="${cy + 392}" text-anchor="end" class="nom-region">Bordure Extérieure</text>`;
    // Grille A-U / 1-21 : lignes et étiquettes.
    for (let i = 0; i <= 20; i++) {
        const p = 62 + i * 43.8;
        fond += `<line x1="${p}" y1="62" x2="${p}" y2="938" class="ligne-grille"/>`;
        fond += `<line x1="62" y1="${p}" x2="938" y2="${p}" class="ligne-grille"/>`;
        fond += `<text x="${p}" y="42" class="etiquette-grille">${String.fromCharCode(65 + i)}</text>`;
        fond += `<text x="34" y="${p + 4}" class="etiquette-grille">${i + 1}</text>`;
    }
    // Routes hyperspatiales, avec un vaisseau animé sur chacune.
    for (const [depart, arrivee] of routesHyperspatiales) {
        const a = planetes.find((p) => p.nom === depart);
        const b = planetes.find((p) => p.nom === arrivee);
        // Route dont une planète est introuvable : on la saute au lieu de planter.
        if (!a || !b) continue;
        const [x1, y1] = positionPlanete(a);
        const [x2, y2] = positionPlanete(b);
        fond += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="route-hyperspatiale"/>`;
        // Durée du trajet du vaisseau selon la distance entre les deux planètes.
        const duree = 6 + Math.hypot(x2 - x1, y2 - y1) / 45;
        fond += `<g class="vaisseau-route"><circle r="3.2" class="vaisseau-point"/><line x1="-26" y1="0" x2="-4" y2="0" class="vaisseau-trainee"/><animateMotion dur="${duree.toFixed(1)}s" repeatCount="indefinite" rotate="auto" path="M ${x1} ${y1} L ${x2} ${y2}"/></g>`;
        fond += `<g class="vaisseau-route vaisseau-retour"><circle r="2.4" class="vaisseau-point"/><line x1="-18" y1="0" x2="-3" y2="0" class="vaisseau-trainee"/><animateMotion dur="${(duree * 1.4).toFixed(1)}s" begin="-${(duree / 2).toFixed(1)}s" repeatCount="indefinite" rotate="auto" path="M ${x2} ${y2} L ${x1} ${y1}"/></g>`;
    }
    // Encadré « Hors galaxie » pour Peridea.
    fond += `<rect x="778" y="58" width="168" height="104" class="encadre-hors-carte"/>`;
    fond += `<text x="862" y="82" class="nom-region nom-region-centre">Hors galaxie</text>`;
    // return renvoie tout le dessin du fond assemblé, prêt à afficher.
    return fond;
}

// Planète sélectionnée (null = aucune) ; let car elle change au clic.
let planeteChoisie = null;

// Dessine les planètes visibles (filter) en points cliquables (map + join).
// Clic ou Entrée sur un point ouvre la page de la planète.
function afficherCarte() {
    // Compteur « x / total planètes affichées » (textContent = texte affiché).
    const visibles = planetes.filter(planeteVisible);
    compteurPlanetes.textContent = `${visibles.length} / ${planetes.length} planètes affichées`;
    // map transforme chaque planète visible en point : halo, cœur et nom.
    const points = visibles.map((planete) => {
        const [x, y] = positionPlanete(planete);
        // Style en plus si c'est la planète choisie (? : = si... alors... sinon...).
        const choisie = planeteChoisie === planete.nom ? " planete-choisie" : "";
        // Décalage [x, y, côté] du nom de chaque planète, pour éviter les chevauchements.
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
        // Dessin SVG du point ; data-planete range le nom pour le clic.
        return `
            <g class="point-planete${choisie}" data-planete="${planete.nom}" tabindex="0" role="button" aria-label="${planete.nom}, ${planete.region}, grille ${planete.grille}">
                <circle cx="${x}" cy="${y}" r="13" class="halo-planete"/>
                <circle cx="${x}" cy="${y}" r="5" class="coeur-planete"/>
                <text x="${x + ex}" y="${y + ey}" text-anchor="${ancre}" class="nom-planete">${planete.nom}</text>
            </g>`;
    }).join("");
    // innerHTML remplit le dessin : fond + points + couche des événements animés.
    svg.innerHTML = fondCarte() + points + `<g id="evenements-carte"></g>`;
    // Brancher le clic et le clavier sur chaque point dessiné (querySelectorAll + forEach).
    svg.querySelectorAll(".point-planete").forEach((point) => {
        // Ouvrir la page de la planète, nom protégé dans l'adresse (encodeURIComponent).
        const choisir = () => {
            window.location.href = "planete.html?nom=" + encodeURIComponent(point.dataset.planete);
        };
        // addEventListener = écoute un événement : ici le clic sur le point.
        point.addEventListener("click", choisir);
        // Même choix au clavier : Entrée ou espace, sans faire défiler la page.
        point.addEventListener("keydown", (evenement) => {
            if (evenement.key === "Enter" || evenement.key === " ") {
                evenement.preventDefault();
                choisir();
            }
        });
    });
}

// Remplit la fiche sous la carte (infos + liens archives) ; defiler=false au chargement.
function choisirPlanete(nom, defiler = true) {
    const planete = planetes.find((p) => p.nom === nom);
    if (!planete) return;
    planeteChoisie = nom;
    // Un lien <li> par archive de la planète (map + join).
    const liens = planete.archives.map((id) => {
        // Archive introuvable : texte vide au lieu d'un lien cassé.
        const archive = archivesSW.find((a) => a.id === id);
        return archive ? `<li><a href="fiche.html?id=${archive.id}">${archive.titre}</a> <span>(${nomsEpoques[epoquesArchives[id]]})</span></li>` : "";
    }).join("");
    // On remplit la fiche : nom, région, grille, description, liens archives.
    fichePlanete.innerHTML = `
        <h3>${planete.nom}</h3>
        <p class="fiche-planete-meta"><strong>Région :</strong> ${planete.region}<br>
        <strong>Grille galactique :</strong> ${planete.grille}</p>
        <p>${planete.description}</p>
        <h4>Dans tes archives</h4>
        <ul class="liens-archives">${liens}</ul>`;
    // On défile jusqu'à la fiche seulement si defiler est vrai.
    if (defiler) {
        fichePlanete.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // On redessine la carte pour marquer la planète choisie.
    afficherCarte();
}

// Recherche ou filtre changé : on redessine ("input" = à chaque lettre tapée).
champRecherchePlanete.addEventListener("input", afficherCarte);
filtreRegion.addEventListener("change", afficherCarte);
filtreEpoqueCarte.addEventListener("change", afficherCarte);

// Zoom/déplacement : vue = fenêtre visible du SVG (coin x/y + taille).
let vue = { x: 0, y: 0, taille: 1000 };
// Applique la vue au SVG (viewBox) : taille petite = plus zoomé.
function appliquerVue() {
    svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.taille} ${vue.taille}`);
}
// Zoom par facteur (<1 zoome, >1 dézoome), borné entre 180 et 1000, centre gardé.
function zoomer(facteur) {
    // Nouvelle taille bornée, centre gardé au centre, x/y recadrés dans la carte.
    const nouvelle = Math.min(1000, Math.max(180, vue.taille * facteur));
    const centreX = vue.x + vue.taille / 2;
    const centreY = vue.y + vue.taille / 2;
    vue.taille = nouvelle;
    vue.x = Math.min(1000 - nouvelle, Math.max(0, centreX - nouvelle / 2));
    vue.y = Math.min(1000 - nouvelle, Math.max(0, centreY - nouvelle / 2));
    appliquerVue();
}
// Boutons + / − / vue entière.
document.getElementById("zoom-plus").addEventListener("click", () => zoomer(0.7));
document.getElementById("zoom-moins").addEventListener("click", () => zoomer(1.4));
document.getElementById("zoom-reset").addEventListener("click", () => {
    vue = { x: 0, y: 0, taille: 1000 };
    appliquerVue();
});
// Molette : preventDefault empêche la page de défiler ; deltaY < 0 = zoom avant.
svg.addEventListener("wheel", (evenement) => {
    evenement.preventDefault();
    zoomer(evenement.deltaY < 0 ? 0.85 : 1.18);
}, { passive: false });

// Glisser-déplacer : départ du pointeur et de la vue (null = pas de glissement).
let glissement = null;
// Au toucher/clic maintenu, on note le départ.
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

// Pincement deux doigts (Map mémorise les doigts par identifiant) et double-clic : zoom.
const doigts = new Map();
let distanceDoigts = 0;
// Deuxième doigt posé : on mesure l'écart et on annule le glissement à un doigt.
svg.addEventListener("pointerdown", (e) => { doigts.set(e.pointerId, e); if (doigts.size === 2) { const [a,b]=[...doigts.values()]; distanceDoigts = Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); glissement = null; }});
// Écart entre les doigts = zoom (écarter zoome, rapprocher dézoome).
svg.addEventListener("pointermove", (e) => { if (!doigts.has(e.pointerId)) return; doigts.set(e.pointerId, e); if (doigts.size === 2) { const [a,b]=[...doigts.values()]; const d = Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); if (distanceDoigts > 0) zoomer(distanceDoigts / d); distanceDoigts = d; }});
// Doigt levé : on l'oublie, écart remis à zéro.
const oublierDoigt = (e) => { doigts.delete(e.pointerId); distanceDoigts = 0; };
svg.addEventListener("pointerup", oublierDoigt);
svg.addEventListener("pointercancel", oublierDoigt);
// Double-clic : zoom rapide sur ordinateur.
svg.addEventListener("dblclick", () => zoomer(0.6));

// Au chargement : dessiner la carte, fiche de Coruscant sans défiler (false).
afficherCarte();
choisirPlanete("Coruscant", false);

// Événement temporaire au hasard : bataille, menace, SOS ou comète (else if = sinon si).
// Posé sur la couche événements, retiré après 8 s (setTimeout = agir une fois après délai).
function evenementCarte() {
    const couche = document.getElementById("evenements-carte");
    if (!couche) return;
    const type = Math.random();
    // type entre 0 et 1 : chaque seuil choisit l'événement.
    let html = "";
    if (type < 0.35) {
        // Bataille près d'une planète : tirs rouges et bleus.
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
            // Place de chaque vaisseau dans la formation (pair/impair = i % 2).
            const dx = -120 + i * 26, dy = -70 + (i % 2) * 22;
            html += `<g class="vaisseau-menace"><polygon points="0,-6 16,0 0,6 -5,0" class="menace-coque"/><animateMotion dur="8s" repeatCount="1" rotate="auto" path="M ${x + dx} ${y + dy} L ${x - 24} ${y - 10}"/></g>`;
        }
    } else if (type < 0.85) {
        // Signal de détresse (SOS) sur une planète.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        html += `<circle cx="${x}" cy="${y}" r="10" class="signal-detresse"/><circle cx="${x}" cy="${y}" r="20" class="signal-detresse signal-2"/><text x="${x}" y="${y - 30}" text-anchor="middle" class="texte-signal">SOS — ${planete.nom}</text>`;
    } else if (type < 1.01) {
        // Comète qui traverse la galaxie.
        const y = 120 + Math.random() * 700;
        html += `<g class="comete"><circle r="3.5" class="vaisseau-point"/><line x1="-70" y1="14" x2="-4" y2="0" class="comete-trainee"/><animateMotion dur="7.5s" repeatCount="1" path="M -80 ${y} L 1080 ${y - 180}"/></g>`;
    } else {
        // Signal de détresse (SOS) sur une planète.
        const planete = planetes[Math.floor(Math.random() * planetes.length)];
        const [x, y] = positionPlanete(planete);
        html += `<circle cx="${x}" cy="${y}" r="10" class="signal-detresse"/><circle cx="${x}" cy="${y}" r="20" class="signal-detresse signal-2"/><text x="${x}" y="${y - 30}" text-anchor="middle" class="texte-signal">SOS — ${planete.nom}</text>`;
    }
    // createElementNS crée un groupe SVG, appendChild le pose sur la couche événements.
    const groupe = document.createElementNS("http://www.w3.org/2000/svg", "g");
    groupe.innerHTML = html;
    couche.appendChild(groupe);
    setTimeout(() => groupe.remove(), 8000);
}
// Nouvel événement toutes les 5 s : la fonction se rappelle via setTimeout.
function boucleEvenements() {
    evenementCarte();
    setTimeout(boucleEvenements, 5000);
}
// Premier événement après 2,5 s, le temps de voir la carte.
setTimeout(boucleEvenements, 2500);
