// Guerre Galactique : campagne militaire tour par tour.
const FACTIONS = [
  { id:"republique", nom:"République galactique", couleur:"#38bdf8", capitale:"Coruscant", rival:"separatistes",
    desc:"La grande armée clone, menée par les Jedi. Équilibrée, disciplinée, immense.",
    unites:["croiseurs Venator","chasseurs ARC-170","soldats clones de la 501e","canonnières LAAT","généraux Jedi"],
    heros:"un général Jedi", puissance:1.0, nombre:1.1, moral:75, ressources:60, flotte:100,
    speciale:{ nom:"Charge Jedi", desc:"Les Jedi mènent l'assaut au sol : gros bonus au débarquement.", bonus:1.35, cout:10 } },
  { id:"separatistes", nom:"Séparatistes", couleur:"#a78bfa", capitale:"Raxus", rival:"republique",
    desc:"Des milliards de droïdes de combat. Faibles un par un, écrasants en masse.",
    unites:["frégates Munificent","chasseurs vautours","droïdes B1 en vagues","super droïdes B2","chars AAT"],
    heros:"le général Grievous", puissance:0.85, nombre:1.5, moral:60, ressources:70, flotte:120,
    speciale:{ nom:"Vague de droïdes", desc:"On noie l'ennemi sous le nombre : pertes réduites, pression énorme.", bonus:1.25, cout:5 } },
  { id:"empire", nom:"Empire galactique", couleur:"#e10600", capitale:"Coruscant", rival:"rebelles",
    desc:"Destroyers stellaires, stormtroopers, peur. La machine de guerre la plus puissante.",
    unites:["destroyers stellaires impériaux","chasseurs TIE","stormtroopers","marcheurs AT-AT","bombardiers TIE"],
    heros:"Dark Vador", puissance:1.3, nombre:1.2, moral:80, ressources:65, flotte:115,
    speciale:{ nom:"Bombardement orbital", desc:"Les destroyers rasent les défenses depuis l'orbite avant le débarquement.", bonus:1.4, cout:15 } },
  { id:"rebelles", nom:"Alliance rebelle", couleur:"#fb923c", capitale:"Yavin 4", rival:"empire",
    desc:"Petite, mobile, insaisissable. Des X-wing, des héros, et l'espoir comme arme.",
    unites:["croiseurs Mon Calamari","X-wing","commandos rebelles","Y-wing","snowspeeders"],
    heros:"Luke Skywalker", puissance:0.95, nombre:0.7, moral:90, ressources:45, flotte:75,
    speciale:{ nom:"Frappe éclair", desc:"Attaque surprise puis repli : très efficace, peu de pertes.", bonus:1.3, cout:5 } },
  { id:"nouvelle-republique", nom:"Nouvelle République", couleur:"#4ade80", capitale:"Chandrila", rival:"premier-ordre",
    desc:"L'héritière de la Rébellion, devenue un État : flotte régulière et pilotes d'élite.",
    unites:["croiseurs de la Nouvelle République","X-wing T-70","soldats de la République","frégates Nebulon","escadrons de chasse"],
    heros:"le général Syndulla", puissance:1.05, nombre:1.0, moral:78, ressources:60, flotte:95,
    speciale:{ nom:"Escadron d'élite", desc:"Les meilleurs pilotes de la galaxie ouvrent la voie.", bonus:1.3, cout:10 } },
  { id:"premier-ordre", nom:"Premier Ordre", couleur:"#f43f5e", capitale:"Starkiller", rival:"resistance",
    desc:"L'héritier fanatique de l'Empire : stormtroopers conditionnés dès l'enfance.",
    unites:["destroyers de classe Resurgent","chasseurs TIE/fo","stormtroopers du Premier Ordre","marcheurs AT-M6","dreadnoughts"],
    heros:"Kylo Ren", puissance:1.2, nombre:1.0, moral:85, ressources:55, flotte:100,
    speciale:{ nom:"Terreur absolue", desc:"La peur brise le moral ennemi avant même le premier tir.", bonus:1.35, cout:10 } },
  { id:"resistance", nom:"Résistance", couleur:"#facc15", capitale:"D'Qar", rival:"premier-ordre",
    desc:"Une poignée de pilotes et de héros face à une armée. Chaque victoire compte double.",
    unites:["croiseur Raddus","X-wing de la Résistance","combattants de la Résistance","bombardiers lourds","A-wing"],
    heros:"le général Leia Organa", puissance:0.9, nombre:0.6, moral:95, ressources:40, flotte:65,
    speciale:{ nom:"Dernier espoir", desc:"Quand tout semble perdu, la Résistance se bat deux fois plus fort.", bonus:1.45, cout:5 } },
  { id:"mandaloriens", nom:"Mandaloriens", couleur:"#94a3b8", capitale:"Mandalore", rival:"empire",
    desc:"Le peuple guerrier au beskar. Peu nombreux, mais chacun vaut dix soldats.",
    unites:["vaisseaux de guerre mandaloriens","guerriers en beskar","jetpacks et lance-flammes","chasseurs de primes","commandos mandaloriens"],
    heros:"Bo-Katan Kryze", puissance:1.45, nombre:0.55, moral:88, ressources:50, flotte:70,
    speciale:{ nom:"Assaut en jetpack", desc:"Les guerriers tombent du ciel au cœur des lignes ennemies.", bonus:1.4, cout:10 } }
];

const PLANETES = [
  { nom:"Coruscant", x:50, y:38, valeur:18, garnison:90, desc:"Capitale galactique, ville-planète." },
  { nom:"Naboo", x:36, y:74, valeur:10, garnison:45, desc:"Monde verdoyant des Gungans et de Theed." },
  { nom:"Tatooine", x:74, y:80, valeur:7, garnison:35, desc:"Désert de la Bordure Extérieure, repère de contrebandiers." },
  { nom:"Hoth", x:22, y:84, valeur:6, garnison:40, desc:"Monde de glace, base cachée parfaite." },
  { nom:"Endor", x:16, y:58, valeur:7, garnison:38, desc:"Lune forestière des Ewoks." },
  { nom:"Kashyyyk", x:62, y:60, valeur:11, garnison:55, desc:"Forêts géantes des Wookiees." },
  { nom:"Mandalore", x:66, y:26, valeur:12, garnison:65, desc:"Monde des guerriers au beskar." },
  { nom:"Kamino", x:82, y:52, valeur:13, garnison:60, desc:"Usines de clones sur l'océan." },
  { nom:"Mustafar", x:44, y:90, valeur:9, garnison:50, desc:"Planète de lave, forteresse sombre." },
  { nom:"Jakku", x:30, y:30, valeur:6, garnison:32, desc:"Cimetière de vaisseaux dans le désert." },
  { nom:"Dagobah", x:56, y:86, valeur:5, garnison:28, desc:"Marais brumeux, fort dans la Force." },
  { nom:"Bespin", x:28, y:48, valeur:12, garnison:48, desc:"Cité des nuages et gaz tibanna." }
];

const TACTIQUES = [
  { id:"frontal", nom:"Assaut frontal", desc:"Toute la puissance, face à face. Efficace, coûteux en vies.", mult:1.15, pertes:1.3 },
  { id:"embuscade", nom:"Embuscade", desc:"On frappe par surprise : moins de pertes, effet de choc.", mult:1.05, pertes:0.6 },
  { id:"blocus", nom:"Blocus orbital", desc:"On étrangle la planète depuis l'espace, lentement mais sûrement.", mult:0.95, pertes:0.4 },
  { id:"infiltration", nom:"Infiltration", desc:"Commandos dans l'ombre : risqué, mais peut tout renverser.", mult:1.0, pertes:0.5 }
];
const DEPLOIEMENTS = [
  { id:"petite", nom:"Petite flotte", force:35, cout:10 },
  { id:"moyenne", nom:"Flotte moyenne", force:60, cout:20 },
  { id:"grande", nom:"Grande armada", force:95, cout:35 }
];
const DIFFICULTES = [
  { id:"facile", nom:"Facile", multEnnemi:0.7 },
  { id:"normal", nom:"Normal", multEnnemi:1.0 },
  { id:"difficile", nom:"Difficile", multEnnemi:1.35 }
];
const EVENEMENTS = [
  { texte:"Des renforts arrivent d'un monde allié : +20 de flotte.", effet:e=>{e.flotte+=20;} },
  { texte:"Un convoi de ravitaillement est intercepté : -15 ressources.", effet:e=>{e.ressources=Math.max(0,e.ressources-15);} },
  { texte:"Tempête ionique : les communications sont coupées, le moral baisse.", effet:e=>{e.moral=Math.max(0,e.moral-8);} },
  { texte:"Un discours galvanise les troupes : le moral remonte.", effet:e=>{e.moral=Math.min(100,e.moral+10);} },
  { texte:"Des marchands vendent du matériel au front : +20 ressources.", effet:e=>{e.ressources+=20;} },
  { texte:"Un espion ennemi est démasqué dans l'état-major : les plans sont changés en urgence.", effet:e=>{e.moral=Math.max(0,e.moral-5);} }
];

let etat = null;
let factionChoisie = null;
let difficulteChoisie = DIFFICULTES[1];
let cible = null, tactiqueChoisie = TACTIQUES[0], deploiementChoisi = DEPLOIEMENTS[1];
let enBataille = false;

const $ = id => document.getElementById(id);
const hasard = (min, max) => min + Math.random() * (max - min);
const entier = n => Math.round(n).toLocaleString("fr-FR");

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
    const b = document.createElement("button");
    b.type = "button";
    b.className = "carte-faction-guerre" + (factionChoisie === f ? " choisie" : "");
    b.style.setProperty("--couleur-faction", f.couleur);
    b.innerHTML = `<strong>${f.nom}</strong><span>Capitale : ${f.capitale}</span><span>${f.desc}</span>
      <span class="forces">Forces : ${f.unites.join(", ")}.</span>
      <span class="forces">Tactique spéciale : ${f.speciale.nom} — ${f.speciale.desc}</span>`;
    b.addEventListener("click", () => { factionChoisie = f; afficherFactions(); $("bouton-commencer").disabled = false; });
    grille.appendChild(b);
  });
  const diff = $("choix-difficulte");
  diff.innerHTML = "";
  DIFFICULTES.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (difficulteChoisie === d ? " choisi" : "");
    b.textContent = d.nom;
    b.addEventListener("click", () => { difficulteChoisie = d; afficherFactions(); });
    diff.appendChild(b);
  });
}

function nouvelleCampagne() {
  const f = factionChoisie;
  const rival = FACTIONS.find(x => x.id === f.rival);
  const planetes = PLANETES.map(p => ({ ...p, proprietaire:"neutre", garnisonActuelle:p.garnison }));
  // Capitale joueur = planète la plus proche du nom, sinon Coruscant ; idem ennemi à l'opposé.
  const capJoueur = planetes.find(p => p.nom === f.capitale) || planetes[0];
  let capEnnemi = planetes.find(p => p.nom === rival.capitale && p !== capJoueur);
  if (!capEnnemi) capEnnemi = planetes.reduce((a,b) => (Math.hypot(b.x-capJoueur.x,b.y-capJoueur.y) > Math.hypot(a.x-capJoueur.x,a.y-capJoueur.y) ? b : a));
  capJoueur.proprietaire = "joueur"; capJoueur.garnisonActuelle = 80; capJoueur.capitaleJoueur = true;
  capEnnemi.proprietaire = "ennemi"; capEnnemi.garnisonActuelle = 85; capEnnemi.capitaleEnnemi = true;
  // Une planète de départ chacun, les plus proches de leur capitale.
  const proche = (cap, prop) => {
    const cand = planetes.filter(p => p.proprietaire === "neutre")
      .sort((a,b) => Math.hypot(a.x-cap.x,a.y-cap.y) - Math.hypot(b.x-cap.x,b.y-cap.y))[0];
    if (cand) { cand.proprietaire = prop; cand.garnisonActuelle = 50; }
  };
  proche(capJoueur, "joueur"); proche(capEnnemi, "ennemi"); proche(capEnnemi, "ennemi");
  etat = { faction:f, rival, planetes, capJoueur, capEnnemi, tour:1,
    flotte:f.flotte, moral:f.moral, ressources:f.ressources, fini:false };
  cible = null; enBataille = false;
  $("ecran-choix").hidden = true;
  $("ecran-fin").hidden = true;
  $("ecran-guerre").hidden = false;
  $("journal").innerHTML = "";
  journal(`— Campagne de la ${f.nom} contre ${rival.nom} —`, "journal-titre");
  journal(`La guerre éclate. Ta capitale ${capJoueur.nom} tient bon, mais ${rival.nom} contrôle déjà ${capEnnemi.nom} et avance. Conquiers 9 planètes dont ${capEnnemi.nom}, ou tout s'effondrera.`);
  afficherTout();
}

function territoires() { return etat.planetes.filter(p => p.proprietaire === "joueur").length; }
function revenu() { return etat.planetes.filter(p => p.proprietaire === "joueur").reduce((s,p) => s + p.valeur, 0); }

function afficherTout() {
  const f = etat.faction;
  $("jauges").innerHTML =
    `<span>Tour <strong>${etat.tour}</strong></span>
     <span style="color:${f.couleur}">${f.nom}</span>
     <span>Planètes <strong>${territoires()}/12</strong></span>
     <span>Flotte <strong>${entier(etat.flotte)}</strong></span>
     <span>Moral <strong>${entier(etat.moral)}%</strong></span>
     <span>Ressources <strong>${entier(etat.ressources)}</strong> (+${revenu()}/tour)</span>
     <span>Ennemi : ${etat.rival.nom}</span>`;
  const carte = $("carte-guerre");
  carte.innerHTML = "";
  etat.planetes.forEach(p => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "planete-guerre proprietaire-" + p.proprietaire + (cible === p ? " ciblee" : "");
    b.style.left = p.x + "%"; b.style.top = p.y + "%";
    if (p.proprietaire === "joueur") b.style.setProperty("--couleur-planete", f.couleur);
    if (p.proprietaire === "ennemi") b.style.setProperty("--couleur-planete", etat.rival.couleur);
    b.innerHTML = `<span class="point-planete"></span><span class="nom-planete">${p.nom}${p.capitaleJoueur || p.capitaleEnnemi ? " ★" : ""}</span><span class="garnison-planete">${entier(p.garnisonActuelle)}</span>`;
    b.title = `${p.nom} — ${p.desc}`;
    b.addEventListener("click", () => { if (!enBataille && !etat.fini) { cible = p; afficherTout(); } });
    carte.appendChild(b);
  });
  // Panneau cible
  const info = $("cible-info");
  if (!cible) info.textContent = "Choisis une planète sur la carte.";
  else {
    const camp = cible.proprietaire === "joueur" ? "à toi" : cible.proprietaire === "ennemi" ? "à l'ennemi" : "neutre";
    info.innerHTML = `<strong>${cible.nom}</strong> (${camp}) — garnison ${entier(cible.garnisonActuelle)}, revenu ${cible.valeur}/tour.<br>${cible.desc}`;
  }
  // Tactiques (+ spéciale)
  const zoneT = $("choix-tactique"); zoneT.innerHTML = "";
  const toutes = [...TACTIQUES, { id:"speciale", nom:"★ " + f.speciale.nom, desc:f.speciale.desc, mult:f.speciale.bonus, pertes:0.8, cout:f.speciale.cout }];
  toutes.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (tactiqueChoisie.id === t.id ? " choisi" : "");
    b.textContent = t.nom; b.title = t.desc;
    b.addEventListener("click", () => { tactiqueChoisie = t; afficherTout(); });
    zoneT.appendChild(b);
  });
  const zoneD = $("choix-deploiement"); zoneD.innerHTML = "";
  DEPLOIEMENTS.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (deploiementChoisi === d ? " choisi" : "");
    b.textContent = `${d.nom} (${d.cout} ress.)`;
    b.addEventListener("click", () => { deploiementChoisi = d; afficherTout(); });
    zoneD.appendChild(b);
  });
  const coutTotal = deploiementChoisi.cout + (tactiqueChoisie.cout || 0);
  const peutAttaquer = cible && cible.proprietaire !== "joueur" && etat.ressources >= coutTotal && etat.flotte >= 15 && !enBataille && !etat.fini;
  $("bouton-attaquer").disabled = !peutAttaquer;
  $("bouton-attaquer").textContent = cible && cible.proprietaire !== "joueur"
    ? `Lancer l'offensive sur ${cible.nom} (${coutTotal} ressources)` : "Lancer l'offensive";
  $("bouton-defendre").hidden = !(cible && cible.proprietaire === "joueur");
  $("bouton-defendre").disabled = etat.ressources < 15 || enBataille || etat.fini;
  $("bouton-passer").disabled = enBataille || etat.fini;
}

function flecheAttaque(de, vers, couleur) {
  const carte = $("carte-guerre");
  const el = document.createElement("div");
  el.className = "fleche-attaque";
  const dx = vers.x - de.x, dy = vers.y - de.y;
  const longueur = Math.hypot(dx, dy);
  el.style.left = de.x + "%"; el.style.top = de.y + "%";
  el.style.width = longueur + "%";
  el.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`;
  el.style.background = `linear-gradient(90deg, transparent, ${couleur})`;
  carte.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}
function explosions(planete) {
  const carte = $("carte-guerre");
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "explosion";
    s.style.left = (planete.x + hasard(-4, 4)) + "%";
    s.style.top = (planete.y + hasard(-5, 5)) + "%";
    s.style.animationDelay = (i * 0.12) + "s";
    carte.appendChild(s);
    setTimeout(() => s.remove(), 2200);
  }
}
function effetEcran(classe) {
  const e = $("effet-ecran");
  e.className = "effet-ecran " + classe;
  e.hidden = false;
  setTimeout(() => { e.hidden = true; }, 1600);
}

async function bataille(planete, attaquantJoueur) {
  const f = attaquantJoueur ? etat.faction : etat.rival;
  const defenseur = attaquantJoueur ? etat.rival : etat.faction;
  const unite = i => f.unites[i % f.unites.length];
  const uniteDef = i => defenseur.unites[i % defenseur.unites.length];
  let forceAtt, forceDef;
  if (attaquantJoueur) {
    const cout = deploiementChoisi.cout + (tactiqueChoisie.cout || 0);
    etat.ressources -= cout;
    forceAtt = deploiementChoisi.force * f.puissance * f.nombre * tactiqueChoisie.mult * (0.75 + etat.moral / 200) * hasard(0.8, 1.25);
    forceDef = planete.garnisonActuelle * hasard(0.85, 1.2) * (planete.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 0.8);
  } else {
    forceAtt = hasard(38, 68) * difficulteChoisie.multEnnemi * f.puissance;
    forceDef = planete.garnisonActuelle * hasard(0.85, 1.2) * (0.75 + etat.moral / 200);
  }
  const victoireAtt = forceAtt > forceDef;
  const pertesAtt = Math.max(4, forceDef * 0.55 * (attaquantJoueur ? tactiqueChoisie.pertes : 1) * hasard(0.8, 1.2));
  const pertesDef = Math.max(4, forceAtt * 0.6 * hasard(0.8, 1.2));
  const vaisseauxAtt = entier(pertesAtt * hasard(0.2, 0.45));
  const soldatsAtt = entier(pertesAtt * hasard(180, 420));
  const vaisseauxDef = entier(pertesDef * hasard(0.2, 0.45));
  const soldatsDef = entier(pertesDef * hasard(180, 420));

  const origine = attaquantJoueur ? etat.capJoueur : etat.capEnnemi;
  flecheAttaque(origine, planete, f.couleur);
  journal(`— Tour ${etat.tour} : bataille de ${planete.nom} —`, "journal-titre");
  journal(`Approche orbitale : les ${unite(0)} de ${f.nom} sortent de l'hyperespace au-dessus de ${planete.nom}. L'alarme retentit dans toute la garnison.`);
  await attendre(1100);
  journal(`Combat spatial : les ${unite(1)} plongent sur les défenses. Les ${uniteDef(0)} ripostent, l'espace se remplit de traits de turbolasers et d'épaves en feu.`);
  explosions(planete);
  await attendre(1200);
  if (attaquantJoueur && tactiqueChoisie.id === "speciale") journal(`Tactique spéciale : ${f.speciale.nom} ! ${f.speciale.desc}`);
  else if (attaquantJoueur) journal(`Tactique : ${tactiqueChoisie.nom}. ${tactiqueChoisie.desc}`);
  journal(`Débarquement : les ${unite(2)} touchent le sol sous le feu des ${uniteDef(2)}. ${f.heros} est signalé au cœur des combats.`);
  await attendre(1200);
  journal(`Combat au sol : rue par rue, tranchée par tranchée. Les ${unite(3)} percent les lignes, les ${uniteDef(3)} tiennent chaque position.`);
  explosions(planete);
  await attendre(1200);

  if (victoireAtt) {
    journal(`VICTOIRE de ${f.nom} à ${planete.nom} ! La garnison dépose les armes, le drapeau change sur la capitale planétaire.`, "journal-victoire");
    planete.proprietaire = attaquantJoueur ? "joueur" : "ennemi";
    planete.garnisonActuelle = Math.max(18, forceAtt - forceDef + 25);
    if (attaquantJoueur) { etat.moral = Math.min(100, etat.moral + 7); effetEcran("effet-victoire"); }
    else { etat.moral = Math.max(0, etat.moral - 10); effetEcran("effet-defaite"); }
  } else {
    journal(`L'offensive de ${f.nom} est repoussée à ${planete.nom} ! Les survivants battent en retraite vers l'orbite, poursuivis par les ${uniteDef(1)}.`, "journal-defaite");
    planete.garnisonActuelle = Math.max(12, planete.garnisonActuelle - pertesDef * 0.5);
    if (attaquantJoueur) { etat.moral = Math.max(0, etat.moral - 9); effetEcran("effet-defaite"); }
    else { etat.moral = Math.min(100, etat.moral + 6); effetEcran("effet-victoire"); }
  }
  journal(`Pertes — ${f.nom} : ${vaisseauxAtt} vaisseaux, ${soldatsAtt} soldats. Défenseurs : ${vaisseauxDef} vaisseaux, ${soldatsDef} soldats.`);
  if (attaquantJoueur) etat.flotte = Math.max(0, etat.flotte - pertesAtt * 0.7);
  afficherTout();
  return victoireAtt;
}

async function finDeTour() {
  // Revenus et réparations
  etat.ressources += revenu();
  etat.flotte = Math.min(etat.faction.flotte + 40, etat.flotte + 8);
  // Événement de guerre
  if (Math.random() < 0.55) {
    const ev = EVENEMENTS[Math.floor(Math.random() * EVENEMENTS.length)];
    ev.effet(etat);
    journal("Événement de guerre : " + ev.texte, "journal-evenement");
  }
  afficherTout();
  if (verifierFin()) return;
  // Contre-offensive ennemie
  const cibles = etat.planetes.filter(p => p.proprietaire === "joueur");
  if (cibles.length && Math.random() < 0.85) {
    await attendre(700);
    const cibleEnnemi = cibles.sort((a,b) => a.garnisonActuelle - b.garnisonActuelle)[Math.floor(Math.random() * Math.min(2, cibles.length))];
    journal(`⚠ Contre-offensive : ${etat.rival.nom} fonce sur ${cibleEnnemi.nom} !`, "journal-defaite");
    await bataille(cibleEnnemi, false);
  }
  etat.tour++;
  journal(`Le front se stabilise. Tour ${etat.tour} : à toi de jouer, commandant. Revenu +${revenu()} ressources.`);
  afficherTout();
  verifierFin();
}

function verifierFin() {
  if (etat.fini) return true;
  const victoire = territoires() >= 9 && etat.capEnnemi.proprietaire === "joueur";
  const defaite = etat.capJoueur.proprietaire !== "joueur" || etat.flotte <= 0 || etat.moral <= 0 || territoires() === 0;
  if (!victoire && !defaite) return false;
  etat.fini = true;
  const fin = $("ecran-fin");
  fin.hidden = false;
  if (victoire) {
    fin.className = "ecran-fin fin-victoire";
    fin.innerHTML = `<h3>🏆 VICTOIRE TOTALE</h3><p>En ${etat.tour} tours, la ${etat.faction.nom} a conquis la galaxie. ${etat.capEnnemi.nom} est tombée, ${etat.rival.nom} s'effondre. Les historiens retiendront ton nom, commandant.</p>`;
    effetEcran("effet-victoire");
    confettis();
  } else {
    const raison = etat.capJoueur.proprietaire !== "joueur" ? `Ta capitale ${etat.capJoueur.nom} est tombée.`
      : etat.flotte <= 0 ? "Ta flotte est anéantie, il ne reste que des épaves."
      : "Le moral des troupes s'est effondré : l'armée se débande.";
    fin.className = "ecran-fin fin-defaite";
    fin.innerHTML = `<h3>☠ EFFONDREMENT</h3><p>${raison} Après ${etat.tour} tours de guerre, la ${etat.faction.nom} capitule devant ${etat.rival.nom}. La galaxie retiendra aussi les vaincus courageux.</p>`;
    effetEcran("effet-defaite");
  }
  fin.scrollIntoView({ behavior:"smooth", block:"center" });
  afficherTout();
  return true;
}
function confettis() {
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.className = "confetti";
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = ["#facc15","#e10600","#38bdf8","#f4f4f5"][i % 4];
    s.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4200);
  }
}

$("bouton-commencer").addEventListener("click", nouvelleCampagne);
$("bouton-attaquer").addEventListener("click", async () => {
  if (!cible || enBataille) return;
  enBataille = true; afficherTout();
  await bataille(cible, true);
  if (!verifierFin()) await finDeTour();
  enBataille = false; afficherTout();
});
$("bouton-defendre").addEventListener("click", async () => {
  if (!cible || enBataille || etat.ressources < 15) return;
  etat.ressources -= 15;
  cible.garnisonActuelle += 30;
  journal(`Renforts envoyés sur ${cible.nom} : garnison portée à ${entier(cible.garnisonActuelle)}. Les défenseurs creusent, posent des batteries, et attendent.`);
  enBataille = true; afficherTout();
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
