// ==================================================
// CARTE GALACTIQUE
// Positions selon la grille galactique standard :
// colonnes A à U (ouest vers est), lignes 1 à 21 (nord vers sud).
// Coruscant est en L-9, Tatooine en R-16, Mandalore en O-7.
// ==================================================

const planetes = [
    { nom: "Coruscant", grille: "L-9", region: "Noyau", archives: ["the-acolyte", "episode-1", "episode-2", "the-clone-wars", "episode-3", "andor"], description: "Planète-cité capitale de la galaxie : Sénat, Temple Jedi, puis trône de l'Empereur." },
    { nom: "Alderaan", grille: "M-10", region: "Noyau", archives: ["episode-3", "episode-4"], description: "Monde pacifique de la famille Organa, détruit par l'Étoile de la Mort." },
    { nom: "Corellia", grille: "M-11", region: "Noyau", archives: ["solo", "ahsoka"], description: "Monde de chantiers navals et de contrebandiers, planète natale de Han Solo." },
    { nom: "Chandrila", grille: "L-9", region: "Noyau", archives: ["andor", "the-mandalorian"], description: "Monde natal de Mon Mothma, future capitale de la Nouvelle République.", decalage: [-18, 22] },
    { nom: "Kuat", grille: "M-10", region: "Noyau", archives: ["the-clone-wars"], description: "Chantiers navals géants qui construisent les destroyers de la République puis de l'Empire.", decalage: [20, -16] },
    { nom: "Hosnian Prime", grille: "M-12", region: "Noyau", archives: ["episode-7"], description: "Capitale de la Nouvelle République, vaporisée par la base Starkiller." },
    { nom: "Tython", grille: "L-10", region: "Noyau", archives: ["the-mandalorian"], description: "Monde originel des Jedi, où Grogu appelle un Jedi depuis la pierre voyante." },
    { nom: "Fondor", grille: "L-13", region: "Colonies", archives: ["andor"], description: "Monde industriel des Colonies, au cœur des réseaux de Luthen Rael." },
    { nom: "Ghorman", grille: "L-13", region: "Colonies", archives: ["andor"], description: "Monde textile dont le massacre par l'Empire déclenche le discours de Mon Mothma.", decalage: [26, 24] },
    { nom: "Jakku", grille: "I-13", region: "Bordure Intérieure", archives: ["episode-7"], description: "Désert de ferraille des Confins Occidentaux, où grandit Rey." },
    { nom: "Takodana", grille: "J-16", region: "Bordure Médiane", archives: ["episode-7"], description: "Monde du château de Maz Kanata, où Rey trouve le sabre de Luke." },
    { nom: "Manaan", grille: "O-11", region: "Bordure Intérieure", archives: ["kotor"], description: "Monde océan des Selkath, source du kolto qui soigne les armées de l'Ancienne République." },
    { nom: "Mimban", grille: "O-12", region: "Région d'Expansion", archives: ["solo"], description: "Monde marécageux où Han Solo sert comme fantassin impérial." },
    { nom: "Pasaana", grille: "O-13", region: "Région d'Expansion", archives: ["episode-9"], description: "Désert du festival des Aki-Aki, où se cache la dague de Sith." },
    { nom: "Naboo", grille: "O-17", region: "Bordure Médiane", archives: ["episode-1", "episode-2", "episode-3"], description: "Monde de lacs et de palais de Padmé Amidala et des Gungans." },
    { nom: "Kashyyyk", grille: "P-9", region: "Bordure Médiane", archives: ["kotor", "episode-3"], description: "Forêts géantes des Wookiees, champ de bataille de l'Ordre 66." },
    { nom: "Ord Mantell", grille: "L-7", region: "Bordure Médiane", archives: ["the-clone-wars"], description: "Monde de mercenaires et de chasseurs de primes, sur la route de Mandalore.", decalage: [-24, 18] },
    { nom: "Bothawui", grille: "R-14", region: "Bordure Médiane", archives: ["episode-6"], description: "Monde des espions bothans qui volent les plans de la seconde Étoile de la Mort." },
    { nom: "Jedha", grille: "H-10", region: "Bordure Médiane", archives: ["rogue-one"], description: "Lune sainte des Gardiens des Whills, minée par l'Empire pour ses cristaux kyber." },
    { nom: "Taris", grille: "N-7", region: "Bordure Extérieure", archives: ["kotor"], description: "Cité-monde bombardée par Darth Malak au début de KOTOR." },
    { nom: "Dantooine", grille: "L-4", region: "Bordure Extérieure", archives: ["kotor", "episode-4"], description: "Plaines de l'enclave Jedi de l'Ancienne République, puis base rebelle abandonnée." },
    { nom: "Korriban / Moraband", grille: "R-5", region: "Bordure Extérieure", archives: ["kotor", "the-clone-wars"], description: "Monde des tombeaux des anciens Seigneurs Sith." },
    { nom: "Bogano", grille: "N-3", region: "Bordure Extérieure", archives: ["jedi-fallen-order-survivor"], description: "Monde de l'holocron des Zeffo, refuge de Cal Kestis." },
    { nom: "Dathomir", grille: "O-6", region: "Bordure Extérieure", archives: ["the-clone-wars", "jedi-fallen-order-survivor", "rebels", "ahsoka"], description: "Monde rouge des Sœurs de la Nuit et de Merrin." },
    { nom: "Mandalore", grille: "O-7", region: "Bordure Extérieure", archives: ["the-clone-wars", "rebels", "the-mandalorian"], description: "Monde ancestral des Mandaloriens, vitrifié par l'Empire puis reconquis." },
    { nom: "Akiva", grille: "O-6", region: "Bordure Extérieure", archives: ["star-wars-outlaws"], description: "Monde jungle des syndicats, de Myrra à la forteresse de Sliro.", decalage: [26, 24] },
    { nom: "Yavin 4", grille: "P-6", region: "Bordure Extérieure", archives: ["andor", "rogue-one", "episode-4"], description: "Lune jungle de la base rebelle qui détruit la première Étoile de la Mort." },
    { nom: "Felucia", grille: "R-6", region: "Bordure Extérieure", archives: ["episode-3"], description: "Monde champignon où Aayla Secura tombe pendant l'Ordre 66." },
    { nom: "Lothal", grille: "U-7", region: "Bordure Extérieure", archives: ["rebels", "ahsoka"], description: "Monde natal d'Ezra Bridger, libéré de l'Empire par le Spectre." },
    { nom: "Atollon", grille: "T-6", region: "Bordure Extérieure", archives: ["rebels"], description: "Monde des araignées krykna, base secrète de la cellule Phoenix." },
    { nom: "Jabiim", grille: "S-7", region: "Bordure Extérieure", archives: ["obi-wan-kenobi"], description: "Monde de la Voie, réseau qui exfiltre les Jedi traqués par l'Inquisitorius." },
    { nom: "Kessel", grille: "T-10", region: "Bordure Extérieure", archives: ["solo"], description: "Mines d'épice du syndicat Pyke, célèbre pour le raid de Han Solo." },
    { nom: "Nal Hutta", grille: "S-12", region: "Espace Hutt", archives: ["the-clone-wars", "episode-6"], description: "Monde marécageux des Hutts, dont Jabba est le seigneur le plus célèbre." },
    { nom: "Cantonica", grille: "S-4", region: "Bordure Extérieure", archives: ["episode-8"], description: "Monde de Canto Bight, casino des marchands d'armes des deux camps." },
    { nom: "Tatooine", grille: "R-16", region: "Bordure Extérieure", archives: ["kotor", "episode-1", "episode-2", "episode-3", "solo", "obi-wan-kenobi", "episode-4", "episode-6", "the-mandalorian", "episode-9"], description: "Désert aux deux soleils d'Anakin et Luke Skywalker, sous la coupe des Hutts." },
    { nom: "Géonosis", grille: "R-16", region: "Bordure Extérieure", archives: ["episode-2", "the-clone-wars"], description: "Monde ruche des usines de droïdes séparatistes, début de la Guerre des Clones.", decalage: [28, -20] },
    { nom: "Ryloth", grille: "R-17", region: "Bordure Extérieure", archives: ["the-clone-wars", "rebels"], description: "Monde des Twi'leks, occupé par les Séparatistes puis par l'Empire." },
    { nom: "Scarif", grille: "S-15", region: "Bordure Extérieure", archives: ["rogue-one"], description: "Monde tropical des archives impériales, où Rogue One vole les plans de l'Étoile de la Mort." },
    { nom: "Kamino", grille: "S-15", region: "Espace Sauvage", archives: ["episode-2", "the-clone-wars"], description: "Monde océan des cloneurs, au-delà du labyrinthe de Rishi.", decalage: [30, 26] },
    { nom: "Crait", grille: "N-17", region: "Bordure Extérieure", archives: ["episode-8"], description: "Plaine de sel rouge sur sol de cristal, dernier refuge de la Résistance." },
    { nom: "Mustafar", grille: "L-19", region: "Bordure Extérieure", archives: ["episode-3", "obi-wan-kenobi", "episode-9"], description: "Monde de lave où Anakin devient Dark Vador et bâtit son château." },
    { nom: "Utapau", grille: "N-19", region: "Bordure Extérieure", archives: ["episode-3"], description: "Monde des gouffres où Obi-Wan tue le général Grievous." },
    { nom: "Dagobah", grille: "M-19", region: "Bordure Extérieure", archives: ["episode-5", "episode-6", "episode-8"], description: "Marais d'exil de Yoda, où Luke commence sa formation de Jedi." },
    { nom: "Hoth", grille: "K-18", region: "Bordure Extérieure", archives: ["episode-5"], description: "Monde de glace de la base Echo, attaquée par les TB-TT impériaux." },
    { nom: "Bespin", grille: "K-18", region: "Bordure Extérieure", archives: ["episode-5"], description: "Géante gazeuse de la Cité des Nuages de Lando Calrissian.", decalage: [24, -22] },
    { nom: "Endor", grille: "H-16", region: "Bordure Extérieure", archives: ["episode-6"], description: "Lune forestière des Ewoks, où tombe la seconde Étoile de la Mort." },
    { nom: "Nevarro", grille: "K-20", region: "Bordure Extérieure", archives: ["the-mandalorian"], description: "Monde volcanique de la Guilde des chasseurs de primes, puis ville libre de Greef Karga." },
    { nom: "Ajan Kloss", grille: "L-5", region: "Bordure Extérieure", archives: ["episode-9"], description: "Lune jungle de la base de la Résistance avant Exegol." },
    { nom: "Ahch-To", grille: "F-13", region: "Régions Inconnues", archives: ["episode-7", "episode-8"], description: "Île du premier Temple Jedi, exil de Luke Skywalker." },
    { nom: "Exegol", grille: "F-7", region: "Régions Inconnues", archives: ["episode-9"], description: "Monde caché des Sith, trône de Palpatine et flotte du Dernier Ordre." },
    { nom: "Ilum / Base Starkiller", grille: "G-7", region: "Régions Inconnues", archives: ["episode-7"], description: "Monde de cristaux kyber transformé en super-arme par le Premier Ordre.", decalage: [26, 20] },
    { nom: "Lehon", grille: "G-11", region: "Régions Inconnues", archives: ["kotor"], description: "Monde des Rakata et de la Forge Stellaire, au cœur de KOTOR." },
    { nom: "Peridea", grille: "Hors galaxie", region: "Hors galaxie", archives: ["ahsoka"], description: "Monde d'une autre galaxie, lieu d'exil de Thrawn et d'Ezra. Placé hors carte, en encadré.", horsCarte: true }
];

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

const svg = document.getElementById("carte-galaxie");
const fichePlanete = document.getElementById("fiche-planete");
const champRecherchePlanete = document.getElementById("recherche-planete");
const filtreRegion = document.getElementById("filtre-region");
const filtreEpoqueCarte = document.getElementById("filtre-epoque-carte");
const compteurPlanetes = document.getElementById("compteur-planetes");

// Convertit une case de grille, par exemple "R-16", en coordonnées SVG.
function coordonneesGrille(grille) {
    const colonne = grille.charCodeAt(0) - 65; // A = 0, U = 20
    const ligne = parseInt(grille.slice(2), 10) - 1; // 1 = 0, 21 = 20
    return [62 + colonne * 43.8, 62 + ligne * 43.8];
}

function positionPlanete(planete) {
    if (planete.horsCarte) return [862, 112];
    const [x, y] = coordonneesGrille(planete.grille);
    const [dx, dy] = planete.decalage || [0, 0];
    return [x + dx, y + dy];
}

function planeteVisible(planete) {
    const recherche = nettoyerTexte(champRecherchePlanete.value);
    const bonneRecherche = !recherche || nettoyerTexte(planete.nom).includes(recherche);
    const bonneRegion = filtreRegion.value === "toutes" || planete.region === filtreRegion.value;
    const bonneEpoque = filtreEpoqueCarte.value === "toutes"
        || planete.archives.some((id) => epoquesArchives[id] === filtreEpoqueCarte.value);
    return bonneRecherche && bonneRegion && bonneEpoque;
}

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
    }
    // Encadré hors galaxie pour Peridea.
    fond += `<rect x="778" y="58" width="168" height="104" class="encadre-hors-carte"/>`;
    fond += `<text x="862" y="82" class="nom-region nom-region-centre">Hors galaxie</text>`;
    return fond;
}

let planeteChoisie = null;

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
    svg.innerHTML = fondCarte() + points;
    svg.querySelectorAll(".point-planete").forEach((point) => {
        const choisir = () => choisirPlanete(point.dataset.planete);
        point.addEventListener("click", choisir);
        point.addEventListener("keydown", (evenement) => {
            if (evenement.key === "Enter" || evenement.key === " ") {
                evenement.preventDefault();
                choisir();
            }
        });
    });
}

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

champRecherchePlanete.addEventListener("input", afficherCarte);
filtreRegion.addEventListener("change", afficherCarte);
filtreEpoqueCarte.addEventListener("change", afficherCarte);

// Zoom et déplacement : on change la fenêtre visible du SVG.
let vue = { x: 0, y: 0, taille: 1000 };
function appliquerVue() {
    svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.taille} ${vue.taille}`);
}
function zoomer(facteur) {
    const nouvelle = Math.min(1000, Math.max(180, vue.taille * facteur));
    const centreX = vue.x + vue.taille / 2;
    const centreY = vue.y + vue.taille / 2;
    vue.taille = nouvelle;
    vue.x = Math.min(1000 - nouvelle, Math.max(0, centreX - nouvelle / 2));
    vue.y = Math.min(1000 - nouvelle, Math.max(0, centreY - nouvelle / 2));
    appliquerVue();
}
document.getElementById("zoom-plus").addEventListener("click", () => zoomer(0.7));
document.getElementById("zoom-moins").addEventListener("click", () => zoomer(1.4));
document.getElementById("zoom-reset").addEventListener("click", () => {
    vue = { x: 0, y: 0, taille: 1000 };
    appliquerVue();
});
svg.addEventListener("wheel", (evenement) => {
    evenement.preventDefault();
    zoomer(evenement.deltaY < 0 ? 0.85 : 1.18);
}, { passive: false });

let glissement = null;
svg.addEventListener("pointerdown", (evenement) => {
    glissement = { x: evenement.clientX, y: evenement.clientY, vueX: vue.x, vueY: vue.y };
});
svg.addEventListener("pointermove", (evenement) => {
    if (!glissement) return;
    const echelle = vue.taille / svg.clientWidth;
    vue.x = Math.min(1000 - vue.taille, Math.max(0, glissement.vueX - (evenement.clientX - glissement.x) * echelle));
    vue.y = Math.min(1000 - vue.taille, Math.max(0, glissement.vueY - (evenement.clientY - glissement.y) * echelle));
    appliquerVue();
});
window.addEventListener("pointerup", () => { glissement = null; });

afficherCarte();
choisirPlanete("Coruscant", false);
