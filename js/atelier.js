// Atelier sabre laser : le visiteur forge son sabre, aperçu en direct.
const couleursLames = [
    { nom: "Bleu Jedi", couleur: "#38bdf8", sens: "La lame des Gardiens Jedi, protecteurs de la République, comme Obi-Wan et Anakin jeune.", porteurs: "Obi-Wan Kenobi, Anakin Skywalker, Luke jeune" },
    { nom: "Vert", couleur: "#22c55e", sens: "La lame des Consulaires Jedi, sages et diplomates, comme Yoda et Qui-Gon Jinn.", porteurs: "Yoda, Qui-Gon Jinn, Luke Skywalker" },
    { nom: "Rouge Sith", couleur: "#ff2a1f", sens: "La lame des Sith, née d'un cristal kyber saigné par la haine et la douleur.", porteurs: "Dark Vador, Dark Maul, Palpatine" },
    { nom: "Violet", couleur: "#a855f7", sens: "La lame rare de Mace Windu, entre lumière et obscurité, maîtrisée sans y succomber.", porteurs: "Mace Windu" },
    { nom: "Jaune", couleur: "#facc15", sens: "La lame des Sentinelles Jedi et des gardes du Temple, comme celle de Rey à la fin de son voyage.", porteurs: "Gardes du Temple, Rey" },
    { nom: "Orange", couleur: "#f97316", sens: "Une lame rare et ardente, portée par les Jedi des marges comme Cal Kestis.", porteurs: "Cal Kestis, Baylan Skoll" },
    { nom: "Blanc", couleur: "#f8fafc", sens: "La lame purifiée d'Ahsoka Tano, qui a lavé les cristaux saignés d'un Inquisiteur.", porteurs: "Ahsoka Tano" },
    { nom: "Noir", couleur: "#1f2937", sens: "Le sabre noir de Mandalore, lame unique au halo blanc, symbole du pouvoir mandalorien.", porteurs: "Tarre Vizsla, Bo-Katan, Din Djarin" }
];
const typesLames = [
    { nom: "Lame simple", classe: "type-simple", sens: "Le sabre classique des Jedi et des Sith, équilibré et polyvalent." },
    { nom: "Double lame", classe: "type-double", sens: "Deux lames opposées, l'arme terrifiante de Dark Maul et des Inquisiteurs." },
    { nom: "Garde croisée", classe: "type-croisee", sens: "Des lames latérales en garde, comme le sabre ancestral de Kylo Ren." },
    { nom: "Lame instable", classe: "type-instable", sens: "Une lame qui crépite et crache des étincelles, cristal fissuré, puissance brute." },
    { nom: "Lame courbée", classe: "type-courbee", sens: "Le manche courbé du Comte Dooku, fait pour l'escrime élégante du Makashi." }
];
const manches = [
    { nom: "Argenté classique", couleur: "#c7ccd4", sens: "Le manche Jedi traditionnel, acier poli et lignes épurées." },
    { nom: "Noir Sith", couleur: "#111827", sens: "Un manche sombre et agressif, fait pour intimider avant même d'allumer la lame." },
    { nom: "Doré", couleur: "#d4a017", sens: "Le manche orné des maîtres et des gardes du Temple, prestige et cérémonie." },
    { nom: "Bois de wroshyr", couleur: "#92400e", sens: "Le bois sacré de Kashyyyk, comme le sabre du jeune Jedi wookiee Gungi." },
    { nom: "Beskar", couleur: "#9ca3af", sens: "L'acier mandalorien quasi indestructible, capable de résister à une lame." }
];
const cristaux = [
    { nom: "Kyber classique", sens: "Le cristal vivant d'Ilum ou de Jedha, qui choisit son Jedi autant qu'il est choisi." },
    { nom: "Cristal saigné", sens: "Un kyber torturé par le côté obscur jusqu'à saigner en rouge : la voie des Sith." },
    { nom: "Cristal purifié", sens: "Un cristal saigné lavé par la lumière, redevenu blanc comme ceux d'Ahsoka." },
    { nom: "Cristal de synthèse", sens: "Fabriqué en laboratoire, puissant mais instable, utilisé par les Sith de l'Empire." }
];

const choix = { couleur: couleursLames[0], type: typesLames[0], manche: manches[0], cristal: cristaux[0] };

function boutons(idZone, liste, cle) {
    const zone = document.getElementById(idZone);
    zone.innerHTML = liste.map((item, i) =>
        `<button type="button" class="bouton-faction" data-index="${i}" aria-pressed="${i === 0}" style="--couleur-faction:${item.couleur || "#e10600"}">${item.nom}</button>`).join("");
    zone.querySelectorAll(".bouton-faction").forEach((bouton) => {
        bouton.addEventListener("click", () => {
            choix[cle] = liste[Number(bouton.dataset.index)];
            zone.querySelectorAll(".bouton-faction").forEach((b) =>
                b.setAttribute("aria-pressed", String(b === bouton)));
            allumerSabre();
        });
    });
}

function allumerSabre() {
    const cadre = document.getElementById("cadre-sabre");
    const sabre = document.getElementById("sabre");
    cadre.style.setProperty("--couleur-faction", choix.couleur.couleur);
    sabre.className = "sabre " + choix.type.classe + (choix.couleur.nom === "Noir" ? " lame-noire" : "");
    sabre.style.setProperty("--couleur-lame", choix.couleur.couleur);
    sabre.style.setProperty("--couleur-manche", choix.manche.couleur);
    // Petit rallumage à chaque changement.
    sabre.classList.remove("sabre-allume");
    void sabre.offsetWidth;
    sabre.classList.add("sabre-allume");
    document.getElementById("fiche-sabre").innerHTML = `
        <h2 class="titre-faction">Ton sabre</h2>
        <p><strong>Lame ${choix.couleur.nom.toLowerCase()}</strong> — ${choix.couleur.sens}</p>
        <p><strong>${choix.type.nom}</strong> — ${choix.type.sens}</p>
        <p><strong>Manche ${choix.manche.nom.toLowerCase()}</strong> — ${choix.manche.sens}</p>
        <p><strong>${choix.cristal.nom}</strong> — ${choix.cristal.sens}</p>
        <p class="accroche-planete">Porté par : ${choix.couleur.porteurs}</p>`;
}

boutons("choix-couleur", couleursLames, "couleur");
boutons("choix-type", typesLames, "type");
boutons("choix-manche", manches, "manche");
boutons("choix-cristal", cristaux, "cristal");
allumerSabre();
