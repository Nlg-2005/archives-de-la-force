// FACTIONS.JS — Page Factions : boutons, fiche de la faction choisie, puis ses soldats.
// Mots-clés : const/let = boîte fixe/changeante · function = recette · querySelectorAll = retrouve tous · addEventListener = écoute un événement.
// Zones de la page : les boutons de factions et la fiche à remplir.
const boutonsFactions = document.getElementById("boutons-factions");
const zoneFaction = document.getElementById("presentation-faction");

// Effet visuel (particules, neige, braises…) associé à chaque faction.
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
// Factions d'intérieur : pas de traînée lumineuse sur leur image.
const factionsInterieur = ["Cartel des Hutts", "Syndicat Pyke", "Crimson Dawn (Aube écarlate)", "Soleil Noir", "Guilde des chasseurs de primes"];
// Couleur principale associée à chaque faction.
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

// Illustration associée à chaque faction.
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


// Traduit le « côté » d'une faction en étiquette de style.
function classeCote(cote) {
    // Texte en minuscules pour comparer facilement (vide si absent).
    const texte = (cote || "").toLowerCase();
    // Selon le mot trouvé : lumineux, obscur, crime, sinon neutre.
    if (texte.includes("lumineux")) return "faction-lumineuse";
    if (texte.includes("obscur")) return "faction-obscure";
    if (texte.includes("crime")) return "faction-crime";
    return "faction-neutre";
}

// Affiche la fiche complète d'une faction donnée.
function afficherFaction(faction) {
    // Marque comme actif seulement le bouton de la faction affichée.
    document.querySelectorAll(".bouton-faction").forEach((bouton) => {
        bouton.setAttribute("aria-pressed", bouton.dataset.nom === faction.nom ? "true" : "false");
        bouton.classList.toggle("bouton-actif", bouton.dataset.nom === faction.nom);
    });
    // Transforme chaque soldat en bouton cliquable.
    const soldats = faction.soldats.map((soldat, index) =>
        `<button type="button" class="bouton-soldat" data-index="${index}" aria-pressed="false">${soldat.nom}</button>`
    ).join("");
    // Donne à la zone la classe et les couleurs de cette faction.
    zoneFaction.className = classeCote(faction.cote);
    zoneFaction.style.setProperty("--couleur-faction", couleursFactions[faction.nom] || "#e10600");
    zoneFaction.style.setProperty("--couleur-trainee", faction.nom === "Empire galactique" ? "#bfe3ff" : (couleursFactions[faction.nom] || "#ffffff"));
    // Remplit la fiche : image, présentation, histoire, organisation, soldats, navigation.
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
    // Petite zone où s'affichera le détail du soldat choisi.
    const detail = document.getElementById("detail-soldat");
    // Affiche un soldat à partir de son numéro dans la liste.
    const afficherSoldat = (index) => {
        // Le soldat demandé, pris à son numéro (index).
        const soldat = faction.soldats[index];
        // Marque comme actif seulement le bouton du soldat affiché.
        document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
            const actif = Number(bouton.dataset.index) === index;
            bouton.setAttribute("aria-pressed", actif ? "true" : "false");
            bouton.classList.toggle("bouton-actif", actif);
        });
        // Remplit le détail : nom et description du soldat.
        detail.innerHTML = `<h3>${soldat.nom}</h3><p>${soldat.description}</p>`;
    };
    // Branche les clics des boutons de soldats.
    document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
        bouton.addEventListener("click", () => afficherSoldat(Number(bouton.dataset.index)));
    });
    // Numéro du soldat affiché : changera aux clics précédent/suivant.
    let soldatActuel = 0;
    // Passe à un soldat en bouclant (% : après le dernier, le premier).
    const montrerSoldat = (index) => {
        soldatActuel = (index + faction.soldats.length) % faction.soldats.length;
        afficherSoldat(soldatActuel);
    };
    // Branche les boutons soldat précédent / suivant.
    document.getElementById("soldat-precedent").addEventListener("click", () => montrerSoldat(soldatActuel - 1));
    document.getElementById("soldat-suivant").addEventListener("click", () => montrerSoldat(soldatActuel + 1));
    // Position de cette faction dans la liste, pour naviguer entre factions.
    const indexFaction = factionsGalaxie.findIndex((f) => f.nom === faction.nom);
    // Au clic : faction précédente (en bouclant), puis défilement vers la fiche.
    document.getElementById("faction-precedente").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction - 1 + factionsGalaxie.length) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // Même principe pour la faction suivante.
    document.getElementById("faction-suivante").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction + 1) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // À l'ouverture de la fiche, affiche le premier soldat.
    afficherSoldat(0);
}

// Fabrique les boutons de toutes les factions, en haut de la page.
boutonsFactions.innerHTML = factionsGalaxie.map((faction) =>
    `<button type="button" class="bouton-faction ${classeCote(faction.cote)}" style="--couleur-faction:${couleursFactions[faction.nom] || "#e10600"}" data-nom="${faction.nom}" aria-pressed="false">${faction.nom}</button>`
).join("");
// Branche les clics de ces boutons.
document.querySelectorAll(".bouton-faction").forEach((bouton) => {
    // Au clic : retrouve la faction du bouton et affiche sa fiche.
    bouton.addEventListener("click", () => {
        const faction = factionsGalaxie.find((f) => f.nom === bouton.dataset.nom);
        if (faction) {
            afficherFaction(faction);
            zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});
// Premier affichage : la première faction, dès l'ouverture.
afficherFaction(factionsGalaxie[0]);
