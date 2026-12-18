// Page Factions : boutons de factions, puis boutons de soldats.
const boutonsFactions = document.getElementById("boutons-factions");
const zoneFaction = document.getElementById("presentation-faction");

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
    "Alliance rebelle": illustrationsFactions.rebellion
};

const galeriesOfficielles = {
    "Ordre Jedi": "https://starwars.fandom.com/wiki/Jedi_Order",
    "Sith": "https://starwars.fandom.com/wiki/Sith",
    "République galactique": "https://starwars.fandom.com/wiki/Galactic_Republic",
    "Confédération des Systèmes Indépendants (Séparatistes)": "https://starwars.fandom.com/wiki/Confederacy_of_Independent_Systems",
    "Empire galactique": "https://starwars.fandom.com/wiki/Galactic_Empire",
    "Alliance rebelle": "https://starwars.fandom.com/wiki/Alliance_to_Restore_the_Republic",
    "Nouvelle République": "https://starwars.fandom.com/wiki/New_Republic",
    "Premier Ordre": "https://starwars.fandom.com/wiki/First_Order",
    "Résistance": "https://starwars.fandom.com/wiki/Resistance",
    "Mandaloriens": "https://starwars.fandom.com/wiki/Mandalorian",
    "Cartel des Hutts": "https://starwars.fandom.com/wiki/Hutt_Clan",
    "Syndicat Pyke": "https://starwars.fandom.com/wiki/Pyke_Syndicate",
    "Crimson Dawn (Aube écarlate)": "https://starwars.fandom.com/wiki/Crimson_Dawn",
    "Soleil Noir": "https://starwars.fandom.com/wiki/Black_Sun",
    "Guilde des chasseurs de primes": "https://starwars.fandom.com/wiki/Bounty_Hunters%27_Guild"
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
    zoneFaction.innerHTML = `
        <p class="etiquette-planete">${faction.cote}</p>
        <h2 class="titre-faction">${faction.nom}</h2>
        ${imagesFactions[faction.nom] ? `<img class="image-faction" src="${imagesFactions[faction.nom]}" alt="Illustration originale : ${faction.nom}">` : ""}
        <p class="lien-galerie"><a href="${galeriesOfficielles[faction.nom]}" target="_blank" rel="noopener">Voir les photos officielles des films, séries et jeux sur Wookieepedia ↗</a></p>
        <section class="section-planete"><h2>Présentation</h2><p>${faction.presentation}</p></section>
        <section class="section-planete"><h2>Histoire</h2><p>${faction.histoire}</p></section>
        <section class="section-planete"><h2>Organisation</h2><p>${faction.organisation}</p></section>
        <section class="section-planete">
            <h2>Ses soldats et combattants</h2>
            <div class="boutons-soldats" role="group" aria-label="Choisir un soldat">${soldats}</div>
            <div id="detail-soldat" class="detail-soldat"></div>
        </section>`;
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
