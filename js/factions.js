/* ============================================================
   * FACTIONS.JS — La page Factions.
   * Boutons de factions en haut, fiche de la faction choisie (image,
   * présentation, histoire, organisation), puis ses soldats un par un.
   ============================================================ */
// Page Factions : boutons de factions, puis boutons de soldats.
// const = une boîte dont on ne remplace pas le contenu :
// ici les deux zones de la page, les boutons et la fiche à remplir.
// getElementById retrouve un élément par son identifiant unique.
const boutonsFactions = document.getElementById("boutons-factions");
const zoneFaction = document.getElementById("presentation-faction");

// L'effet visuel (particules, neige, braises...) associe à chaque faction.
const effetsFactions = {
    "Ordre Jedi": "effet-lumiere",
    "Sith": "effet-braises",
    "République galactique": "effet-trainees",
    "Confédération des Systèmes Indépendants (Séparatistes)": "effet-etincelles",
    "Empire galactique": "effet-trainees",
    "Alliance rebelle": "effet-lucioles",
    "Nouvelle République": "effet-pluie",
    "Premier Ordre": "effet-neige",
    "Résistance": "effet-lucioles",
    "Mandaloriens": "effet-poussiere",
    "Cartel des Hutts": "effet-fumee",
    "Syndicat Pyke": "effet-vapeur",
    "Crimson Dawn (Aube écarlate)": "effet-eclats",
    "Soleil Noir": "effet-or",
    "Guilde des chasseurs de primes": "effet-hologramme"
};
// Les factions d'intérieur : pas de traînée lumineuse sur leur image.
const factionsInterieur = ["Cartel des Hutts", "Syndicat Pyke", "Crimson Dawn (Aube écarlate)", "Soleil Noir", "Guilde des chasseurs de primes"];
// La couleur principale associée à chaque faction.
const couleursFactions = {
    "Ordre Jedi": "#38bdf8",
    "Sith": "#ff2a1f",
    "République galactique": "#b91c1c",
    "Confédération des Systèmes Indépendants (Séparatistes)": "#2563eb",
    "Empire galactique": "#e10600",
    "Alliance rebelle": "#f97316",
    "Nouvelle République": "#60a5fa",
    "Premier Ordre": "#dc2626",
    "Résistance": "#f59e0b",
    "Mandaloriens": "#9ca3af",
    "Cartel des Hutts": "#65a30d",
    "Syndicat Pyke": "#a855f7",
    "Crimson Dawn (Aube écarlate)": "#e11d48",
    "Soleil Noir": "#d4a017",
    "Guilde des chasseurs de primes": "#b45309"
};

// L'illustration associée à chaque faction (venues du fichier d'images).
const imagesFactions = {
    "Ordre Jedi": illustrationsFactions.jedi,
    "Sith": illustrationsFactions.sith,
    "Confédération des Systèmes Indépendants (Séparatistes)": illustrationsFactions.separatistes,
    "Alliance rebelle": illustrationsFactions.rebellion,
    "Mandaloriens": illustrationsFactions.mandaloriens,
    "Cartel des Hutts": illustrationsFactions.hutts,
    "Nouvelle République": illustrationsFactions.nouvelle_republique,
    "Premier Ordre": illustrationsFactions.premier_ordre,
    "Résistance": illustrationsFactions.resistance,
    "Syndicat Pyke": illustrationsFactions.pyke,
    "République galactique": illustrationsFactions.republique,
    "Empire galactique": illustrationsFactions.empire,
    "Crimson Dawn (Aube écarlate)": illustrationsFactions.crimson_dawn,
    "Soleil Noir": illustrationsFactions.soleil_noir,
    "Guilde des chasseurs de primes": illustrationsFactions.guilde
};


// function = une recette réutilisable. Celle-ci traduit le "côté" d'une
// faction (lumineux, obscur, crime...) en étiquette de style.
function classeCote(cote) {
    // On met le texte en minuscules pour comparer facilement ;
    // si le côté est vide, on part d'un texte vide.
    const texte = (cote || "").toLowerCase();
    // if = si : si le texte contient "lumineux", return renvoie
    // le résultat "faction-lumineuse" et la recette s'arrête là.
    // Même principe pour obscur et crime ; sinon, faction neutre.
    if (texte.includes("lumineux")) return "faction-lumineuse";
    if (texte.includes("obscur")) return "faction-obscure";
    if (texte.includes("crime")) return "faction-crime";
    return "faction-neutre";
}

// Recette principale : affiche la fiche complète d'une faction donnée.
// Appelée au depart (première faction) et à chaque clic de bouton.
function afficherFaction(faction) {
    // querySelectorAll = retrouve TOUS les éléments HTML qui correspondent
    // (ici tous les boutons de faction). forEach = pour chaque élément,
    // on fait la même chose. La flèche => est une fonction courte.
    document.querySelectorAll(".bouton-faction").forEach((bouton) => {
        // On marque comme actif seulement le bouton de la faction affichee.
        // classList = les étiquettes de style : toggle ajoute l'étiquette
        // "bouton-actif" si la condition est vraie, sinon l'enlève.
        bouton.setAttribute("aria-pressed", bouton.dataset.nom === faction.nom ? "true" : "false");
        bouton.classList.toggle("bouton-actif", bouton.dataset.nom === faction.nom);
    });
    // map = transforme chaque élément : ici chaque soldat de la faction
    // devient un bouton. Les ${...} sont des trous remplis par les
    // valeurs (numéro du soldat, son nom). join colle les boutons.
    const soldats = faction.soldats.map((soldat, index) =>
        `<button type="button" class="bouton-soldat" data-index="${index}" aria-pressed="false">${soldat.nom}</button>`
    ).join("");
    // On donne à la zone la classe et les couleurs de cette faction.
    zoneFaction.className = classeCote(faction.cote);
    zoneFaction.style.setProperty("--couleur-faction", couleursFactions[faction.nom] || "#e10600");
    zoneFaction.style.setProperty("--couleur-trainee", faction.nom === "Empire galactique" ? "#bfe3ff" : (couleursFactions[faction.nom] || "#ffffff"));
    // innerHTML = remplit le HTML d'un élément : ici toute la fiche,
    // image avec son effet, présentation, histoire, organisation,
    // boutons des soldats et boutons faction précédente / suivante.
    zoneFaction.innerHTML = `
        <p class="etiquette-planete">${faction.cote}</p>
        <h2 class="titre-faction">${faction.nom}</h2>
        ${imagesFactions[faction.nom] ? `<div class="cadre-image-faction ${effetsFactions[faction.nom] || ""}"><img class="image-faction" src="${imagesFactions[faction.nom]}" alt="Illustration originale : ${faction.nom}">${factionsInterieur.includes(faction.nom) ? "" : '<span class="trainee trainee-1"></span><span class="trainee trainee-2"></span><span class="trainee trainee-3"></span>'}<span class="particules"></span></div>` : ""}
        <section class="section-planete"><h2>Présentation</h2><p>${faction.presentation}</p></section>
        <section class="section-planete"><h2>Histoire</h2><p>${faction.histoire}</p></section>
        <section class="section-planete"><h2>Organisation</h2><p>${faction.organisation}</p></section>
        <section class="section-planete">
            <h2>Ses soldats et combattants</h2>
            <div class="boutons-soldats" role="group" aria-label="Choisir un soldat">${soldats}</div>
            <div id="detail-soldat" class="detail-soldat"></div>
            <div class="nav-fiche">
                <button type="button" class="bouton-faction" id="soldat-precedent">← Soldat précédent</button>
                <button type="button" class="bouton-faction" id="soldat-suivant">Soldat suivant →</button>
            </div>
        </section>
        <div class="nav-fiche">
            <button type="button" class="bouton-faction" id="faction-precedente">← Faction précédente</button>
            <button type="button" class="bouton-faction" id="faction-suivante">Faction suivante →</button>
        </div>`;
    // La petite zone où s'affichera le détail du soldat choisi.
    const detail = document.getElementById("detail-soldat");
    // Recette courte (flèche =>) qui affiche un soldat, à partir de
    // son numéro dans la liste des soldats de la faction.
    const afficherSoldat = (index) => {
        // Le soldat demandé, pris dans la liste à son numéro (index).
        const soldat = faction.soldats[index];
        // Pour chaque bouton de soldat : on marque actif seulement
        // celui du soldat affiché (aria-pressed + étiquette de style).
        document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
            const actif = Number(bouton.dataset.index) === index;
            bouton.setAttribute("aria-pressed", actif ? "true" : "false");
            bouton.classList.toggle("bouton-actif", actif);
        });
        // On remplit le détail : nom et description du soldat.
        detail.innerHTML = `<h3>${soldat.nom}</h3><p>${soldat.description}</p>`;
    };
    // On branche les clics des boutons de soldats (pour chaque bouton).
    document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
        // addEventListener = écoute un clic : au clic, on affiche le
        // soldat dont le numéro est rangé dans le bouton (dataset.index).
        bouton.addEventListener("click", () => afficherSoldat(Number(bouton.dataset.index)));
    });
    // let = une boîte qu'on peut changer : le numéro du soldat affiché
    // changera à chaque clic précédent / suivant. Au depart, le premier (0).
    let soldatActuel = 0;
    // Recette courte qui passe à un soldat en bouclant : après le dernier,
    // on revient au premier (le % fait ce bouclage), et inversement.
    const montrerSoldat = (index) => {
        soldatActuel = (index + faction.soldats.length) % faction.soldats.length;
        afficherSoldat(soldatActuel);
    };
    // On branche les boutons soldat précédent / suivant.
    document.getElementById("soldat-precedent").addEventListener("click", () => montrerSoldat(soldatActuel - 1));
    document.getElementById("soldat-suivant").addEventListener("click", () => montrerSoldat(soldatActuel + 1));
    // La position de cette faction dans la liste, pour naviguer
    // vers la faction précédente / suivante en bouclant aussi.
    const indexFaction = factionsGalaxie.findIndex((f) => f.nom === faction.nom);
    // Au clic : on affiche la faction voisine, puis on défile en
    // douceur jusqu'en haut de la fiche.
    document.getElementById("faction-precedente").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction - 1 + factionsGalaxie.length) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // Même principe pour la faction suivante, en bouclant après la dernière.
    document.getElementById("faction-suivante").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction + 1) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // À l'ouverture de la fiche, on affiche le premier soldat.
    afficherSoldat(0);
}

// On fabrique les boutons de toutes les factions (map : une faction
// devient un bouton, avec sa classe de côté et sa couleur),
// et on les met dans la zone prévue en haut de la page.
boutonsFactions.innerHTML = factionsGalaxie.map((faction) =>
    `<button type="button" class="bouton-faction ${classeCote(faction.cote)}" style="--couleur-faction:${couleursFactions[faction.nom] || "#e10600"}" data-nom="${faction.nom}" aria-pressed="false">${faction.nom}</button>`
).join("");
// On branche les clics de ces boutons (pour chaque bouton).
document.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic : on retrouve la faction dont le nom est rangé dans le
    // bouton, et si elle existe, on affiche sa fiche et on y défile.
    bouton.addEventListener("click", () => {
        const faction = factionsGalaxie.find((f) => f.nom === bouton.dataset.nom);
        if (faction) {
            afficherFaction(faction);
            zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});
// Premier affichage : la première faction de la liste, dès l'ouverture.
afficherFaction(factionsGalaxie[0]);
