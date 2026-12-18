// Page Factions : boutons de factions, puis boutons de soldats.
const boutonsFactions = document.getElementById("boutons-factions");
const zoneFaction = document.getElementById("presentation-faction");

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
const factionsInterieur = ["Cartel des Hutts", "Syndicat Pyke", "Crimson Dawn (Aube écarlate)", "Soleil Noir", "Guilde des chasseurs de primes"];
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


function classeCote(cote) {
    const texte = (cote || "").toLowerCase();
    if (texte.includes("lumineux")) return "faction-lumineuse";
    if (texte.includes("obscur")) return "faction-obscure";
    if (texte.includes("crime")) return "faction-crime";
    return "faction-neutre";
}

function afficherFaction(faction) {
    document.querySelectorAll(".bouton-faction").forEach((bouton) => {
        bouton.setAttribute("aria-pressed", bouton.dataset.nom === faction.nom ? "true" : "false");
        bouton.classList.toggle("bouton-actif", bouton.dataset.nom === faction.nom);
    });
    const soldats = faction.soldats.map((soldat, index) =>
        `<button type="button" class="bouton-soldat" data-index="${index}" aria-pressed="false">${soldat.nom}</button>`
    ).join("");
    zoneFaction.className = classeCote(faction.cote);
    zoneFaction.style.setProperty("--couleur-faction", couleursFactions[faction.nom] || "#e10600");
    zoneFaction.style.setProperty("--couleur-trainee", faction.nom === "Empire galactique" ? "#bfe3ff" : (couleursFactions[faction.nom] || "#ffffff"));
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
    const detail = document.getElementById("detail-soldat");
    const afficherSoldat = (index) => {
        const soldat = faction.soldats[index];
        document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
            const actif = Number(bouton.dataset.index) === index;
            bouton.setAttribute("aria-pressed", actif ? "true" : "false");
            bouton.classList.toggle("bouton-actif", actif);
        });
        detail.innerHTML = `<h3>${soldat.nom}</h3><p>${soldat.description}</p>`;
    };
    document.querySelectorAll(".bouton-soldat").forEach((bouton) => {
        bouton.addEventListener("click", () => afficherSoldat(Number(bouton.dataset.index)));
    });
    let soldatActuel = 0;
    const montrerSoldat = (index) => {
        soldatActuel = (index + faction.soldats.length) % faction.soldats.length;
        afficherSoldat(soldatActuel);
    };
    document.getElementById("soldat-precedent").addEventListener("click", () => montrerSoldat(soldatActuel - 1));
    document.getElementById("soldat-suivant").addEventListener("click", () => montrerSoldat(soldatActuel + 1));
    const indexFaction = factionsGalaxie.findIndex((f) => f.nom === faction.nom);
    document.getElementById("faction-precedente").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction - 1 + factionsGalaxie.length) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("faction-suivante").addEventListener("click", () => {
        afficherFaction(factionsGalaxie[(indexFaction + 1) % factionsGalaxie.length]);
        zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    afficherSoldat(0);
}

boutonsFactions.innerHTML = factionsGalaxie.map((faction) =>
    `<button type="button" class="bouton-faction ${classeCote(faction.cote)}" style="--couleur-faction:${couleursFactions[faction.nom] || "#e10600"}" data-nom="${faction.nom}" aria-pressed="false">${faction.nom}</button>`
).join("");
document.querySelectorAll(".bouton-faction").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const faction = factionsGalaxie.find((f) => f.nom === bouton.dataset.nom);
        if (faction) {
            afficherFaction(faction);
            zoneFaction.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});
afficherFaction(factionsGalaxie[0]);
