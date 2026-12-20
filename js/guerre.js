// Guerre Galactique : campagne militaire tour par tour.
// Couleurs par camp, heros, trajets de flotte visibles, batailles probabilistes.
const FACTIONS = [
  { id:"republique", nom:"République galactique", couleur:"#38bdf8", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Alderaan","Corellia"], reserves:["Naboo","Kamino"], rival:"separatistes",
    desc:"La grande armée clone, menée par les Jedi. Équilibrée, disciplinée, immense.",
    unites:["croiseurs Venator","chasseurs ARC-170","soldats clones de la 501e","canonnières LAAT","généraux Jedi"],
    heros:[
      { nom:"Obi-Wan Kenobi", titre:"Maître Jedi, le Négociateur", desc:"Calme et défense parfaite : moins de pertes, moral solide.", puissance:1.12, pertes:0.75, moral:4 },
      { nom:"Anakin Skywalker", titre:"Le héros sans peur", desc:"Assaut fulgurant : grosse puissance, mais il fonce tête baissée.", puissance:1.28, pertes:1.15, moral:2 },
      { nom:"Yoda", titre:"Grand Maître de l'Ordre", desc:"Sagesse et Force : les troupes tiennent bon, le moral grimpe.", puissance:1.18, pertes:0.85, moral:8 }
    ],
    puissance:1.0, nombre:1.1, moral:75, ressources:70, flotte:105,
    speciale:{ nom:"Charge Jedi", desc:"Les Jedi mènent l'assaut au sol : gros bonus au débarquement.", bonus:1.32, cout:10 } },
  { id:"separatistes", nom:"Séparatistes", couleur:"#a78bfa", capitale:"Geonosis", base:"Geonosis", depart:["Geonosis","Mustafar","Utapau"], reserves:["Kamino","Felucia"], rival:"republique",
    desc:"Des milliards de droïdes de combat. Faibles un par un, écrasants en masse.",
    unites:["frégates Munificent","chasseurs vautours","droïdes B1 en vagues","super droïdes B2","chars AAT"],
    heros:[
      { nom:"Général Grievous", titre:"Chasseur de Jedi", desc:"Terreur au sol : puissance brute, pertes lourdes assumées.", puissance:1.25, pertes:1.2, moral:0 },
      { nom:"Comte Dooku", titre:"Seigneur Tyranus", desc:"Stratège froid : bataille précise, peu de gaspillage.", puissance:1.18, pertes:0.8, moral:3 },
      { nom:"Asajj Ventress", titre:"Assassin du côté obscur", desc:"Frappes dans l'ombre : efficace et économe en troupes.", puissance:1.15, pertes:0.7, moral:1 }
    ],
    puissance:0.85, nombre:1.5, moral:62, ressources:80, flotte:125,
    speciale:{ nom:"Vague de droïdes", desc:"On noie l'ennemi sous le nombre : pression énorme.", bonus:1.24, cout:5 } },
  { id:"empire", nom:"Empire galactique", couleur:"#e10600", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Mustafar","Scarif"], reserves:["Kamino","Bespin"], rival:"rebelles",
    desc:"Destroyers stellaires, stormtroopers, peur. La machine de guerre la plus puissante.",
    unites:["destroyers stellaires impériaux","chasseurs TIE","stormtroopers","marcheurs AT-AT","bombardiers TIE"],
    heros:[
      { nom:"Dark Vador", titre:"Seigneur Sith, poing de l'Empereur", desc:"Sa seule présence brise les lignes ennemies.", puissance:1.32, pertes:0.9, moral:5 },
      { nom:"Empereur Palpatine", titre:"Maître de la galaxie", desc:"La peur gouverne : moral des troupes au maximum.", puissance:1.15, pertes:0.95, moral:10 },
      { nom:"Grand Amiral Thrawn", titre:"Le stratège chiss", desc:"Il a étudié l'ennemi : bataille chirurgicale, pertes minimales.", puissance:1.2, pertes:0.65, moral:3 }
    ],
    puissance:1.18, nombre:1.05, moral:80, ressources:75, flotte:118,
    speciale:{ nom:"Bombardement orbital", desc:"Les destroyers rasent les défenses depuis l'orbite.", bonus:1.38, cout:15 } },
  { id:"rebelles", nom:"Alliance rebelle", couleur:"#fb923c", capitale:"Hoth", base:"Hoth", depart:["Hoth","Endor","Dagobah"], reserves:["Bespin","Tatooine"], rival:"empire",
    desc:"Petite, mobile, insaisissable. Des X-wing, des héros, et l'espoir comme arme.",
    unites:["croiseurs Mon Calamari","X-wing","commandos rebelles","Y-wing","snowspeeders"],
    heros:[
      { nom:"Luke Skywalker", titre:"Le dernier Jedi", desc:"Un tir impossible, un moral qui s'envole.", puissance:1.24, pertes:0.85, moral:7 },
      { nom:"Leia Organa", titre:"Princesse et générale", desc:"Elle tient la Rébellion ensemble, même sous le feu.", puissance:1.1, pertes:0.8, moral:10 },
      { nom:"Han Solo", titre:"Contrebandier devenu héros", desc:"Imprévisible : coups audacieux, pertes limitées.", puissance:1.16, pertes:0.7, moral:4 }
    ],
    puissance:1.02, nombre:0.9, moral:90, ressources:55, flotte:80,
    speciale:{ nom:"Frappe éclair", desc:"Attaque surprise puis repli : très efficace, peu de pertes.", bonus:1.3, cout:5 } },
  { id:"nouvelle-republique", nom:"Nouvelle République", couleur:"#4ade80", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Alderaan","Naboo"], reserves:["Corellia","Bespin"], rival:"premier-ordre",
    desc:"L'héritière de la Rébellion, devenue un État : flotte régulière et pilotes d'élite.",
    unites:["croiseurs de la Nouvelle République","X-wing T-70","soldats de la République","frégates Nebulon","escadrons de chasse"],
    heros:[
      { nom:"Leia Organa", titre:"Générale et sénatrice", desc:"Autorité naturelle : moral et discipline.", puissance:1.12, pertes:0.8, moral:9 },
      { nom:"Amiral Ackbar", titre:"Le piège, il le voit venir", desc:"Vétéran des grandes batailles spatiales.", puissance:1.18, pertes:0.75, moral:4 },
      { nom:"Mon Mothma", titre:"Chancelière", desc:"La République derrière elle : ressources et moral.", puissance:1.05, pertes:0.9, moral:8 }
    ],
    puissance:1.05, nombre:1.0, moral:78, ressources:70, flotte:98,
    speciale:{ nom:"Escadron d'élite", desc:"Les meilleurs pilotes de la galaxie ouvrent la voie.", bonus:1.3, cout:10 } },
  { id:"premier-ordre", nom:"Premier Ordre", couleur:"#ff2d78", capitale:"Exegol", base:"Exegol", depart:["Exegol","Jakku","Kamino"], reserves:["Felucia","Mandalore"], rival:"resistance",
    desc:"L'héritier fanatique de l'Empire : stormtroopers conditionnés dès l'enfance.",
    unites:["destroyers de classe Resurgent","chasseurs TIE/fo","stormtroopers du Premier Ordre","marcheurs AT-M6","dreadnoughts"],
    heros:[
      { nom:"Kylo Ren", titre:"Maître des Chevaliers de Ren", desc:"Colère dévastatrice, difficile à canaliser.", puissance:1.3, pertes:1.1, moral:3 },
      { nom:"Général Hux", titre:"L'orateur fanatique", desc:"Discours et discipline de fer : le moral tient.", puissance:1.1, pertes:0.9, moral:8 },
      { nom:"Capitaine Phasma", titre:"L'armure chromée", desc:"Ses stormtroopers ne reculent jamais.", puissance:1.18, pertes:0.85, moral:5 }
    ],
    puissance:1.2, nombre:1.0, moral:85, ressources:65, flotte:103,
    speciale:{ nom:"Terreur absolue", desc:"La peur brise le moral ennemi avant le premier tir.", bonus:1.33, cout:10 } },
  { id:"resistance", nom:"Résistance", couleur:"#facc15", capitale:"Ahch-To", base:"Ahch-To", depart:["Ahch-To","Jakku","Takodana"], reserves:["Bespin","Dagobah"], rival:"premier-ordre",
    desc:"Une poignée de pilotes et de héros face à une armée. Chaque victoire compte double.",
    unites:["croiseur Raddus","X-wing de la Résistance","combattants de la Résistance","bombardiers lourds","A-wing"],
    heros:[
      { nom:"Rey", titre:"La Jedi de Jakku", desc:"La Force est avec elle, et avec ses troupes.", puissance:1.26, pertes:0.85, moral:7 },
      { nom:"Poe Dameron", titre:"Le meilleur pilote de la Résistance", desc:"As de l'espace : l'orbite lui appartient.", puissance:1.2, pertes:0.75, moral:5 },
      { nom:"Finn", titre:"Le stormtrooper repenti", desc:"Il connaît l'ennemi de l'intérieur.", puissance:1.12, pertes:0.8, moral:6 }
    ],
    puissance:0.98, nombre:0.82, moral:95, ressources:50, flotte:70,
    speciale:{ nom:"Dernier espoir", desc:"Quand tout semble perdu, la Résistance se bat deux fois plus fort.", bonus:1.42, cout:5 } },
  { id:"mandaloriens", nom:"Mandaloriens", couleur:"#c7d2e0", capitale:"Mandalore", base:"Mandalore", depart:["Mandalore","Tatooine","Geonosis"], reserves:["Utapau","Felucia"], rival:"empire",
    desc:"Le peuple guerrier au beskar. Peu nombreux, mais chacun vaut dix soldats.",
    unites:["vaisseaux de guerre mandaloriens","guerriers en beskar","jetpacks et lance-flammes","chasseurs de primes","commandos mandaloriens"],
    heros:[
      { nom:"Bo-Katan Kryze", titre:"Héritière de Mandalore", desc:"Elle mène les clans au combat, jetpack au dos.", puissance:1.24, pertes:0.85, moral:6 },
      { nom:"Din Djarin", titre:"Le Mandalorien", desc:"« Telle est la voie. » Calme, précis, implacable.", puissance:1.2, pertes:0.7, moral:4 },
      { nom:"Boba Fett", titre:"Le chasseur de primes légendaire", desc:"Il ne rate jamais sa cible. Jamais.", puissance:1.22, pertes:0.75, moral:3 }
    ],
    puissance:1.42, nombre:0.65, moral:88, ressources:60, flotte:75,
    speciale:{ nom:"Assaut en jetpack", desc:"Les guerriers tombent du ciel au cœur des lignes ennemies.", bonus:1.38, cout:10 } }
];

const PLANETES = [
  { nom:"Ahch-To", x:10, y:14, valeur:5, garnison:26, defense:1.1, terrain:"Îles océaniques", couleurs:["#bfe3ff","#2e7fb8","#0b2a4a"], desc:"Île du premier temple Jedi, au bout de la galaxie." },
  { nom:"Alderaan", x:42, y:16, valeur:13, garnison:52, defense:0.95, terrain:"Plaines et montagnes", couleurs:["#d9f7c4","#4caf6d","#123d24"], desc:"Monde de paix et de culture, cœur politique." },
  { nom:"Exegol", x:88, y:13, valeur:10, garnison:68, defense:1.2, terrain:"Monde sombre des Sith", couleurs:["#8a7f9e","#3b3350","#070510"], desc:"Monde caché des Sith, dans les Régions Inconnues." },
  { nom:"Jakku", x:24, y:26, valeur:6, garnison:30, defense:0.9, terrain:"Désert d'épaves", couleurs:["#fff3cf","#d9b878","#6e5226"], desc:"Cimetière de vaisseaux dans le désert." },
  { nom:"Mandalore", x:70, y:20, valeur:12, garnison:64, defense:1.15, terrain:"Dômes et déserts de verre", couleurs:["#e8eef4","#8fa3b8","#2c3a48"], desc:"Monde des guerriers au beskar." },
  { nom:"Coruscant", x:52, y:30, valeur:18, garnison:88, defense:1.1, terrain:"Ville-planète", couleurs:["#ffe9b8","#c98f3d","#4a2c10"], desc:"Capitale galactique, ville-planète." },
  { nom:"Corellia", x:35, y:35, valeur:14, garnison:55, defense:1.0, terrain:"Chantiers navals", couleurs:["#cfe8ff","#5b8fc9","#1c3550"], desc:"Chantiers navals légendaires, patrie des contrebandiers." },
  { nom:"Felucia", x:80, y:37, valeur:8, garnison:44, defense:1.15, terrain:"Jungle fongique", couleurs:["#ffd7f2","#7c4dbd","#241040"], desc:"Jungle fongique où les armées se perdent." },
  { nom:"Takodana", x:14, y:35, valeur:8, garnison:40, defense:1.05, terrain:"Forêts et lac de Maz Kanata", couleurs:["#e4ffd2","#5da85c","#173d1c"], desc:"Château de Maz Kanata, carrefour de contrebandiers et de voyageurs." },
  { nom:"Bespin", x:23, y:43, valeur:12, garnison:46, defense:0.95, terrain:"Cité des nuages", couleurs:["#ffe3c2","#e08a4c","#5c2f12"], desc:"Cité des nuages et gaz tibanna." },
  { nom:"Endor", x:10, y:52, valeur:7, garnison:36, defense:1.1, terrain:"Forêt géante", couleurs:["#d8ffc8","#3f9e4d","#0f3318"], desc:"Lune forestière des Ewoks." },
  { nom:"Kamino", x:89, y:52, valeur:13, garnison:58, defense:1.0, terrain:"Océan et tempêtes", couleurs:["#c9f2ff","#2f7fd0","#0a2c52"], desc:"Usines de clones sur l'océan." },
  { nom:"Kashyyyk", x:64, y:54, valeur:11, garnison:54, defense:1.12, terrain:"Forêts d'arbres géants", couleurs:["#e6ffd0","#57a639","#173d0e"], desc:"Forêts géantes des Wookiees." },
  { nom:"Scarif", x:20, y:64, valeur:11, garnison:50, defense:1.05, terrain:"Archipel tropical fortifié", couleurs:["#d2fff4","#2bb3a3","#0b3d3a"], desc:"Archives impériales sur un monde tropical fortifié." },
  { nom:"Utapau", x:50, y:65, valeur:9, garnison:47, defense:1.08, terrain:"Gouffres-cités", couleurs:["#ffe8c9","#c98a52","#4d2c12"], desc:"Cités creusées dans des gouffres géants." },
  { nom:"Geonosis", x:84, y:69, valeur:12, garnison:60, defense:1.05, terrain:"Désert rocheux et catacombes", couleurs:["#ffd9b0","#c96a35","#4a1e08"], desc:"Usines de droïdes dans les catacombes." },
  { nom:"Naboo", x:33, y:74, valeur:10, garnison:44, defense:0.95, terrain:"Lacs et prairies", couleurs:["#d6ffe0","#43b581","#0e3d2c"], desc:"Monde verdoyant des Gungans et de Theed." },
  { nom:"Hoth", x:13, y:84, valeur:6, garnison:38, defense:1.18, terrain:"Glace et blizzards", couleurs:["#ffffff","#bcd9ea","#5b7d94"], desc:"Monde de glace, base cachée parfaite." },
  { nom:"Tatooine", x:74, y:84, valeur:7, garnison:34, defense:0.9, terrain:"Désert aux deux soleils", couleurs:["#ffedb8","#e0aa54","#6b4214"], desc:"Désert de la Bordure Extérieure, repère de contrebandiers." },
  { nom:"Mustafar", x:42, y:90, valeur:9, garnison:49, defense:1.12, terrain:"Lave et cendres", couleurs:["#ffd2a1","#d63c14","#2b0500"], desc:"Planète de lave, forteresse sombre." },
  { nom:"Dagobah", x:58, y:88, valeur:5, garnison:27, defense:1.15, terrain:"Marais brumeux", couleurs:["#e2f7c8","#6d9e4f","#1e3312"], desc:"Marais brumeux, fort dans la Force." }
];
const OBJECTIF_PLANETES = 16;

const TACTIQUES = [
  { id:"frontal", nom:"Assaut frontal", desc:"Toute la puissance, face à face. Efficace, coûteux en vies.", mult:1.15, pertes:1.3 },
  { id:"embuscade", nom:"Embuscade", desc:"On frappe par surprise : moins de pertes, effet de choc.", mult:1.05, pertes:0.6 },
  { id:"blocus", nom:"Blocus orbital", desc:"On étrangle la planète depuis l'espace, lentement mais sûrement.", mult:0.95, pertes:0.4 },
  { id:"infiltration", nom:"Infiltration", desc:"Commandos dans l'ombre : risqué, mais peut tout renverser.", mult:1.02, pertes:0.5 }
];
const DEPLOIEMENTS = [
  { id:"petite", nom:"Petite flotte", force:30, cout:10 },
  { id:"moyenne", nom:"Flotte moyenne", force:50, cout:20 },
  { id:"grande", nom:"Grande armada", force:78, cout:35 }
];
const DIFFICULTES = [
  { id:"facile", nom:"Facile", multEnnemi:0.85, multIA:0.75, agressivite:0.6 },
  { id:"normal", nom:"Normal", multEnnemi:1.15, multIA:0.95, agressivite:0.8 },
  { id:"difficile", nom:"Difficile", multEnnemi:1.45, multIA:1.2, agressivite:0.95 }
];
const EVENEMENTS = [
  { texte:"Des renforts arrivent d'un monde allié : +20 de flotte.", effet:e=>{e.flotte+=20;} },
  { texte:"Un convoi de ravitaillement est intercepté : -15 ressources.", effet:e=>{e.ressources=Math.max(0,e.ressources-15);} },
  { texte:"Tempête ionique : les communications sont coupées, le moral baisse.", effet:e=>{e.moral=Math.max(0,e.moral-8);} },
  { texte:"Un discours galvanise les troupes : le moral remonte.", effet:e=>{e.moral=Math.min(100,e.moral+10);} },
  { texte:"Des marchands vendent du matériel au front : +20 ressources.", effet:e=>{e.ressources+=20;} },
  { texte:"Un espion ennemi est démasqué dans l'état-major : les plans sont changés en urgence.", effet:e=>{e.moral=Math.max(0,e.moral-5);} },
  { texte:"Des volontaires affluent aux centres de recrutement : +12 de flotte, moral en hausse.", effet:e=>{e.flotte+=12; e.moral=Math.min(100,e.moral+5);} }
];

// ---- Formules pures (simulables en Node) ----
function facteurMoral(moral) { return 0.78 + moral / 250; } // 50 -> 0.98, 75 -> 1.08, 95 -> 1.16
function forceAttaque(opts) {
  const heros = opts.heros || { puissance:1 };
  return opts.deploiement * opts.faction.puissance * opts.faction.nombre *
    opts.tactiqueMult * heros.puissance * facteurMoral(opts.moral);
}
function forceDefense(opts) {
  const heros = opts.herosDefenseur || { puissance:1 };
  // Le heros defenseur ne compte qu'a moitie : il defend, il ne mene pas la charge.
  const bonusHeros = 1 + (heros.puissance - 1) * 0.55;
  return opts.garnison * (opts.defensePlanete || 1) * opts.multCamp * bonusHeros;
}
function probabiliteVictoire(forceAtt, forceDef) {
  const ratio = Math.max(0.05, forceAtt / Math.max(1, forceDef));
  const p = 1 / (1 + Math.exp(-4.0 * Math.log(ratio)));
  return Math.min(0.96, Math.max(0.04, p));
}
function resoudreBataille(opts, rng) {
  const alea = rng || Math.random;
  const fAtt = forceAttaque(opts) * (0.68 + alea() * 0.64);
  const fDef = forceDefense(opts) * (0.72 + alea() * 0.56);
  const victoire = fAtt > fDef;
  const marge = fAtt / Math.max(1, fDef);
  const pertesMult = (opts.tactiquePertes || 1) * ((opts.heros && opts.heros.pertes) || 1);
  const pertesAtt = Math.max(3, fDef * 0.5 * pertesMult * (0.8 + alea() * 0.4) * (victoire ? 1 : 1.25));
  const pertesDef = Math.max(3, fAtt * 0.55 * (0.8 + alea() * 0.4) * (victoire ? 1.15 : 0.85));
  let issue;
  if (victoire && marge > 1.7) issue = "victoire-ecrasante";
  else if (victoire && marge > 1.15) issue = "victoire";
  else if (victoire) issue = "victoire-couteuse";
  else if (marge > 0.82) issue = "defaite-serree";
  else if (marge > 0.55) issue = "defaite";
  else issue = "deroute";
  return { victoire, marge, issue, forceAtt:fAtt, forceDef:fDef, pertesAtt, pertesDef };
}
function distancePlanetes(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function dureeTrajetMs(a, b) {
  // Distance courte ~1,6 s, traversee de la galaxie ~5 s.
  return Math.round(Math.min(5200, 1300 + distancePlanetes(a, b) * 52));
}

// ---- Etat de la partie ----
let etat = null;
let factionChoisie = null;
let difficulteChoisie = DIFFICULTES[1];
let cible = null, tactiqueChoisie = TACTIQUES[0], deploiementChoisi = DEPLOIEMENTS[1];
let herosChoisi = null;
let enBataille = false;
let retraiteDemandee = false;

const $ = id => document.getElementById(id);
const hasard = (min, max) => min + Math.random() * (max - min);
const entier = n => Math.round(n).toLocaleString("fr-FR");
const choixHasard = arr => arr[Math.floor(Math.random() * arr.length)];

function journal(texte, classe) {
  const p = document.createElement("p");
  if (classe) p.className = classe;
  p.textContent = texte;
  $("journal").appendChild(p);
  $("journal").scrollTop = $("journal").scrollHeight;
}
function attendre(ms) { return new Promise(r => setTimeout(r, ms)); }

function afficherFactions() {
  const grille = $("grille-factions");
  grille.innerHTML = "";
  FACTIONS.forEach(f => {
    const rival = FACTIONS.find(x => x.id === f.rival);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "carte-faction-guerre" + (factionChoisie === f ? " choisie" : "");
    b.style.setProperty("--couleur-faction", f.couleur);
    b.innerHTML = `<strong><span class="pastille-camp" style="background:${f.couleur}"></span>${f.nom}</strong>
      <span>Départ : ${f.depart.join(", ")} (★ ${f.capitale}) — ennemi : <span style="color:${rival.couleur}">${rival.nom}</span></span>
      <span>${f.desc}</span>
      <span class="forces">Forces : ${f.unites.join(", ")}.</span>
      <span class="forces">Héros : ${f.heros.map(h => h.nom).join(" · ")}</span>
      <span class="forces">Tactique spéciale : ${f.speciale.nom} — ${f.speciale.desc}</span>`;
    b.addEventListener("click", () => {
      factionChoisie = f;
      document.documentElement.style.setProperty("--couleur-joueur", f.couleur);
      document.documentElement.style.setProperty("--couleur-ennemi", rival.couleur);
      afficherFactions();
      $("bouton-commencer").disabled = false;
      $("bouton-commencer").style.background = f.couleur;
      $("bouton-commencer").style.borderColor = f.couleur;
      $("bouton-commencer").style.color = "#050505";
    });
    grille.appendChild(b);
  });
  const diff = $("choix-difficulte");
  diff.innerHTML = "";
  DIFFICULTES.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (difficulteChoisie === d ? " choisi" : "");
    if (factionChoisie && difficulteChoisie === d) { b.style.background = factionChoisie.couleur; b.style.borderColor = factionChoisie.couleur; b.style.color = "#050505"; }
    b.textContent = d.nom;
    b.addEventListener("click", () => { difficulteChoisie = d; afficherFactions(); });
    diff.appendChild(b);
  });
}

function preparerHeros(faction) {
  return faction.heros.map(h => ({ ...h, indisponible:0 }));
}
function herosDisponibles(liste) { return liste.filter(h => h.indisponible <= 0); }

function nouvelleCampagne() {
  const f = factionChoisie;
  const rival = FACTIONS.find(x => x.id === f.rival);
  const planetes = PLANETES.map(p => ({ ...p, proprietaire:"neutre", garnisonActuelle:p.garnison }));
  // Departs lore : chaque faction demarre sur ses planetes emblematiques.
  // En cas de chevauchement (ex. Jakku), le rival prend ses planetes de reserve.
  const parNom = nom => planetes.find(p => p.nom === nom);
  const installerDepart = (faction, prop, garnisonCapitale, garnisons) => {
    const choisies = [];
    [...faction.depart, ...faction.reserves].forEach(nom => {
      if (choisies.length >= 3) return;
      const p = parNom(nom);
      if (p && p.proprietaire === "neutre") choisies.push(p);
    });
    choisies.forEach((p, i) => {
      p.proprietaire = prop;
      p.garnisonActuelle = i === 0 ? garnisonCapitale : garnisons[i - 1];
    });
    return choisies[0];
  };
  const capJoueur = installerDepart(f, "joueur", 85, [52, 46]);
  const capEnnemi = installerDepart(rival, "ennemi", 90, [58, 52]);
  capJoueur.capitaleJoueur = true;
  capEnnemi.capitaleEnnemi = true;
  etat = { faction:f, rival, planetes, capJoueur, capEnnemi, tour:1,
    flotte:f.flotte, moral:f.moral, ressources:f.ressources, fini:false,
    herosJoueur:preparerHeros(f), herosEnnemi:preparerHeros(rival),
    victoiresSuite:0, batailles:0, victoires:0, historique:[] };
  cible = null; enBataille = false; retraiteDemandee = false;
  herosChoisi = etat.herosJoueur[0];
  tactiqueChoisie = TACTIQUES[0]; deploiementChoisi = DEPLOIEMENTS[1];
  document.documentElement.style.setProperty("--couleur-joueur", f.couleur);
  document.documentElement.style.setProperty("--couleur-ennemi", rival.couleur);
  $("ecran-choix").hidden = true;
  $("ecran-fin").hidden = true;
  $("ecran-guerre").hidden = false;
  $("journal").innerHTML = "";
  journal(`— Campagne de la ${f.nom} contre ${rival.nom} —`, "journal-titre");
  journal(`La guerre éclate. Tu tiens ${f.depart.join(", ")} ; ta capitale ${capJoueur.nom} tient bon avec ${f.heros.map(h=>h.nom).join(", ")} à la tête des armées. En face, ${rival.nom} contrôle ${capEnnemi.nom} et avance déjà. Conquiers ${OBJECTIF_PLANETES} planètes sur ${planetes.length}, dont ${capEnnemi.nom}, ou tout s'effondrera.`);
  journal(`Choisis une planète, un héros, une tactique : ta flotte partira d'une de tes planètes et voyagera jusqu'à la cible avant la bataille. Plus c'est loin, plus le trajet est long.`);
  afficherTout();
}

function territoires() { return etat.planetes.filter(p => p.proprietaire === "joueur").length; }
function territoiresEnnemi() { return etat.planetes.filter(p => p.proprietaire === "ennemi").length; }
function revenu() { return etat.planetes.filter(p => p.proprietaire === "joueur").reduce((s,p) => s + p.valeur, 0); }
function planeteDepart(ciblePlanete, camp) {
  const miennes = etat.planetes.filter(p => p.proprietaire === camp);
  if (!miennes.length) return camp === "joueur" ? etat.capJoueur : etat.capEnnemi;
  return miennes.sort((a,b) => distancePlanetes(a,ciblePlanete) - distancePlanetes(b,ciblePlanete))[0];
}
function herosEnnemiPour(planete) {
  const dispo = herosDisponibles(etat.herosEnnemi);
  if (!dispo.length) return null;
  if (planete.capitaleEnnemi) return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  // En difficile, l'ennemi envoie plus souvent son meilleur heros.
  if (difficulteChoisie.id === "difficile" && Math.random() < 0.55)
    return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  return choixHasard(dispo);
}
function estimationCible() {
  if (!cible || cible.proprietaire === "joueur") return null;
  const depart = planeteDepart(cible, "joueur");
  const fAtt = forceAttaque({ deploiement:deploiementChoisi.force, faction:etat.faction,
    tactiqueMult:tactiqueChoisie.mult, heros:herosChoisi, moral:etat.moral });
  const multCamp = cible.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 1.0;
  const fDef = forceDefense({ garnison:cible.garnisonActuelle, defensePlanete:cible.defense,
    multCamp, herosDefenseur: herosDefenseurDe(cible) });
  return { depart, duree:dureeTrajetMs(depart, cible), distance:distancePlanetes(depart, cible),
    chance:probabiliteVictoire(fAtt, fDef) };
}


function menacePlanete(p) {
  const score = p.garnisonActuelle * p.defense;
  if (score < 42) return { niveau:1, nom:"faible" };
  if (score < 62) return { niveau:2, nom:"modérée" };
  if (score < 85) return { niveau:3, nom:"forte" };
  return { niveau:4, nom:"redoutable" };
}
function herosDefenseurDe(p) {
  if (!p || p.proprietaire === "neutre") return null;
  const liste = p.proprietaire === "joueur" ? etat.herosJoueur : etat.herosEnnemi;
  const dispo = herosDisponibles(liste);
  if (!dispo.length) return null;
  if (p.capitaleJoueur || p.capitaleEnnemi)
    return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  const miennes = etat.planetes.filter(x => x.proprietaire === p.proprietaire)
    .sort((a,b) => a.nom.localeCompare(b.nom));
  return dispo[miennes.indexOf(p) % dispo.length];
}
function initiales(nom) {
  return nom.replace(/^(Général|Comte|Capitaine|Amiral|Grand Amiral|Empereur|Dark) /, "")
    .split(/[ -]/).filter(Boolean).slice(0,2).map(m => m[0]).join("").toUpperCase();
}
function noterHistorique(texte, classe) {
  if (etat) etat.historique.unshift({ tour:etat.tour, texte, classe:classe || "" });
}

function afficherTout() {
  if (!etat) return;
  const f = etat.faction, r = etat.rival;
  $("jauges").style.borderColor = f.couleur;
  $("jauges").innerHTML =
    `<span>Tour <strong>${etat.tour}</strong></span>
     <span><span class="pastille-camp" style="background:${f.couleur}"></span><strong style="color:${f.couleur}">${f.nom}</strong> ${territoires()} planètes</span>
     <span><span class="pastille-camp" style="background:${r.couleur}"></span><strong style="color:${r.couleur}">${r.nom}</strong> ${territoiresEnnemi()} planètes</span>
     <span>Objectif <strong>${OBJECTIF_PLANETES}/${etat.planetes.length}</strong></span>
     <span>Flotte <strong>${entier(etat.flotte)}</strong></span>
     <span>Moral <strong>${entier(etat.moral)}%</strong></span>
     <span>Ressources <strong>${entier(etat.ressources)}</strong> (+${revenu()}/tour)</span>`;
  const domination = $("domination");
  if (domination) {
    const total = etat.planetes.length;
    const pj = territoires() / total * 100, pe = territoiresEnnemi() / total * 100;
    const pn = 100 - pj - pe;
    domination.innerHTML =
      `<div class="domination-titre"><span style="color:${f.couleur}">${f.nom} — ${territoires()}</span>` +
      `<span>Domination galactique (objectif ${OBJECTIF_PLANETES} + capitale ennemie)</span>` +
      `<span style="color:${r.couleur}">${territoiresEnnemi()} — ${r.nom}</span></div>` +
      `<div class="domination-barre" role="img" aria-label="${f.nom} ${territoires()} planètes, neutres ${total - territoires() - territoiresEnnemi()}, ${r.nom} ${territoiresEnnemi()} planètes">` +
      `<span class="domination-joueur" style="width:${pj}%;background:linear-gradient(90deg,${f.couleur}88,${f.couleur})"></span>` +
      `<span class="domination-neutre" style="width:${pn}%"></span>` +
      `<span class="domination-ennemi" style="width:${pe}%;background:linear-gradient(90deg,${r.couleur},${r.couleur}88)"></span></div>`;
  }
  const histo = $("historique");
  if (histo) {
    histo.innerHTML = etat.historique.length
      ? etat.historique.map(h => `<p class="${h.classe}"><strong>Tour ${h.tour}</strong> — ${h.texte}</p>`).join("")
      : "<p>Aucune bataille pour l'instant. La première offensive écrira l'histoire.</p>";
  }
  const legende = $("legende-guerre");
  if (legende) legende.innerHTML =
    `<span class="pastille" style="background:${f.couleur};box-shadow:0 0 8px ${f.couleur}"></span> ${f.nom} (toi)
     <span class="pastille" style="background:${r.couleur};box-shadow:0 0 8px ${r.couleur}"></span> ${r.nom} (ennemi)
     <span class="pastille" style="background:#71717a"></span> Neutre — clique une planète pour la viser. ★ = capitale.`;
  // Carte : routes hyperspatiales + planetes aux couleurs des camps
  const carte = $("carte-guerre");
  carte.style.borderColor = f.couleur;
  carte.innerHTML = "";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "routes-guerre");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  etat.planetes.forEach((a, i) => {
    etat.planetes.slice(i + 1).forEach(b => {
      if (distancePlanetes(a, b) < 27) {
        const ligne = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ligne.setAttribute("x1", a.x); ligne.setAttribute("y1", a.y);
        ligne.setAttribute("x2", b.x); ligne.setAttribute("y2", b.y);
        const memeCamp = a.proprietaire !== "neutre" && a.proprietaire === b.proprietaire;
        ligne.setAttribute("class", "route-guerre" + (memeCamp ? " route-camp" : ""));
        if (memeCamp) { const c = a.proprietaire === "joueur" ? f.couleur : r.couleur; ligne.style.stroke = c; ligne.style.color = c; }
        svg.appendChild(ligne);
      }
    });
  });
  carte.appendChild(svg);
  etat.planetes.forEach(p => {
    const b = document.createElement("button");
    b.type = "button";
    const couleur = p.proprietaire === "joueur" ? f.couleur : p.proprietaire === "ennemi" ? r.couleur : "#71717a";
    const campNom = p.proprietaire === "joueur" ? f.nom + " (toi)" : p.proprietaire === "ennemi" ? r.nom + " (ennemi)" : "Neutre";
    const menace = menacePlanete(p);
    const herosDef = herosDefenseurDe(p);
    const capitale = p.capitaleJoueur || p.capitaleEnnemi;
    const taille = Math.round(Math.min(36, Math.max(19, 17 + p.garnisonActuelle / 6 + (capitale ? 5 : 0))));
    b.className = "planete-guerre proprietaire-" + p.proprietaire + (cible === p ? " ciblee" : "")
      + (capitale ? " capitale" : "") + (p.assiegee ? " assiegee" : "");
    b.style.left = p.x + "%"; b.style.top = p.y + "%";
    b.style.setProperty("--couleur-planete", couleur);
    b.style.setProperty("--planete-clair", p.couleurs[0]);
    b.style.setProperty("--planete-base", p.couleurs[1]);
    b.style.setProperty("--planete-sombre", p.couleurs[2]);
    b.style.setProperty("--taille-planete", taille + "px");
    const pointsMenace = "●".repeat(menace.niveau) + "○".repeat(4 - menace.niveau);
    b.innerHTML =
      `<span class="sphere-planete"><span class="anneau-camp"></span><span class="point-planete"></span>` +
      (capitale ? `<span class="couronne-capitale" aria-hidden="true">★</span>` : "") +
      (herosDef ? `<span class="badge-heros" title="${herosDef.nom} défend ${p.nom}">⚔${initiales(herosDef.nom)}</span>` : "") +
      (p.assiegee ? `<span class="badge-siege">ASSIÉGÉE</span>` : "") +
      `</span><span class="nom-planete">${p.nom}</span>` +
      `<span class="garnison-planete">${entier(p.garnisonActuelle)} <span class="menace menace-${menace.niveau}" title="Menace ${menace.nom}">${pointsMenace}</span></span>` +
      `<span class="infobulle-planete${p.y < 26 ? " infobulle-bas" : ""}${p.x < 20 ? " infobulle-gauche" : ""}${p.x > 80 ? " infobulle-droite" : ""}">` +
      `<strong>${p.nom}</strong>${capitale ? " ★ capitale" : ""}<br>${campNom}<br>` +
      `Garnison ${entier(p.garnisonActuelle)} · menace ${menace.nom}<br>` +
      `Revenu ${p.valeur}/tour · ${p.terrain}` +
      (herosDef ? `<br>Défendue par ${herosDef.nom}` : "") +
      (p.assiegee ? `<br>⚠ Bataille en cours !` : "") + `</span>`;
    b.setAttribute("aria-label", `${p.nom}, ${campNom}, garnison ${entier(p.garnisonActuelle)}, menace ${menace.nom}`);
    b.addEventListener("click", () => { if (!enBataille && !etat.fini) { cible = p; afficherTout(); } });
    carte.appendChild(b);
  });
  // Panneau cible + estimation honnete
  const info = $("cible-info");
  if (!cible) {
    info.style.borderLeftColor = f.couleur;
    info.textContent = "Choisis une planète sur la carte.";
  } else {
    const camp = cible.proprietaire === "joueur" ? f.nom + " (à toi)" : cible.proprietaire === "ennemi" ? r.nom + " (ennemi)" : "neutre";
    const couleurCamp = cible.proprietaire === "joueur" ? f.couleur : cible.proprietaire === "ennemi" ? r.couleur : "#a1a1aa";
    info.style.borderLeftColor = couleurCamp;
    const menaceCible = menacePlanete(cible);
    const herosCible = herosDefenseurDe(cible);
    let html = `<strong style="color:${couleurCamp}">${cible.nom}</strong> (${camp}) — garnison ${entier(cible.garnisonActuelle)}, menace ${menaceCible.nom}, défense du terrain ×${cible.defense.toFixed(2)}, revenu ${cible.valeur}/tour.<br>${cible.terrain}. ${cible.desc}` +
      (herosCible ? `<br>⚔ Défendue par <strong>${herosCible.nom}</strong> (${herosCible.titre}).` : "");
    const est = estimationCible();
    if (est) {
      const pct = Math.round(est.chance * 100);
      const mot = pct >= 75 ? "favorable" : pct >= 55 ? "jouable" : pct >= 40 ? "risqué" : "très risqué";
      html += `<br><strong>Estimation :</strong> ~${pct}% de victoire (${mot}) avec ${herosChoisi ? herosChoisi.nom : "aucun héros"}, ${tactiqueChoisie.nom.toLowerCase()}, ${deploiementChoisi.nom.toLowerCase()}.`;
      html += `<br>Trajet : départ de ${est.depart.nom}, arrivée dans ~${(est.duree/1000).toFixed(1).replace(".", ",")} s de voyage hyperspatial.`;
    }
    info.innerHTML = html;
  }
  // Heros du joueur
  const zoneH = $("choix-heros");
  if (zoneH) {
    zoneH.innerHTML = "";
    etat.herosJoueur.forEach(h => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carte-heros" + (herosChoisi === h ? " choisi" : "") + (h.indisponible > 0 ? " blesse" : "");
      b.style.setProperty("--couleur-faction", f.couleur);
      b.disabled = h.indisponible > 0 || enBataille;
      b.innerHTML = `<strong>${h.nom}</strong><span>${h.titre}</span>
        <span class="forces">${h.indisponible > 0 ? "Blessé — de retour dans " + h.indisponible + " tour(s)." : h.desc}</span>`;
      b.addEventListener("click", () => { herosChoisi = h; afficherTout(); });
      zoneH.appendChild(b);
    });
  }
  // Tactiques (+ speciale)
  const zoneT = $("choix-tactique"); zoneT.innerHTML = "";
  const toutes = [...TACTIQUES, { id:"speciale", nom:"★ " + f.speciale.nom, desc:f.speciale.desc, mult:f.speciale.bonus, pertes:0.8, cout:f.speciale.cout }];
  toutes.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (tactiqueChoisie.id === t.id ? " choisi" : "");
    if (tactiqueChoisie.id === t.id) { b.style.background = f.couleur; b.style.borderColor = f.couleur; b.style.color = "#050505"; }
    b.textContent = t.nom; b.title = t.desc;
    b.disabled = enBataille;
    b.addEventListener("click", () => { tactiqueChoisie = t; afficherTout(); });
    zoneT.appendChild(b);
  });
  const zoneD = $("choix-deploiement"); zoneD.innerHTML = "";
  DEPLOIEMENTS.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (deploiementChoisi === d ? " choisi" : "");
    if (deploiementChoisi === d) { b.style.background = f.couleur; b.style.borderColor = f.couleur; b.style.color = "#050505"; }
    b.textContent = `${d.nom} (${d.cout} ress.)`;
    b.disabled = enBataille;
    b.addEventListener("click", () => { deploiementChoisi = d; afficherTout(); });
    zoneD.appendChild(b);
  });
  const coutTotal = deploiementChoisi.cout + (tactiqueChoisie.cout || 0);
  const herosOk = herosChoisi && herosChoisi.indisponible <= 0;
  const peutAttaquer = cible && cible.proprietaire !== "joueur" && etat.ressources >= coutTotal && etat.flotte >= 15 && herosOk && !enBataille && !etat.fini;
  const boutonAttaque = $("bouton-attaquer");
  boutonAttaque.disabled = !peutAttaquer;
  boutonAttaque.style.background = f.couleur;
  boutonAttaque.style.borderColor = f.couleur;
  boutonAttaque.style.color = "#050505";
  boutonAttaque.textContent = enBataille ? "Flotte en mouvement…"
    : cible && cible.proprietaire !== "joueur"
      ? `Lancer l'offensive sur ${cible.nom} (${coutTotal} ressources)` : "Lancer l'offensive";
  $("bouton-defendre").hidden = !(cible && cible.proprietaire === "joueur");
  $("bouton-defendre").disabled = etat.ressources < 15 || enBataille || etat.fini;
  $("bouton-passer").disabled = enBataille || etat.fini;
}

// ---- Trajet visible des vaisseaux ----
async function trajetFlotte(de, vers, faction, nombreVaisseaux) {
  const carte = $("carte-guerre");
  const duree = dureeTrajetMs(de, vers);
  const angle = Math.atan2(vers.y - de.y, vers.x - de.x) * 180 / Math.PI + 90;
  // Route lumineuse
  const route = document.createElement("div");
  route.className = "route-trajet";
  const dx = vers.x - de.x, dy = vers.y - de.y;
  route.style.left = de.x + "%"; route.style.top = de.y + "%";
  route.style.width = Math.hypot(dx, dy) + "%";
  route.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`;
  route.style.background = `linear-gradient(90deg, ${faction.couleur}22, ${faction.couleur})`;
  carte.appendChild(route);
  // Escadrille : triangles aux couleurs du camp, en formation
  const vaisseaux = [];
  const nb = nombreVaisseaux || 5;
  for (let i = 0; i < nb; i++) {
    const v = document.createElement("span");
    v.className = "vaisseau-trajet";
    v.textContent = "▲";
    v.style.color = faction.couleur;
    v.style.textShadow = `0 0 10px ${faction.couleur}, 0 0 3px #fff`;
    const decalageX = (i - (nb - 1) / 2) * 1.6;
    const decalageY = Math.abs(i - (nb - 1) / 2) * 1.2;
    v.style.left = (de.x + decalageX) + "%";
    v.style.top = (de.y + decalageY) + "%";
    v.style.transform = `translate(-50%,-50%) rotate(${angle}deg)`;
    carte.appendChild(v);
    vaisseaux.push({ el:v, decalageX, decalageY });
  }
  const debut = performance.now();
  await new Promise(resolve => {
    function etape(maintenant) {
      const t = Math.min(1, (maintenant - debut) / duree);
      const avance = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // acceleration puis freinage
      vaisseaux.forEach(({ el, decalageX, decalageY }) => {
        el.style.left = (de.x + dx * avance + decalageX * (1 - avance * 0.5)) + "%";
        el.style.top = (de.y + dy * avance + decalageY * (1 - avance * 0.5)) + "%";
      });
      if (t < 1) requestAnimationFrame(etape); else resolve();
    }
    requestAnimationFrame(etape);
  });
  vaisseaux.forEach(({ el }) => el.remove());
  setTimeout(() => route.remove(), 900);
  return duree;
}
function explosions(planete) {
  const carte = $("carte-guerre");
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "explosion";
    s.style.left = (planete.x + hasard(-4, 4)) + "%";
    s.style.top = (planete.y + hasard(-5, 5)) + "%";
    s.style.animationDelay = (i * 0.12) + "s";
    carte.appendChild(s);
    setTimeout(() => s.remove(), 2400);
  }
}
function ondeConquete(planete, couleur) {
  const carte = $("carte-guerre");
  if (!carte) return;
  for (let i = 0; i < 2; i++) {
    const onde = document.createElement("span");
    onde.className = "onde-conquete";
    onde.style.left = planete.x + "%"; onde.style.top = planete.y + "%";
    onde.style.borderColor = couleur;
    onde.style.boxShadow = `0 0 24px ${couleur}, inset 0 0 24px ${couleur}`;
    onde.style.animationDelay = (i * 0.35) + "s";
    carte.appendChild(onde);
    setTimeout(() => onde.remove(), 2200);
  }
}
function renfortsVisuels(liste) {
  const carte = $("carte-guerre");
  if (!carte) return;
  liste.forEach(({ planete, gain, couleur }) => {
    const s = document.createElement("span");
    s.className = "renfort-visuel";
    s.textContent = "+" + entier(gain);
    s.style.left = planete.x + "%"; s.style.top = (planete.y - 4) + "%";
    s.style.color = couleur;
    carte.appendChild(s);
    setTimeout(() => s.remove(), 2600);
  });
}
function effetEcran(classe) {
  const e = $("effet-ecran");
  e.className = "effet-ecran " + classe;
  e.hidden = false;
  setTimeout(() => { e.hidden = true; }, 1600);
}

function blesserHeros(heros, probabilite, campNom) {
  if (heros && Math.random() < probabilite) {
    heros.indisponible = 2 + Math.floor(Math.random() * 2); // 2 ou 3 tours
    journal(`✚ ${heros.nom} (${campNom}) est blessé au combat : évacué vers un centre médical, indisponible ${heros.indisponible} tours.`, "journal-evenement");
    return true;
  }
  return false;
}

async function bataille(planete, attaquantJoueur) {
  const f = attaquantJoueur ? etat.faction : etat.rival;
  const defenseur = attaquantJoueur ? etat.rival : etat.faction;
  const unite = i => f.unites[i % f.unites.length];
  const uniteDef = i => defenseur.unites[i % defenseur.unites.length];
  const depart = planeteDepart(planete, attaquantJoueur ? "joueur" : "ennemi");
  const herosAtt = attaquantJoueur ? herosChoisi : herosEnnemiPour(planete);
  const herosDef = herosDefenseurDe(planete);
  const duree = dureeTrajetMs(depart, planete);

  journal(`— Tour ${etat.tour} : offensive sur ${planete.nom} —`, "journal-titre");
  journal(`Départ de ${depart.nom} : la flotte de ${f.nom}${herosAtt ? ", menée par " + herosAtt.nom : ""}, passe en hyperespace. Arrivée sur ${planete.nom} dans ~${(duree/1000).toFixed(1).replace(".", ",")} s.`);
  await trajetFlotte(depart, planete, f, attaquantJoueur ? (deploiementChoisi.id === "grande" ? 7 : deploiementChoisi.id === "petite" ? 3 : 5) : 5);
  planete.assiegee = true; afficherTout();
  journal(`Arrivée en orbite de ${planete.nom} : les ${unite(0)} sortent de l'hyperespace. L'alarme retentit dans toute la garnison${herosDef ? ", " + herosDef.nom + " prend le commandement de la défense" : ""}.`);
  await attendre(900);
  journal(`Combat spatial : les ${unite(1)} plongent sur les défenses. Les ${uniteDef(0)} ripostent, l'espace se remplit de traits de turbolasers et d'épaves en feu.`);
  explosions(planete);
  await attendre(1100);
  if (attaquantJoueur) {
    if (tactiqueChoisie.id === "speciale") journal(`Tactique spéciale : ${f.speciale.nom} ! ${f.speciale.desc}`);
    else journal(`Tactique : ${tactiqueChoisie.nom}. ${tactiqueChoisie.desc}`);
  }
  journal(`Débarquement : les ${unite(2)} touchent le sol sous le feu des ${uniteDef(2)}${herosAtt ? ". " + herosAtt.nom + " est signalé au cœur des combats" : ""}.`);
  await attendre(1100);

  // Fenetre de retraite pour le joueur, avant l'issue.
  if (attaquantJoueur) {
    retraiteDemandee = false;
    const boutonRetraite = $("bouton-retraite");
    if (boutonRetraite) boutonRetraite.hidden = false;
    journal("Le combat au sol fait rage. Tu peux encore ordonner la retraite pour sauver ta flotte…", "journal-evenement");
    await attendre(1600);
    if (boutonRetraite) boutonRetraite.hidden = true;
    if (retraiteDemandee) {
      const pertes = Math.max(3, planete.garnisonActuelle * 0.16 * tactiqueChoisie.pertes);
      etat.flotte = Math.max(0, etat.flotte - pertes * 0.6);
      etat.moral = Math.max(0, etat.moral - 5);
      planete.garnisonActuelle = Math.max(10, planete.garnisonActuelle - pertes * 0.7);
      planete.assiegee = false;
      noterHistorique(`Retraite de ${f.nom} devant ${planete.nom} : flotte sauvée, planète non prise.`, "journal-evenement");
      journal(`RETRAITE ordonnée à ${planete.nom} : les survivants rembarquent sous le feu. Pertes limitées (${entier(pertes * hasard(0.2,0.4))} vaisseaux, ${entier(pertes * hasard(150,320))} soldats), mais le moral en prend un coup et ${planete.nom} tient toujours.`, "journal-defaite");
      journal(`La flotte reflue vers ${depart.nom}.`);
      await trajetFlotte(planete, depart, f, 3);
      etat.victoiresSuite = 0;
      afficherTout();
      return false;
    }
  }

  // Resolution probabiliste
  let resultat;
  if (attaquantJoueur) {
    const cout = deploiementChoisi.cout + (tactiqueChoisie.cout || 0);
    etat.ressources -= cout;
    resultat = resoudreBataille({
      deploiement:deploiementChoisi.force, faction:f, tactiqueMult:tactiqueChoisie.mult,
      tactiquePertes:tactiqueChoisie.pertes, heros:herosAtt, moral:etat.moral,
      garnison:planete.garnisonActuelle, defensePlanete:planete.defense,
      multCamp: planete.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 1.0,
      herosDefenseur:herosDef
    });
  } else {
    // IA qui s'adapte : plus le joueur gagne, plus la contre-offensive est lourde.
    const adaptation = 1 + Math.min(0.45, etat.victoiresSuite * 0.09) + Math.min(0.3, etat.tour * 0.012);
    const forceIA = hasard(24, 42) * adaptation;
    resultat = resoudreBataille({
      deploiement:forceIA, faction:f, tactiqueMult:1.05, tactiquePertes:1,
      heros:herosAtt, moral:78,
      garnison:planete.garnisonActuelle, defensePlanete:planete.defense,
      multCamp: difficulteChoisie.id === "facile" ? 1.05 : 0.95,
      herosDefenseur:herosDef
    });
    // La difficulte pese sur la force reelle de l'attaquant IA.
    resultat.forceAtt *= difficulteChoisie.multIA;
    resultat.victoire = resultat.forceAtt > resultat.forceDef;
    resultat.marge = resultat.forceAtt / Math.max(1, resultat.forceDef);
  }
  etat.batailles++;
  const { victoire, issue, pertesAtt, pertesDef } = resultat;
  const vaisseauxAtt = entier(pertesAtt * hasard(0.2, 0.45));
  const soldatsAtt = entier(pertesAtt * hasard(180, 420));
  const vaisseauxDef = entier(pertesDef * hasard(0.2, 0.45));
  const soldatsDef = entier(pertesDef * hasard(180, 420));
  journal(`Combat au sol : rue par rue, tranchée par tranchée. Les ${unite(3)} percent les lignes, les ${uniteDef(3)} tiennent chaque position.`);
  explosions(planete);
  await attendre(1100);

  const textesIssue = {
    "victoire-ecrasante": `VICTOIRE ÉCRASANTE de ${f.nom} à ${planete.nom} ! La garnison est balayée, le drapeau change sur la capitale planétaire avant la nuit.`,
    "victoire": `VICTOIRE de ${f.nom} à ${planete.nom} ! La garnison dépose les armes après de durs combats.`,
    "victoire-couteuse": `Victoire coûteuse de ${f.nom} à ${planete.nom} : la planète tombe, mais les rangs sont décimés et les hôpitaux de campagne débordent.`,
    "defaite-serree": `Défaite serrée pour ${f.nom} à ${planete.nom} : à quelques heures près, la planète tombait. La garnison, saignée à blanc, tient encore.`,
    "defaite": `L'offensive de ${f.nom} est repoussée à ${planete.nom} ! Les survivants battent en retraite vers l'orbite, poursuivis par les ${uniteDef(1)}.`,
    "deroute": `DÉROUTE de ${f.nom} à ${planete.nom} ! La flotte d'assaut est brisée, les épaves pleuvent sur la planète.`
  };
  journal(textesIssue[issue] || textesIssue.victoire, victoire ? "journal-victoire" : "journal-defaite");
  if (victoire) {
    planete.proprietaire = attaquantJoueur ? "joueur" : "ennemi";
    planete.garnisonActuelle = Math.max(16, (resultat.forceAtt - resultat.forceDef) * 0.7 + 24);
    if (attaquantJoueur) {
      etat.victoires++; etat.victoiresSuite++;
      etat.moral = Math.min(100, etat.moral + (issue === "victoire-couteuse" ? 3 : 7) + ((herosAtt && herosAtt.moral) || 0) * 0.4);
      effetEcran("effet-victoire");
    } else {
      etat.moral = Math.max(0, etat.moral - 10);
      effetEcran("effet-defaite");
    }
  } else {
    planete.garnisonActuelle = Math.max(10, planete.garnisonActuelle - pertesDef * (issue === "defaite-serree" ? 0.75 : 0.45));
    if (attaquantJoueur) {
      etat.victoiresSuite = 0;
      etat.moral = Math.max(0, etat.moral - (issue === "defaite-serree" ? 5 : 9));
      effetEcran("effet-defaite");
    } else {
      etat.moral = Math.min(100, etat.moral + 6);
      effetEcran("effet-victoire");
    }
  }
  journal(`Pertes — ${f.nom} : ${vaisseauxAtt} vaisseaux, ${soldatsAtt} soldats. Défenseurs : ${vaisseauxDef} vaisseaux, ${soldatsDef} soldats.`);
  planete.assiegee = false;
  noterHistorique(victoire
    ? `${f.nom} conquiert ${planete.nom}${herosAtt ? " (menée par " + herosAtt.nom + ")" : ""} — ${issue.replace(/-/g, " ")}.`
    : `${planete.nom} repousse ${f.nom}${herosAtt ? " (" + herosAtt.nom + ")" : ""} — ${issue.replace(/-/g, " ")}.`,
    victoire ? "journal-victoire" : "journal-defaite");
  if (attaquantJoueur) etat.flotte = Math.max(0, etat.flotte - pertesAtt * 0.65);
  // Heros blesses : surtout dans les batailles serrees ou perdues.
  const risqueAtt = victoire ? (issue === "victoire-couteuse" ? 0.3 : 0.12) : 0.38;
  const risqueDef = victoire ? 0.3 : 0.15;
  blesserHeros(herosAtt, risqueAtt, f.nom);
  blesserHeros(herosDef, risqueDef, defenseur.nom);
  if (herosChoisi && herosChoisi.indisponible > 0) {
    const rempla = herosDisponibles(etat.herosJoueur)[0];
    if (rempla) { herosChoisi = rempla; journal(`${rempla.nom} prend le commandement des armées en attendant.`); }
  }
  afficherTout();
  if (victoire) ondeConquete(planete, f.couleur);
  return victoire;
}

async function finDeTour() {
  etat.ressources += revenu();
  etat.flotte = Math.min(etat.faction.flotte + 45, etat.flotte + 8);
  // Les garnisons se renforcent avec le temps, des deux cotes.
  const renforts = [];
  etat.planetes.forEach(p => {
    const avant = p.garnisonActuelle;
    if (p.proprietaire === "joueur") p.garnisonActuelle = Math.min(125, p.garnisonActuelle + 3 + p.valeur / 4);
    else if (p.proprietaire === "ennemi") p.garnisonActuelle = Math.min(135, p.garnisonActuelle + (3 + p.valeur / 4) * difficulteChoisie.multEnnemi);
    else p.garnisonActuelle = Math.min(80, p.garnisonActuelle + 1);
    const gain = p.garnisonActuelle - avant;
    if (gain >= 2 && p.proprietaire !== "neutre")
      renforts.push({ planete:p, gain, couleur: p.proprietaire === "joueur" ? etat.faction.couleur : etat.rival.couleur });
  });
  // Heros blesses : un tour de recuperation passe.
  [...etat.herosJoueur, ...etat.herosEnnemi].forEach(h => { if (h.indisponible > 0) h.indisponible--; });
  if (herosChoisi && herosChoisi.indisponible > 0) herosChoisi = herosDisponibles(etat.herosJoueur)[0] || herosChoisi;
  if (Math.random() < 0.55) {
    const ev = choixHasard(EVENEMENTS);
    ev.effet(etat);
    journal("Événement de guerre : " + ev.texte, "journal-evenement");
  }
  afficherTout();
  renfortsVisuels(renforts);
  if (verifierFin()) return;
  // Contre-offensive ennemie, ou consolidation si l'IA est en difficulte.
  const cibles = etat.planetes.filter(p => p.proprietaire === "joueur");
  if (cibles.length && Math.random() < difficulteChoisie.agressivite) {
    await attendre(600);
    if (territoiresEnnemi() <= 3 && Math.random() < 0.4) {
      etat.capEnnemi.garnisonActuelle = Math.min(150, etat.capEnnemi.garnisonActuelle + 22);
      journal(`⚠ ${etat.rival.nom} consolide sa capitale ${etat.capEnnemi.nom} : renforts massifs signalés par nos espions.`, "journal-defaite");
    } else {
      const triees = cibles.slice().sort((a,b) => a.garnisonActuelle - b.garnisonActuelle);
      // Parfois l'IA vise directement la capitale si elle est affaiblie.
      const viseCapitale = etat.capJoueur.garnisonActuelle < 55 && Math.random() < 0.45;
      const cibleEnnemi = viseCapitale ? etat.capJoueur : triees[Math.floor(Math.random() * Math.min(3, triees.length))];
      journal(`⚠ Contre-offensive : ${etat.rival.nom} fonce sur ${cibleEnnemi.nom} !`, "journal-defaite");
      await bataille(cibleEnnemi, false);
    }
  }
  etat.tour++;
  journal(`Le front se stabilise. Tour ${etat.tour} : à toi de jouer, commandant. Revenu +${revenu()} ressources, garnisons renforcées.`);
  afficherTout();
  verifierFin();
}

function verifierFin() {
  if (etat.fini) return true;
  const victoire = territoires() >= OBJECTIF_PLANETES && etat.capEnnemi.proprietaire === "joueur";
  const defaite = etat.capJoueur.proprietaire !== "joueur" || etat.flotte <= 0 || etat.moral <= 0 || territoires() === 0;
  if (!victoire && !defaite) return false;
  etat.fini = true;
  const fin = $("ecran-fin");
  fin.hidden = false;
  if (victoire) {
    fin.className = "ecran-fin fin-victoire";
    fin.style.borderColor = etat.faction.couleur;
    fin.innerHTML = `<h3>🏆 VICTOIRE TOTALE</h3><p>En ${etat.tour} tours et ${etat.batailles} batailles, la ${etat.faction.nom} a conquis ${territoires()} planètes. ${etat.capEnnemi.nom} est tombée, ${etat.rival.nom} s'effondre. ${etat.herosJoueur.map(h=>h.nom).join(", ")} entrent dans la légende, et toi avec eux, commandant.</p>`;
    effetEcran("effet-victoire");
    confettis();
  } else {
    const raison = etat.capJoueur.proprietaire !== "joueur" ? `Ta capitale ${etat.capJoueur.nom} est tombée.`
      : etat.flotte <= 0 ? "Ta flotte est anéantie, il ne reste que des épaves."
      : "Le moral des troupes s'est effondré : l'armée se débande.";
    fin.className = "ecran-fin fin-defaite";
    fin.style.borderColor = etat.rival.couleur;
    fin.innerHTML = `<h3>☠ EFFONDREMENT</h3><p>${raison} Après ${etat.tour} tours de guerre et ${etat.batailles} batailles, la ${etat.faction.nom} capitule devant ${etat.rival.nom}. La galaxie retiendra aussi les vaincus courageux.</p>`;
    effetEcran("effet-defaite");
  }
  fin.scrollIntoView({ behavior:"smooth", block:"center" });
  afficherTout();
  return true;
}
function confettis() {
  const couleurs = [etat.faction.couleur, "#facc15", "#f4f4f5", etat.rival.couleur];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span");
    s.className = "confetti";
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = couleurs[i % couleurs.length];
    s.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4200);
  }
}

if (typeof document !== "undefined") {
  $("bouton-commencer").addEventListener("click", nouvelleCampagne);
  $("bouton-attaquer").addEventListener("click", async () => {
    if (!cible || enBataille) return;
    enBataille = true; afficherTout();
    await bataille(cible, true);
    if (!verifierFin()) await finDeTour();
    enBataille = false; afficherTout();
  });
  const boutonRetraite = $("bouton-retraite");
  if (boutonRetraite) boutonRetraite.addEventListener("click", () => {
    retraiteDemandee = true;
    boutonRetraite.hidden = true;
    journal("Ordre de retraite transmis à la flotte !", "journal-evenement");
  });
  $("bouton-defendre").addEventListener("click", async () => {
    if (!cible || enBataille || etat.ressources < 15) return;
    etat.ressources -= 15;
    cible.garnisonActuelle += 32;
    journal(`Renforts envoyés sur ${cible.nom} : garnison portée à ${entier(cible.garnisonActuelle)}. Les défenseurs creusent, posent des batteries, et attendent.`);
    noterHistorique(`Renforts massifs sur ${cible.nom} (garnison ${entier(cible.garnisonActuelle)}).`, "journal-evenement");
    enBataille = true; afficherTout();
    renfortsVisuels([{ planete:cible, gain:32, couleur:etat.faction.couleur }]);
    ondeConquete(cible, etat.faction.couleur);
    await finDeTour();
    enBataille = false; afficherTout();
  });
  $("bouton-passer").addEventListener("click", async () => {
    if (enBataille) return;
    journal("Tu tiens les positions, répares les vaisseaux et laisses l'ennemi venir.");
    enBataille = true; afficherTout();
    await finDeTour();
    enBataille = false; afficherTout();
  });
  $("bouton-recommencer").addEventListener("click", nouvelleCampagne);
  $("bouton-changer").addEventListener("click", () => {
    $("ecran-guerre").hidden = true;
    $("ecran-fin").hidden = true;
    $("ecran-choix").hidden = false;
    afficherFactions();
  });
  afficherFactions();
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FACTIONS, PLANETES, TACTIQUES, DEPLOIEMENTS, DIFFICULTES,
    OBJECTIF_PLANETES, forceAttaque, forceDefense, probabiliteVictoire,
    resoudreBataille, distancePlanetes, dureeTrajetMs, facteurMoral, menacePlanete };
}
