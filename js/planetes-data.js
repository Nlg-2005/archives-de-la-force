/*
   ============================================================
   PLANETES-DATA.JS — les planètes de la carte galactique
   ============================================================

   À quoi sert ce fichier ?
   C'est le « classeur » des 53 planètes de la carte galactique.
   Il contient les informations courtes de chaque planète : où la
   placer sur la carte, dans quelle région, et à quelles archives
   (films et séries) elle est liée. Il n'affiche rien tout seul :
   carte.js le lit pour dessiner la carte et ses points cliquables,
   et planete.js le lit pour le haut de la page d'une planète. Les
   longs textes de présentation sont dans planetes-details.js.
   Pour déplacer une planète ou corriger sa description courte,
   c'est ici qu'on modifie.

   Le vocabulaire de base, valable pour tout le fichier :
   - const : crée une « boîte » avec un nom (ici planetesGalaxie) et y range
     une valeur. « const » veut dire que la boîte elle-même ne sera
     jamais remplacée par une autre : le programme lit son contenu,
     il ne le remplace pas.
   - [ ] (crochets) : un tableau, c'est-à-dire une liste. Ici, la
     liste contient une fiche par planète, écrite sur une seule ligne.
   - { } (accolades) : un objet, c'est-à-dire une fiche. Une fiche
     contient des informations rangées sous des étiquettes, par
     exemple "nom" : "Coruscant". À gauche des deux-points,
     l'étiquette ; à droite, la valeur rangée sous cette étiquette.
   - "texte entre guillemets" : une chaîne de texte. Tout ce qui est
     entre guillemets est du texte à afficher, pas des ordres pour
     l'ordinateur. Les virgules séparent les éléments de la liste
     et les étiquettes d'une fiche.

   Petit détail d'écriture : dans ce fichier, les étiquettes sont
   écrites sans guillemets (nom: "Coruscant"). C'est permis quand
   l'étiquette est un seul mot sans espace ni accent. Ça veut dire
   exactement la même chose que "nom" : "Coruscant" dans les
   autres fichiers de données.

   Rôle de chaque étiquette :
   - nom : le nom de la planète, affiché sur la carte et en titre
     de sa page. Il sert aussi d'identifiant : c'est avec ce nom,
     écrit exactement pareil, que planete.js retrouve les longs
     textes dans planetes-details.js.
   - grille : la case de la grille galactique officielle, par
     exemple "L-9". La lettre donne la colonne, le nombre donne la
     ligne : c'est ce qui décide de la position du point sur la
     carte. Affichée aussi sur la page de la planète.
   - region : la grande région de la galaxie (Noyau, Bordure
     Extérieure, Espace Hutt...). Elle sert au filtre par région
     de la carte et est affichée sur la page de la planète.
   - archives : une liste [ ] d'identifiants courts, par exemple
     ["episode-3", "episode-4"]. Chaque identifiant désigne un
     film ou une série des archives : le programme s'en sert pour
     fabriquer les liens « Dans tes archives » et pour le filtre
     par époque de la carte. Ce ne sont pas les titres affichés,
     juste des codes que le programme sait reconnaître.
   - description : la phrase courte de présentation, affichée
     quand on clique le point sur la carte et en accroche en haut
     de la page de la planète.
   - decalage (optionnel, seulement quand c'est utile) : une liste
     de deux nombres, par exemple [-18, 22]. Ce ne sont pas du
     texte (pas de guillemets) mais des nombres : ils décalent le
     point de la planète sur la carte, en pixels, vers la gauche
     ou la droite puis vers le haut ou le bas. Ça évite que deux
     planètes proches se marchent dessus. Sans cette étiquette,
     le point reste exactement sur sa case de grille.
   - horsCarte (optionnel, une seule planète : Peridea) : la
     valeur true veut dire « vrai ». Elle signale une planète qui
     n'est pas dans notre galaxie : la carte la place à part, dans
     le coin « Hors galaxie », au lieu d'utiliser sa grille.
   Comment une fiche est structurée ?
   Chaque planète est une fiche { } écrite sur une seule ligne,
   avec 5 étiquettes toujours présentes (nom, grille, region,
   archives, description) et, seulement quand c'est utile, une
   6e étiquette optionnelle : decalage sur 9 planètes, horsCarte
   sur 1 planète (Peridea). Aucune fiche n'a les deux à la fois.
   Types de valeurs : du texte pour nom, grille, region et
   description ; une liste [ ] de textes pour archives (de 1 à
   10 identifiants par planète) ; une liste de 2 nombres pour
   decalage ; true (vrai, sans guillemets) pour horsCarte.

   Précisions pour bien relire le fichier :
   - Pages qui l'utilisent : html/carte.html (la carte, lue par
     js/carte.js) et html/planete.html (la page d'une planète, lue
     par js/planete.js) chargent toutes les deux ce fichier.
   - Séparateurs de catégories : il n'y en a aucun dans le fichier.
     Les fiches ne sont pas rangées en sections par région : c'est
     le champ region de chaque fiche qui permet au programme de
     filtrer la carte. Le seul commentaire après cet en-tête est
     la ligne juste avant le const.
   - Ordre : les fiches ne sont pas triées par ordre alphabétique
     (Coruscant est la première) ; l'ordre des étiquettes, lui, est
     toujours le même dans chaque fiche.
*/

// Les 53 planètes de la carte : grille officielle, région, archives liées.
const planetesGalaxie = [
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
