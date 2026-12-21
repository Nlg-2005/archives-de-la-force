// ATELIER.JS — Atelier sabre laser : choix couleur/type/manche/cristal, aperçu en direct.
// Mots-clés : const = boîte fixe · function = recette · querySelectorAll = retrouve tous · addEventListener = écoute un événement.
// Choix possibles : d'abord les couleurs de lame (nom, couleur, sens, porteurs).
const couleursLames = [
    { nom: "Bleu Jedi", couleur: "#38bdf8", sens: "La lame des Gardiens Jedi, protecteurs de la République, comme Obi-Wan et Anakin jeune.", porteurs: "Obi-Wan Kenobi, Anakin Skywalker, Luke jeune" },
    { nom: "Vert", couleur: "#22c55e", sens: "La lame des Consulaires Jedi, sages et diplomates, comme Yoda et Qui-Gon Jinn.", porteurs: "Yoda, Qui-Gon Jinn, Luke Skywalker" },
    { nom: "Rouge Sith", couleur: "#ff2a1f", sens: "La lame des Sith, née d'un cristal kyber saigné par la haine et la douleur.", porteurs: "Dark Vador, Dark Maul, Palpatine" },
    { nom: "Violet", couleur: "#a855f7", sens: "La lame rare de Mace Windu, entre lumière et obscurité, maîtrisée sans y succomber.", porteurs: "Mace Windu" },
    { nom: "Jaune", couleur: "#facc15", sens: "La lame des Sentinelles Jedi et des gardes du Temple, comme celle de Rey à la fin de son voyage.", porteurs: "Gardes du Temple, Rey" },
    { nom: "Orange", couleur: "#f97316", sens: "Une lame rare et ardente, portée par les Jedi des marges comme Cal Kestis.", porteurs: "Cal Kestis, Baylan Skoll" },
    { nom: "Blanc", couleur: "#f8fafc", sens: "La lame purifiée d'Ahsoka Tano, qui a lavé les cristaux saignés d'un Inquisiteur.", porteurs: "Ahsoka Tano" },
    { nom: "Noir", couleur: "#1f2937", sens: "Le sabre noir de Mandalore, lame unique au halo blanc, symbole du pouvoir mandalorien.", porteurs: "Tarre Vizsla, Bo-Katan, Din Djarin" },
    { nom: "Cyan", couleur: "#06b6d4", sens: "Une lame turquoise lumineuse, entre le bleu des Gardiens et le vert des Consulaires.", porteurs: "Jedi de la Haute République" },
    { nom: "Rose", couleur: "#ec4899", sens: "Une lame magenta rare et éclatante, presque provocante dans la pénombre.", porteurs: "Rares Jedi des marges" },
    { nom: "Indigo", couleur: "#6366f1", sens: "Un bleu-violet profond, lame des Jedi qui marchent à la frontière de l'obscurité.", porteurs: "Sentinelles de l'Ordre" },
    { nom: "Doré", couleur: "#eab308", sens: "Une lame d'or pur, éclatante comme un soleil, proche du jaune des gardes du Temple.", porteurs: "Gardes du Temple Jedi" },
    { nom: "Argent", couleur: "#e2e8f0", sens: "Une lame argentée froide et nette, pure comme le beskar poli.", porteurs: "Chevaliers errants" },
    { nom: "Turquoise", couleur: "#14b8a6", sens: "Le vert-bleu des océans de Mon Cala, lame apaisée et fluide.", porteurs: "Jedi consulaires" }
];
// Types de lame possibles, avec la classe de style de leur forme.
const typesLames = [
    { nom: "Lame simple", classe: "type-simple", sens: "Le sabre classique des Jedi et des Sith, équilibré et polyvalent." },
    { nom: "Double lame", classe: "type-double", sens: "Deux lames opposées, l'arme terrifiante de Dark Maul et des Inquisiteurs." },
    { nom: "Garde croisée", classe: "type-croisee", sens: "Des lames latérales en garde, comme le sabre ancestral de Kylo Ren." },
    { nom: "Lame instable", classe: "type-instable", sens: "Une lame qui crépite et crache des étincelles, cristal fissuré, puissance brute." },
    { nom: "Lame courbée", classe: "type-courbee", sens: "Le manche courbé du Comte Dooku, fait pour l'escrime élégante du Makashi." },
    { nom: "Shoto court", classe: "type-shoto", sens: "Une lame courte d'appoint, tenue dans la main faible comme le shoto d'Ahsoka." },
    { nom: "Pique laser", classe: "type-pique", sens: "Un long manche de garde, comme les piques des gardes du Temple et de la Garde royale." },
    { nom: "Fouet laser", classe: "type-fouet", sens: "Une lame flexible qui ondule comme un fouet, arme rare et imprévisible." },
    { nom: "Double rotatif", classe: "type-rotatif", sens: "La double lame tournante des Inquisiteurs, qui peut même servir à voler." }
];
// Manches possibles, chacun avec sa couleur.
const manches = [
    { nom: "Argenté classique", couleur: "#c7ccd4", sens: "Le manche Jedi traditionnel, acier poli et lignes épurées." },
    { nom: "Noir Sith", couleur: "#111827", sens: "Un manche sombre et agressif, fait pour intimider avant même d'allumer la lame." },
    { nom: "Doré", couleur: "#d4a017", sens: "Le manche orné des maîtres et des gardes du Temple, prestige et cérémonie." },
    { nom: "Bois de wroshyr", couleur: "#92400e", sens: "Le bois sacré de Kashyyyk, comme le sabre du jeune Jedi wookiee Gungi." },
    { nom: "Beskar", couleur: "#9ca3af", sens: "L'acier mandalorien quasi indestructible, capable de résister à une lame." },
    { nom: "Cuir sombre", couleur: "#78350f", sens: "Un grip en cuir tressé, prise ferme et aspect de guerrier des marges." },
    { nom: "Os sculpté", couleur: "#e7e5e4", sens: "Un manche taillé dans l'os, trophée des chasseurs et des Sith anciens." },
    { nom: "Cristal visible", couleur: "#7dd3fc", sens: "Un manche transparent qui laisse voir le cristal kyber briller à l'intérieur." },
    { nom: "Manche long", couleur: "#475569", sens: "Un manche allongé à deux mains, comme celui de la double lame de Maul." },
    { nom: "Bronze ancien", couleur: "#b45309", sens: "Le bronze patiné des sabres de l'Ancienne République, lourds et nobles." }
];
// Cristaux possibles (nom et sens).
const cristaux = [
    { nom: "Kyber classique", sens: "Le cristal vivant d'Ilum ou de Jedha, qui choisit son Jedi autant qu'il est choisi." },
    { nom: "Cristal saigné", sens: "Un kyber torturé par le côté obscur jusqu'à saigner en rouge : la voie des Sith." },
    { nom: "Cristal purifié", sens: "Un cristal saigné lavé par la lumière, redevenu blanc comme ceux d'Ahsoka." },
    { nom: "Cristal de synthèse", sens: "Fabriqué en laboratoire, puissant mais instable, utilisé par les Sith de l'Empire." },
    { nom: "Perle de dragon Krayt", sens: "La perle rare du ventre d'un dragon Krayt de Tatooine, puissante et capricieuse." },
    { nom: "Cristal pontite", sens: "Le cristal d'Adéga, réputé le plus pur, qui apaise celui qui le porte." },
    { nom: "Cristal rubat", sens: "Le cristal de Phemis, qui rend la lame plus nette et plus facile à guider." },
    { nom: "Cristal opila", sens: "Le cristal qui intensifie la lame jusqu'à percer presque tout." }
];

// Choix actuels du visiteur : au départ, le premier de chaque liste ([0]).
const choix = { couleur: couleursLames[0], type: typesLames[0], manche: manches[0], cristal: cristaux[0] };

// Fabrique les boutons d'une zone de choix (zone, liste, choix à modifier).
function boutons(idZone, liste, cle) {
    // Zone HTML où mettre les boutons.
    const zone = document.getElementById(idZone);
    // Remplit la zone : un bouton par choix de la liste.
    zone.innerHTML = liste.map((item, i) =>
        `<button type="button" class="bouton-faction" data-index="${i}" aria-pressed="${i === 0}" style="--couleur-faction:${item.couleur || "#e10600"}">${item.nom}</button>`).join("");
    // Pour chaque bouton créé…
    zone.querySelectorAll(".bouton-faction").forEach((bouton) => {
        // …brancher un clic.
        bouton.addEventListener("click", () => {
            // Au clic : range le choix cliqué dans les choix actuels.
            choix[cle] = liste[Number(bouton.dataset.index)];
            // Marque ce bouton comme actif, les autres non.
            zone.querySelectorAll(".bouton-faction").forEach((b) =>
                b.setAttribute("aria-pressed", String(b === bouton)));
            // Rallume le sabre avec les nouveaux choix.
            allumerSabre();
        });
    });
}

// Redessine le sabre et sa fiche selon les choix actuels.
function allumerSabre() {
    // Cadre du sabre et sabre lui-même dans la page.
    const cadre = document.getElementById("cadre-sabre");
    const sabre = document.getElementById("sabre");
    // Applique la couleur choisie au halo du cadre.
    cadre.style.setProperty("--couleur-faction", choix.couleur.couleur);
    // Forme selon le type choisi ; étiquette spéciale si lame noire.
    sabre.className = "sabre " + choix.type.classe + (choix.couleur.nom === "Noir" ? " lame-noire" : "");
    // Couleurs de lame et de manche, lues par le CSS.
    sabre.style.setProperty("--couleur-lame", choix.couleur.couleur);
    sabre.style.setProperty("--couleur-manche", choix.manche.couleur);
    // Pour chaque morceau de lame (lame principale, gardes)…
    sabre.querySelectorAll(".lame, .garde-croisee").forEach((lame) => {
        // Si lame noire : fond noir bordé de blanc ; sinon, réglages effacés.
        if (choix.couleur.nom === "Noir") {
            lame.style.background = "linear-gradient(90deg, #000, #1f2937 50%, #000)";
            lame.style.border = "2px solid #f8fafc";
        } else {
            lame.style.background = "";
            lame.style.border = "";
        }
    });
    // Petit rallumage : on enlève puis remet l'étiquette pour rejouer l'animation.
    sabre.classList.remove("sabre-allume");
    void sabre.offsetWidth;
    sabre.classList.add("sabre-allume");
    // Remplit la fiche du sabre : lame, type, manche, cristal, porteurs.
    document.getElementById("fiche-sabre").innerHTML = `
        <h2 class="titre-faction">Ton sabre</h2>
        <p><strong>Lame ${choix.couleur.nom.toLowerCase()}</strong> — ${choix.couleur.sens}</p>
        <p><strong>${choix.type.nom}</strong> — ${choix.type.sens}</p>
        <p><strong>Manche ${choix.manche.nom.toLowerCase()}</strong> — ${choix.manche.sens}</p>
        <p><strong>${choix.cristal.nom}</strong> — ${choix.cristal.sens}</p>
        <p class="accroche-planete">Porté par : ${choix.couleur.porteurs}</p>`;
}

// Fabrique les quatre zones de boutons, puis premier allumage par défaut.
boutons("choix-couleur", couleursLames, "couleur");
boutons("choix-type", typesLames, "type");
boutons("choix-manche", manches, "manche");
boutons("choix-cristal", cristaux, "cristal");
allumerSabre();
