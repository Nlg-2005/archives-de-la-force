/*
   ============================================================
   VEHICULES-DATA.JS — les données de la page Véhicules
   ============================================================

   À quoi sert ce fichier ?
   C'est le « classeur » des véhicules du site : il contient les
   239 fiches de vaisseaux, véhicules terrestres et embarcations.
   Il n'affiche rien tout seul. C'est le fichier vehicules.js qui
   le lit pour fabriquer la grille de cartes, les boutons de
   filtre par catégorie, la recherche, et la fiche complète quand
   on clique sur une carte. Pour corriger un texte ou ajouter un
   véhicule, c'est ici qu'on modifie ; pour changer l'affichage,
   c'est vehicules.js.

   Le vocabulaire de base, valable pour tout le fichier :
   - const : crée une « boîte » avec un nom (ici vehiculesGalaxie) et y range
     une valeur. « const » veut dire que la boîte elle-même ne sera
     jamais remplacée par une autre : le programme lit son contenu,
     il ne le remplace pas.
   - [ ] (crochets) : un tableau, c'est-à-dire une liste. Ici, la
     liste contient une fiche par véhicule.
   - { } (accolades) : un objet, c'est-à-dire une fiche. Une fiche
     contient des informations rangées sous des étiquettes, par
     exemple "nom" : "Luke Skywalker". À gauche des deux-points,
     l'étiquette ; à droite, la valeur rangée sous cette étiquette.
   - "texte entre guillemets" : une chaîne de texte. Tout ce qui est
     entre guillemets est du texte à afficher, pas des ordres pour
     l'ordinateur. Les virgules séparent les éléments de la liste
     et les étiquettes d'une fiche.

   Comment une fiche est structurée ?
   Chaque véhicule est une fiche { } avec toujours les 7 mêmes
   étiquettes. Leur ordre dans le fichier (par ordre alphabétique)
   n'a aucune importance pour le programme : il retrouve chaque
   information grâce à son étiquette, comme dans un classeur.

   Rôle de chaque étiquette (chaque valeur est du texte) :
   - "nom" : le nom du véhicule (Faucon Millenium, X-wing...),
     affiché en gros titre de la fiche et sur sa carte. Il sert
     aussi d'identifiant : quand on clique une carte, le programme
     cherche la fiche qui porte exactement ce nom. Deux fiches ne
     doivent donc pas avoir le même nom.
   - "categorie" : le type de véhicule : "Spatial", "Terrestre"
     ou "Maritime". Elle sert aux boutons de filtre de la page et
     décide de la couleur de la carte.
   - "affiliation" : le camp qui utilise le véhicule (Rébellion,
     Empire, République...). Affichée à côté de la catégorie, sur
     la carte et en haut de la fiche ; la recherche la lit aussi.
   - "citation" : une phrase liée au véhicule, affichée en
     citation en haut de la fiche. Si la valeur est "" (des
     guillemets vides), il n'y a pas de citation et rien ne
     s'affiche à cet endroit.
   - "presentation" : le paragraphe « Présentation » de la fiche :
     à quoi ressemble le véhicule, sa forme, ses particularités.
   - "histoire" : le paragraphe « Histoire » : qui l'a construit,
     qui l'a piloté, ses grandes batailles dans la saga.
   - "arme" : le paragraphe « Armement et capacités » : ses
     canons, torpilles, boucliers... Ce résumé est aussi affiché
     en petit sur la carte, sous le nom.
   Précisions pour bien relire le fichier :
   - Page qui l'utilise : html/vehicules.html charge ce fichier,
     puis js/vehicules.js lit vehiculesGalaxie.
   - Séparateurs de catégories : il n'y en a aucun dans le fichier.
     Les fiches ne sont pas rangées en sections Spatial / Terrestre
     / Maritime : c'est le champ "categorie" de chaque fiche qui
     permet au programme de filtrer. Le seul commentaire après cet
     en-tête est la ligne juste avant le const.
   - Ordre : les fiches ne sont pas triées par ordre alphabétique
     (Faucon Millenium est le premier) et l'ordre des 7 étiquettes
     peut varier d'une fiche à l'autre. Ça ne change rien : le
     programme retrouve chaque information par son étiquette.
   - Valeurs vides : "citation" vaut "" (texte vide) sur 87 fiches ;
     dans ce cas, aucune citation ne s'affiche. Les 6 autres
     étiquettes sont toujours remplies, sur les 239 fiches.
   - Petit piège de lecture : dans l'exemple du vocabulaire plus
     haut, "nom" : "Luke Skywalker" illustre seulement la forme
     étiquette : valeur ; ici, "nom" contient un nom de véhicule.
*/

// Les véhicules de la galaxie.
const vehiculesGalaxie = [
    {
        "affiliation": "Rébellion",
        "arme": "Deux tourelles quadri-lasers, canons concussions et hyperpropulsion modifiée ultra-rapide.",
        "categorie": "Spatial",
        "citation": "Elle ne paie pas de mine, mais elle a ce qu'il faut là où il faut.",
        "histoire": "Cargo corellien passé entre de nombreuses mains, le Faucon devient la propriété de Lando Calrissian, qui le perd contre Han Solo au sabacc. Avec Chewbacca comme copilote, Han en fait le vaisseau de contrebande le plus célèbre de la galaxie, capable de boucler la Route de Kessel en moins de douze parsecs. Il transporte Luke et Obi-Wan hors de Tatooine, participe à la destruction des deux Étoiles de la Mort, traverse le champ d'astéroïdes de Hoth et devient le symbole de la Rébellion. Après la guerre, il passe à Rey, qui le pilote contre le Premier Ordre. Aujourd'hui encore, son nom fait rêver tous les pilotes de la Bordure Extérieure, qui le considèrent comme le vaisseau le plus chanceux de la galaxie.",
        "nom": "Faucon Millenium",
        "presentation": "Le Faucon Millenium est un cargo léger corellien YT-1300 à la silhouette de soucoupe décalée, reconnaissable à sa mandibule avant en forme de fourche, son cockpit rond déporté sur le côté droit et son antenne radar circulaire sur le dessus. Sa coque grisâtre est couverte de plaques rafistolées, de câbles apparents, de traces de brûlure et de pièces rapportées de toutes origines. Malgré son aspect de vieille épave, c'est l'un des vaisseaux les plus rapides de la galaxie, bourré de modifications illégales et de compartiments secrets de contrebande."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Quatre canons laser en bout d'ailes, lance-torpilles à protons et boucliers déflecteurs.",
        "categorie": "Spatial",
        "citation": "Rouge 5, je suis en position.",
        "histoire": "Conçu par Incom, le X-wing est volé à l'Empire par les ingénieurs qui rejoignent la Rébellion, et devient son chasseur principal. Luke Skywalker, aux commandes du Rouge 5, détruit la première Étoile de la Mort grâce à la Force, guidé par R2-D2. Les X-wing protègent l'évacuation de Hoth, attaquent la seconde Étoile de la Mort à Endor et restent en service des décennies plus tard, notamment au sein de la Résistance avec Poe Dameron. Polyvalent, il peut affronter les TIE, bombarder des croiseurs et voyager seul en hyperespace. Son silhouette en X ouverte reste, pour des générations de pilotes, le symbole même de la liberté contre la tyrannie impériale.",
        "nom": "X-wing T-65",
        "presentation": "Le X-wing T-65 est le chasseur emblématique de l'Alliance rebelle, long fuselage effilé terminé par un nez pointu, cockpit vitré au centre et quatre ailes en forme de X lorsqu'elles s'ouvrent en position d'attaque. Chaque aile porte un long canon laser à son extrémité. Sa coque blanche est marquée de bandes rouges ou orange selon l'escadron, et un droïde astromécano prend place dans un logement derrière le pilote pour les réparations et la navigation. Robuste, équilibré et facile à entretenir, il incarne la rébellion contre l'Empire."
    },
    {
        "affiliation": "Empire",
        "arme": "Deux canons laser sous le cockpit, grande agilité, mais aucun bouclier.",
        "categorie": "Spatial",
        "citation": "Le hurlement des TIE annonce l'arrivée de l'Empire.",
        "histoire": "Produits par Sienar Fleet Systems, les TIE forment l'essaim des flottes impériales pendant toute la Guerre civile galactique. Déployés par centaines depuis les destroyers stellaires, ils submergent l'adversaire par le nombre plutôt que par la qualité. On les voit défendre l'Étoile de la Mort, traquer le Faucon Millenium dans le champ d'astéroïdes et affronter les rebelles à Endor. Leur nom vient de leurs moteurs ioniques jumeaux, les Twin Ion Engines. Après la chute de l'Empire, le Premier Ordre en développe des versions améliorées, avec boucliers et hyperpropulsion. Aucun autre vaisseau n'incarne aussi bien la doctrine impériale : des machines jetables pilotées par des hommes que l'Empire jugeait remplaçables.",
        "nom": "Chasseur TIE",
        "presentation": "Le chasseur TIE est le symbole de la puissance impériale : une sphère de cockpit grise percée d'un hublot hexagonal noir, encadrée de deux immenses panneaux solaires hexagonaux plats qui lui donnent sa silhouette inoubliable et son hurlement strident en vol. Sans boucliers ni hyperpropulsion, il est conçu pour être produit en masse et piloté par des soldats remplaçables. Son intérieur est spartiate, le pilote en combinaison noire et casque intégral respire grâce à des tuyaux reliés au vaisseau. Son sifflement en vol glace le sang des rebelles."
    },
    {
        "affiliation": "Empire",
        "arme": "Quatre canons laser en bout d'ailes, vitesse et manœuvrabilité supérieures au TIE classique.",
        "categorie": "Spatial",
        "citation": "L'Interceptor ne pardonne aucune erreur, ni au pilote ni à sa cible.",
        "histoire": "Développé pour contrer la supériorité des X-wing rebelles, l'Interceptor entre en service après la bataille de Yavin. Il se distingue notamment lors de la bataille d'Endor, où les escadrons impériaux tentent d'écraser la flotte rebelle prise au piège. Malgré ses qualités, sa production reste limitée par les priorités de l'Empire, qui préfère les chasseurs bon marché en masse. Après la guerre, certains Interceptors survivent entre les mains de seigneurs de guerre impériaux et de pirates, et leur design influence les chasseurs du Premier Ordre. Les pilotes rebelles apprenaient vite à le reconnaître de loin, car croiser un Interceptor signifiait affronter l'élite de la chasse impériale.",
        "nom": "TIE Interceptor",
        "presentation": "Le TIE Interceptor est l'évolution agressive du chasseur TIE : même sphère de cockpit grise, mais les panneaux solaires deviennent quatre ailes pointues en forme de dagues inclinées vers l'avant, comme des griffes prêtes à frapper. Plus rapide et plus maniable que le modèle de base, il porte des canons laser au bout de chaque aile, doublant sa puissance de feu. Sa silhouette effilée et menaçante en fait le chasseur des pilotes d'élite impériaux, souvent réservé aux escadrons les plus expérimentés de la flotte."
    },
    {
        "affiliation": "Empire",
        "arme": "Bombes à protons, torpilles, missiles et canons laser, soute d'armement massive.",
        "categorie": "Spatial",
        "citation": "Quand les bombardiers arrivent, le sol tremble avant même les explosions.",
        "histoire": "Le bombardier TIE sert l'Empire dans toutes ses campagnes de terreur, des bombardements de bases rebelles aux attaques contre les flottes ennemies. On le voit notamment pilonner le champ d'astéroïdes où se cache le Faucon Millenium, larguant des bombes à protons pour déloger Han Solo. À Endor, les bombardiers impériaux participent à l'assaut contre les croiseurs rebelles. Lents et vulnérables sans escorte, ils dépendent des chasseurs TIE pour les protéger, mais une seule salve bien placée peut éventrer un vaisseau capital ou raser une installation entière. Leur silhouette double reste associée, pour les populations bombardées, au bruit terrifiant des bombes qui sifflent avant l'impact final.",
        "nom": "TIE Bomber",
        "presentation": "Le TIE Bomber se reconnaît à son double fuselage : deux cylindres parallèles reliés par une aile centrale, l'un abritant le cockpit sphérique et l'autre la soute à bombes et les lanceurs. Ses panneaux solaires hexagonaux sont plus courts et renforcés que ceux du chasseur classique. Plus lent et plus massif, il est fait pour déverser des charges explosives sur les cibles au sol et les vaisseaux capitaux. Son aspect trapu et symétrique contraste avec l'élégance des autres TIE, mais sa puissance de destruction est redoutable."
    },
    {
        "affiliation": "Empire",
        "arme": "Batteries turbolasers lourdes, canons ioniques, rayons tracteurs et escadrons de TIE.",
        "categorie": "Spatial",
        "citation": "Un destroyer en orbite suffit à faire taire une planète entière.",
        "histoire": "Symbole absolu de la domination impériale, le destroyer stellaire patrouille les routes hyperspatiales, bloque les planètes rebelles et projette la peur dans toute la galaxie. Le Devastator de Dark Vador capture la corvette de la princesse Leia au-dessus de Tatooine, et des flottes entières de destroyers participent aux batailles de Hoth et d'Endor. Chaque destroyer est une ville de guerre autonome, capable d'assiéger une planète à lui seul. Après la chute de l'Empire, beaucoup sont détruits, capturés par la Nouvelle République ou échoués comme épaves sur Jakku. Même après la chute de l'Empire, l'arrivée d'un destroyer dans un système suffisait à faire fuir les contrebandiers les plus courageux.",
        "nom": "Destroyer stellaire impérial",
        "presentation": "Le destroyer stellaire de classe Impérial est un immense triangle gris d'un kilomètre six cents, dont la coque en pointe domine tout ce qu'elle approche. Sur le dessus, une superstructure en terrasses monte jusqu'à la tour de commandement en forme de T, coiffée de deux globes boucliers. Le dessous révèle un hangar ventral béant et des moteurs ioniques bleus éclatants. Hérissé de batteries turbolasers et de canons ioniques, il transporte des milliers de stormtroopers, des marcheurs AT-AT et des escadrons entiers de chasseurs TIE."
    },
    {
        "affiliation": "Empire",
        "arme": "Des milliers de turbolasers et canons ioniques, armée entière embarquée, escadrons de TIE innombrables.",
        "categorie": "Spatial",
        "citation": "L'Executor n'est pas un vaisseau, c'est une menace qui a pris forme.",
        "histoire": "Construit en secret aux chantiers de Fondor, l'Executor devient le poing personnel de Dark Vador après la destruction de la première Étoile de la Mort. Il mène la traque du Faucon Millenium à travers le champ d'astéroïdes de Hoth et commande la flotte impériale à Endor. Pendant la bataille, un A-wing rebelle en perdition s'écrase sur sa passerelle, privant le vaisseau de contrôle : l'Executor plonge et s'écrase sur la seconde Étoile de la Mort dans une explosion titanesque, symbole de l'effondrement de l'Empire. Son épave, brisée en deux, est restée longtemps le plus grand cimetière spatial de la Guerre civile galactique.",
        "nom": "Super Destroyer Executor",
        "presentation": "L'Executor est le vaisseau amiral de Dark Vador, un super destroyer de classe Executor long de près de dix-neuf kilomètres, soit plus de dix fois un destroyer classique. Sa coque triangulaire gris sombre s'étire en une pointe interminable, couverte de tours, de batteries d'artillerie et d'une immense ville de superstructures au centre. Sa passerelle domine une mer de métal hérissée de canons. Rien que son ombre sur une planète suffit à annoncer que le Seigneur Sith en personne est arrivé pour régler un problème."
    },
    {
        "affiliation": "Empire",
        "arme": "Superlaser capable de détruire une planète, des milliers de turbolasers et d'escadrons de TIE.",
        "categorie": "Spatial",
        "citation": "Ce n'est pas une lune. C'est une station spatiale.",
        "histoire": "Conçue par Galen Erso sous la contrainte, l'Étoile de la Mort est l'arme secrète de l'Empereur pour écraser toute rébellion par la peur. Elle détruit Alderaan, la planète de la princesse Leia, en démonstration de puissance. Mais les plans volés par les rebelles révèlent une faille : un conduit d'échappement menant au réacteur. Luke Skywalker, guidé par la Force, y envoie une torpille à protons et détruit la station au-dessus de Yavin. L'Empire en construit une seconde, détruite à son tour à Endor avant son achèvement. Son nom seul suffisait à faire trembler les sénateurs, et sa destruction a rallumé l'espoir dans toute la galaxie opprimée.",
        "nom": "Étoile de la Mort",
        "presentation": "L'Étoile de la Mort est une station de combat sphérique de la taille d'une petite lune, dont la surface grise est couverte de tranchées, de tours et de batteries défensives. Dans son hémisphère nord, un immense cratère concave abrite le superlaser, capable de détruire une planète entière en un seul tir. À l'intérieur, des millions de soldats, d'officiers et de techniciens vivent dans une ville militaire complète, avec hangars, prisons, compacteurs à ordures et salles de commandement. C'est l'arme de terreur absolue de l'Empire."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Canons blasters, lance-missiles, charges sismiques et cellules de carbonite pour prisonniers.",
        "categorie": "Spatial",
        "citation": "Il est vivant. Et il est à moi.",
        "histoire": "Le Slave I appartient d'abord à Jango Fett, qui l'utilise pendant la Guerre des Clones et affronte Obi-Wan Kenobi au-dessus de Géonosis avec les charges sismiques de son fils Boba. Après la mort de Jango à Géonosis, Boba hérite du vaisseau et en fait sa signature : il traque le Faucon Millenium jusqu'à Bespin et livre Han Solo congelé dans la carbonite à Jabba le Hutt. Des années plus tard, après s'être échappé du sarlacc, Boba récupère son vaisseau et l'utilise pour reprendre le trône de Tatooine. Sa silhouette verticale unique permet à tous, dans les spatioports de la Bordure, de reconnaître immédiatement l'arrivée de Boba Fett.",
        "nom": "Slave I",
        "presentation": "Le Slave I est le vaisseau de patrouille Firespray-31 de Boba Fett, reconnaissable à sa forme étrange qui vole à la verticale : en vol, sa coque en demi-lune se dresse comme un fer à cheval, le cockpit vitré en haut, et il se pose à l'horizontale sur sa base. Sa peinture vert olive, rouge et jaune est usée par des décennies de chasses. Compact mais surarmé, il regorge d'armes cachées, de cellules de prisonnier et de systèmes de traque dignes du plus célèbre chasseur de primes."
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Canons blasters jumelés, système de congélation carbonite et coque très résistante.",
        "categorie": "Spatial",
        "citation": "C'est un Razor Crest. Il a connu des jours meilleurs, mais il vole encore.",
        "histoire": "Din Djarin parcourt la Bordure Extérieure à bord du Razor Crest, chassant les primes pour la Guilde et transportant Grogu, l'enfant qu'il a juré de protéger. Le vaisseau survit à des attaques de chasseurs, à des réparations de fortune par des Jawas et à un crash sur une planète glacée. Il finit détruit en orbite de Tython par un tir du croiseur de Moff Gideon, ne laissant derrière lui qu'une lance en beskar et une petite boule de levier que Grogu adorait. Din le remplace ensuite par un chasseur N-1 modifié. Pour Grogu comme pour Din, ce vieux vaisseau cabossé était bien plus qu'un transport : c'était leur premier véritable foyer.",
        "nom": "Razor Crest",
        "presentation": "Le Razor Crest est une canonnière de patrouille d'avant l'Empire, au fuselage massif et anguleux, avec deux gros moteurs latéraux, un cockpit vitré en hauteur et une large soute arrière accessible par une rampe. Sa coque métallique terne, couverte de plaques rivetées et de traces d'usure, trahit des décennies de service sans entretien officiel. À l'intérieur, un petit poste de pilotage, un compartiment de carbonite pour les primes congelées et un hamac de fortune : c'est la maison volante du Mandalorien Din Djarin."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Tourelle laser dorsale, canons avant, boucliers renforcés et chasseur Phantom arrimé.",
        "categorie": "Spatial",
        "citation": "Le Ghost n'abandonne jamais les siens.",
        "histoire": "Le Ghost est le vaisseau de la cellule rebelle de Lothal, piloté par Hera Syndulla avec Kanan Jarrus, Ezra Bridger, Sabine Wren, Zeb Orrelios et le droïde Chopper. Il mène des missions de ravitaillement, d'espionnage et de sabotage contre l'Empire, échappe aux Inquisiteurs et au Grand Amiral Thrawn, et participe à la libération de Lothal. Modifié pour le combat avec des canons et des boucliers renforcés, il survit à la Guerre civile galactique et continue de voler des années plus tard, toujours aux mains de Hera. L'équipage du Ghost est devenu une famille, et le vaisseau, le cœur battant de la rébellion naissante de Lothal.",
        "nom": "Ghost",
        "presentation": "Le Ghost est un cargo léger VCX-100 modifié, au fuselage allongé et arrondi, coque crème et orange marquée par l'usure, avec un cockpit vitré en avant et une tourelle dorsale. À l'arrière, un petit chasseur, le Phantom, peut s'arrimer dans un logement spécial. Ses deux moteurs latéraux et ses ailes courtes lui donnent une allure de gros insecte bienveillant. À l'intérieur, cabines, salle commune et soute en font le foyer de l'équipage de Hera Syndulla, bien plus qu'un simple vaisseau de transport."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Deux canons laser pivotants, lance-missiles à concussion et vitesse exceptionnelle.",
        "categorie": "Spatial",
        "citation": "Petit, rapide et impossible à attraper.",
        "histoire": "Conçu après Yavin pour donner à la Rébellion un intercepteur capable de rivaliser avec les TIE, l'A-wing entre en service en petit nombre, piloté par des as triés sur le volet. Il se distingue à la bataille d'Endor, où un A-wing en perdition s'écrase sur la passerelle de l'Executor et provoque la chute du super destroyer. Des années plus tard, la Résistance utilise des versions modernisées du A-wing, toujours fidèles à la même philosophie : aller vite, frapper fort et ne jamais se faire toucher. Les pilotes d'A-wing, surnommés les têtes brûlées de la Rébellion, savaient que leur survie ne tenait qu'à leur vitesse.",
        "nom": "A-wing",
        "presentation": "L'A-wing RZ-1 est le chasseur le plus rapide de la Rébellion, petit et effilé comme une pointe de flèche, avec un cockpit vitré au centre, deux grands moteurs arrière et des ailes courtes inclinées portant chacune un canon laser pivotant. Sa coque blanche et rouge, parfois verte selon les escadrons, est à peine plus grande que le pilote qu'elle abrite. Léger, nerveux et presque sans blindage, il mise tout sur la vitesse et l'agilité pour échapper aux TIE et frapper les vaisseaux capitaux."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Canons laser, tourelle ionique, torpilles à protons et bombes, coque très robuste.",
        "categorie": "Spatial",
        "citation": "Vieux, lent, mais il encaisse tout et rend coup pour coup.",
        "histoire": "Déjà ancien pendant la Guerre des Clones, où il sert la République, le Y-wing est récupéré en masse par la Rébellion qui n'a pas les moyens de chasseurs neufs. Lent mais robuste et puissamment armé, il bombarde les installations impériales, désactive les destroyers avec ses canons ioniques et participe aux batailles de Yavin, Scarif et Endor. À Scarif, les Y-wing neutralisent un destroyer stellaire qui s'écrase ensuite sur un autre. Malgré son âge, il reste en service jusqu'à l'époque de la Résistance. Les mécaniciens rebelles plaisantaient souvent : un Y-wing ne tombe jamais en panne, il continue de voler par pure obstination.",
        "nom": "Y-wing",
        "presentation": "Le Y-wing BTL est le bombardier vétéran de la Rébellion, reconnaissable à son cockpit en bulle à l'avant, son long cou tubulaire et ses deux moteurs cylindriques parallèles qui forment un Y vu du dessus. Sa coque jaune et grise est tellement usée que les rebelles ont retiré la plupart des panneaux de blindage pour faciliter l'entretien, exposant tuyaux et câbles. Un droïde astromécano prend place derrière le pilote, et certains modèles embarquent un artilleur pour la tourelle ionique dorsale."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Canons laser lourds, canons ioniques, lance-torpilles à protons et boucliers puissants.",
        "categorie": "Spatial",
        "citation": "Il ne ressemble à rien, mais il peut éventrer un destroyer.",
        "histoire": "Développé par les ingénieurs mon calamari de la Rébellion, le B-wing est testé par Hera Syndulla qui manque de s'y tuer avant de prouver sa valeur en détruisant un croiseur impérial. Produit en nombre limité à cause de sa complexité, il entre en service pour les grandes batailles de la fin de la guerre, notamment à Endor où ses escadrons attaquent les destroyers stellaires. Sa silhouette asymétrique unique en fait l'un des chasseurs les plus reconnaissables de la flotte rebelle, même s'il reste rare. Rare et capricieux, le B-wing reste le favori des pilotes qui préfèrent la puissance de feu à la simplicité d'entretien.",
        "nom": "B-wing",
        "presentation": "Le B-wing est le chasseur-bombardier le plus étrange de la Rébellion : une longue aile principale verticale, un cockpit gyroscopique qui reste toujours à l'horizontale à une extrémité, et des ailes secondaires qui se déploient en croix en position d'attaque. Sa coque grise et orange, couverte de canons, de lanceurs et d'antennes, semble assemblée de pièces disparates. Conçu pour détruire les vaisseaux capitaux, il concentre une puissance de feu énorme dans un appareil d'une seule place, au prix d'une maintenance cauchemardesque."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Canons laser avant, mitrailleuses latérales de soute et capacité de transport de troupes.",
        "categorie": "Spatial",
        "citation": "Il dépose les soldats là où personne d'autre n'ose aller.",
        "histoire": "Le U-wing sert la Rébellion dans ses opérations les plus risquées, transportant commandos et espions derrière les lignes impériales. À la bataille de Scarif, les U-wing déposent les troupes rebelles sur la plage et appuient leur assaut contre l'installation des archives impériales, pendant que Jyn Erso et Cassian Andor volent les plans de l'Étoile de la Mort. Polyvalent, il peut aussi servir de chasseur d'appoint grâce à ses canons. Il reste associé aux missions de la première heure de la Rébellion, quand chaque vaisseau comptait. Les soldats rebelles l'appelaient affectueusement le taxi de l'enfer, car il les déposait toujours au cœur du danger.",
        "nom": "U-wing",
        "presentation": "Le U-wing UT-60D est la canonnière de transport de la Rébellion, reconnaissable à ses deux très longues ailes qui pivotent : repliées vers l'avant en vol spatial, elles s'ouvrent en V pour le combat et l'atterrissage. Son fuselage trapu, coque blanche et bleue usée, abrite un cockpit pour deux pilotes et une soute pouvant transporter une escouade de soldats, avec des portes latérales pour les mitrailleurs. C'est l'équivalent rebelle d'un hélicoptère d'assaut, fait pour déposer des troupes sous le feu ennemi."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser défensifs, boucliers et hyperpropulsion, cabine pour dignitaires.",
        "categorie": "Spatial",
        "citation": "Navette Tydirium, demande d'autorisation de désactiver le bouclier.",
        "histoire": "La navette Lambda transporte les officiers, les gouverneurs et les Sith à travers l'Empire, de Coruscant aux avant-postes les plus reculés. Dark Vador et l'Empereur Palpatine l'utilisent pour leurs déplacements officiels, notamment vers la seconde Étoile de la Mort. Les rebelles en volent une, la Tydirium, pour infiltrer la lune forestière d'Endor et détruire le générateur de bouclier, grâce à des codes d'accès dérobés. Armée de canons laser, elle peut se défendre, mais sa vraie protection reste le prestige de ses passagers. Sa silhouette en oiseau blanc reste, pour les populations occupées, le signe qu'un dignitaire impérial vient imposer sa loi.",
        "nom": "Navette impériale Lambda",
        "presentation": "La navette de classe Lambda est le transport officiel des hauts dignitaires impériaux, reconnaissable à ses trois ailes : une aile dorsale verticale et deux ailes latérales qui se replient vers le haut à l'atterrissage, comme un oiseau au repos. Son fuselage gris clair, aux lignes élégantes, abrite un cockpit vitré en avant et une cabine luxueuse pour les passagers importants. En vol, ses ailes déployées en Y inversé lui donnent une silhouette majestueuse, immédiatement associée à l'arrivée d'un officier supérieur ou de l'Empereur lui-même."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Turbolasers, canons ioniques, boucliers redondants très puissants et escadrons de chasseurs.",
        "categorie": "Spatial",
        "citation": "C'est un piège !",
        "histoire": "Lorsque l'Empire asservit Mon Cala, les Mon Calamari rejoignent la Rébellion avec leurs immenses navires, donnant enfin à l'Alliance une flotte capable d'affronter les destroyers stellaires. Le Home One, vaisseau amiral de l'amiral Ackbar, commande la flotte rebelle à la bataille d'Endor. Leurs boucliers redondants leur permettent d'encaisser un feu nourri là où d'autres croiseurs périraient. Après la guerre, les croiseurs mon calamari forment l'épine dorsale de la flotte de la Nouvelle République, symbole de la liberté retrouvée des peuples de la galaxie. Chaque croiseur porte le nom et l'histoire de son équipage, et aucun ne ressemble exactement à un autre.",
        "nom": "Croiseur Mon Calamari",
        "presentation": "Les croiseurs mon calamari sont les vaisseaux capitaux de la Rébellion, d'immenses coques organiques aux formes courbes et bulbeuses, couvertes de dômes, de protubérances et de hublots, comme des créatures marines géantes nageant dans l'espace. Chaque croiseur est unique, car ce sont à l'origine des paquebots et des cités flottantes de Mon Cala convertis en navires de guerre. Leur coque crème et grise abrite des boucliers exceptionnellement puissants et des hangars pleins de chasseurs, sous le commandement d'officiers mon calamari comme l'amiral Ackbar."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Turbolasers, canons laser anti-chasseurs, rayons tracteurs et hangar pour chasseurs.",
        "categorie": "Spatial",
        "citation": "Petite frégate, grand cœur : elle ramène les héros à la maison.",
        "histoire": "Conçue pour protéger les convois impériaux des pirates, la Nebulon-B est capturée en nombre par la Rébellion qui en fait son escorteur standard. La frégate Redemption sert de navire médical après la bataille de Hoth : c'est à son bord que Luke Skywalker reçoit sa main robotique en regardant la galaxie par la baie vitrée, aux côtés de Leia, R2-D2 et C-3PO. À Endor, les Nebulon-B escortent les croiseurs mon calamari et protègent les chasseurs rebelles. Fragiles face aux destroyers, elles excellent contre les chasseurs et les corvettes. Sa silhouette fragile cache un équipage dévoué, souvent composé de médecins et de mécaniciens qui sauvent des vies chaque jour.",
        "nom": "Frégate Nebulon-B",
        "presentation": "La frégate d'escorte Nebulon-B a une silhouette unique : une longue tige centrale reliant une proue massive en forme de marteau, couverte de capteurs et d'antennes, à un bloc moteur arrière hérissé de tuyères. Des modules pendent sous la tige comme des grappes. À l'origine conçue par Kuat pour l'Empire, sa coque grise et anguleuse est devenue familière dans les flottes rebelles, où elle sert d'escorteur, de navire-hôpital et de base mobile pour les escadrons de chasseurs en patrouille lointaine."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Tourelles turbolasers, canons laser, grande vitesse et hyperpropulsion rapide.",
        "categorie": "Spatial",
        "citation": "C'est un vaisseau consulaire, en mission diplomatique !",
        "histoire": "Le Tantive IV, corvette de la maison Organa d'Alderaan, est le premier vaisseau que l'on voit dans la saga : poursuivi par le destroyer de Dark Vador, il transporte les plans de l'Étoile de la Mort et la princesse Leia, qui les confie à R2-D2 avant sa capture. Les CR90 servent ensuite la Rébellion comme brise-blocus, navires de commandement légers et transports rapides, notamment à Scarif où le Tantive IV s'échappe de justesse. Après la guerre, la Résistance en utilise encore, fidèle à ce design corellien increvable. Des milliers de CR90 sillonnent encore les routes commerciales, héritières du vaisseau qui a lancé la rébellion contre l'Empire.",
        "nom": "Corvette corellienne CR90",
        "presentation": "La corvette corellienne CR90 est un long vaisseau effilé de cent cinquante mètres, au fuselage cylindrique terminé par un bloc moteur arrière couvert de onze tuyères éclatantes et une proue en forme de marteau abritant le cockpit. Sa coque blanche et rouge, aux lignes simples et fonctionnelles, est celle d'un navire diplomatique et de transport rapide, très répandu dans toute la galaxie. Rapide et maniable pour sa taille, elle peut être armée de tourelles turbolasers et servir de brise-blocus pour la Rébellion."
    },
    {
        "affiliation": "Jedi",
        "arme": "Canons laser, torpilles à protons et anneau hyperspatial externe pour les longs voyages.",
        "categorie": "Spatial",
        "citation": "Un Jedi n'a pas besoin d'un gros vaisseau, juste d'un vaisseau juste.",
        "histoire": "Le Delta-7 équipe les Jedi envoyés en mission solitaire à travers la galaxie pendant la Guerre des Clones. Obi-Wan Kenobi pilote le sien jusqu'à Kamino pour enquêter sur l'armée de clones, puis affronte Jango Fett dans les anneaux de Géonosis, où les charges sismiques du Slave I manquent de le détruire. Anakin Skywalker utilise aussi ce modèle avant de passer à l'Eta-2. Après l'Ordre 66 et la chute de l'Ordre Jedi, ces chasseurs élégants disparaissent avec leurs pilotes, remplacés par les machines de guerre de l'Empire. Quelques exemplaires survivent dans des musées et des collections privées, témoins silencieux d'un Ordre disparu et de ses chevaliers.",
        "nom": "Chasseur Jedi Delta-7",
        "presentation": "Le Delta-7 Aethersprite est le chasseur personnel des chevaliers Jedi pendant la Guerre des Clones, un petit appareil triangulaire effilé aux ailes en flèche, au cockpit vitré central et aux couleurs vives choisies par chaque Jedi : rouge pour Obi-Wan, jaune pour Anakin. Trop petit pour un hyperpropulseur interne, il s'arrime à un anneau hyperspatial externe qui lui permet les voyages interstellaires. Un droïde astromécano est intégré directement dans l'aile. Élégant, rapide et maniable, il reflète la philosophie Jedi : précision plutôt que puissance brute."
    },
    {
        "nom": "AT-AT",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "Le AT-AT est un immense marcheur quadrupède de plus de vingt mètres de haut, porté par quatre longues pattes articulées terminées par de larges pieds blindés. Sa coque gris acier, anguleuse et presque sans fenêtres, se prolonge par une tête de commandement équipée de canons et de hublots rouges. Lent mais intimidant, il avance comme une forteresse vivante au-dessus des soldats, écrasant obstacles et tranchées. Son ventre peut transporter des stormtroopers et des speeder bikes, tandis que son blindage épais le rend presque insensible aux tirs légers des rebelles.",
        "histoire": "Conçu pour briser les défenses ennemies par la peur autant que par le feu, le AT-AT devient l’arme signature de l’Empire lors de l’assaut de Hoth. Les marcheurs du général Veers traversent la plaine glacée, détruisent le générateur du bouclier rebelle et forcent l’Alliance à évacuer Echo Base. Malgré sa puissance, sa lenteur et ses pattes exposées sont des faiblesses : les snowspeeders de Luke utilisent des câbles de remorquage pour en faire tomber un, prouvant qu’un géant peut être vaincu par l’ingéniosité et le courage. Après Hoth, des AT-AT continuent de servir sur Endor et dans les garnisons impériales, où leur simple présence suffit souvent à dissuader une révolte. Les rebelles apprennent à les éviter, à miner leurs routes ou à concentrer leurs tirs sur les articulations.",
        "arme": "Canons laser lourds, blasters moyens et transport de troupes",
        "citation": "Ciblez le générateur principal."
    },
    {
        "nom": "AT-ST",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "Le AT-ST est un marcheur léger à deux pattes, haut d’environ huit mètres, dont la cabine blindée ressemble à une tête de poulet mécanique. Deux hublots frontaux, des joues latérales portant des armes et des jambes fines mais rapides lui donnent une silhouette nerveuse. Gris impérial, il patrouille dans les forêts, les bases et les zones urbaines où les AT-AT sont trop massifs. Son équipage de deux pilotes contrôle les canons, le lance-grenades et les senseurs, tandis que ses pieds griffus assurent une bonne stabilité sur terrain accidenté.",
        "histoire": "Utilisé comme éclaireur et soutien d’infanterie, le AT-ST sert sur Hoth, Endor et de nombreuses garnisons impériales. Sur Endor, sa taille réduite devait lui permettre de traquer les rebelles sous les arbres, mais les Ewoks exploitent sa hauteur, ses articulations et son équilibre précaire avec des pièges de troncs et de cordes. Chewbacca parvient même à en capturer un et à retourner ses armes contre les impériaux. Le AT-ST reste pourtant redoutable contre l’infanterie, rapide à déployer et capable de surveiller de vastes périmètres. Après la chute de l’Empire, de nombreux AT-ST sont récupérés par des seigneurs de guerre, des pirates ou des milices locales. Leur entretien relativement simple explique leur longévité, même lorsque les pièces impériales deviennent difficiles à trouver dans la Bordure Extérieure.",
        "arme": "Canons blasters jumelés, lance-grenades et canon à concussion",
        "citation": "Repérez les rebelles et ouvrez le feu."
    },
    {
        "nom": "AT-TE",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le AT-TE est un marcheur blindé à six pattes utilisé par les clones pendant la Guerre des Clones. Bas, massif et stable, il possède une coque beige ou grise marquée des couleurs de la République, une cabine avant vitrée et un énorme canon mass-driver sur le dos. Ses pattes articulées peuvent s’agripper à des surfaces verticales, tandis que son ventre transporte une vingtaine de soldats. Des tourelles laser défendent ses flancs. Contrairement aux marcheurs impériaux ultérieurs, il privilégie la stabilité et la puissance de feu rapprochée.",
        "histoire": "Déployé dès la bataille de Géonosis, le AT-TE affronte les droïdes séparatistes dans les déserts, les jungles et les villes. À Teth, des AT-TE escaladent une falaise pour secourir le fils de Jabba, montrant leur capacité d’adhérence exceptionnelle. Ils participent aussi aux batailles de Christophsis, Umbara et Ryloth. Lent et vulnérable aux mines ou aux tirs concentrés, il reste un pilier de la Grande Armée, capable de transporter des clones au cœur du combat tout en pilonnant les positions ennemies avec son canon dorsal. À la fin de la guerre, certains AT-TE sont abandonnés sur des mondes dévastés, puis récupérés par des ferrailleurs ou des rebelles. Leur silhouette à six pattes reste associée aux clones, à leur discipline et aux grandes batailles de la République.",
        "arme": "Canon mass-driver dorsal, canons laser et lance-projectiles",
        "citation": "Avancez, couvrez les clones au sol."
    },
    {
        "nom": "AT-RT",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le AT-RT est un petit marcheur bipède de reconnaissance piloté par un seul clone, assis à découvert sur une selle mécanique. Ses longues pattes fines, son châssis léger et son canon blaster frontal lui donnent l’allure d’un insecte métallique rapide. Le pilote est protégé seulement par son armure et un petit bouclier frontal, mais la machine peut courir, sauter et se faufiler dans les forêts ou les ruines. Peint aux couleurs des unités clones, il sert d’éclaireur avancé et de messager de combat.",
        "histoire": "Pendant la Guerre des Clones, les AT-RT patrouillent sur Kashyyyk, Saleucami et de nombreux mondes disputés. Leur vitesse permet de repérer les droïdes, de harceler les patrouilles séparatistes et de guider l’artillerie républicaine. Ils sont aussi utilisés lors de l’Ordre 66, lorsque des clones à AT-RT traquent les Jedi survivants. Fragile face aux tirs lourds, le AT-RT compense par sa mobilité et sa discrétion relative. Il inspirera plus tard des marcheurs légers impériaux, plus fermés et mieux blindés. Les pilotes d’AT-RT sont souvent choisis pour leurs réflexes et leur sens du terrain. En reconnaissance, ils avancent loin devant les colonnes, signalent les embuscades et peuvent disparaître dans la végétation avant que l’ennemi ne réagisse efficacement.",
        "arme": "Canon blaster lourd frontal",
        "citation": "Éclaireur en position, contact ennemi."
    },
    {
        "nom": "Speeder bike 74-Z",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "La speeder bike 74-Z est une motojet militaire fine et allongée, portée par un répulseur qui la maintient à un mètre du sol. Son nez pointu, ses ailettes de direction, ses pédales et son guidon bas obligent le pilote à se pencher en avant comme sur une moto de course. Peinte en gris impérial ou en camouflage, elle peut dépasser cinq cents kilomètres par heure. Un canon blaster est monté à l’avant. Légère et nerveuse, elle exige des réflexes exceptionnels, surtout entre les arbres ou dans les canyons.",
        "histoire": "Les éclaireurs impériaux utilisent la 74-Z pour patrouiller autour des bases et poursuivre les rebelles. Sur Endor, la course-poursuite entre Luke, Leia et les scout troopers montre sa vitesse folle et son danger : un tronc, une branche ou une mauvaise manœuvre peut détruire la machine en une seconde. Malgré ces risques, l’Empire la déploie partout pour sa rapidité, sa facilité de transport dans les AT-AT et sa capacité à surveiller de grandes zones avec un seul soldat. Après Endor, des 74-Z passent entre les mains de chasseurs de primes, de contrebandiers et de milices. Leur vitesse en fait aussi un véhicule de course illégal, malgré des accidents fréquents et une réputation de machine réservée aux pilotes téméraires.",
        "arme": "Canon blaster frontal",
        "citation": "Poursuivez-les, ne les laissez pas s’échapper."
    },
    {
        "nom": "Landspeeder X-34",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le X-34 est un landspeeder civil compact, sorte de voiture sans roues qui flotte grâce à des répulseurs. Sa carrosserie beige, poussiéreuse et arrondie possède trois moteurs arrière, un cockpit ouvert pour deux passagers et un pare-brise bas. Très répandu sur Tatooine, il sert aux fermiers, aux voyageurs et aux jeunes pilotes qui rêvent de quitter les dunes. Sa peinture s’écaille sous les soleils jumeaux, et ses turbines aspirent le sable, mais il reste fiable, facile à réparer et assez rapide pour traverser le désert.",
        "histoire": "Luke Skywalker possède un X-34 sur Tatooine et l’utilise pour se déplacer entre la ferme des Lars, Anchorhead et Mos Eisley. Après la mort de son oncle et de sa tante, il le vend pour payer une partie du voyage avec Obi-Wan Kenobi et les droïdes. Le modèle symbolise la vie modeste des colons de la Bordure Extérieure : un véhicule utilitaire, un peu dépassé, mais indispensable dans un monde où les distances sont immenses et où marcher sous deux soleils serait mortel. Des modèles semblables servent sur de nombreux mondes désertiques, où la simplicité mécanique compte plus que le confort. Les mécaniciens locaux les modifient avec des pièces récupérées, prolongeant leur vie bien au-delà de leur durée prévue.",
        "arme": "Aucune arme, moteurs répulseurs civils",
        "citation": "Ce n’est pas le landspeeder que vous recherchez."
    },
    {
        "nom": "Podracer",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Un podracer est un engin de course extrême composé d’un petit cockpit ouvert relié par des câbles d’énergie à deux énormes moteurs. Les turbines, souvent récupérées et modifiées, rugissent de chaque côté du pilote, tandis qu’un arc électrique crépite entre elles. Le pilote, exposé au vent et à la poussière, contrôle la machine avec des manettes et des pédales, sans carrosserie protectrice. Chaque podracer est unique, peint aux couleurs de son écurie, et capable de dépasser neuf cents kilomètres par heure dans les canyons.",
        "histoire": "Les courses de podracers sont un spectacle brutal et populaire sur Tatooine, notamment la Boonta Eve Classic à Mos Espa. Le jeune Anakin Skywalker, esclave mais pilote prodige, construit son propre podracer et remporte la course contre Sebulba, gagnant sa liberté. Ces engins sont dangereux, instables et souvent sabotés par des rivaux ou des parieurs. Ils incarnent la culture des marges galactiques : vitesse, risque, bricolage génial et foule en délire sous les soleils de Tatooine. Les paris, les sabotages et les accidents font partie du spectacle, au point que survivre à une course est déjà une victoire. Pour Anakin, cette épreuve révèle aussi sa sensibilité à la Force, ses réflexes dépassant ceux des pilotes humains ordinaires.",
        "arme": "Aucune arme, moteurs de course surpuissants",
        "citation": "C’est une course très, très dangereuse."
    },
    {
        "nom": "Char AAT",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le AAT, ou char d’assaut blindé, est un véhicule répulseur séparatiste à la coque courbée et blindée, surmontée d’une tourelle principale. Il flotte au-dessus du sol, ce qui lui permet de franchir l’eau, la boue et les débris sans chenilles. Sa silhouette beige ou brune, son canon central et ses lanceurs latéraux lui donnent un aspect de scarabée de guerre. Piloté par des droïdes de combat, il transporte aussi des munitions et sert d’appui feu mobile aux vagues de B1 et de B2.",
        "histoire": "Le AAT est l’un des chars emblématiques de la Fédération du Commerce, utilisé lors de l’invasion de Naboo puis pendant la Guerre des Clones. À Naboo, des colonnes de AAT écrasent les défenses gunganes avant que les droïdes ne déploient leur armée. Sur Géonosis, Christophsis et Ryloth, ils soutiennent l’infanterie mécanique séparatiste. Leur blindage frontal est solide, mais leur ventre et leur répulseur sont vulnérables. Malgré cela, produits en masse, ils incarnent la guerre industrielle des Séparatistes. Les équipages droïdes du AAT suivent des programmes tactiques rigides, ce qui rend leurs mouvements prévisibles pour les Jedi et les clones expérimentés. Pourtant, en nombre, leurs tirs coordonnés peuvent saturer une position et forcer l’ennemi à reculer.",
        "arme": "Canon laser principal, blasters et lanceurs de projectiles",
        "citation": "Avancez en formation, feu à volonté."
    },
    {
        "nom": "Char d'assaut blindé HAVw A6 Juggernaut",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le Juggernaut HAVw A6 est un énorme véhicule à roues de près de cinquante mètres de long, monté sur dix roues massives capables d’écraser presque tout. Sa coque blindée, hérissée de tourelles, de mâts de communication et de canons, peut transporter des centaines de clones. Il ressemble à une forteresse roulante, avec des postes d’observation et des armes dans toutes les directions. Malgré sa taille, il roule vite sur terrain dégagé et peut traverser rivières, débris et zones bombardées sans s’arrêter.",
        "histoire": "Utilisé par la Grande Armée pendant la Guerre des Clones, le Juggernaut sert de transport blindé et de poste de commandement mobile. On le voit notamment sur Kashyyyk, où les clones défendent les plages wookiees contre les droïdes séparatistes. Sa capacité à déployer rapidement des troupes et son armement défensif en font un atout majeur, mais sa taille le rend visible et difficile à manœuvrer en ville ou en forêt dense. L’Empire héritera plus tard de versions adaptées de ce concept. Son équipage comprend pilotes, artilleurs, techniciens et officiers de communication, presque comme un petit navire terrestre. En cas de panne, ses ateliers internes et ses réserves permettent de tenir plusieurs jours loin d’une base républicaine.",
        "arme": "Tourelles laser, canons et lance-missiles",
        "citation": "Déployez les compagnies, sécurisez le périmètre."
    },
    {
        "nom": "Walker AT-AP",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le AT-AP est un marcheur d’artillerie républicain à trois pattes, reconnaissable à sa coque compacte et à son énorme canon dorsal. Deux pattes avant et une patte arrière stabilisatrice lui permettent de s’ancrer au sol pour tirer avec précision. Son blindage gris et ses marques d’unité clone protègent l’équipage, tandis que des canons latéraux assurent la défense rapprochée. Plus petit qu’un AT-TE, il est conçu pour soutenir l’infanterie depuis l’arrière, en bombardant les positions séparatistes avant l’assaut. Son canon domine la coque comme une pièce d’artillerie montée sur un insecte blindé.",
        "histoire": "Pendant la Guerre des Clones, le AT-AP appuie les clones sur Kashyyyk, Felucia et d’autres fronts difficiles. Sa troisième patte lui donne une stabilité précieuse pour son canon lourd, capable de détruire des chars et des fortifications droïdes. Il est moins adapté au combat rapproché, car son armure et sa mobilité sont limitées, mais il excelle comme artillerie mobile. Les commandants clones l’apprécient pour sa précision et sa capacité à suivre l’avancée des troupes sur des terrains où les véhicules à roues échouent. Les artilleurs clones règlent ses tirs grâce aux observateurs avancés et aux droïdes de reconnaissance. Cette coordination transforme le AT-AP en menace constante, même lorsque l’ennemi ne peut pas le voir directement derrière une colline ou une forêt.",
        "arme": "Canon d’artillerie lourd et canons laser latéraux",
        "citation": "Coordonnées reçues, tir d’appui en cours."
    },
    {
        "nom": "Canonnière LAAT",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "La LAAT est une canonnière républicaine à ailes latérales, capable de voler, de planer et de se poser au milieu du combat. Sa coque allongée possède un cockpit vitré, des portes latérales coulissantes et des tourelles sphériques occupées par des clones. Peinte en blanc, rouge ou aux couleurs d’unités, elle transporte jusqu’à trente soldats et peut aussi emporter des speeder bikes ou un AT-TE sous son ventre. Ses moteurs rugissants et ses missiles en font à la fois un transport, un hélicoptère d’assaut et un bombardier léger.",
        "histoire": "La LAAT devient le symbole de l’armée clone dès Géonosis, où elle dépose les soldats dans l’arène et évacue les Jedi survivants. Elle sert ensuite sur Christophsis, Umbara, Kashyyyk et Coruscant, transportant des commandos, des blessés et du matériel. Ses pilotes clones volent bas, sous le feu des droïdes, pour déposer leurs frères au plus près de l’objectif. Vulnérable aux missiles et aux chasseurs, elle reste indispensable grâce à sa polyvalence et à sa capacité d’atterrir presque partout. Les équipages de LAAT développent un esprit de corps très fort, car chaque mission dépend de la confiance entre pilotes, artilleurs et soldats transportés. Beaucoup de clones doivent leur survie à une extraction rapide sous le feu ennemi.",
        "arme": "Canons laser, missiles, tourelles sphériques et lanceurs",
        "citation": "On descend, préparez-vous à débarquer."
    },
    {
        "nom": "Transport RTT",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le RTT, transport de troupes républicain, est un véhicule blindé bas et robuste conçu pour déplacer les clones en sécurité. Sa coque inclinée, ses chenilles ou roues selon les versions, et ses écoutilles supérieures lui donnent l’allure d’un transporteur militaire terrestre. Peint aux couleurs de la République, il protège les soldats des tirs légers et des éclats pendant les déplacements en zone hostile. Des capteurs, une petite tourelle et des compartiments de rangement complètent l’ensemble, pensé pour la logistique autant que pour le combat.",
        "histoire": "Pendant la Guerre des Clones, les RTT acheminent les renforts, les munitions et les blessés entre les bases républicaines et les lignes de front. Moins célèbre que les AT-TE ou les LAAT, ce transport joue un rôle essentiel : sans lui, les clones manqueraient de vivres, de cellules d’énergie et d’évacuation médicale. Il apparaît dans les convois, les camps et les opérations de sécurisation de villes libérées. Sa simplicité mécanique permet des réparations rapides, même loin des ateliers de la Grande Armée. Dans les villes libérées, les RTT distribuent aussi nourriture et matériel médical aux civils. Cette présence logistique aide la République à montrer qu’elle ne vient pas seulement combattre, mais aussi reconstruire après le passage des Séparatistes.",
        "arme": "Tourelle blaster défensive",
        "citation": "Convoi en mouvement, restez en formation."
    },
    {
        "nom": "Sandcrawler",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le sandcrawler est un immense véhicule chenillé utilisé par les Jawas sur Tatooine, haut comme un immeuble et long de plusieurs dizaines de mètres. Sa coque brun rouille, couverte de plaques rivetées, de trappes et de grues, avance lentement dans le désert en soulevant des nuages de poussière. À l’intérieur, des ateliers, des cages et des soutes entassent droïdes récupérés, pièces détachées et ferraille. Son aspect de forteresse industrielle contraste avec la petite taille des Jawas qui l’habitent et le pilotent.",
        "histoire": "Les sandcrawlers parcourent les mers de dunes de Tatooine à la recherche de droïdes abandonnés, d’épaves et de technologie à revendre. R2-D2 et C-3PO sont capturés par des Jawas et transportés dans l’un d’eux avant d’être vendus à Owen Lars. Plus tard, les stormtroopers détruisent un sandcrawler et massacrent son clan pour retrouver les droïdes. Ces véhicules sont donc à la fois des maisons, des usines et des magasins ambulants, essentiels à l’économie de récupération des Jawas. Les clans jawas défendent jalousement leurs routes de récupération et leurs secrets mécaniques. Un sandcrawler peut fonctionner pendant des générations, réparé avec des pièces venues de vaisseaux, de droïdes et de véhicules abandonnés dans le désert.",
        "arme": "Aucune arme majeure, grues et trappes de capture",
        "citation": "Utinni !"
    },
    {
        "nom": "Char TX-130",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le TX-130 est un char répulseur républicain rapide, bas et profilé, conçu pour accompagner les clones au combat. Sa coque blindée beige ou grise, ses deux canons latéraux et son lance-missiles dorsal lui donnent une silhouette agressive. Il flotte au-dessus du sol, ce qui lui permet de franchir l’eau, les débris et les terrains meubles sans ralentir. Piloté par un équipage réduit, il combine vitesse, blindage et puissance de feu, idéal pour percer les lignes droïdes ou protéger les flancs d’une colonne.",
        "histoire": "Utilisé pendant la Guerre des Clones, notamment dans les jeux et les batailles de la Grande Armée, le TX-130 sert de char de cavalerie moderne. Il peut harceler les AAT séparatistes, soutenir les AT-TE et escorter les convois. Sa mobilité le rend précieux sur les plaines et les zones ouvertes, mais son blindage reste inférieur à celui des marcheurs lourds. Les pilotes clones apprécient sa réactivité et sa capacité à changer rapidement de position pour éviter les tirs d’artillerie ennemie. Les commandants républicains l’emploient souvent en avant-garde, là où sa vitesse peut surprendre les droïdes avant qu’ils ne déploient leurs chars lourds. En cas de retraite, il couvre les clones grâce à ses missiles et à son blindage frontal.",
        "arme": "Canons laser jumelés et lance-missiles",
        "citation": "Percée sur le flanc, suivez-moi."
    },
    {
        "nom": "Motojet BARC",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "La motojet BARC est un speeder militaire républicain, plus robuste et mieux armé que les modèles civils. Son corps allongé, ses ailettes avant, son guidon et son siège bas permettent à un clone en armure de filer au ras du sol. Peinte aux couleurs des unités, elle possède un canon blaster frontal et des sacoches de matériel. Le pilote est exposé, mais la machine est rapide, maniable et capable de patrouiller dans les forêts, les déserts et les zones urbaines sans attirer autant l’attention qu’un marcheur.",
        "histoire": "Les éclaireurs clones utilisent la BARC pendant la Guerre des Clones pour reconnaître le terrain, poursuivre des droïdes et transmettre des informations. Sur Saleucami, Stass Allie est tuée par des clones en BARC lors de l’Ordre 66. Ces speeder bikes servent aussi aux commandos et aux unités de reconnaissance avancée. Leur vitesse est un atout, mais un tir bien placé ou un obstacle peut les détruire. Elles inspirent directement les speeder bikes impériales utilisées plus tard par les scout troopers. Les unités de reconnaissance peignent parfois leurs BARC aux couleurs de leur bataillon, avec des marques personnelles. Ces détails montrent l’individualité croissante des clones, malgré leur origine commune et leur entraînement strict sur Kamino.",
        "arme": "Canon blaster frontal",
        "citation": "Patrouille en avant, restez bas."
    },
    {
        "nom": "Speeder Gian",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le speeder Gian est un véhicule répulseur élégant utilisé par les forces de sécurité de Naboo. Sa carrosserie lisse, ses courbes chromées et son cockpit ouvert rappellent le raffinement naboo, mais il reste un engin militaire rapide. Équipé d’un canon blaster et de protections latérales, il peut transporter des gardes royaux et patrouiller dans les rues de Theed ou les plaines verdoyantes. Ses moteurs répulseurs le maintiennent stable au-dessus du sol, tandis que sa peinture claire contraste avec les machines plus austères de la République.",
        "histoire": "Lors de l’invasion de Naboo par la Fédération du Commerce, les speeders Gian participent à la défense de Theed et aux opérations de la reine Amidala. Ils escortent les dignitaires, transportent les gardes et affrontent les droïdes de combat dans les rues de la capitale. Leur vitesse et leur maniabilité compensent un blindage limité. Le Gian symbolise Naboo : beau, pacifique en apparence, mais capable de se défendre lorsque la liberté de son peuple est menacée par une armée d’occupation. Après la crise de Naboo, les Gian continuent de patrouiller les rues et les plaines, rappelant que la paix naboo repose aussi sur une garde vigilante. Leur élégance cache une vraie capacité d’intervention rapide en cas d’alerte.",
        "arme": "Canon blaster et protections latérales",
        "citation": "Pour Naboo, avancez."
    },
    {
        "nom": "Char Hailfire",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le Hailfire est un char séparatiste spectaculaire monté sur deux immenses roues, entre lesquelles pend un corps central hérissé de lance-missiles. Piloté par un droïde, il roule à grande vitesse sur les plaines, ses roues cerclées de métal écrasant le terrain. Sa silhouette de roue géante le rend reconnaissable de loin. Il transporte des dizaines de missiles guidés capables de pleuvoir sur les clones, les marcheurs et les fortifications. Rapide mais fragile, il doit tirer puis se replier avant d’être détruit.",
        "histoire": "Déployé par le Clan Bancaire InterGalactique pour les Séparatistes, le Hailfire apparaît notamment à Géonosis, où ses salves de missiles frappent les forces républicaines. Il sert d’artillerie mobile et de terreur psychologique : le bruit de ses roues et la pluie de projectiles sèment la panique. Cependant, ses roues exposées et son centre de gravité élevé le rendent vulnérable aux tirs précis et aux terrains accidentés. Les commandants séparatistes l’utilisent donc en appui, derrière les vagues de droïdes. Les clones redoutent ses salves, mais ils savent qu’un Hailfire immobilisé devient une cible facile. Les Jedi conseillent donc de disperser les troupes, de viser les roues et de ne jamais rester groupés sous sa trajectoire de missiles.",
        "arme": "Lance-missiles multiples guidés",
        "citation": "Salve de missiles, feu."
    },
    {
        "nom": "Droïde araignée OG-9",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le OG-9 est un droïde araignée séparatiste porté par quatre longues pattes articulées, avec un corps sphérique central et un canon laser puissant. Sa tête ronde, ses capteurs et ses pattes fines lui donnent une allure d’insecte géant mécanique. Peint en gris ou en brun, il peut marcher sur les rochers, les débris et les pentes, tout en tirant depuis une position élevée. Piloté par un droïde ou autonome selon les versions, il sert d’artillerie mobile et de soutien aux troupes de combat.",
        "histoire": "Utilisé par la Guilde du Commerce et les Séparatistes, le OG-9 combat à Géonosis, Kashyyyk et sur d’autres mondes de la Guerre des Clones. Son canon peut détruire des véhicules légers et harceler les clones retranchés. Sa hauteur le rend visible, mais ses pattes lui permettent de se déplacer là où les chars répulseurs peinent. Les clones apprennent à viser ses articulations ou son corps central. Malgré sa fragilité relative, sa présence sur le champ de bataille renforce l’image d’une armée de machines insectoïdes. Sur les champs de bataille, le bruit de ses pattes métalliques annonce souvent une attaque séparatiste. Les soldats clones utilisent des lance-roquettes et des charges pour briser ses appuis avant qu’il ne puisse ajuster son tir principal.",
        "arme": "Canon laser lourd central",
        "citation": "Cible verrouillée, tir imminent."
    },
    {
        "nom": "Transport MTT",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le MTT est un immense transport séparatiste à répulseurs, reconnaissable à sa coque haute, arrondie et blindée, semblable à une baleine mécanique. Il flotte lentement au-dessus du sol et peut déployer des centaines de droïdes de combat rangés sur des racks internes. Sa porte frontale s’ouvre pour libérer les B1 en formation, tandis que des canons défensifs protègent l’ensemble. Peint aux couleurs de la Fédération du Commerce, il sert à la fois de transport, de base mobile et de symbole d’invasion.",
        "histoire": "Lors de l’invasion de Naboo, les MTT débarquent les armées droïdes qui occupent Theed et affrontent les Gungans. Pendant la Guerre des Clones, ils continuent de transporter des bataillons entiers vers les zones de combat. Leur lenteur et leur taille en font des cibles prioritaires pour l’artillerie républicaine, car détruire un MTT peut éliminer des centaines de droïdes avant leur déploiement. Malgré cela, leur capacité logistique est essentielle à la stratégie séparatiste fondée sur le nombre et la production de masse. Les officiers républicains cherchent à frapper les MTT avant l’ouverture de leurs portes, car une fois les droïdes déployés, la bataille devient beaucoup plus coûteuse. Cette priorité tactique influence de nombreuses opérations clones contre les invasions séparatistes.",
        "arme": "Canons blasters défensifs",
        "citation": "Déployez les droïdes de combat."
    },
    {
        "nom": "Char Persuader",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le Persuader est un char droïde séparatiste autonome, monté sur chenilles et armé de canons puissants. Sa coque basse, anguleuse et blindée, surmontée d’une tête de droïde avec capteurs, lui donne l’aspect d’un prédateur mécanique. Il ne transporte pas d’équipage : son cerveau droïde choisit ses cibles et coordonne ses tirs avec les autres machines. Peint en gris sombre ou en brun, il avance en écrasant les débris, ses chenilles laissant de profondes traces dans la boue et les ruines des villes conquises.",
        "histoire": "Utilisé par la Guilde du Commerce pendant la Guerre des Clones, le Persuader sert de char d’assaut et de soutien rapproché aux droïdes de combat. On le voit notamment lors des batailles où les Séparatistes veulent percer les lignes clones sans risquer d’équipages organiques. Son autonomie est un avantage, mais aussi une limite : ses tactiques sont prévisibles et ses capteurs peuvent être trompés. Les clones le ciblent en priorité, car ses canons peuvent détruire des positions fortifiées et ouvrir la voie aux vagues de B2. Après la guerre, des Persuader désactivés sont démantelés par l’Empire ou récupérés par des criminels. Leur cerveau droïde, parfois encore actif, peut rendre ces épaves dangereuses pour les ferrailleurs imprudents qui tentent de les réveiller.",
        "arme": "Canons laser lourds et lance-missiles",
        "citation": "Cibles acquises, destruction en cours."
    },
    {
        "affiliation": "République",
        "arme": "Aucune arme fixe ; coque organique, propulsion silencieuse et grande maniabilité sous l'eau.",
        "categorie": "Maritime",
        "citation": "« Il y a toujours un plus gros poisson. »",
        "histoire": "Les Gungans utilisent les Bongos pour traverser les lacs, les rivières et le noyau liquide de Naboo, reliant leurs cités sous-marines sans passer par la surface. Pendant l'invasion de la Fédération du commerce, Qui-Gon Jinn, Obi-Wan Kenobi et Jar Jar Binks empruntent un Bongo pour rejoindre Theed par les profondeurs. Le voyage traverse des grottes sombres peuplées de monstres marins gigantesques, dont l'opee, le colo claw fish et le sando aqua monster. Malgré ses airs fragiles, l'appareil survit aux poursuites, aux courants violents et aux attaques, prouvant l'ingéniosité biologique gungane. Les pilotes gungans racontent que chaque Bongo possède son caractère, ses caprices et sa façon de réagir aux courants profonds de Naboo.",
        "nom": "Sous-marin Bongo gungan",
        "presentation": "Le Bongo est le sous-marin organique des Gungans de Naboo, assemblé comme une coquille vivante aux formes courbes et asymétriques. Sa coque brun verdâtre semble faite de cuir, de bois et de membranes translucides, avec de grands hublots ronds rappelant des yeux. Trois bulbes transparents abritent l'équipage, tandis que des nageoires et une longue queue assurent la propulsion dans les marais. L'intérieur est humide, chaleureux et parsemé de commandes en forme de champignons, de leviers osseux et de tuyaux souples qui pulsent doucement."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Défense limitée ; bulles renforcées, vitesse sous-marine et discrétion.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Conçu pour les déplacements diplomatiques et les patrouilles gunganes, le Tribubble sert à observer les fonds de Naboo, escorter des convois et transporter des dignitaires entre Otoh Gunga et les cités voisines. Sa transparence rassure les passagers mais expose aussi l'équipage aux prédateurs des profondeurs. Les pilotes gungans apprennent dès l'enfance à lire les courants, éviter les grottes instables et reconnaître les silhouettes des monstres. Dans les récits de Naboo, ce sous-marin symbolise l'harmonie entre technologie et nature, là où les humains préfèrent le métal, les moteurs et les blindages. Les visiteurs de Naboo retiennent surtout le silence du voyage, seulement troublé par les bulles, les poissons lumineux et les chants lointains des Gungans.",
        "nom": "Sous-marin Tribubble",
        "presentation": "Le Tribubble est une variante élégante du sous-marin gungan, reconnaissable à ses trois grandes bulles transparentes disposées en triangle autour du poste de pilotage. Sa coque claire, presque nacrée, épouse des lignes fluides inspirées des créatures de Naboo, avec des ailerons latéraux et une queue flexible. Les passagers voient l'eau dans toutes les directions, comme enfermés dans des gouttes de verre. À l'intérieur, des sièges sculptés, des consoles organiques et une lumière bleutée créent une atmosphère calme, presque cérémonielle, très différente des vaisseaux métalliques."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Arbalètes wookiees de l'équipage, filets, harpons et coque en bois renforcé.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Sur Kashyyyk, la pêche nourrit les villages perchés et les communautés riveraines depuis des générations. Les équipages wookiees partent à l'aube, lisent la couleur de l'eau, écoutent les oiseaux et posent leurs filets là où les poissons remontent vers les racines. Pendant les guerres et l'occupation impériale, ces bateaux servent aussi à transporter discrètement des vivres, des messages et parfois des fugitifs. Leur apparence humble les rend invisibles aux patrouilles, alors qu'ils connaissent chaque méandre, chaque rapide et chaque cachette sous les branches tombées. Les anciens transmettent les routes de pêche comme des histoires sacrées, car un mauvais passage peut coûter un bateau, une récolte ou une vie.",
        "nom": "Bateau de pêche de Kashyyyk",
        "presentation": "Le bateau de pêche wookiee est une large embarcation en bois sombre, taillée pour affronter les fleuves rapides et les lacs bordés de forêts géantes. Sa coque épaisse porte des sculptures tribales, des filets suspendus à des mâts courts et des paniers tressés pour les prises. Une cabine basse, couverte de feuilles et de peaux, protège l'équipage des pluies fréquentes. De grandes rames, une voile brune et un petit moteur auxiliaire permettent de remonter le courant entre les racines monumentales des arbres wroshyr."
    },
    {
        "affiliation": "République",
        "arme": "Arbalètes, lances, boucliers latéraux et plateforme de tir pour l'équipage.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Les Wookiees emploient ces catamarans pour relier leurs cités, patrouiller les rives et défendre les accès fluviaux de Kashyyyk. Pendant la bataille de Kashyyyk, à la fin de la guerre des clones, des embarcations de ce type participent à la défense contre les Séparatistes aux côtés des clones de la République. Leur voile capte le vent entre les arbres géants, et leurs équipages connaissent les courants mieux que n'importe quel capteur. Après l'Ordre 66, beaucoup de ces bateaux deviennent des moyens de fuite ou de résistance discrète. Leur image reste associée au courage wookiee, à la défense des forêts et à la fidélité envers les alliés venus combattre à leurs côtés.",
        "nom": "Catamaran wookiee",
        "presentation": "Le catamaran wookiee repose sur deux coques longues et fines reliées par une plateforme en bois, d'où s'élève un mât portant une grande voile brune. Des ornements sculptés, des cordages épais et des boucliers ronds décorent les flancs, tandis que l'équipage se tient debout sur le pont ouvert. L'embarcation semble à la fois primitive et parfaitement équilibrée, rapide sur les fleuves de Kashyyyk. Ses coques jumelles glissent entre les racines, évitent les hauts-fonds et portent soldats, vivres ou passagers sans perdre leur stabilité."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canon blaster monté, gardes armés et répulseurs permettant des manœuvres rapides.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Bien qu'il ne navigue pas sur l'eau, le skiff appartient à la famille des barges flottantes utilisées par les Hutts pour transporter gardes, prisonniers et marchandises sur Tatooine. Jabba s'en sert pour conduire Luke Skywalker, Han Solo et Chewbacca vers la fosse du Sarlacc, dans le Grand Puits de Carkoon. Le plan tourne au désastre lorsque Luke récupère son sabre laser et transforme l'exécution en bataille. Les skiffs deviennent alors le théâtre d'un combat acrobatique au-dessus du désert, avant l'explosion de la barge à voiles. Dans les cantinas de Mos Eisley, on raconte encore cette exécution ratée comme le jour où Jabba a sous-estimé un Jedi trop sûr de lui.",
        "nom": "Skiff de Jabba",
        "presentation": "Le skiff de Jabba est une plateforme flottante ouverte, conçue pour survoler le désert de Tatooine comme une barge sans coque. Son pont métallique rouillé repose sur des répulseurs, avec une rambarde basse, un poste de pilotage à l'arrière et des moteurs latéraux bruyants. Les gardes, prisonniers et courtisans se tiennent debout dans la chaleur, exposés au vent et au sable. Sa silhouette plate et utilitaire contraste avec le luxe de la barge de Jabba, mais elle reste immédiatement reconnaissable dans la mer de dunes."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canons blasters latéraux, canon de pont, gardes gamorréens et chasseurs de primes embarqués.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Jabba utilise la Khetanna pour ses fêtes, ses exécutions publiques et ses déplacements entre son palais et la fosse du Sarlacc. C'est à bord que Leia Organa, enchaînée, étrangle le Hutt pendant que Luke combat les gardes sur les skiffs voisins. R2-D2 et C-3PO participent malgré eux à la confusion, puis la barge est détruite par l'explosion de son canon et de ses réserves. La chute de la Khetanna marque la fin du règne de Jabba et libère Han Solo, enfin arraché à la carbonite. Les débris de la Khetanna, abandonnés dans le désert, deviennent ensuite un avertissement pour tous les seigneurs du crime de Tatooine et des environs.",
        "nom": "Barge à voiles Khetanna",
        "presentation": "La Khetanna est l'immense barge de plaisance de Jabba le Hutt, un palais flottant aux voiles déployées au-dessus du désert de Tatooine. Sa coque massive, brune et dorée, porte des ponts ouverts, des fenêtres teintées, des canons latéraux et une grande voile qui lui donne l'allure d'un navire ancien. À l'intérieur, salons sombres, musiciens, danseuses, gardes et courtisans entourent Jabba sur son estrade. De loin, elle avance lentement comme une forteresse de luxe, visible à des kilomètres dans la chaleur tremblante."
    },
    {
        "affiliation": "République",
        "arme": "Blasters légers de patrouille, vitesse et maniabilité sur l'eau peu profonde.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Les habitants de Naboo utilisent ces hydroglisseurs pour relier Theed, les villas lacustres et les villages de pêcheurs sans troubler la beauté des paysages. Les gardes royaux et les messagers s'en servent aussi pour patrouiller les rives, surveiller les écluses et escorter les dignitaires. Pendant l'occupation de la Fédération du commerce, les embarcations civiles deviennent des moyens de fuite et de ravitaillement discret. Leur vitesse, leur faible tirant d'eau et leur silence relatif en font des alliées précieuses dans les marais et les canaux peu profonds. Leur élégance rappelle que Naboo, même en guerre, cherche toujours à préserver la beauté de ses lacs, de ses palais et de ses traditions anciennes.",
        "nom": "Hydroglisseur de Naboo",
        "presentation": "L'hydroglisseur de Naboo est une embarcation rapide aux lignes chromées et courbes, typique de l'esthétique élégante de la planète. Sa coque basse fend l'eau avec une proue relevée, tandis qu'un cockpit ouvert protège deux ou trois passagers derrière un pare-brise transparent. Des ailerons latéraux, des turbines discrètes et des ornements dorés rappellent les chasseurs N-1 et les yachts royaux. Il laisse derrière lui une longue traînée d'écume sur les lacs paisibles, entre cascades, palais de marbre et collines verdoyantes. Son sillage brillant attire toujours les regards."
    },
    {
        "affiliation": "République",
        "arme": "Projecteurs, bras robotiques, coque pressurisée et systèmes de détection sous-marine.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Sur Kamino, où la pluie tombe presque sans fin et où l'océan recouvre le monde, les sous-marins servent à inspecter les fondations des cités, récolter des échantillons et surveiller les installations de clonage. Les Kaminoans, grands et graciles, les utilisent avec une précision tranquille, loin des tempêtes de surface. Pendant la guerre des clones, ces appareils participent aussi à la défense des plateformes et au transport discret de matériel génétique. Leur discrétion contraste avec l'importance stratégique de Kamino, berceau de l'armée clone de la République. Les visiteurs étrangers remarquent souvent le contraste entre la tempête extérieure et le calme presque irréel qui règne à bord de ces sous-marins.",
        "nom": "Sous-marin de Kamino",
        "presentation": "Le sous-marin de Kamino est un appareil blanc et lisse, presque clinique, adapté aux océans tempétueux de la planète des cloneurs. Sa coque fuselée, sans angles agressifs, porte de petits hublots, des bras manipulateurs et des projecteurs puissants pour percer l'obscurité des profondeurs. À l'intérieur, tout est propre, lumineux et fonctionnel, avec des sièges ergonomiques et des écrans bleutés. Il semble conçu par des scientifiques plutôt que par des marins, avec la même élégance froide que les cités sur pilotis de Tipoca City."
    },
    {
        "affiliation": "Empire",
        "arme": "Canon blaster avant, blasters de l'équipage, projecteur et blindage léger.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Scarif abrite les archives impériales les plus secrètes, protégées par un bouclier planétaire et une garnison nombreuse. Les bateaux de patrouille surveillent les lagons, les chenaux et les accès aux plateformes, interceptant pêcheurs, contrebandiers ou espions. Pendant la bataille de Scarif, alors que les Rebelles attaquent la base pour voler les plans de l'Étoile de la Mort, ces vedettes participent à la défense côtière. Leur présence transforme les eaux turquoise en zone de guerre, entre palmiers, AT-ACT et chasseurs TIE. Les soldats impériaux stationnés à Scarif savent que le paradis tropical peut devenir un piège dès que les alarmes retentissent sur les plateformes et les plages.",
        "nom": "Bateau de patrouille de Scarif",
        "presentation": "Le bateau de patrouille de Scarif est une vedette impériale basse et anguleuse, peinte en gris sombre pour se fondre dans les lagons tropicaux. Sa coque blindée porte une cabine fermée, des antennes, un projecteur et un canon blaster à l'avant. Des stormtroopers en armure côtière se tiennent sur le pont, prêts à débarquer sur les plages de sable blanc. Malgré le décor paradisiaque de Scarif, l'embarcation rappelle que l'île est une forteresse impériale gardée par des boucliers, des tours et des patrouilles permanentes."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Tourelle blaster, compartiments sécurisés, filets de capture et équipage armé.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "La Guilde des chasseurs de primes utilise toutes sortes de véhicules selon les mondes, et ses navires servent lorsque les ports spatiaux sont surveillés ou lorsque la cible se cache près de l'eau. Ces embarcations transportent des traqueurs, des informateurs et des primes capturées, souvent de nuit et sans balise. Sur Nevarro et d'autres mondes frontaliers, elles relient avant-postes, marchés noirs et zones de débarquement. Leur réputation suffit parfois à faire fuir les contrebandiers, car un navire de la Guilde annonce rarement une visite amicale. Les chasseurs expérimentés disent qu'un bon navire de la Guilde doit être rapide, discret, solide et capable de disparaître avant l'arrivée des autorités locales.",
        "nom": "Navire de la Guilde",
        "presentation": "Le navire de la Guilde est une embarcation de transport robuste, bricolée par des chasseurs de primes pour traverser lacs, fleuves et zones portuaires sans attirer l'attention. Sa coque sombre porte des caisses arrimées, une cabine renforcée, des antennes de communication et des marques d'usure sur chaque panneau. Un petit pont arrière accueille les prisonniers en carbonite ou les cargaisons sensibles, sous la surveillance de droïdes et de mercenaires. Il n'a ni élégance ni confort, seulement des moteurs fiables et des compartiments cachés."
    },
    {
        "affiliation": "Cartels",
        "arme": "Gardes de Crimson Dawn, systèmes de sécurité, canons dissimulés et hangar pour navettes.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Dryden Vos reçoit ses alliés, ses débiteurs et ses victimes à bord du First Light, où le luxe sert de décor aux négociations criminelles de Crimson Dawn. Han Solo, Qi'ra, Tobias Beckett et Chewbacca y apportent le coaxium raffiné après le braquage de Kessel, espérant régler leur dette. La rencontre dégénère en confrontation, révélations et duel, jusqu'à la mort de Dryden. Qi'ra prend alors le contrôle du yacht et de l'organisation, avant de partir vers un destin plus sombre encore, loin de Han. Le First Light reste le symbole d'un crime organisé raffiné, où les sourires, les bijoux et les menaces partagent la même table luxueuse.",
        "nom": "Yacht de Dryden Vos (First Light)",
        "presentation": "Le First Light est le yacht luxueux de Dryden Vos, chef de Crimson Dawn, conçu comme un palais flottant et spatial aux lignes somptueuses. Sa coque sombre et dorée s'ouvre sur de vastes salons, des baies vitrées, des escaliers élégants et une salle de réception où les invités boivent sous des lumières chaudes. Même lorsqu'il repose sur l'eau ou dans un port, il dégage une richesse menaçante. Chaque détail, des tapis aux statues, rappelle que Dryden achète la loyauté et punit la trahison."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Voile solaire discrète, défenses légères et grande autonomie de voyage.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Dooku utilise ce voilier pour se déplacer discrètement entre Serenno, Géonosis et les mondes séparatistes, loin des flottes bruyantes de la Confédération. La voile solaire lui permet de voyager sans signature moteur évidente, parfait pour un conspirateur qui manipule la guerre des clones des deux côtés. Après la bataille de Géonosis, il s'échappe à bord de cet appareil, emportant les plans de l'Étoile de la Mort vers son maître Dark Sidious. Le voilier incarne son élégance froide, son orgueil noble et son goût du secret. Ce voilier, presque silencieux, correspond parfaitement à Dooku : noble en apparence, dangereux en profondeur, et toujours en avance sur ses adversaires politiques.",
        "nom": "Voilier solaire de Dooku",
        "presentation": "Le voilier solaire du comte Dooku est un yacht rare et majestueux, porté par une immense voile dorée qui capte l'énergie des étoiles. Sa coque sombre, fine et aristocratique, ressemble à un navire ancien transformé en vaisseau de luxe. Lorsqu'il descend vers une planète ou survole une mer, la voile se déploie comme une aile de lumière, silencieuse et intimidante. À l'intérieur, Dooku voyage dans un confort sobre, entouré de cartes, d'holocrons et de souvenirs de sa vie de Jedi puis de Sith."
    },
    {
        "affiliation": "Résistance",
        "arme": "Canon blaster, blasters d'infanterie, compartiments de transport et faible signature.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "La Résistance, pauvre en vaisseaux et poursuivie par le Premier Ordre, utilise tous les moyens disponibles, y compris des bateaux pour évacuer des bases côtières, ravitailler des avant-postes et infiltrer des zones surveillées. Ces embarcations servent lors de missions discrètes sur des mondes océaniques, où les chasseurs attireraient trop l'attention. Leur équipage mélange pilotes, mécaniciens, espions et soldats, tous habitués à réparer avec presque rien. Dans une guerre où chaque ressource compte, un simple bateau peut sauver une escouade ou transporter un message vital. Les mécaniciens de la Résistance les entretiennent avec des pièces récupérées, convaincus qu'un moteur qui démarre vaut mieux qu'un plan parfait jamais réalisé.",
        "nom": "Bateau de la Résistance",
        "presentation": "Le bateau de la Résistance est une embarcation utilitaire, peinte aux couleurs usées des rebelles, avec une coque renforcée et un pont dégagé pour transporter soldats et matériel. Des caisses de munitions, des antennes pliables et un poste de pilotage protégé occupent l'arrière, tandis qu'un canon blaster couvre l'avant. Il n'a pas la splendeur des croiseurs, mais sa silhouette basse lui permet d'approcher les côtes sans être repéré. Les marques orange et blanches rappellent les chasseurs X-wing et l'esprit de débrouille de la Résistance."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Torpedos sous-marins, boucliers, sonar avancé et coque résistante à la pression.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Les Mon Calamari construisent des vaisseaux aussi à l'aise sous l'eau que dans l'espace, et leurs sous-marins protègent les cités de Mon Cala depuis des générations. Pendant la guerre des clones, ils participent aux combats contre les Séparatistes et les Quarren rebelles dans les profondeurs. Plus tard, l'expérience navale mon calamari donne à la Rébellion ses grands croiseurs, héritiers de cette culture maritime. Ces sous-marins symbolisent un peuple pacifique devenu indispensable à la lutte contre l'Empire, sans renier son lien avec l'océan. Les amiraux mon calamari, comme Ackbar, portent en eux cette culture des profondeurs, faite de patience, de prudence et de respect des courants invisibles.",
        "nom": "Sous-marin mon calamari",
        "presentation": "Le sous-marin mon calamari possède une coque organique aux courbes douces, presque vivante, typique des ingénieurs de Mon Cala. Ses hublots en forme de gouttes, ses nageoires latérales et sa proue arrondie évoquent un grand poisson des profondeurs. L'intérieur est baigné d'une lumière bleue apaisante, avec des postes adaptés aux mains palmées des Mon Calamari et des Quarren. Il glisse sans bruit entre les cités sous-marines, les récifs et les épaves, porté par des moteurs qui imitent les courants naturels."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Boucliers thermiques, gardes armés, grue de chargement et coque renforcée.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Nevarro est un monde de lave, de commerce frontalier et de chasseurs de primes, où le transport doit s'adapter aux rivières brûlantes et aux terrains instables. Les barges y déplacent minerais, pièces de vaisseaux, vivres et parfois des prisonniers, reliant la ville aux zones d'extraction. Pendant l'époque de Din Djarin et de Grogu, elles font partie du décor quotidien, entre impériaux cachés, guildes et marchands. Leur lenteur les rend vulnérables, mais leur capacité de charge les rend indispensables à l'économie locale. Les habitants de Nevarro connaissent le bruit de ces barges, leur odeur de métal chaud et leur arrivée régulière près des marchés et des fonderies.",
        "nom": "Barge de transport de Nevarro",
        "presentation": "La barge de transport de Nevarro est une plateforme flottante lourde, utilisée sur les rivières de lave, les canaux et les zones industrielles de la planète. Sa coque sombre, couverte de suie, porte des conteneurs, une grue courte et une cabine de pilotage grillagée. Des répulseurs la maintiennent au-dessus des surfaces dangereuses, tandis que des boucliers thermiques protègent l'équipage. Elle avance lentement, dans un grondement de moteurs, entre dépôts, marchés et avant-postes de chasseurs de primes, toujours chargée de marchandises douteuses."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Perches, arbalètes de l'équipage et camouflage naturel entre les troncs.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Depuis toujours, les Wookiees utilisent des radeaux pour descendre les fleuves, transporter du bois, rejoindre des villages isolés et fuir les zones dangereuses. Pendant les occupations séparatiste puis impériale, ces embarcations modestes deviennent des outils de survie, permettant de déplacer familles et vivres sans attirer les patrouilles. Les enfants y apprennent à lire les courants, reconnaître les poissons et respecter la forêt qui les nourrit. Le radeau n'est pas une machine de guerre, mais il incarne la patience et l'adaptation du peuple wookiee. Pour les Wookiees, le radeau n'est pas seulement un transport : c'est un lien entre les villages, les ancêtres, la forêt immense et la rivière nourricière.",
        "nom": "Radeau de la rivière de Kashyyyk",
        "presentation": "Le radeau de Kashyyyk est assemblé avec d'énormes troncs liés par des cordes végétales, surmontés d'une petite plateforme et parfois d'une hutte de feuilles. Il flotte bas sur l'eau, guidé par de longues perches et des rames maniées par des Wookiees puissants. Des paniers, des filets et des provisions sont arrimés au centre, loin des éclaboussures. Sa silhouette simple se confond avec les branches tombées, ce qui le rend presque invisible depuis les rives ou depuis le ciel. Il avance lentement, au rythme du fleuve et des saisons de Kashyyyk."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canons blasters, grappins, équipage pirate et compartiments pour le butin.",
        "categorie": "Maritime",
        "citation": "« Les affaires sont les affaires. »",
        "histoire": "Hondo Ohnaka, pirate weequay charmeur et imprévisible, utilise ses navires et embarcations pour piller, négocier, capturer des Jedi ou vendre ses services au plus offrant. Pendant la guerre des clones, il croise la route d'Obi-Wan, Anakin, Ahsoka et même du comte Dooku, toujours prêt à transformer un danger en affaire. Son bateau sert de base mobile, de prison improvisée et de salle des fêtes. Malgré ses trahisons, Hondo survit grâce à son humour, son audace et sa capacité à changer de camp au bon moment. Hondo lui-même prétend que son bateau a plus de caractère que la moitié des sénateurs de Coruscant, ce qui, venant de lui, reste un compliment douteux.",
        "nom": "Bateau pirate de Hondo",
        "presentation": "Le bateau pirate de Hondo Ohnaka est une embarcation colorée et tapageuse, décorée de drapeaux, de caisses de rhum spatial et de trophées volés. Sa coque, rafistolée avec des pièces de plusieurs mondes, porte un pont ouvert où l'équipage weequay rit, parie et surveille l'horizon. Des canons blasters dépassent des flancs, tandis qu'une figure de proue exagérée annonce l'arrivée du pirate. Tout chez Hondo est spectacle, et son bateau ne fait pas exception, même lorsqu'il sert à fuir plutôt qu'à attaquer."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Vitesse élevée, blasters légers et grande stabilité à grande allure.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Corellia, monde de chantiers navals et de contrebandiers, développe des hydroptères pour le transport rapide, les courses, la patrouille portuaire et les livraisons urgentes. Han Solo, enfant des rues corelliennes, grandit dans un univers où la vitesse est une religion et où chaque moteur peut être amélioré. Ces embarcations servent aussi aux douanes et aux syndicats du crime, selon qui paie le mieux. Leur rapidité en fait des messagers parfaits entre les îles, les ports et les plateformes, surtout lorsque les autorités ferment les yeux. Les courses d'hydroptères attirent les parieurs, les mécaniciens et les jeunes pilotes qui rêvent de quitter Corellia pour les étoiles lointaines de la galaxie.",
        "nom": "Hydroptère de Corellia",
        "presentation": "L'hydroptère de Corellia est une vedette rapide dont la coque se soulève au-dessus de l'eau grâce à des ailes immergées, réduisant la traînée et augmentant la vitesse. Sa silhouette effilée, peinte aux couleurs des chantiers corelliens, porte un cockpit fermé, des turbines puissantes et des ailerons stabilisateurs. Lorsqu'il accélère, il semble voler sur les vagues, laissant une écume fine derrière lui. Les Corelliens, célèbres pour leurs vaisseaux rapides et leurs pilotes audacieux, appliquent la même philosophie à la mer. Son passage laisse une ligne d'écume nette et brillante."
    },
    {
        "affiliation": "République",
        "arme": "Torpedos, projecteurs, bras manipulateurs et sonar de patrouille.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Pendant la guerre des clones, Mon Cala est déchirée par les tensions entre Mon Calamari et Quarren, manipulées par les Séparatistes. Les sous-marins de patrouille escortent les convois, surveillent les approches des cités et participent aux batailles sous-marines aux côtés des Jedi et des clones. Le prince Lee-Char apprend à commander dans ces profondeurs, avant de devenir roi. Après la guerre, l'expertise de Mon Cala influence toute la construction navale rebelle, prouvant que la mer peut former les meilleurs amiraux de la galaxie. Les cités de Mon Cala dépendent de ces patrouilles pour vivre en sécurité, car sous l'océan, le danger peut surgir de n'importe quelle ombre profonde.",
        "nom": "Sous-marin de Mon Cala",
        "presentation": "Le sous-marin de Mon Cala est un appareil de patrouille aux formes fluides, construit pour défendre les cités sous-marines de la planète océan. Sa coque bleu-gris, ponctuée de hublots lumineux, possède des bras de travail, des phares et des ailerons qui stabilisent sa descente. À bord, Mon Calamari et Quarren partagent des postes adaptés à leur physiologie, dans une atmosphère humide et calme. Il avance entre les tours coralliennes et les dômes transparents, gardien silencieux d'un monde entièrement tourné vers la mer."
    },
    {
        "affiliation": "Jedi",
        "arme": "Filets, rames, voile et coque adaptée aux mers froides.",
        "categorie": "Maritime",
        "citation": "",
        "histoire": "Ahch-To est le refuge de Luke Skywalker après son exil, loin des guerres, des Jedi et de ses propres échecs. Les bateaux de pêche y servent à nourrir les Lanais, entretenir l'île et traverser les chenaux entre les falaises. Rey découvre ce monde austère en cherchant le maître Jedi, entre porgs, vagues et ruines sacrées. Ces embarcations modestes rappellent que la Force ne se trouve pas seulement dans les batailles, mais aussi dans les gestes simples, la patience et le retour aux origines. Rey comprend peu à peu que ce lieu n'offre ni réponses faciles ni gloire, seulement le vent, la mer, les pierres anciennes et la vérité.",
        "nom": "Bateau de pêche d'Ahch-To",
        "presentation": "Le bateau de pêche d'Ahch-To est une petite embarcation en bois sombre, simple et robuste, faite pour les mers froides autour de l'île du premier temple Jedi. Sa coque courte porte un mât, une voile rapiécée, des filets et des paniers pour les poissons. Les Lanais, gardiens de l'île, l'utilisent avec des gestes précis, tandis que les porgs observent depuis les rochers. Tout semble ancien, presque hors du temps, comme si la galaxie moderne n'avait jamais atteint ces rivages battus par le vent."
    },
    {
        "nom": "ARC-170",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Chasseur de reconnaissance lourd de la République, l'ARC-170 possède un long fuselage blindé, un cockpit vitré pour trois clones et deux grandes ailes en X portant six canons laser. Ses moteurs massifs et son arrière-train allongé lui donnent une silhouette trapue, presque celle d'un bombardier. Peint en gris avec des marques rouges de la République, il semble fait pour traverser le feu ennemi, photographier une planète et revenir malgré les impacts sur sa coque renforcée. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Conçu par Incom et Subpro pendant la Guerre des Clones, l'ARC-170 servait à la reconnaissance lointaine, à l'escorte et aux frappes de précision. Trois clones le pilotaient : un pilote, un copilote-canonnier et un tireur arrière. On le voit notamment lors de la bataille de Coruscant, au début de La Revanche des Sith, où les escadrilles républicaines affrontent les chasseurs droïdes autour du vaisseau du général Grievous. Après l'Ordre 66, l'Empire le retira progressivement, mais sa conception inspira directement le chasseur X-wing rebelle, plus léger et plus rapide. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Six canons laser, canons arrière et torpilles à protons",
        "citation": ""
    },
    {
        "nom": "V-wing",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Petit intercepteur républicain au fuselage compact et au cockpit en bulle, le V-wing porte deux ailes latérales qui se déploient en forme de V pendant le vol. Son nez pointu, ses moteurs jumeaux et ses marques rouges sur coque grise le rendent immédiatement reconnaissable. Léger et nerveux, il n'a ni l'allure massive de l'ARC-170 ni l'élégance d'un chasseur Jedi : c'est un appareil rapide, pensé pour fondre sur l'ennemi, tirer et disparaître avant la riposte. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Le V-wing, ou chasseur Alpha-3 Nimbus, entra en service à la fin de la Guerre des Clones pour remplacer les chasseurs plus anciens de la République. Piloté par des clones, il escortait les Venator et patrouillait autour des planètes conquises. Après la proclamation de l'Empire, les V-wing continuèrent à voler sous les couleurs impériales, notamment lors des premières années du règne de Palpatine. Trop coûteux et trop dépendant de son droïde astromécano, il fut peu à peu supplanté par le TIE, moins cher et produit en masse. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Deux canons laser jumelés à tir rapide",
        "citation": ""
    },
    {
        "nom": "Chasseur Naboo N-1",
        "categorie": "Spatial",
        "affiliation": "Indépendants",
        "presentation": "Le chasseur royal de Naboo est une œuvre d'art volante : fuselage fuselé jaune vif, nez chromé effilé, cockpit en goutte d'eau et deux moteurs latéraux terminés par de longues pointes. Sa queue se prolonge en une pointe élégante qui accueille un droïde astromécano. Aucun angle agressif, aucune plaque de blindage apparente : le N-1 reflète l'esthétique raffinée de Naboo, où même une machine de guerre doit rester belle, harmonieuse et presque cérémonielle. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Construit par les ingénieurs de Naboo, le N-1 défendait la planète contre les pirates et les blocus. Pendant l'invasion de la Fédération du Commerce, l'escadrille Bravo affronta le vaisseau de contrôle droïde, et le jeune Anakin Skywalker, caché dans un N-1, détruisit le réacteur du vaisseau amiral, désactivant toute l'armée droïde. Des décennies plus tard, Din Djarin récupéra un N-1 abandonné et le transforma, avec l'aide de Peli Motto, en chasseur personnel rapide et surarmé, remplaçant son Razor Crest détruit. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Deux canons laser et lance-torpilles à protons",
        "citation": ""
    },
    {
        "nom": "Canonnière droïde HMP",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "La canonnière HMP est un vaisseau droïde sans pilote, au corps central aplati en forme de disque et à deux bras latéraux portant de lourds canons. Sa coque brun-gris, ses capteurs rouges et son absence totale de cockpit lui donnent un air d'insecte mécanique. Elle peut voler dans l'espace comme dans l'atmosphère, planer au-dessus d'un champ de bataille et tirer dans presque toutes les directions grâce à ses tourelles orientables. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Fabriquée par Baktoid pour la Confédération des Systèmes Indépendants, la HMP servait d'appui feu mobile pendant la Guerre des Clones. On la voit notamment sur Géonosis et lors de nombreuses batailles où les Séparatistes avaient besoin d'une puissance de feu précise sans risquer de pilotes. Entièrement automatisée, elle obéissait aux ordres du vaisseau de contrôle ou des commandants tactiques droïdes. Après la défaite séparatiste et la désactivation des armées droïdes, la plupart furent détruites ou récupérées par des ferrailleurs des marges. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser lourds, missiles et bombes à protons",
        "citation": ""
    },
    {
        "nom": "Vautour droïde",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Le vautour droïde est un chasseur sans pilote au long cou mécanique et à la tête aplatie percée de capteurs rouges. Ses deux ailes se replient le long du corps lorsqu'il se pose, et ses pattes articulées lui permettent de marcher au sol comme un oiseau de proie métallique. En vol, il fonce en essaims de centaines d'appareils identiques, coque brun-gris marquée des symboles de la Fédération du Commerce puis des Séparatistes. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Créé par Haor Chall pour la Fédération du Commerce, le vautour droïde défendait les vaisseaux de contrôle lors du blocus de Naboo. Pendant la Guerre des Clones, il devint le chasseur standard des Séparatistes, produit en quantités astronomiques et sacrifié sans hésitation. Son intelligence limitée était compensée par le nombre : les essaims de vautours submergeaient les chasseurs clones par la masse. À la fin de la guerre, l'ordre de désactivation envoyé par Vador éteignit d'un coup des millions de ces machines dans toute la galaxie. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Quatre canons laser et missiles à concussion",
        "citation": ""
    },
    {
        "nom": "Tri-chasseur droïde",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Le tri-chasseur est un droïde de combat spatial au corps sphérique central entouré de trois bras courbes terminés par des canons. Son œil capteur rouge unique, monté sur un bras articulé, pivote pour suivre ses cibles. Plus petit et plus agile que le vautour, il tournoie sur lui-même en vol, tirant dans toutes les directions. Sa silhouette d'araignée mécanique à trois pattes le rend reconnaissable entre tous dans les batailles de la Guerre des Clones. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Développé par Colla Designs pour les Séparatistes, le tri-chasseur apparut vers la fin de la Guerre des Clones, notamment lors de la bataille de Coruscant. Plus intelligent et plus manœuvrable que le vautour droïde, il chassait les chasseurs Jedi et clones en tournoyant autour d'eux, capable de tirer en arrière comme en avant. Anakin Skywalker et Obi-Wan Kenobi en affrontèrent des essaims au-dessus de Coruscant. Comme toutes les machines séparatistes, il fut désactivé à la fin de la guerre sur ordre de l'Empereur. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser sur bras rotatifs et missiles",
        "citation": ""
    },
    {
        "nom": "Chasseur Geonosien",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Le chasseur géonosien, ou Nantex, est un petit appareil en forme de larve mécanique, au fuselage segmenté brun-rouge et au cockpit minuscule adapté au corps insectoïde de son pilote. Ses ailes courtes et ses canons montés sur les côtés lui donnent un aspect organique, presque vivant. Conçu par les Géonosiens pour leur propre morphologie, il est inconfortable pour tout autre pilote, mais redoutablement agile dans les canyons et les anneaux de sa planète natale. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Les Géonosiens, grands fabricants d'armes de la Confédération, utilisaient le Nantex pour défendre leurs ruches et leurs usines de droïdes. Lors de la première bataille de Géonosis, ces chasseurs harcelèrent les canonnières républicaines dans les canyons de la planète. Le comte Dooku lui-même s'enfuit à bord d'un modèle spécial vers son hangar secret. Après les deux batailles de Géonosis et la stérilisation de la planète par l'Empire, ces chasseurs devinrent de rares vestiges d'un peuple presque exterminé. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser et lance-roquettes",
        "citation": ""
    },
    {
        "nom": "Chasseur Fang mandalorien",
        "categorie": "Spatial",
        "affiliation": "Mandaloriens",
        "presentation": "Le chasseur Fang est l'appareil emblématique des Mandaloriens : fuselage anguleux, cockpit central et deux grandes ailes qui pivotent autour du corps pour garder le pilote à l'horizontale pendant les manœuvres. Sa coque porte souvent les couleurs du clan de son pilote, avec des marques de guerre peintes à la main. Compact, agressif et entièrement tourné vers le combat rapproché, il ressemble à une lame volante, fidèle à la culture guerrière de Mandalore. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Conçu par MandalMotors, le Fang servit les clans mandaloriens pendant des siècles, de la Guerre des Clones à l'époque de la Rébellion. Les protecteurs de Concord Dawn, menés par Fenn Rau, en firent leur chasseur signature, et Sabine Wren en pilota un. Pendant la purge de Mandalore, de nombreux Fang furent détruits par l'Empire, mais les survivants continuèrent à voler aux mains des clans dispersés. Sa capacité à pivoter ses ailes en plein combat le rendait imprévisible face aux TIE impériaux. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser et lance-missiles",
        "citation": ""
    },
    {
        "nom": "Gauntlet Kom'rk",
        "categorie": "Spatial",
        "affiliation": "Mandaloriens",
        "presentation": "Le Kom'rk, surnommé Gauntlet, est un transport de combat mandalorien aux ailes pivotantes caractéristiques : relevées à la verticale au sol, elles s'abaissent en vol pour former une silhouette en flèche. Son fuselage massif peut accueillir une vingtaine de guerriers en armure, et son cockpit vitré surplombe un nez armé de canons. Peint aux couleurs des clans, souvent en bleu et gris de la Death Watch, il impose le respect dès son arrivée. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Utilisé par la Death Watch de Pre Vizsla puis par les clans fidèles à Bo-Katan Kryze, le Kom'rk servait à débarquer des commandos mandaloriens directement au cœur des combats. On le voit lors de la prise de Mandalore, des batailles contre Maul et plus tard contre l'Empire. Bo-Katan en fit son vaisseau personnel pendant la reconquête de Mandalore. Robuste, armé et capable de transporter une escouade complète, le Gauntlet incarne la manière mandalorienne de faire la guerre : rapide, directe et sans peur. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser, missiles et tourelle arrière",
        "citation": ""
    },
    {
        "nom": "Chasseur TIE/fo du Premier Ordre",
        "categorie": "Spatial",
        "affiliation": "Premier Ordre",
        "presentation": "Version modernisée du TIE impérial, le TIE/fo conserve la boule de cockpit centrale et les deux panneaux hexagonaux, mais avec une coque plus sombre, des panneaux noirs bordés de blanc et des détails plus agressifs. Son cockpit amélioré accueille un pilote et un canonnier, avec un bouclier déflecteur que les anciens TIE n'avaient pas. Le Premier Ordre a corrigé les défauts de l'Empire : ce chasseur est plus rapide, mieux protégé et plus mortel. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Après la chute de l'Empire, le Premier Ordre développa le TIE/fo dans les Régions Inconnues, en tirant les leçons des pertes impériales. Ces chasseurs attaquèrent le village de Tuanul sur Jakku, poursuivirent le Faucon Millenium et défendirent la base Starkiller contre la Résistance. Finn, ancien stormtrooper, s'échappa à bord d'un TIE spécial avec Poe Dameron. Produit en masse par Sienar-Jaemus, le TIE/fo resta le chasseur standard du Premier Ordre jusqu'à sa défaite finale à Exegol. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser, tourelle arrière et missiles",
        "citation": ""
    },
    {
        "nom": "Bombardier de la Résistance MG-100",
        "categorie": "Spatial",
        "affiliation": "Résistance",
        "presentation": "Le MG-100 StarFortress est un immense bombardier lent et vulnérable, au fuselage allongé surmonté d'une grande aile dorsale et d'une soute ventrale remplie de bombes magnétiques. Son cockpit vitré, ses tourelles défensives et sa coque grise usée évoquent les bombardiers d'une autre époque. Conçu pour déverser des centaines de bombes sur les croiseurs ennemis, il avance en formation serrée, presque sans défense, comptant sur le sacrifice de ses équipages. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "La Résistance utilisa les MG-100 lors de l'évacuation de D'Qar, contre le cuirassé du Premier Ordre Fulminatrix. L'escadrille Cobalt, menée par Paige Tico, réussit à détruire le cuirassé au prix de la totalité des bombardiers et de leurs équipages. Poe Dameron fut rétrogradé pour avoir ordonné cette attaque coûteuse malgré l'ordre de retraite de Leia. Lents, fragiles et dépassés, les StarFortress symbolisent le courage désespéré de la Résistance face à la machine de guerre du Premier Ordre. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Bombes magnétiques, tourelles laser défensives",
        "citation": ""
    },
    {
        "nom": "Croiseur de bataille séparatiste",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Le croiseur de bataille de la Confédération est un immense vaisseau en forme de sphère aplatie prolongée par un anneau de hangars, hérité des cargos de la Fédération du Commerce. Sa coque brun-gris, ses tours de contrôle et ses batteries de turbolasers en font une forteresse mobile capable d'embarquer des milliers de droïdes. De loin, on dirait une petite lune mécanique ; de près, ses hangars ouverts déversent des essaims de vautours droïdes. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Issus des cargos Lucrehulk de la Fédération du Commerce, ces croiseurs formaient l'épine dorsale des flottes séparatistes pendant la Guerre des Clones. Ils bloquèrent Naboo, bombardèrent des planètes et servirent de vaisseaux de commandement aux généraux droïdes. Lors de la bataille de Coruscant, ils affrontèrent les Venator républicains dans le ciel de la capitale. Après la guerre, l'Empire récupéra ou démantela la plupart de ces géants, dont certains finirent en épaves pillées par les ferrailleurs des marges extérieures. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Turbolasers, canons laser et essaims de chasseurs droïdes",
        "citation": ""
    },
    {
        "nom": "Destroyer Venator",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Le Venator est le destroyer stellaire emblématique de la République : coque triangulaire gris clair marquée de rouge, deux tours de commandement à l'arrière et une immense baie de hangar qui s'ouvre sur le dos du vaisseau. Long de plus d'un kilomètre, il embarque des centaines de chasseurs, des canonnières et des milliers de clones. Sa silhouette annonce déjà les destroyers impériaux, mais avec les couleurs lumineuses de la République finissante. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Fer de lance des flottes républicaines pendant la Guerre des Clones, le Venator transportait les armées clones d'une bataille à l'autre, de Géonosis à Coruscant. Anakin Skywalker, Obi-Wan Kenobi et Ahsoka Tano y commandèrent leurs escadrilles. Après l'Ordre 66, les Venator devinrent les premiers vaisseaux de l'Empire naissant, repeints en gris impérial. Rapidement remplacés par les destroyers de classe Imperial, plus grands et plus armés, ils furent démantelés ou relégués aux patrouilles des secteurs éloignés. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Turbolasers lourds, canons ioniques et centaines de chasseurs",
        "citation": ""
    },
    {
        "nom": "Destroyer Providence",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Le destroyer Providence est un vaisseau séparatiste allongé au nez effilé, à la coque brun-gris hérissée de tours et de batteries d'artillerie. Son pont de commandement surélevé et ses hangars latéraux lui donnent un profil de prédateur. Plus petit qu'un croiseur de bataille mais bien mieux armé, il servait de vaisseau amiral aux commandants séparatistes les plus importants, comme le général Grievous à bord de l'Invisible Hand. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Construit par les chantiers de Rendili et de Quarren, le Providence fut l'un des vaisseaux capitaux les plus puissants de la Confédération. L'Invisible Hand de Grievous, modèle modifié, servit de prison au chancelier Palpatine lors de la bataille de Coruscant, avant d'être coupé en deux et de s'écraser en catastrophe contrôlée par Anakin. D'autres Providence commandèrent des flottes entières pendant la guerre. Après la défaite séparatiste, l'Empire les détruisit ou les intégra brièvement à ses flottes avant de les retirer du service. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Turbolasers, canons ioniques, torpilles et chasseurs droïdes",
        "citation": ""
    },
    {
        "nom": "Frégate Munificent",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "La frégate Munificent est un long vaisseau effilé au nez pointu, à la coque grise et brune ornée des marques du Clan Bancaire Intergalactique. Ses deux grandes antennes de communication et ses batteries de turbolasers alignées le long du fuselage la rendent reconnaissable. Moins massive que les croiseurs de bataille, elle misait sur sa puissance de feu à longue portée pour harceler les flottes républicaines avant de se replier. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Commandée par le Clan Bancaire, la Munificent servit d'escorte et de vaisseau d'artillerie pendant la Guerre des Clones. Ses canons à longue portée pouvaient frapper un Venator avant d'être à portée de riposte. On en voit des dizaines lors des grandes batailles spatiales, notamment au-dessus de Coruscant et de Ryloth. Après la guerre, l'Empire nationalisa les chantiers du Clan Bancaire et démantela ces frégates, dont certaines survécurent entre les mains de pirates et de seigneurs de guerre des marges. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Turbolasers à longue portée et canons laser",
        "citation": ""
    },
    {
        "nom": "Canonnière de la République",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "La canonnière LAAT est le transport d'assaut signature des clones : fuselage allongé, cockpit double en tandem, grandes portes latérales ouvertes sur la soute et deux ailes portant des lance-missiles. Des boules de tourelles laser pendent sur les côtés, tenues par des clones canonniers. Peinte en blanc et rouge, elle descend du ciel en essaims, dépose ses soldats au cœur du feu et repart en mitraillant les positions ennemies. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "La LAAT/i entra en service lors de la première bataille de Géonosis, où des centaines de canonnières déposèrent l'armée clone et sauvèrent les Jedi encerclés dans l'arène. Pendant toute la Guerre des Clones, elle transporta les troupes, évacua les blessés et appuya les assauts au sol. Anakin, Ahsoka et Rex en firent leur moyen de transport habituel. Après l'Ordre 66, l'Empire la remplaça par des transports fermés, mais les rebelles et les clones déserteurs continuèrent à l'utiliser longtemps. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Tourelles laser en boules, missiles et canons de bord",
        "citation": ""
    },
    {
        "nom": "Transport Nu",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Le transport Nu est une navette d'assaut républicaine au fuselage trapu, aux ailes repliables vers le haut et au cockpit vitré surélevé. Sa coque blanche et rouge, ses deux moteurs arrière et sa rampe de débarquement avant en font un appareil purement utilitaire. Moins élégant que la canonnière LAAT, il peut traverser l'espace, se poser sur une planète hostile et décharger des clones et du matériel en quelques minutes. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Utilisé pendant la Guerre des Clones pour les débarquements planétaires depuis les Venator, le transport Nu acheminait troupes et véhicules vers les zones de combat. On le voit notamment lors des campagnes d'Umbara et de Ringo Vinda. Après la proclamation de l'Empire, il continua à servir sous les couleurs impériales pour transporter les premiers stormtroopers. Sa robustesse et sa simplicité en firent un appareil durable, encore présent dans les flottes impériales des premières années du règne de Palpatine. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser de bord",
        "citation": ""
    },
    {
        "nom": "Chasseur Z-95",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Le Z-95 Headhunter est l'ancêtre du X-wing : fuselage allongé, cockpit en bulle, deux ailes portant des canons laser et des moteurs cylindriques bien visibles. Plus rustique et moins performant que son successeur, il garde une silhouette familière pour tout pilote rebelle. Peint aux couleurs de son escadrille, souvent en gris et rouge républicain, il sent la machine de guerre simple, réparable partout et fidèle à son pilote. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Conçu par Incom avant la Guerre des Clones, le Z-95 servit d'abord les forces de sécurité planétaires, puis l'armée clone comme chasseur d'appoint. Les clones en pilotèrent lors de plusieurs campagnes, avant l'arrivée de modèles plus modernes. Après la guerre, des milliers de Z-95 excédentaires furent vendus aux milices, aux pirates et aux premiers rebelles, qui les utilisèrent contre l'Empire. Sa conception servit directement de base au T-65 X-wing, le chasseur qui détruisit l'Étoile de la Mort. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser et lance-missiles à concussion",
        "citation": ""
    },
    {
        "nom": "Chasseur Eta-2 Actis",
        "categorie": "Spatial",
        "affiliation": "Jedi",
        "presentation": "L'Eta-2 Actis est le chasseur Jedi de la fin de la Guerre des Clones : petit fuselage compact, cockpit en bulle, ailes repliables marquées des symboles de l'Ordre et droïde astromécano intégré à l'aile gauche. Peint aux couleurs personnelles de chaque Jedi, jaune pour Anakin, rouge pour Obi-Wan, il est d'une agilité extrême, presque impossible à piloter sans la Force pour anticiper ses réactions fulgurantes. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Conçu par Kuat pour les Jedi, l'Eta-2 remplaça le Delta-7 au milieu de la Guerre des Clones. Anakin Skywalker et Obi-Wan Kenobi en pilotèrent lors de la bataille de Coruscant, slalomant entre les essaims de droïdes pour secourir le chancelier. Après l'Ordre 66, l'Empire récupéra ces chasseurs, dont la conception inspira directement la série TIE : même cockpit sphérique, même légèreté, mais sans les boucliers ni l'hyperpropulsion que les Jedi exigeaient pour leurs missions. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Canons laser et canons ioniques",
        "citation": ""
    },
    {
        "nom": "Chasseur TIE Avenger",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Le TIE Avenger est une évolution rare du TIE classique : cockpit sphérique central prolongé par un nez pointu et deux ailes repliées vers l'avant en forme de flèches. Sa coque gris impérial, ses panneaux solaires anguleux et son profil agressif le distinguent immédiatement des TIE standard. Équipé d'un bouclier et d'un hyperpropulseur, c'est un chasseur d'élite, réservé aux pilotes impériaux les plus talentueux et les plus fidèles. Ses lignes, pensées pour le combat, racontent à elles seules l'époque et le camp qui l'ont construit, entre gloire militaire et urgence de la guerre totale.",
        "histoire": "Développé par Sienar après la bataille de Yavin, le TIE Avenger devait corriger les faiblesses du TIE/LN face aux X-wing rebelles. Trop coûteux pour être produit en masse, il ne fut confié qu'à des escadrilles d'élite et à des agents impériaux de haut rang. On le voit notamment entre les mains de pilotes de l'ISB et lors de missions secrètes de l'Empire finissant. Après Endor, les rares exemplaires survivants furent récupérés par les vestiges impériaux des Régions Inconnues. Pour les passionnés d'histoire galactique, il reste un témoin précieux des choix techniques et stratégiques de son temps, étudié encore aujourd'hui dans les académies et les musées de la galaxie entière.",
        "arme": "Quatre canons laser et lance-missiles",
        "citation": ""
    },
    {
        "affiliation": "Empire",
        "arme": "Six canons laser, deux lance-torpilles, boucliers, hyperpropulsion et moteurs très rapides.",
        "categorie": "Spatial",
        "citation": "Un chasseur qui protège son pilote vaut mieux qu'une arme qui le sacrifie.",
        "histoire": "Conçu sous l'impulsion du Grand Amiral Thrawn, le TIE Defender devait corriger le défaut majeur de la flotte impériale : des chasseurs peu coûteux mais sacrifiables. Thrawn voulait des pilotes protégés, capables de combattre longtemps et de revenir vivants. Le projet, coûteux, entra en concurrence avec le programme de l'Étoile de la Mort défendu par Orson Krennic et le gouverneur Tarkin. Malgré ses performances spectaculaires lors des essais, notamment contre des rebelles, sa production resta limitée. Il devint le symbole d'une autre vision de l'Empire, plus professionnelle, mais étouffée par les ambitions politiques. Les pilotes rebelles qui le croisaient savaient qu'il ne fallait surtout pas le sous-estimer en combat rapproché.",
        "nom": "TIE Defender",
        "presentation": "Le TIE Defender est le chasseur d'élite de l'Empire, reconnaissable à ses trois ailes solaires triangulaires disposées autour d'une coque centrale allongée, presque comme une flèche à trois pointes. Son cockpit sphérique blindé, ses panneaux noirs bordés de gris acier et ses moteurs ioniques puissants lui donnent une allure massive et menaçante, très différente du TIE classique fragile. Contrairement aux autres chasseurs impériaux, il possède boucliers déflecteurs, hyperpropulsion et un armement lourd, ce qui en fait une véritable machine de guerre autonome."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Canons laser lourds, lance-missiles, boucliers et vitesse exceptionnelle.",
        "categorie": "Spatial",
        "citation": "Il arrive sans bruit, puis le ciel brûle.",
        "histoire": "Développé par le Premier Ordre à partir des technologies impériales, le TIE Silencer fut confié à Kylo Ren, maître des Chevaliers de Ren. Il l'utilisa notamment lors de l'attaque contre la flotte de la Résistance après l'évacuation de D'Qar, détruisant le hangar du Raddus et semant la panique parmi les pilotes ennemis. Sa vitesse et sa puissance de feu en firent une terreur pour les escadrilles de X-wing. Le vaisseau incarnait la nouvelle génération du Premier Ordre : moins nombreuse que l'Empire, mais plus fanatique, plus moderne et centrée autour de figures redoutées. Pour les pilotes de la Résistance, apercevoir sa silhouette signifiait souvent battre en retraite immédiatement.",
        "nom": "TIE Silencer",
        "presentation": "Le TIE Silencer est le chasseur personnel de Kylo Ren, une version allongée et affûtée du TIE, avec deux grandes ailes solaires effilées inclinées vers l'avant comme des lames. Sa coque noire mate, son cockpit central étroit et ses pointes agressives lui donnent l'allure d'un prédateur silencieux. Conçu pour la vitesse et la furtivité, il semble taillé pour frapper sans être vu. Chaque ligne du vaisseau reflète son pilote : sombre, nerveux, puissant et obsédé par la domination du ciel."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Canons laser lourds, torpilles et blindage renforcé.",
        "categorie": "Spatial",
        "citation": "Des poignards dans le ciel d'Exegol.",
        "histoire": "Le TIE Dagger apparut lors de la bataille d'Exegol, quand la flotte cachée de Palpatine révéla enfin sa puissance. Produit en secret sur la planète Sith, il équipait les équipages fanatiques de l'Ordre Final, prêts à mourir pour l'Empereur ressuscité. Ces chasseurs affrontèrent la flotte citoyenne venue soutenir la Résistance, dans un ciel saturé de tirs et d'épaves. Malgré leur nombre et leur armement, ils furent vaincus lorsque les destroyers Sith perdirent leur signal de navigation. Le Dagger reste l'image d'une armée née dans l'ombre, terrifiante mais vouée à disparaître avec son maître. Les survivants d'Exegol se souviennent encore de ces nuées de chasseurs noirs obscurcissant le ciel rouge.",
        "nom": "TIE Dagger",
        "presentation": "Le TIE Dagger est le chasseur de la flotte Sith de l'Ordre Final, reconnaissable à ses ailes triangulaires pointues qui évoquent des poignards géants de chaque côté du cockpit. Sa coque sombre, ses panneaux inclinés et sa silhouette agressive le distinguent des TIE du Premier Ordre. Plus lourdement armé et blindé, il semble conçu pour les batailles décisives plutôt que pour les patrouilles. Vu en escadrille, il forme une nuée de lames noires autour des destroyers Sith, prête à submerger l'ennemi."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Canons laser, missiles, boucliers et moteurs ioniques surpuissants.",
        "categorie": "Spatial",
        "citation": "Quand Kylo Ren arrive, le sol tremble avant les tirs.",
        "histoire": "Kylo Ren utilisa ce chasseur après la destruction du Supremacy, alors qu'il traquait Rey et les restes de la Résistance à travers la galaxie. Il le pilota notamment sur Pasaana, fonçant à basse altitude vers Rey dans le désert, dans une confrontation où la Force et la haine se mêlaient. Le vaisseau fut détruit, puis remplacé, comme souvent avec les machines de Kylo, consumées par ses missions obsessionnelles. Ce TIE n'était pas seulement un chasseur : c'était le prolongement de sa colère, une arme personnelle au service de sa quête de pouvoir et de réponses. Chaque apparition de ce chasseur annonçait une confrontation personnelle, rarement une simple bataille de flottes.",
        "nom": "Chasseur TIE de Kylo Ren",
        "presentation": "Le chasseur TIE personnel de Kylo Ren, souvent appelé TIE Whisper, possède des ailes solaires courbées vers l'avant, presque comme des griffes, et une coque noire aux lignes tendues. Son cockpit central, ses moteurs puissants et son profil bas lui donnent une présence intimidante, même au repos dans un hangar. Il est plus grand et plus menaçant qu'un TIE ordinaire, pensé pour un pilote sensible à la Force. Quand il surgit au ras du sol, on entend son hurlement avant de le voir."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Turbolasers lourds, canons ioniques, missiles, chasseurs TIE et troupes d'assaut.",
        "categorie": "Spatial",
        "citation": "Le Premier Ordre ne négocie pas : il arrive en orbite.",
        "histoire": "Construit en secret dans les Régions Inconnues, le Resurgent incarnait la revanche du Premier Ordre sur la défaite de l'Empire. Le Finalizer, vaisseau de Kylo Ren et du général Hux, participa à l'attaque de Jakku, à la destruction du système Hosnian et à la traque de la Résistance. Ces destroyers servaient à la fois de forteresses mobiles, de bases d'invasion et d'instruments de terreur politique. Leur apparition au-dessus d'un monde signifiait occupation, bombardement ou soumission. Ils prouvaient que, malgré Endor, l'héritage impérial n'avait jamais vraiment disparu. Même un seul Resurgent suffisait à faire plier un gouvernement planétaire sans tirer un seul coup de feu.",
        "nom": "Star Destroyer Resurgent",
        "presentation": "Le Star Destroyer de classe Resurgent est le vaisseau de ligne emblématique du Premier Ordre, immense triangle gris de près de trois kilomètres, plus grand et plus massif que les destroyers impériaux classiques. Sa coque blindée, sa tour de commandement en T, ses hangars ouverts sur les flancs et ses rangées de turbolasers lui donnent une présence écrasante. Il peut transporter des milliers de stormtroopers, des chasseurs TIE et des véhicules d'assaut. Vu depuis une planète, il semble éclipser le ciel entier."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Deux canons orbitaux de siège, turbolasers et batteries anti-chasseurs.",
        "categorie": "Spatial",
        "citation": "Un tueur de flottes, vulnérable à un seul pilote obstiné.",
        "histoire": "Le Fulminatrix, Mandator IV commandé par le capitaine Canady, fut déployé contre la base de la Résistance sur D'Qar. Ses canons orbitaux pulvérisèrent les installations au sol, forçant l'évacuation complète. Mais Poe Dameron, aux commandes de son X-wing, exploita sa défense insuffisante contre les petits chasseurs et détruisit ses tourelles une à une, ouvrant la voie aux bombardiers. Le dreadnought explosa, au prix de lourdes pertes pour la Résistance. Cette bataille montra à la fois la puissance du Premier Ordre et son mépris des menaces jugées insignifiantes. Son épave en flammes devint l'image même du prix terrible payé pour chaque victoire de la Résistance.",
        "nom": "Dreadnought Mandator IV",
        "presentation": "Le Dreadnought de classe Mandator IV est un immense vaisseau de siège du Premier Ordre, long de plus de sept kilomètres, à la coque massive et aplatie dominée par deux énormes canons orbitaux sur le dessous. Contrairement aux destroyers triangulaires, il ressemble à une forteresse volante conçue pour anéantir des bases planétaires. Ses batteries de défense ponctuelle couvrent sa surface, mais sa silhouette lourde le rend vulnérable aux chasseurs. C'est une arme de destruction massive, lente, terrifiante et presque arrogante."
    },
    {
        "affiliation": "Résistance",
        "arme": "Turbolasers, canons ioniques, boucliers renforcés et hangars de chasseurs.",
        "categorie": "Spatial",
        "citation": "La manœuvre Holdo a changé la bataille en un éclair silencieux.",
        "histoire": "Nommé en l'honneur de l'amiral Raddus, héros de Scarif, ce croiseur mena la flotte de la Résistance après l'évacuation de D'Qar. Poursuivi par le Premier Ordre capable de le suivre à travers l'hyperespace, il devint le théâtre d'une lente agonie : carburant qui s'épuise, vaisseaux d'escorte détruits un à un, équipage épuisé. La vice-amirale Holdo prit alors une décision désespérée et héroïque, lançant le Raddus à vitesse lumière contre le Supremacy. Le sacrifice déchira la flotte ennemie et permit aux survivants de fuir vers Crait. Les survivants emportèrent son souvenir comme celui d'un phare éteint au milieu de la nuit galactique.",
        "nom": "Croiseur MC85 Raddus",
        "presentation": "Le Raddus est un croiseur lourd MC85 de la Résistance, reconnaissable à sa coque organique mon calamari, aux courbes douces, aux bulbes de capteurs et à sa silhouette presque vivante. Long de plus de trois kilomètres, il servait de vaisseau amiral à Leia Organa. Ses hangars, ses boucliers puissants et son blindage en faisaient le cœur de la flotte rebelle. À l'intérieur, ponts, coursives et salles de commandement portaient l'espoir fragile de ceux qui refusaient de se rendre. Son nom même évoque l'amiral mon calamari qui sacrifia sa flotte à Scarif."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Armement léger défensif, boucliers et installations médicales complètes.",
        "categorie": "Spatial",
        "citation": "On y répare les héros avant la prochaine bataille.",
        "histoire": "Après la bataille de Hoth, Luke Skywalker, la main tranchée par Dark Vador, fut soigné à bord d'une frégate médicale de la flotte rebelle, où il reçut une prothèse cybernétique. Ces navires accompagnaient les escadres de l'Alliance, récupérant les survivants après chaque engagement, de Yavin à Endor. Leur présence rappelait que la Rébellion n'était pas seulement une armée, mais une cause qui prenait soin des siens. Sans ces frégates, beaucoup de héros ne seraient jamais repartis au combat. Elles incarnent le courage discret, loin des explosions. Les équipages médicaux risquaient leur vie sous le feu pour récupérer chaque pilote éjecté dans le vide spatial.",
        "nom": "Frégate médicale",
        "presentation": "La frégate médicale de la Rébellion, souvent une frégate Nebulon-B modifiée, possède une longue coque effilée, un avant en forme de marteau et des modules hospitaliers ajoutés le long de sa structure. Moins armée que les vaisseaux de guerre, elle est équipée de baies médicales, de cuves à bacta, de blocs chirurgicaux et de droïdes médecins. Sa silhouette fragile contraste avec son rôle essentiel : sauver les pilotes et soldats blessés. Dans une flotte rebelle, c'est le vaisseau que tout le monde protège."
    },
    {
        "affiliation": "Résistance",
        "arme": "Défenses minimales, capacité d'évacuation et camouflage limité.",
        "categorie": "Spatial",
        "citation": "Petits vaisseaux, vies entières à bord.",
        "histoire": "Lorsque la flotte de la Résistance fut traquée par le Premier Ordre, ses derniers membres embarquèrent dans des transports pour rejoindre l'ancienne base de Crait, espérant passer inaperçus. Mais le plan de Finn et Rose échoua, et le Premier Ordre repéra les navettes grâce à l'aide de DJ. Les transports furent abattus un à un sous les yeux de Poe et Leia, dans l'une des séquences les plus désespérées de la guerre. Seule une poignée atteignit Crait. Ces vaisseaux modestes portent le souvenir d'un sacrifice immense et d'une Résistance réduite à presque rien. Leia elle-même veilla jusqu'au bout sur ces transports, refusant d'abandonner un seul de ses soldats.",
        "nom": "Transport de la Résistance",
        "presentation": "Le transport de la Résistance est un petit vaisseau de liaison et d'évacuation, compact, sans élégance particulière, conçu pour emporter soldats, officiers et matériel loin du danger. Sa coque utilitaire, ses moteurs modestes et son intérieur spartiate montrent une organisation pauvre en ressources, obligée de faire avec ce qu'elle trouve. Il n'est ni rapide ni bien armé, mais il peut se poser presque partout. Dans les moments critiques, ces transports deviennent la dernière chance de survie pour des dizaines de personnes."
    },
    {
        "affiliation": "Résistance",
        "arme": "Quatre canons laser, torpilles à protons, boucliers et hyperpropulsion.",
        "categorie": "Spatial",
        "citation": "Verrouillez les ailes en position d'attaque.",
        "histoire": "Le T-70 équipa les escadrilles de la Résistance de Leia Organa, notamment l'Escadron Noir de Poe Dameron. Il combattit sur Takodana, lors de l'attaque de la base Starkiller, puis pendant l'évacuation de D'Qar où Poe l'utilisa pour détruire les tourelles du dreadnought Fulminatrix. Plus tard, ces chasseurs participèrent à la bataille d'Exegol aux côtés de la flotte citoyenne. Héritier direct des X-wing qui détruisirent l'Étoile de la Mort, le T-70 symbolise la continuité de la lutte : une nouvelle génération reprend les ailes des héros d'hier. Poe Dameron en fit son aile fidèle, jusqu'à le perdre et le retrouver au fil des batailles désespérées.",
        "nom": "Chasseur T-70 X-wing",
        "presentation": "Le T-70 X-wing est l'évolution du célèbre chasseur rebelle, reconnaissable à ses quatre ailes en X, ses canons laser aux extrémités et son nez allongé. Plus moderne que le T-65, il possède des moteurs semi-circulaires caractéristiques, un droïde astromécano derrière le cockpit et une verrière mieux protégée. Peint aux couleurs de la Résistance, souvent blanc, bleu ou noir pour celui de Poe Dameron, il allie vitesse, maniabilité et puissance de feu. C'est le chasseur emblématique des pilotes qui refusent la tyrannie."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Canons laser améliorés, torpilles, boucliers et capteurs modernes.",
        "categorie": "Spatial",
        "citation": "Le X-wing d'une République qui croyait la guerre finie.",
        "histoire": "Après la victoire sur l'Empire, la Nouvelle République chercha à moderniser ses forces tout en réduisant son armée, convaincue que la paix durerait. Le T-85 fut produit en nombre limité pour les escadrilles de défense, notamment autour des mondes du Noyau. Lorsque le Premier Ordre détruisit Hosnian Prime, une grande partie de cette flotte disparut avec le gouvernement. Le T-85 devint alors le symbole d'une République trop confiante, qui possédait la technologie mais avait baissé sa garde. Quelques exemplaires survécurent et rejoignirent les forces libres contre l'Ordre Final. Les rares pilotes de T-85 restants devinrent des instructeurs précieux pour les nouvelles escadrilles libres.",
        "nom": "Chasseur T-85",
        "presentation": "Le T-85 X-wing est la version la plus avancée de la lignée X-wing, développée pour la Nouvelle République, avec des ailes plus fines, des moteurs puissants et une avionique moderne. Sa silhouette reste fidèle au chasseur légendaire : nez effilé, quatre canons, droïde astromécano et ailes déployables en X. Mais ses lignes plus lisses et ses systèmes intégrés montrent une armée régulière, mieux financée que la Résistance. Il représente ce que devient une icône rebelle quand elle entre au service d'un État."
    },
    {
        "affiliation": "Résistance",
        "arme": "Soute de bombes à protons, canons défensifs et blindage lourd.",
        "categorie": "Spatial",
        "citation": "Paige Tico a largué les bombes en tombant.",
        "histoire": "Les bombardiers de la Résistance furent engagés lors de l'attaque du dreadnought Fulminatrix, après l'évacuation de D'Qar. Paige Tico, sœur de Rose, servait comme artilleuse à bord du Cobalt Hammer. Alors que son vaisseau brûlait, elle réussit à larguer les bombes sur le dreadnought avant de mourir, permettant sa destruction. L'escadrille entière fut presque anéantie, et Leia reprocha à Poe le prix de cette victoire. Le BTA-NR2 incarne le sacrifice des équipages anonymes, sans lesquels les héros ne gagneraient jamais leurs batailles. Rose Tico garda le médaillon de sa sœur comme le souvenir de ce courage silencieux et immense. Vraiment.",
        "nom": "Bombardier BTA-NR2",
        "presentation": "Le bombardier BTA-NR2, dit bombardier de la Résistance, est un vaisseau massif et lent, dominé par une énorme soute verticale remplie de bombes à protons. Son cockpit vitré à l'avant, son artillerie défensive et sa coque lourde lui donnent l'allure d'une forteresse volante fragile. Il doit survoler sa cible pour larguer sa charge, ce qui l'expose terriblement aux chasseurs ennemis. Malgré cela, une seule passe réussie peut détruire un vaisseau capital. C'est une arme courageuse, presque désespérée. Son équipage entier partage le même destin, du pilote au dernier artilleur."
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Tourelles laser, blindage renforcé et grande capacité de troupes.",
        "categorie": "Spatial",
        "citation": "Le clan arrive, et le ciel change de camp.",
        "histoire": "Les transports mandaloriens servirent pendant les guerres de Mandalore, lors de la défense de la planète contre l'Empire, puis pendant la reconquête menée par Bo-Katan Kryze. Ils évacuèrent des civils, déposèrent des commandos sur des bases impériales et participèrent à la reprise de la Grande Forge. Chaque vaisseau transportait non seulement des soldats, mais aussi des enfants, des armures ancestrales et l'espoir d'un peuple dispersé. Dans la culture mandalorienne, où le clan passe avant tout, ces transports sont le lien entre les mondes d'exil et la maison retrouvée. Quand un transport mandalorien se pose, les ennemis savent que des guerriers en beskar vont en sortir.",
        "nom": "Transport Mandalorien",
        "presentation": "Le transport mandalorien est un vaisseau de troupe robuste, aux lignes anguleuses et à la coque blindée, conçu pour déposer des guerriers en armure de beskar au cœur du combat. Ses rampes d'assaut, ses tourelles défensives et ses moteurs puissants lui permettent d'entrer et de sortir d'une zone de guerre sous le feu ennemi. Peint souvent aux couleurs d'un clan, il porte les marques des batailles traversées. Pour les Mandaloriens, ce n'est pas qu'un transport : c'est le cheval de guerre qui porte la tribu."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Canons laser, canons ioniques, lance-missiles et grande vitesse.",
        "categorie": "Spatial",
        "citation": "Petite coque, très mauvaise humeur.",
        "histoire": "Utilisée par des forces de défense planétaires, des corsaires et l'Alliance rebelle, la canonnière corellienne protégea convois et bases secrètes pendant la Guerre Civile Galactique. Sa polyvalence séduisait les commandants rebelles, qui manquaient de grands vaisseaux mais excellaient dans les embuscades. Elle participa à des escortes, des raids et des batailles d'escadre, notamment autour d'Endor. Après la guerre, la Nouvelle République continua de l'employer pour patrouiller les routes commerciales. C'est le genre de vaisseau discret qui gagne les guerres sans jamais faire la une des holonews. Les capitaines de canonnières corelliennes avaient la réputation d'être audacieux, débrouillards et impossibles à intimider durablement.",
        "nom": "Canonnière Corellienne",
        "presentation": "La canonnière corellienne DP20 est un petit vaisseau de guerre rapide et agressif, reconnaissable à sa coque allongée, son avant pointu et ses nombreuses tourelles laser et ioniques. Conçue par la Corellian Engineering Corporation, elle ressemble à une version miniature et nerveuse des corvettes corelliennes. Son équipage réduit, sa vitesse et sa puissance de feu disproportionnée en font une escorte idéale contre les chasseurs et les pirates. Elle peut harceler des vaisseaux bien plus gros, puis disparaître avant la riposte."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Armement variable selon les modifications, souvent tourelles laser.",
        "categorie": "Spatial",
        "citation": "Le cargo que tout le monde bricole, et que personne ne rattrape.",
        "histoire": "Produit pendant des décennies par la Corellian Engineering Corporation, le YT-1300 devint le symbole du transport indépendant. Sa facilité de modification en fit le favori des contrebandiers, des explorateurs et des rebelles. Lando Calrissian, Han Solo et Rey pilotèrent le plus fameux d'entre eux, mais d'innombrables équipages anonymes vécurent, travaillèrent et parfois moururent à bord de ces cargos. Sous l'Empire, ils échappèrent aux patrouilles, transportèrent des réfugiés et des armes pour la Rébellion. Le YT-1300 prouve qu'un simple cargo peut changer l'histoire de la galaxie. Encore aujourd'hui, croiser un YT-1300 dans un spatioport, c'est croiser un morceau d'histoire vivante. Toujours.",
        "nom": "Cargo YT-1300",
        "presentation": "Le cargo léger YT-1300 de Corellia est l'un des vaisseaux les plus répandus de la galaxie, avec sa coque en soucoupe, sa mandibule avant fourchue et son cockpit déporté sur le côté. Conçu pour le fret, il offre une soute généreuse, une structure modulaire et une robustesse légendaire. Chaque exemplaire finit personnalisé par son propriétaire : moteurs gonflés, armes ajoutées, compartiments cachés. Le plus célèbre est le Faucon Millenium, mais des milliers de YT-1300 sillonnent les routes commerciales, des mains des contrebandiers à celles des familles marchandes."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Tourelles laser lourdes, missiles concussions et moteurs modifiés.",
        "categorie": "Spatial",
        "citation": "Dash Rendar ne fuit jamais : il change simplement de direction très vite.",
        "histoire": "Dash Rendar, contrebandier corellien et rival amical de Han Solo, utilisa l'Outrider pendant la Guerre Civile Galactique, notamment lors des événements entourant la bataille de Hoth et la traque du prince Xizor, chef du Soleil Noir. Il aida la Rébellion à plusieurs reprises, tout en gardant son indépendance et son sens des affaires. On crut l'Outrider détruit au-dessus de Coruscant, mais Dash survécut en secret. Son vaisseau devint une légende des marges, preuve que tous les héros de la Rébellion ne portaient pas d'uniforme. L'Outrider reste associé aux ombres de Coruscant et aux affaires que la Rébellion préférait ne pas signer.",
        "nom": "Cargo YT-2400 Outrider",
        "presentation": "L'Outrider est un cargo léger YT-2400, cousin plus moderne du YT-1300, reconnaissable à sa coque en disque, son cockpit déporté et sa grande antenne. Piloté par le contrebandier Dash Rendar, il possède des moteurs puissants, un blindage renforcé et un armement sérieux pour un cargo. Son intérieur, plus confortable que celui du Faucon, reflète un propriétaire qui aime le style autant que la vitesse. C'est le vaisseau d'un mercenaire élégant, rapide à dégainer et encore plus rapide à disparaître. Son nom évoque l'étranger qui passe sans jamais vraiment s'attacher."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Deux canons laser, lance-missiles et boucliers légers.",
        "categorie": "Spatial",
        "citation": "L'ancêtre du X-wing refuse de prendre sa retraite.",
        "histoire": "Conçu avant la Guerre des Clones par Incom et Subpro, le Headhunter servit dans de nombreuses forces locales, puis pendant les conflits galactiques aux mains de pilotes de tous camps. La Rébellion l'utilisa faute de mieux avant l'arrivée massive des X-wing, et des escadrilles entières apprirent le combat à son bord. Après Endor, il continua de patrouiller les mondes éloignés, où les vaisseaux modernes coûtaient trop cher. Le Z-95 est le chasseur des gens ordinaires : pas le meilleur, mais toujours là quand on a besoin de lui. Beaucoup de pilotes de X-wing avaient commencé leur carrière aux commandes d'un vieux Headhunter fatigué.",
        "nom": "Chasseur Headhunter",
        "presentation": "Le Z-95 Headhunter est un chasseur ancien et robuste, ancêtre direct du X-wing, avec son long nez, ses deux ailes portant chacune un canon laser et son cockpit simple. Moins rapide et moins bien protégé que ses descendants, il reste facile à entretenir et à piloter. On le trouve partout : milices planétaires, pirates, chasseurs de primes et forces de sécurité. Sa silhouette un peu datée cache une fiabilité qui lui a permis de traverser des décennies de guerre sans disparaître."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser, lance-torpilles et blindage épais.",
        "categorie": "Spatial",
        "citation": "Vieux, lent, mais toujours armé.",
        "histoire": "Produit des décennies avant la Guerre des Clones, le CloakShape fut rapidement dépassé par des chasseurs plus rapides comme le Headhunter puis le X-wing. Pourtant, sa robustesse et son prix dérisoire lui assurèrent une longue seconde vie dans les marges de la galaxie. Des gangs, des contrebandiers et des planètes sans moyens l'utilisèrent pour défendre leurs routes et leurs mines. Pendant la Guerre Civile, certains servirent même de leurres ou de vaisseaux d'entraînement. Le CloakShape rappelle que dans la galaxie, les vieux vaisseaux ne meurent jamais : ils changent simplement de propriétaire. Dans les cantinas des marges, on raconte encore les exploits improbables de ces chasseurs dépassés mais fidèles.",
        "nom": "Chasseur CloakShape",
        "presentation": "Le CloakShape est un chasseur ancien à la silhouette particulière, avec ses ailes repliées vers l'avant comme une cape et son cockpit central protégé par une coque épaisse. Lent et peu maniable comparé aux chasseurs modernes, il compense par un blindage respectable et une grande facilité de réparation. On le rencontre surtout chez les pirates, les milices pauvres et les défenseurs de colonies isolées. Son aspect massif et désuet inspire peu de respect, jusqu'au moment où ses canons ouvrent le feu."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser, canons ioniques, missiles et boucliers.",
        "categorie": "Spatial",
        "citation": "Il ne détruit pas toujours : parfois, il capture.",
        "histoire": "Le Starchaser entra en service pendant les dernières années de l'Empire et connut une belle carrière auprès des gouvernements locaux, des corporations et de certaines unités rebelles. Ses canons ioniques permettaient de capturer des contrebandiers et des pirates sans pertes inutiles. Après la chute de l'Empire, la Nouvelle République et les mondes indépendants continuèrent de l'utiliser pour patrouiller leurs systèmes. Sans jamais égaler la gloire du X-wing, le R-41 s'imposa comme un chasseur fiable, honnête et partout présent dans la galaxie du quotidien. Les patrouilles de R-41 ont sauvé bien des convois marchands des pirates qui rôdaient entre les étoiles.",
        "nom": "Chasseur R-41 Starchaser",
        "presentation": "Le R-41 Starchaser est un chasseur léger produit par Hoersch-Kessel, reconnaissable à ses ailes inclinées, son cockpit avancé et ses deux canons ioniques caractéristiques. Conçu pour les forces de défense et les escortes, il privilégie la polyvalence plutôt que la puissance brute. Sa silhouette fine et ses moteurs efficaces en font un appareil agréable à piloter, apprécié des milices planétaires. Il peut désactiver un vaisseau ennemi sans le détruire, ce qui séduit les forces de l'ordre et les chasseurs de primes."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser, torpilles à protons et grande maniabilité.",
        "categorie": "Spatial",
        "citation": "L'élégance hapienne, taillée pour la guerre.",
        "histoire": "Pendant des siècles, le Consortium de Hapès resta fermé au reste de la galaxie, défendu par sa flotte et ses chasseurs Miy'til. Ces appareils patrouillaient les frontières hapiennes et repoussaient pirates et impériaux assez fous pour s'y aventurer. Lorsque Hapès s'ouvrit enfin et soutint la Nouvelle République, les Miy'til combattirent aux côtés des X-wing contre les restes de l'Empire. Leur présence surprit beaucoup de pilotes, qui découvrirent une technologie et une doctrine de combat uniques. Le Miy'til symbolise un peuple secret qui choisit enfin de rejoindre la galaxie. Depuis, les pilotes hapiens sont respectés dans toute la galaxie pour leur précision et leur sang-froid légendaire.",
        "nom": "Chasseur Miy'til",
        "presentation": "Le chasseur Miy'til est l'appareil emblématique des Hapiens, peuple fier et isolé du Consortium de Hapès, reconnaissable à sa coque élégante, ses ailes effilées et son cockpit finement ouvragé. Conçu pour la défense des mondes hapiens, il combine vitesse, maniabilité et esthétique presque cérémonielle. Chaque détail reflète une culture qui valorise la beauté autant que l'efficacité. Face à un TIE ou un X-wing, le Miy'til semble presque fragile, mais ses pilotes, entraînés dès l'enfance, le rendent redoutable. Ses couleurs hapiennes, souvent vives, le rendent impossible à confondre en bataille."
    },
    {
        "nom": "AT-DP",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "Marcheur bipède impérial de patrouille, l'AT-DP possède deux longues jambes articulées, une cabine blindée anguleuse percée d'une visière étroite et un canon laser monté sous le menton. Sa silhouette gris clair, haute et instable en apparence, domine les rues et les plaines. Les plaques latérales protègent le pilote unique, tandis que les articulations exposées rappellent sa vocation de surveillance plutôt que de char d'assaut lourd. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "Déployé après la Guerre des Clones, l'AT-DP remplace les anciens marcheurs de reconnaissance sur les mondes occupés. Sur Lothal, il patrouille autour de Capital City, intimide la population et poursuit les rebelles dans les rues étroites. Ezra Bridger et l'équipage du Ghost en détournent plusieurs, prouvant que sa cabine peut être forcée par un équipage audacieux. L'Empire l'utilise surtout comme présence visible : entendre ses pas métalliques suffit souvent à disperser une foule avant même le premier tir. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Canon laser lourd sous la cabine",
        "citation": ""
    },
    {
        "nom": "AT-M6",
        "categorie": "Terrestre",
        "affiliation": "Premier Ordre",
        "presentation": "Le marcheur AT-M6 est un colosse quadrupède du Premier Ordre, inspiré du gorille par ses pattes avant massives terminées par des poings blindés. Son dos porte une énorme pièce d'artillerie, sa tête basse est protégée par un blindage épais et ses flancs gris sombre absorbent la lumière. Plus grand qu'un AT-AT classique, il avance lentement en écrasant le sol, silhouette de bête mécanique conçue pour inspirer la terreur. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "L'AT-M6 apparaît lors de l'assaut de la base de Crait, où plusieurs exemplaires escortent le canon de siège du Premier Ordre. Leur rôle n'est pas de courir après l'ennemi mais d'écraser les défenses et de protéger l'artillerie lourde. Face aux speeders de ski de la Résistance, ils tirent en barrage et transforment la plaine de sel en champ de cratères. Leur présence montre la doctrine du Premier Ordre : reprendre les symboles impériaux en les rendant encore plus massifs et intimidants. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales.",
        "arme": "Artillerie dorsale lourde et canons laser",
        "citation": ""
    },
    {
        "nom": "Marcheur AT-HS",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "L'AT-HS est un marcheur de soutien impérial à quatre pattes, plus compact que l'AT-AT, avec une coque basse, des flancs blindés et une tourelle dorsale. Ses jambes courtes et robustes lui donnent une allure de bête trapue. Peint en gris impérial, il porte des capteurs, des lance-grenades et des plaques renforcées sur l'avant. Conçu pour accompagner l'infanterie, il reste près du sol et des soldats qu'il protège. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Utilisé sur des mondes où les grands marcheurs seraient trop lents, l'AT-HS appuie les stormtroopers lors d'opérations urbaines et de convois. Il sécurise les carrefours, couvre les retraites et dégage les barricades à coups de canon. Les rebelles le craignent moins pour sa puissance que pour sa présence constante : là où un AT-HS patrouille, l'Empire contrôle déjà le terrain. Sa silhouette trapue devient familière sur les planètes occupées, symbole d'une occupation quotidienne plutôt que d'une bataille spectaculaire. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions.",
        "arme": "Canons laser, lance-grenades et tourelle de soutien",
        "citation": ""
    },
    {
        "nom": "Char T2-B",
        "categorie": "Terrestre",
        "affiliation": "Rébellion",
        "presentation": "Le char répulseur T2-B de l'Alliance rebelle est un véhicule bas et rapide, à la coque beige ou grise, surmonté d'une tourelle pivotante et de deux canons. Sans chenilles, il glisse au-dessus du sol grâce à ses répulseurs, laissant une traînée de poussière. Son blindage léger et sa cabine exiguë montrent une machine pensée pour la mobilité : frapper vite, décrocher avant la riposte impériale, puis recommencer ailleurs. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Pendant la Guerre civile galactique, les rebelles emploient le T2-B sur des mondes comme Ryloth ou Hoth en appui de l'infanterie. Il ne peut pas affronter un AT-AT de face, mais il harcèle les patrouilles, protège les retraites et menace les flancs des marcheurs. Sa vitesse compense sa fragilité. Pour des cellules rebelles pauvres en matériel, chaque T2-B compte : il transforme une simple embuscade en véritable bataille blindée et donne aux soldats au sol un appui mobile précieux. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat.",
        "arme": "Deux canons laser en tourelle",
        "citation": ""
    },
    {
        "nom": "Char T4-B",
        "categorie": "Terrestre",
        "affiliation": "Rébellion",
        "presentation": "Le T4-B est le char lourd répulseur de l'Alliance, plus massif que le T2-B, avec une coque large, une tourelle imposante et des lance-missiles sur les flancs. Son blindage renforcé et sa silhouette basse lui permettent d'encaisser davantage de tirs. Peint aux couleurs rebelles, souvent marqué de l'emblème de l'Alliance, il avance en glissant au-dessus du terrain, imposant malgré l'absence de chenilles ou de pattes. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "Le T4-B sert lorsque les rebelles doivent tenir une position ou percer une ligne impériale. Ses missiles menacent les marcheurs et les positions fortifiées, tandis que ses canons couvrent l'infanterie. Rare et précieux, il n'est engagé qu'avec soin, car l'Alliance ne peut pas le remplacer facilement. Sur le champ de bataille, son arrivée change le moral des troupes : pour une fois, ce sont les rebelles qui disposent d'un blindé capable de regarder l'Empire dans les yeux sans fuir immédiatement. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Canons lourds et lance-missiles concussion",
        "citation": ""
    },
    {
        "nom": "Speeder de neige T-47",
        "categorie": "Terrestre",
        "affiliation": "Rébellion",
        "presentation": "Le speeder de neige T-47 est un petit airspeeder rebelle biplace, à la coque orange et blanche, doté de deux canons laser sur les côtés et d'un harpon arrière. Le pilote s'assied devant, le mitrailleur derrière face à l'arrière. Ses ailes courtes et son cockpit vitré lui donnent une allure d'insecte rapide. Adapté au froid extrême, il survole la neige en soulevant des gerbes blanches derrière lui. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "Sur Hoth, les T-47 de l'Escadron Rogue affrontent les AT-AT impériaux lors de la bataille d'Echo Base. Leurs canons ne percent pas le blindage des marcheurs, mais Luke Skywalker invente la tactique du câble de remorquage : enrouler les jambes du colosse pour le faire trébucher. Wedge Antilles réussit la manœuvre, prouvant qu'un petit speeder peut renverser une machine géante. Le T-47 devient ainsi le symbole de l'ingéniosité rebelle face à la puissance brute de l'Empire. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Deux canons laser et harpon à câble de remorquage",
        "citation": "Utilisez vos harpons et vos câbles de remorquage."
    },
    {
        "nom": "Airspeeder V-35",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le V-35 Courier est un airspeeder civil répandu, à la coque arrondie et aux lignes douces, avec un cockpit ouvert ou vitré selon les versions et deux moteurs latéraux. Il ressemble à une petite voiture volante familiale, peinte en couleurs ternes par ses propriétaires modestes. Sans armes ni blindage, il transporte quelques passagers et des bagages au-dessus des déserts, des plaines et des routes poussiéreuses des mondes de la Bordure. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque.",
        "histoire": "Sur Tatooine, des fermiers et des voyageurs utilisent le V-35 pour relier Mos Eisley aux fermes d'humidité. Luke Skywalker en possède un avant de quitter la planète, symbole de sa vie ordinaire et de son envie d'ailleurs. Le V-35 n'a rien d'héroïque, mais c'est justement son importance : il montre la vie quotidienne galactique, loin des batailles. Des millions de civils dépendent de tels speeders pour travailler, commercer et survivre sur des mondes où marcher serait mortel. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales.",
        "arme": "Aucun armement",
        "citation": ""
    },
    {
        "nom": "Speeder de combat",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le speeder de combat est un véhicule répulseur militaire léger, bas et allongé, avec un cockpit protégé, des canons montés à l'avant et parfois une tourelle arrière. Sa coque anguleuse, peinte aux couleurs de son armée, privilégie la vitesse et la visibilité. L'équipage réduit, souvent deux soldats, y est exposé mais mobile. Il file au ras du sol, prêt à tirer puis à disparaître derrière un obstacle. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Pendant la Guerre des Clones puis la Guerre civile, les speeders de combat servent à la reconnaissance armée, aux patrouilles et aux attaques éclair. Ils ouvrent la route aux convois, harcèlent les positions ennemies et poursuivent les fuyards. Leur faiblesse est claire : un tir bien placé suffit à les détruire. Mais leur rôle n'est pas de tenir le terrain, seulement d'y arriver les premiers, d'y semer le désordre et de repartir avant que l'artillerie adverse ne réponde. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions.",
        "arme": "Canons laser avant et parfois tourelle arrière",
        "citation": ""
    },
    {
        "nom": "Motojet Swoop",
        "categorie": "Terrestre",
        "affiliation": "Cartels",
        "presentation": "La motojet swoop est une moto répulseur effilée, presque un moteur avec un siège, des guidons relevés et des ailettes de stabilisation. Les gangs la peignent de couleurs vives, la couvrent de chromes et de pièces volées. Le pilote est allongé sur la machine, exposé au vent, grisé par la vitesse. Plus rapide et dangereuse qu'une speeder bike militaire, elle incarne la culture des gangs de la Bordure Extérieure. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain.",
        "histoire": "Les swoops servent aux gangs, aux messagers et aux jeunes pilotes en quête de sensations. Sur Tatooine ou Nar Shaddaa, des courses illégales traversent les canyons et les rues à des vitesses mortelles. Les cartels les emploient pour les livraisons rapides et les fuites. Luke Skywalker lui-même rêve de courses de swoop avant de quitter Tatooine. La machine symbolise une liberté brute : pas de blindage, pas de protection, seulement la vitesse et le risque assumé par son pilote. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat.",
        "arme": "Parfois un petit blaster monté",
        "citation": ""
    },
    {
        "nom": "Podracer de Sebulba",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le podracer de Sebulba est une machine de course monstrueuse : deux énormes moteurs orange reliés par un arc d'énergie crépitant, tirant un cockpit ouvert où le Dug pilote, allongé, commande avec ses pieds. Les moteurs rugissent, crachent des flammes et vibrent comme des bêtes. Décoré aux couleurs agressives de son propriétaire, l'engin semble fait pour intimider autant que pour gagner la course. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque.",
        "histoire": "Sebulba, champion tricheur de Mos Espa, utilise son podracer pour écraser ses concurrents lors de la Boonta Eve Classic. Il sabote les autres machines, pousse ses rivaux dans les rochers et compte sur la peur autant que sur la vitesse. Face au jeune Anakin Skywalker, il tente tout pour le faire abandonner. Sa défaite, moteur en feu dans le désert, devient un moment de justice pour la foule : le tricheur le plus craint de Tatooine est battu par un enfant esclave. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Aucun, mais Sabotage et coups de coque",
        "citation": ""
    },
    {
        "nom": "Podracer d'Anakin",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le podracer d'Anakin Skywalker est un engin artisanal construit par un enfant esclave : deux moteurs Radon-Ulzer récupérés, reliés par un arc d'énergie violet, tirant un petit cockpit ouvert aux commandes bricolées. Sa coque jaune et grise porte les marques de réparations maison. Léger, nerveux et dangereux, il exige des réflexes surhumains, car à pleine vitesse le moindre écart envoie le pilote contre les rochers du canyon. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Anakin construit ce podracer en secret dans la cour de Watto, à Mos Espa, avec des pièces de récupération. Lors de la Boonta Eve Classic, il survit aux sabotages de Sebulba, aux Tusken qui tirent sur les concurrents et à une panne en pleine course. Sa victoire libère sa mère du pari de Qui-Gon Jinn et change son destin. Le petit engin bricolé devient la première preuve visible de ses dons exceptionnels et de son lien instinctif avec les machines. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Aucun armement",
        "citation": ""
    },
    {
        "nom": "Char de la Fédération",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le char de la Fédération du Commerce, ou AAT, est un blindé répulseur à la coque ocre et courbe, surmonté d'une grande tourelle portant un canon principal et des lance-missiles latéraux. Il glisse au-dessus du sol sans chenilles, avançant en masse avec les droïdes de combat. Son cockpit abrite un équipage de droïdes ou de Neimoidiens. Sa silhouette massive et ses couleurs désertiques sont devenues l'image des armées séparatistes. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Sur Naboo, les AAT de la Fédération envahissent les plaines et écrasent les défenses gunganes sous un feu nourri. Pendant la Guerre des Clones, ils deviennent le char standard des Séparatistes, produits en nombre immense par les usines de la Fédération. Face aux clones, ils avancent en vagues, soutenus par l'infanterie droïde. Leur faiblesse reste la coordination : sans contrôle central ou officiers compétents, ces chars puissants peuvent être débordés par des soldats plus inventifs et mobiles. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales.",
        "arme": "Canon laser principal, canons latéraux et missiles",
        "citation": ""
    },
    {
        "nom": "Canon automoteur AV-7",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le canon automoteur AV-7 est une pièce d'artillerie républicaine montée sur un châssis répulseur ou à pattes selon les versions, avec un énorme canon orientable et un bouclier de protection pour les servants clones. Sa silhouette trapue, peinte en gris et rouge républicain, dégage une impression de puissance lente. Il ne cherche pas la vitesse : il s'installe, vise, et envoie des obus d'énergie capables de briser des positions fortifiées. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain.",
        "histoire": "Pendant la Guerre des Clones, les AV-7 soutiennent les offensives clones sur des mondes comme Christophsis ou Geonosis. Ils pilonnent les positions séparatistes avant l'assaut de l'infanterie et répondent aux chars AAT. Servis par des clones artilleurs, ils incarnent la guerre industrielle de la République : loin du duel de sabres laser, la bataille se gagne aussi par le feu indirect, la logistique et la patience des équipes qui rechargent sous les tirs ennemis. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions.",
        "arme": "Canon d'artillerie lourd à obus d'énergie",
        "citation": ""
    },
    {
        "nom": "Plateforme d'artillerie SPHA",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "La plateforme SPHA est une immense pièce d'artillerie républicaine portée par un châssis à pattes ou répulseur, dominée par un canon turbolaser gigantesque. Sa coque blindée, ses capteurs et ses générateurs visibles montrent une machine de siège, pas un véhicule de première ligne. Servie par un équipage de clones, elle se déplace lentement puis se verrouille au sol pour tirer avec une précision dévastatrice. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque.",
        "histoire": "Sur Geonosis, les SPHA tirent sur les vaisseaux de la Fédération du Commerce qui tentent de décoller, les abattant avant qu'ils ne quittent l'atmosphère. C'est leur moment de gloire : une artillerie au sol capable de menacer des croiseurs. Pendant la Guerre des Clones, elles servent contre les forteresses, les boucliers et les grands vaisseaux posés. Leur lenteur les rend vulnérables, mais un seul tir bien placé peut décider du sort d'une bataille entière. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat.",
        "arme": "Canon turbolaser super-lourd",
        "citation": ""
    },
    {
        "nom": "Transport d'infanterie",
        "categorie": "Terrestre",
        "affiliation": "République",
        "presentation": "Le transport d'infanterie blindé est un véhicule bas et allongé, à coque épaisse, rampes latérales ou arrière et petites tourelles de défense. Il peut glisser sur répulseurs ou avancer sur chenilles selon les armées. Peint aux couleurs de son camp, il porte des marques d'unité et les traces des batailles. À l'intérieur, des soldats assis en rangées attendent le signal, secoués par les tirs qui ricochent sur le blindage. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque.",
        "histoire": "Des clones aux stormtroopers, toutes les armées galactiques utilisent des transports pour amener l'infanterie au cœur du combat sans l'exposer en terrain découvert. Ils débarquent les soldats près des objectifs, évacuent les blessés et servent parfois de poste de commandement mobile. Pour les troupes, le moment le plus dangereux est l'ouverture des rampes : quelques secondes où tout le monde est exposé. Le transport n'est pas glorieux, mais sans lui aucune offensive terrestre ne tient longtemps. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Tourelles laser de défense",
        "citation": ""
    },
    {
        "nom": "Char de siège",
        "categorie": "Terrestre",
        "affiliation": "Séparatistes",
        "presentation": "Le char de siège est un blindé massif conçu pour briser les fortifications : coque épaisse inclinée, canon court de gros calibre, lames de déblaiement à l'avant et blindage renforcé contre les missiles. Il avance lentement, écrasant les débris, souvent accompagné de droïdes ou de soldats qui le protègent des attaques rapprochées. Ses couleurs sombres et ses plaques supplémentaires montrent une machine faite pour encaisser avant de tirer. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées.",
        "histoire": "Lors des sièges de la Guerre des Clones, ces chars ouvrent des brèches dans les murs, détruisent les bunkers et forcent les défenseurs à sortir. Sur des mondes fortifiés, ils avancent sous le feu pendant que l'artillerie pilonne l'arrière. Leur lenteur est leur faiblesse : les Jedi et les commandos clones cherchent leurs chenilles, leurs optiques ou leurs trappes. Mais face à une position qui refuse de tomber, le char de siège reste l'argument final des généraux séparatistes. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Canon de siège, lames de déblaiement et canons secondaires",
        "citation": ""
    },
    {
        "nom": "Véhicule de commandement",
        "categorie": "Terrestre",
        "affiliation": "Empire",
        "presentation": "Le véhicule de commandement est un blindé mobile rempli d'antennes, d'écrans holographiques et de consoles de communication. Sa coque, souvent dérivée d'un transport ou d'un marcheur, porte des capteurs, des dômes de transmission et un blindage correct sans être un char de combat. À l'intérieur, officiers et droïdes tactiques suivent la bataille en temps réel, entourés de cartes lumineuses et de voix radio. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "De la Guerre des Clones à l'Empire, les généraux dirigent leurs troupes depuis ces véhicules plutôt que depuis l'orbite. Ils coordonnent l'artillerie, les renforts et les retraites au plus près du front. Les rebelles en font des cibles prioritaires : détruire le véhicule de commandement, c'est aveugler toute une armée. Pour les officiers impériaux, il symbolise aussi leur doctrine : contrôler, surveiller, ordonner, même au milieu des explosions et de la poussière du champ de bataille. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales.",
        "arme": "Canons de défense et systèmes de communication",
        "citation": ""
    },
    {
        "nom": "Speeder de Coruscant",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le speeder de Coruscant est un véhicule aérien urbain aux lignes fluides, cockpit vitré, moteurs répulseurs silencieux et finitions chromées selon la richesse du propriétaire. Il vole entre les tours de la capitale, dans des couloirs de circulation surveillés. Les modèles luxueux des sénateurs contrastent avec les speeders cabossés des niveaux inférieurs. Tous partagent la même fonction : traverser une planète-ville où marcher ne mène nulle part. On le reconnaît de loin à sa silhouette, pensée pour sa mission précise plutôt que pour l'élégance.",
        "histoire": "Sur Coruscant, des milliards de speeders forment des fleuves de lumière entre les gratte-ciel. Anakin Skywalker en pilote un lors d'une poursuite vertigineuse après l'attentat contre Padmé, sautant même d'un véhicule à l'autre. Les speeders montrent la capitale sous tous ses angles : luxe des hauteurs, danger des profondeurs, circulation infernale. Ils sont le pouls de la République, puis de l'Empire, une machine du quotidien devenue décor de poursuites spectaculaires. Pour les civils qui le voient passer, il incarne la présence concrète du pouvoir, loin des discours des capitales. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions.",
        "arme": "Aucun armement civil",
        "citation": ""
    },
    {
        "nom": "Taxi aérien",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le taxi aérien est un speeder de transport urbain, souvent jaune ou aux couleurs de sa compagnie, avec un cockpit pour le chauffeur, une cabine pour les passagers et des enseignes lumineuses. Il vole de plateforme en plateforme entre les tours, guidé par les couloirs de circulation. Usé par des milliers de courses, il porte les traces de la vie de la capitale : rayures, réparations rapides et odeurs de toutes sortes. Les équipes qui l'entretiennent connaissent chaque bruit, chaque vibration et chaque faiblesse de sa coque.",
        "histoire": "Sur Coruscant, les taxis aériens transportent sénateurs pressés, touristes perdus et habitants des niveaux moyens. Obi-Wan et Anakin en réquisitionnent un lors d'une poursuite, au grand désarroi de son chauffeur. Le taxi aérien raconte la galaxie ordinaire : des chauffeurs qui travaillent, des clients qui négocient, des embouteillages à mille mètres du sol. Même au cœur des intrigues politiques, la vie continue, et quelqu'un doit bien conduire les gens à leur rendez-vous. Les mécaniciens le réparent souvent avec des pièces de récupération, prolongeant sa vie bien au-delà des prévisions. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat.",
        "arme": "Aucun armement",
        "citation": ""
    },
    {
        "nom": "Bus aérien de Coruscant",
        "categorie": "Terrestre",
        "affiliation": "Indépendants",
        "presentation": "Le bus aérien de Coruscant est un long véhicule de transport en commun, coque allongée percée de rangées de fenêtres, moteurs répulseurs puissants et portes coulissantes pour les passagers. Peint aux couleurs des transports publics, il suit des lignes fixes entre les tours et les plateformes d'embarquement. À l'intérieur, des dizaines d'habitants de toutes espèces partagent banquettes, annonces automatiques et trajets quotidiens. Malgré la technologie galactique, il reste une machine de terrain, exposée à la poussière, aux chocs et aux réparations improvisées. Ses détails mécaniques, trappes, capteurs et marques d'usure racontent son usage quotidien sur le terrain.",
        "histoire": "Chaque jour, des millions de Coruscantis prennent le bus aérien pour aller travailler dans les tours, les usines ou les administrations de la capitale. C'est le véhicule le moins héroïque de la galaxie, et peut-être le plus important : il fait vivre la planète-ville. Pendant les crises politiques, les bus continuent de voler, indifférents aux complots du Sénat. Ils rappellent que derrière les Jedi, les Sith et les empereurs, une civilisation entière dépend de transports simples, réguliers et bondés. Les soldats qui le servent savent que la survie dépend autant de l'entretien que du courage au combat. Son histoire montre comment chaque armée adapte ses machines aux mondes où elle combat, du désert aux villes verticales.",
        "arme": "Aucun armement",
        "citation": ""
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Bras manipulateurs, projecteurs, sonar et parfois un petit canon à harpons défensif.",
        "categorie": "Maritime",
        "citation": "« La Fédération ne laisse jamais une cargaison au fond de l’océan. »",
        "histoire": "La Fédération du Commerce employait ces sous-marins pour inspecter ses installations portuaires, récupérer des cargaisons tombées à l’eau et surveiller les approches sous-marines de ses comptoirs. Pendant la crise de Naboo puis les Guerres des Clones, des modèles similaires servirent à des missions de reconnaissance discrètes, loin des radars de surface. Leur lenteur les rendait vulnérables face aux prédateurs marins et aux patrouilles ennemies, mais leur robustesse et leur capacité à travailler dans les profondeurs en faisaient des outils précieux. Beaucoup finirent abandonnés dans des docks séparatistes après la chute de la Confédération, rouillant lentement sous les quais. On en croisait encore, des années plus tard, amarrés près des entrepôts, attendant une dernière mission ou un acheteur assez courageux pour les remettre à flot.",
        "nom": "Sous-marin de la Fédération du Commerce",
        "presentation": "Engin submersible utilitaire aux formes rondes et industrielles, typique du matériel neimoidien. Sa coque épaisse, souvent peinte en brun, beige ou gris métallique, est percée de hublots renforcés et de projecteurs puissants pour sonder les eaux troubles. À l’avant, des bras manipulateurs et des pinces servent à déplacer caisses, câbles et débris, tandis que des propulseurs latéraux assurent une manœuvre lente mais précise. L’intérieur, exigu, accueille un pilote, un copilote droïde et des écrans de sonar. Il évoque moins un navire de guerre qu’un engin de chantier adapté aux océans."
    },
    {
        "affiliation": "République",
        "arme": "Canon blaster léger orientable, projecteur de recherche et communications militaires.",
        "categorie": "Maritime",
        "citation": "« Sur les eaux de Naboo, la garde veille sans jamais troubler la paix. »",
        "histoire": "La Garde de Naboo utilisait ces bateaux pour surveiller les lacs, escorter les dignitaires et patrouiller autour de Theed et des résidences royales. Lors de l’invasion de la Fédération du Commerce, plusieurs furent réquisitionnés pour évacuer des civils ou transporter des messages entre les villes isolées. Pendant les Guerres des Clones, ils participèrent à la défense des voies fluviales contre les infiltrations séparatistes. Après l’avènement de l’Empire, leur usage devint plus discret, mais ils restèrent un symbole de la fierté naboo : gracieux en apparence, sérieux dans leur mission de protection. Les habitants racontent encore ses traversées au lever du soleil, quand la brume couvrait les lacs et que seuls les projecteurs guidaient l’équipage vers le port.",
        "nom": "Bateau de la Garde de Naboo",
        "presentation": "Patrouilleur élégant aux lignes courbes, fidèle au goût naboo pour les formes harmonieuses. Sa coque claire, relevée à la proue comme une lame de cygne, porte les couleurs jaunes et rouges de la garde royale. Un pont ouvert abrite un poste de pilotage protégé par une verrière, des sièges pour une petite escouade et un mât portant capteurs et projecteur. Des moteurs à répulsion latéraux lui permettent de glisser sur les lacs et les rivières sans presque faire de vagues. Il semble à la fois cérémoniel et prêt à intervenir rapidement."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme ; rame, moteur discret et lanternes de navigation.",
        "categorie": "Maritime",
        "citation": "« À Theed, même le silence avance sur l’eau. »",
        "histoire": "Depuis des générations, les gondoles transportent habitants, amoureux et visiteurs entre les palais, les jardins et les marchés de Theed. Elles ont vu passer des reines, des sénateurs et des Jedi en mission, mais leur rôle quotidien reste simple : relier les quartiers séparés par l’eau. Pendant l’occupation de Naboo, certains gondoliers aidèrent discrètement la résistance locale en cachant des messages sous les banquettes. Après la guerre, les gondoles redevinrent un emblème touristique et romantique, rappelant que Naboo sait préserver sa beauté même après les invasions et les crises politiques. Les gondoliers transmettent leurs itinéraires de père en fils, avec les noms des ponts, des statues et des jardins qui bordent chaque canal de la capitale.",
        "nom": "Gondole de Theed",
        "presentation": "Longue embarcation fine et silencieuse, conçue pour glisser sur les canaux et les rivières de Theed. Sa coque en bois clair ou en métal laqué se termine par une proue relevée ornée de motifs dorés, tandis que des banquettes rembourrées accueillent les passagers sous un petit dais. Le gondolier, debout à l’arrière, manœuvre une rame unique ou un discret moteur à répulsion. Des lanternes chaudes se reflètent dans l’eau au crépuscule. Elle incarne le raffinement tranquille de la capitale naboo, loin des vaisseaux de guerre."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Filets, harpons de pêche, radio de bord et moteur de secours.",
        "categorie": "Maritime",
        "citation": "« Ici, on ne conquiert pas la mer ; on la remercie. »",
        "histoire": "Sur Pabu, île paisible où certains clones et réfugiés cherchèrent une vie loin de la guerre, les bateaux de pêche rythmaient les journées. Ils partaient avant l’aube, revenaient chargés de poissons, et nourrissaient une communauté fondée sur l’entraide. Lorsque des catastrophes naturelles ou des menaces impériales troublèrent l’île, ces embarcations servirent aussi à évacuer des habitants et transporter des vivres. Leur histoire est celle d’une résistance douce : continuer à pêcher, réparer les filets et protéger les siens, même quand la galaxie semble sombrer dans la violence. Les enfants de l’île apprennent très tôt à nouer les cordages, lire les nuages et respecter les courants qui ramènent les bateaux vers le rivage.",
        "nom": "Bateau de pêche de Pabu",
        "presentation": "Petit bateau de travail aux flancs usés par le sel, peint de couleurs vives délavées par le soleil de Pabu. Sa coque large et stable porte un mât simple, des filets roulés, des caisses de poisson et un petit abri pour se protéger des embruns. À l’arrière, un moteur modeste pousse l’embarcation entre les îles, tandis que des bouées et des cordages pendent le long du bord. Il n’a rien d’un vaisseau héroïque : c’est l’outil quotidien de familles qui vivent de la mer et partagent leurs prises."
    },
    {
        "affiliation": "République",
        "arme": "Projecteurs, sirènes, rampes blindées et parfois un blaster de défense anti-pirates.",
        "categorie": "Maritime",
        "citation": "« Sur Coruscant, même l’eau circule entre les tours. »",
        "histoire": "Coruscant, planète-ville, a presque entièrement artificialisé ses océans, mais ses canaux souterrains et ses bassins industriels exigent encore des ferries. Ces navires transportent ouvriers, droides et cargaisons entre les districts portuaires, les usines de traitement et les zones d’habitation des niveaux inférieurs. Pendant les Guerres des Clones, certains furent réquisitionnés pour déplacer des troupes ou évacuer des secteurs menacés. Sous l’Empire, ils devinrent aussi des lieux de contrôle, où les patrouilles inspectaient les passagers. Malgré cela, pour beaucoup d’habitants pauvres, le ferry reste le moyen le plus sûr de traverser la cité. Dans les niveaux inférieurs, son passage régulier servait presque d’horloge aux habitants, qui réglaient leurs journées sur ses sirènes et ses arrivées au quai.",
        "nom": "Ferry de Coruscant",
        "presentation": "Grand transport amphibie aux allures de navette fluviale, adapté aux canaux artificiels et aux réservoirs des niveaux inférieurs de Coruscant. Sa coque blindée, grise et marquée par la pollution, comporte de longues rangées de hublots éclairés et une proue renforcée contre les débris. Sur le pont supérieur, des antennes, des projecteurs et des rampes d’embarquement permettent de charger rapidement passagers et marchandises. Des répulseurs latéraux l’aident à franchir écluses et passages étroits. Il ressemble à un immeuble flottant, fonctionnel, bruyant et indispensable à la vie urbaine."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme fixe ; répulseurs, auvent, rangements et radio civile.",
        "categorie": "Maritime",
        "citation": "« La rivière connaît tous les chemins de Naboo. »",
        "histoire": "Ces bateaux relient depuis longtemps les villages fluviaux de Naboo, transportant récoltes, artisans et voyageurs entre les lacs et les chutes d’eau. Pendant l’invasion de la Fédération du Commerce, ils aidèrent certains habitants à fuir par les rivières lorsque les routes étaient occupées par les droïdes. Plus tard, des Jedi et des sénateurs les empruntèrent pour rejoindre discrètement des lieux de retraite ou de négociation. Leur histoire n’est pas faite de grandes batailles, mais de continuité : ils rappellent que la vie naboo repose sur l’eau, la terre et des trajets paisibles. Au printemps, lorsque les prairies fleurissent, ces trajets deviennent des fêtes tranquilles, entre paniers de fruits, chansons et haltes improvisées sous les arbres.",
        "nom": "Bateau de la rivière de Naboo",
        "presentation": "Embarcation fluviale aux formes douces, pensée pour les rivières bordées de prairies et de cascades de Naboo. Sa coque basse, souvent verte, crème ou dorée, glisse grâce à des répulseurs qui soulèvent légèrement l’avant. Un auvent protège les passagers du soleil, tandis que des rangements latéraux contiennent paniers, outils et matériel de pêche. La proue sculptée rappelle les animaux des plaines naboo. Il peut accoster sur une berge herbeuse sans quai, ce qui le rend parfait pour les villages, les fermes et les excursions familiales."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canon blaster sur pivot, crochets de chargement et répulseurs renforcés.",
        "categorie": "Maritime",
        "citation": "« Charge, accroche, et ne pose pas de questions. »",
        "histoire": "Les skiffs de transport sont partout où il faut déplacer marchandises, prisonniers ou butin sans attirer l’attention d’un grand vaisseau. Sur Tatooine, les Hutts les utilisaient au-dessus des dunes ; sur les mondes marécageux, ils servaient de barges amphibies pour les contrebandiers. Pendant la guerre civile galactique, rebelles et pirates les adaptèrent en plateformes d’assaut légères. Leur simplicité les rend faciles à réparer avec des pièces de récupération, mais aussi vulnérables aux tirs. Malgré cela, aucun port de la Bordure Extérieure ne semble complet sans quelques skiffs cabossés attendant une cargaison douteuse. Les mécaniciens des ports savent qu’un skiff peut toujours repartir, même cabossé, pourvu que ses répulseurs tiennent et que le pilote connaisse les passages.",
        "nom": "Skiff de transport",
        "presentation": "Plateforme flottante ou antigravité au pont plat, bordée de rambardes métalliques et de caisses sanglées. Sa coque courte, souvent rouillée et repeinte aux couleurs d’un cartel ou d’un contrebandier, repose sur des répulseurs qui la font planer au-dessus de l’eau, du sable ou des marais. Un poste de pilotage rudimentaire se dresse à l’arrière, avec leviers, écrans fissurés et parfois un canon monté sur pivot. Des chaînes, des crochets et des filets de chargement pendent sur les côtés. Il est fait pour transporter vite, sans élégance ni confort."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Cellules blindées, projecteurs, blasters de garde et rampes de capture.",
        "categorie": "Maritime",
        "citation": "« La prime arrive toujours à destination. Vivante, si le contrat le précise. »",
        "histoire": "La Guilde utilisait ces barges pour déplacer discrètement des fugitifs entre ports, avant-postes et vaisseaux en orbite basse. Elles évitaient les grandes routes spatiales et empruntaient rivières, marais et zones côtières où les autorités posaient moins de questions. Certains chasseurs célèbres y ont livré des primes vivantes, parfois contre leur gré, avant de toucher leur récompense. Pendant l’ère impériale, l’Empire ferma souvent les yeux sur ces transports tant qu’ils servaient ses intérêts. Après la chute de l’Empire, les barges continuèrent à circuler, redoutées par quiconque voyait son nom apparaître sur un contrat. Ceux qui ont voyagé dans ses cellules en gardent un souvenir glacial, fait de métal, d’odeur de sel et d’attente silencieuse avant la livraison.",
        "nom": "Barge de la Guilde",
        "presentation": "Lourde barge blindée aux flancs épais, conçue pour transporter prisonniers, primes congelées et matériel de capture. Sa coque sombre porte les marques usées de la Guilde des chasseurs de primes, des projecteurs aveuglants et des écoutilles verrouillées de l’extérieur. À l’intérieur, des cellules étroites, des anneaux d’entrave et un poste de garde permettent de surveiller les captifs pendant les traversées fluviales ou côtières. Des répulseurs puissants la soulèvent au-dessus des vagues, tandis qu’une rampe arrière facilite l’embarquement de caisses et de speeder bikes."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Boucliers déflecteurs, navettes de sauvetage et sécurité privée embarquée.",
        "categorie": "Maritime",
        "citation": "« Bienvenue à bord ; les étoiles sont notre océan. »",
        "histoire": "Les navires de croisière stellaires prospérèrent pendant les périodes de paix relative, transportant sénateurs, artistes et familles fortunées vers Naboo, Alderaan ou les mondes casinos. Certains furent pris dans des crises politiques, transformés en lieux de négociation ou en cibles de pirates attirés par leurs passagers. Pendant les Guerres des Clones, plusieurs furent réquisitionnés comme hôpitaux ou transports d’évacuation. Sous l’Empire, les croisières continuèrent pour l’élite, surveillées par des officiers en uniforme. Leur histoire reflète une galaxie capable de luxe et d’insouciance, même lorsque la guerre gronde à quelques systèmes de distance. Certains passagers y ont vécu des romances, des trahisons et des parties de sabacc mémorables, loin des soucis des planètes qu’ils survolaient lentement.",
        "nom": "Navire de croisière stellaire",
        "presentation": "Immense paquebot spatial aux allures de navire de luxe, avec coque blanche, ponts vitrés et promenades éclairées comme des rues flottantes. Ses flancs portent des rangées de cabines, des dômes d’observation et des jardins intérieurs visibles derrière de grandes baies. À l’arrière, des moteurs lumineux poussent lentement cette ville de vacances entre les planètes. Des navettes latérales assurent les excursions, tandis que des piscines et des salles de bal occupent les ponts supérieurs. Il incarne le tourisme galactique des riches, loin des batailles et des blocus."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Boucliers, compartiments secrets, moteurs rapides et blasters dissimulés.",
        "categorie": "Maritime",
        "citation": "« Un gentleman doit toujours arriver avec style. »",
        "histoire": "Lando a possédé plusieurs yachts et vaisseaux de prestige au fil de sa carrière de joueur, contrebandier puis administrateur de la Cité des Nuages. Son yacht servait autant à impressionner des partenaires qu’à fuir rapidement lorsque les négociations tournaient mal. On raconte qu’il y a gagné et perdu des fortunes au sabacc, tout en cachant des cargaisons sensibles dans des doubles cloisons. Pendant la rébellion contre l’Empire, ce goût du luxe ne l’empêcha pas de mettre ses talents au service de la cause. Le yacht reste l’emblème de son style : sourire, cape et sortie élégante. On dit même qu’il gardait toujours une bouteille de la meilleure année, au cas où une négociation difficile exigerait un geste de bonne volonté.",
        "nom": "Yacht de Lando",
        "presentation": "Yacht luxueux aux lignes fluides, aussi élégant que son propriétaire Lando Calrissian. Sa coque polie, aux reflets dorés et bleutés, s’ouvre sur des salons vitrés, un bar raffiné et une terrasse d’observation protégée par un champ d’énergie. Des moteurs silencieux lui permettent de glisser sur l’eau ou de décoller vers l’orbite sans perdre son allure de navire de plaisance. À l’intérieur, fauteuils en cuir, tables de sabacc et compartiments secrets rappellent que Lando mélange toujours affaires, charme et risques calculés."
    },
    {
        "affiliation": "République",
        "arme": "Boucliers diplomatiques, communications cryptées et escorte de sécurité.",
        "categorie": "Maritime",
        "citation": "« La diplomatie commence avant même d’atteindre le rivage. »",
        "histoire": "Les yachts sénatoriaux servaient aux déplacements officiels, aux retraites de négociation et aux missions humanitaires. Celui associé à une sénatrice de Naboo aurait transporté délégations, aides et messages sensibles pendant les années troublées précédant les Guerres des Clones. À bord, des alliances se nouaient autour d’une table, tandis que les gardes surveillaient les rives. Pendant la guerre, ces navires devinrent des cibles possibles pour les assassins séparatistes, obligeant à renforcer leur escorte. Après la proclamation de l’Empire, beaucoup furent confisqués ou relégués à des cérémonies, témoins d’une République disparue. Les archives de bord conservent les noms des invités, des discours préparés et des crises évitées grâce à une conversation menée au bon moment.",
        "nom": "Yacht de la sénatrice",
        "presentation": "Yacht officiel aux formes sobres et majestueuses, conçu pour transporter une sénatrice et sa suite dans le calme et la sécurité. Sa coque claire, bordée de lignes dorées, comporte une passerelle vitrée, des cabines privées et un salon de réception aux grandes fenêtres. Des répulseurs discrets lui permettent de naviguer sur les lacs de Naboo ou d’approcher un quai diplomatique sans secousse. L’équipage, en uniformes impeccables, veille sur les communications et la protection des passagers. Il évoque la diplomatie, la retenue et le poids des décisions prises loin des foules."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Grues, filets, projecteurs de tempête et parfois canons anti-pirates.",
        "categorie": "Maritime",
        "citation": "« Quand la planète est un océan, le bateau devient un pays. »",
        "histoire": "Sur les planètes océans, ces bateaux sont les routes, les marchés et parfois les maisons de communautés entières. Ils transportent nourriture, pièces de rechange et voyageurs entre cités flottantes, tout en surveillant les migrations de grandes créatures marines. Pendant les conflits galactiques, certains servirent de refuges mobiles pour des réfugiés fuyant les bombardements côtiers. D’autres furent armés par des pirates ou des milices locales pour contrôler les passes. Leur histoire est celle de peuples qui ont appris à vivre avec l’immensité liquide, en transformant chaque traversée en acte de survie collective. Quand la tempête se lève, tout l’équipage se rassemble sur le pont, car sur ces mondes la solidarité n’est pas un choix mais une condition de survie.",
        "nom": "Bateau de la planète océan",
        "presentation": "Navire robuste conçu pour des mondes presque entièrement couverts d’eau, où les villes flottent et les tempêtes dominent l’horizon. Sa coque haute et arrondie résiste aux vagues, avec des stabilisateurs latéraux et un pont protégé par des dômes transparents. Des grues, des filets et des réservoirs occupent l’arrière, tandis que la passerelle surélevée offre une vue dégagée sur l’océan. Des moteurs amphibies permettent d’approcher les plateformes, les récifs et les ports flottants. Il semble né pour durer, réparé mille fois par des équipages qui ne voient presque jamais la terre ferme."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Sonar, bras d’échantillonnage, projecteurs abyssaux et balises de secours.",
        "categorie": "Maritime",
        "citation": "« Descendre, observer, et remonter avec plus de questions que de réponses. »",
        "histoire": "Les sous-marins de recherche ont permis d’explorer les océans de Kamino, Mon Cala, Naboo et de nombreux mondes peu cartographiés. Ils ont découvert des espèces bioluminescentes, des ruines englouties et des gisements de minéraux rares. Pendant les guerres, certains furent détournés pour repérer des épaves militaires ou des bases sous-marines secrètes. Sous la Nouvelle République, les programmes scientifiques reprirent avec des règles plus strictes de protection des écosystèmes. Chaque plongée reste un pari : pression écrasante, courants imprévisibles et créatures géantes peuvent transformer une mission d’observation en récit de survie. Les données recueillies lors de ces plongées alimentent encore les cartes marines utilisées par les pilotes, les pêcheurs et les sauveteurs des mondes océaniques.",
        "nom": "Sous-marin de recherche",
        "presentation": "Petit submersible scientifique à la coque sphérique renforcée, percée d’un grand hublot panoramique. Des bras articulés, des capteurs et des échantillonneurs pendent sous le ventre, tandis que des projecteurs éclairent les fonds marins en faisceaux blancs. Sa livrée claire, marquée de symboles d’instituts de recherche, contraste avec l’obscurité des abysses. À l’intérieur, deux ou trois chercheurs surveillent écrans, cartes sonar et réservoirs d’échantillons. Il avance lentement, presque en silence, pour ne pas effrayer les créatures qu’il observe ni troubler les écosystèmes fragiles des profondeurs."
    },
    {
        "affiliation": "Empire",
        "arme": "Canon blaster de pont, projecteurs, capteurs de poursuite et sirènes d’interception.",
        "categorie": "Maritime",
        "citation": "« Halte. Coupez vos moteurs et préparez vos papiers. »",
        "histoire": "Les bateaux de patrouille côtière ont servi toutes les puissances qui voulaient contrôler les approches maritimes. Sous l’Empire, ils traquaient contrebandiers, rebelles et pêcheurs sans autorisation autour des installations sensibles. Sur Scarif, Corellia ou les mondes portuaires, leur présence rappelait que même l’eau était surveillée. Certains équipages fermaient les yeux moyennant des crédits, d’autres appliquaient les ordres avec zèle. Après la chute de l’Empire, beaucoup de ces patrouilleurs furent repris par des gouvernements locaux ou des pirates, leur silhouette continuant d’inspirer méfiance aux marins honnêtes comme aux fugitifs. Les marins apprennent vite à reconnaître son sillage et ses projecteurs, car une inspection peut coûter une cargaison, une amende ou bien davantage.",
        "nom": "Bateau de patrouille côtière",
        "presentation": "Patrouilleur rapide à la coque anguleuse et sombre, pensé pour surveiller ports, estuaires et zones interdites. Sa proue effilée fend les vagues, tandis qu’une cabine blindée protège l’équipage derrière des vitres teintées. Sur le pont, un canon blaster, des projecteurs et une antenne de détection dominent la silhouette. Des moteurs puissants laissent un sillage blanc derrière lui, et des marques impériales ou locales signalent son autorité. Il n’a pas la grâce des navires naboo : c’est un outil de contrôle, fait pour intercepter, inspecter et intimider."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Voiles renforcées, patins antigravité, ancres de sable et réserves d’eau.",
        "categorie": "Maritime",
        "citation": "« Le désert aussi a ses marées. »",
        "histoire": "Dans les déserts de Tatooine et d’autres mondes arides, certains nomades ont adapté les techniques de navigation aux mers de sable. Leurs voiliers transportent eau, épices et voyageurs entre oasis, fermes d’humidité et campements tusken, évitant parfois les routes surveillées par les Hutts. Pendant les tempêtes, l’équipage doit affaler les voiles et s’ancrer avant d’être enseveli. Ces embarcations ont aussi servi à des contrebandiers cherchant des chemins oubliés. Leur histoire mêle ingéniosité et poésie : prouver qu’on peut naviguer même là où l’océan a disparu depuis des millénaires. Les anciens racontent que les meilleurs navigateurs écoutent le vent dans les voiles comme d’autres écoutent la Force, avec patience et humilité.",
        "nom": "Voilier de la mer de sable",
        "presentation": "Étrange voilier conçu pour glisser sur les dunes comme sur une mer, grâce à des patins antigravité et de grandes voiles de toile renforcée. Sa coque en bois et métal recyclé porte un mât central, des cordages, des tonneaux d’eau et des ombrages pour l’équipage. À la proue, une figure sculptée protège symboliquement le voyage contre les tempêtes de sable. Des répulseurs latéraux soulèvent légèrement l’embarcation, tandis que le vent pousse les voiles dans un silence presque marin. Il semble sorti d’un conte de Tatooine."
    },
    {
        "affiliation": "Jedi",
        "arme": "Filets de pêche, rames, mât simple et cordages de secours.",
        "categorie": "Maritime",
        "citation": "« Sur Ahch-To, même la mer médite. »",
        "histoire": "Les Lanais, gardiens de l’île Temple, utilisaient de telles barques pour pêcher, entretenir les bâtiments anciens et surveiller les approches. Lorsque Luke Skywalker s’exila sur Ahch-To, ces embarcations faisaient partie du décor de sa solitude, entre les porgs, les falaises et les ruines Jedi. Rey découvrit à son tour ce monde battu par les vents, où chaque traversée demande patience et respect de la mer. La barque n’a jamais gagné de bataille, mais elle relie le passé Jedi aux gestes simples : pêcher, réparer, attendre et écouter l’océan. Les Lanais veillent sur ces barques comme sur les pierres du Temple, sachant que sans elles l’île deviendrait presque inaccessible pendant les tempêtes.",
        "nom": "Barque de l’île Temple",
        "presentation": "Petite barque simple et usée, faite de bois sombre et de pièces récupérées, adaptée aux eaux froides autour de l’île Temple d’Ahch-To. Sa coque basse porte des bancs de pierre ou de bois, un mât rudimentaire et des filets pour pêcher entre les rochers. Des marques d’algues et de sel témoignent d’années de traversées dans les vagues grises. Elle n’a ni moteur puissant ni confort : seulement l’essentiel pour rejoindre la côte, transporter du poisson ou fuir une tempête. Sa modestie correspond à la vie retirée des gardiens de l’île."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Capteurs de courants, boucliers, compartiments inondables et blasters défensifs.",
        "categorie": "Maritime",
        "citation": "« Mon Cala ne se soumet ni à la tempête ni à l’Empire. »",
        "histoire": "Les bateaux de Mon Cala ont servi à relier les cités sous-marines, transporter des diplomates et défendre les océans contre les Quarren séparatistes puis contre l’Empire. Pendant les Guerres des Clones, la bataille de Mon Cala montra l’importance de ces navires dans un conflit entièrement aquatique. Plus tard, les Mon Calamari mirent leur génie naval au service de la Rébellion, transformant des paquebots en croiseurs de guerre. Même les petits bateaux civils gardaient cette fierté : naviguer avec élégance, résister à l’oppression et rappeler que l’océan est un foyer, pas seulement une route. Les jeunes Mon Calamari apprennent à piloter ces navires en écoutant les courants, avant même de toucher aux commandes des grands croiseurs stellaires.",
        "nom": "Bateau de Mon Cala",
        "presentation": "Navire aux courbes organiques, typique de l’ingénierie mon calamari, avec une coque lisse aux reflets de corail et de métal clair. Ses ponts arrondis, ses hublots en forme de bulles et ses ailerons stabilisateurs évoquent une créature marine apprivoisée. À l’intérieur, les couloirs peuvent être partiellement inondés pour le confort des Mon Calamari, tandis que des zones sèches accueillent les visiteurs. Des moteurs silencieux et des capteurs sensibles aux courants en font un excellent navire d’exploration ou de liaison. Il semble vivant, comme beaucoup de créations de Mon Cala."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Lance-harpons, pinces mécaniques, mines sous-marines et projecteurs aveuglants.",
        "categorie": "Maritime",
        "citation": "« Les profondeurs appartiennent à ceux qui osent y descendre. »",
        "histoire": "Pendant la guerre civile de Mon Cala, les Quarren séparatistes employèrent des sous-marins de combat contre les forces mon calamari et les Jedi envoyés en renfort. Ces engins attaquaient les cités sous-marines, posaient des mines et escortaient les troupes aquatiques droïdes. Leur conception reflétait la rancœur des Quarren, longtemps marginalisés sur leur propre planète. Après la défaite séparatiste, certains furent démantelés, d’autres cachés dans des grottes profondes. Sous l’Empire, leur souvenir nourrissait encore les tensions entre peuples de Mon Cala, rappelant que les océans aussi portent les cicatrices de la guerre. Les plongeurs évitent encore certaines épaves quarren, persuadés que leurs coques sombres abritent des pièges, des mines ou des souvenirs trop douloureux à réveiller.",
        "nom": "Sous-marin Quarren",
        "presentation": "Submersible agressif aux formes tentaculaires, inspiré par l’anatomie des Quarren. Sa coque sombre, segmentée comme une carapace, est prolongée par des bras mécaniques, des pinces et des lance-harpons. De grands yeux-projecteurs percent l’obscurité des profondeurs, tandis que des propulseurs latéraux imitent les mouvements d’un calmar géant. L’intérieur humide convient aux Quarren, avec des commandes adaptées à leurs mains et des réservoirs d’eau de mer. Il dégage une impression de prédateur mécanique, fait pour intimider autant que pour combattre sous la surface."
    },
    {
        "affiliation": "Empire",
        "arme": "Répulseurs de récif, antennes de surveillance et blaster léger de patrouille.",
        "categorie": "Maritime",
        "citation": "« Scarif avait l’air d’un paradis ; c’était une forteresse. »",
        "histoire": "Avant de devenir le théâtre d’une bataille décisive, Scarif était un monde de plages, d’archives impériales et de patrouilles discrètes. Ses bateaux transportaient techniciens, officiers et matériel entre les îles, sous la protection du bouclier planétaire. Lorsque les rebelles attaquèrent pour voler les plans de l’Étoile de la Mort, les lagons devinrent un champ de bataille entre AT-ACT, chasseurs et troupes au sol. Beaucoup d’embarcations furent détruites ou abandonnées. Leur histoire illustre le contraste de Scarif : un paradis tropical transformé en coffre-fort impérial, puis en lieu de sacrifice pour la Rébellion. Après la bataille, les survivants ont longtemps évité les lagons, où les débris métalliques rappelaient le prix payé pour transmettre les plans rebelles.",
        "nom": "Bateau de la planète Scarif",
        "presentation": "Embarcation tropicale aux couleurs claires, adaptée aux lagons turquoise et aux plages de Scarif. Sa coque basse et stable porte un auvent contre le soleil, des caisses de matériel et un petit poste de pilotage protégé par une verrière. Des répulseurs lui permettent de franchir les récifs sans s’échouer, tandis que des moteurs silencieux conviennent aux patrouilles entre les îles. Malgré son apparence de bateau de plaisance, des marques impériales et des antennes de surveillance rappellent que Scarif abritait des secrets militaires parmi les plus sensibles de l’Empire."
    },
    {
        "affiliation": "Résistance",
        "arme": "Harpons, moteurs de tempête, bouées de sauvetage et radio longue portée.",
        "categorie": "Maritime",
        "citation": "« À Kef Bir, la mer décide qui passe. »",
        "histoire": "Les habitants de Kef Bir, dont la Compagnie 77 formée d’anciens stormtroopers déserteurs, utilisaient ces bateaux pour pêcher, patrouiller et surveiller les ruines de la seconde Étoile de la Mort. Les mers dangereuses rendaient l’accès aux débris presque impossible, protégeant les secrets enfouis dans l’épave. Lorsque Rey et ses compagnons cherchèrent un moyen d’atteindre les restes de la station, les bateaux locaux devinrent essentiels malgré la tempête. Leur histoire est celle de survivants : des soldats ayant refusé de tirer, devenus marins, gardant les côtes d’un monde marqué par la guerre. Les marins de Kef Bir disent que chaque retour au port est une victoire, surtout lorsque les vagues frappent la coque comme des tambours de guerre.",
        "nom": "Bateau de la planète Kef Bir",
        "presentation": "Bateau robuste aux flancs battus par les vagues, conçu pour les mers violentes de Kef Bir, lune océanique d’Endor. Sa coque renforcée, peinte de couleurs ternes, porte un mât, des voiles de secours et des moteurs capables de lutter contre les courants. Des cordages, des bouées et des harpons occupent le pont, tandis qu’une petite cabine protège l’équipage des embruns glacés. Il peut approcher les épaves et les récifs où les débris de l’Étoile de la Mort reposent. Chaque sortie semble une épreuve contre l’océan déchaîné."
    },
    {
        "nom": "Étoile de la Mort II",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Station de combat sphérique inachevée de plus de deux cents kilomètres, sa coque grise laisse voir une immense charpente ouverte sur un hémisphère. L'œil concave du superlaser domine sa surface, entouré de tranchées, de tours et de milliers de points lumineux. Même incomplète, elle écrase visuellement les destroyers qui patrouillent autour d'elle au-dessus de la lune forestière d'Endor. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Construite en secret après la destruction de la première Étoile de la Mort, elle devait restaurer la terreur impériale et piéger la flotte rebelle. L'Empereur Palpatine y attire Luke Skywalker pendant que le bouclier déflecteur, projeté depuis Endor, protège la station. Son superlaser détruit plusieurs croiseurs rebelles avant la chute du générateur au sol. Lando Calrissian et Wedge Antilles pénètrent alors dans sa superstructure et détruisent son réacteur central. L'explosion de la station marque l'effondrement de l'Empire. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Superlaser capable de détruire une planète, turbolasers et chasseurs TIE par milliers.",
        "citation": "« Maintenant, jeune Skywalker... tu vas mourir. »"
    },
    {
        "nom": "Base Starkiller",
        "categorie": "Spatial",
        "affiliation": "Premier Ordre",
        "presentation": "Planète glacée transformée en arme, Starkiller montre d'immenses tranchées équatoriales, des installations militaires enfouies dans la neige et un énorme canon creusé dans la croûte. Ses forêts sombres et ses plaines blanches cachent des hangars, des tours de contrôle et des batteries. Vue de l'espace, la planète semble porter une cicatrice mécanique prête à s'ouvrir pour tirer. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le Premier Ordre convertit Ilum, ancien monde sacré des Jedi riche en cristaux kyber, en super-arme capable d'aspirer l'énergie d'une étoile. Starkiller détruit le système Hosnien et anéantit le gouvernement de la Nouvelle République en un seul tir. La Résistance infiltre la base grâce à Finn, désactive ses boucliers et bombarde son oscillateur thermique. Rey affronte Kylo Ren dans la neige pendant que la planète se désagrège. Sa destruction sauve la Résistance mais laisse la galaxie sans capitale. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canon hyperspatial alimenté par une étoile, capable de détruire plusieurs planètes à distance.",
        "citation": "« Cette machine, que vous avez construite... »"
    },
    {
        "nom": "Forge Stellaire",
        "categorie": "Spatial",
        "affiliation": "Sith",
        "presentation": "Immense station orbitale aux formes courbes et organiques, la Forge Stellaire déploie trois grandes ailes autour d'un noyau central brillant. Sa coque sombre, presque vivante, semble absorber la lumière de l'étoile de Lehon qu'elle exploite. Des chantiers, des docks et des usines couvrent sa surface, produisant vaisseaux et droïdes en continu. Elle ressemble moins à une machine qu'à un temple mécanique du côté obscur. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Créée par l'Empire infini des Rakata, la Forge utilise l'énergie d'une étoile et la Force obscure pour fabriquer des flottes entières. Revan et Malak la redécouvrent pendant les guerres mandaloriennes, puis Malak s'en sert pour écraser la République. Bastila Shan, tombée du côté obscur, y soutient sa flotte par la méditation de bataille. Revan la libère, puis la République détruit la station. Sa chute met fin à la guerre civile Jedi et à l'empire de Malak. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Production illimitée de vaisseaux et de droïdes de guerre alimentée par une étoile.",
        "citation": "« La Forge Stellaire est le pouvoir de créer des flottes. »"
    },
    {
        "nom": "Station de la République",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Grande station orbitale aux anneaux concentriques et aux bras d'amarrage, elle accueille croiseurs, transports et navettes dans un ballet constant. Sa coque claire porte les marques rouges de la République, des baies vitrées et des tours de contrôle. Des jardins, des hangars et des quartiers d'équipage occupent ses modules. Elle évoque une petite ville suspendue au-dessus d'une planète, protégée par des boucliers et des batteries défensives. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Ces stations servent de relais logistiques, de chantiers de réparation et de centres de commandement pendant la guerre des clones. Les officiers y coordonnent les convois, soignent les blessés et ravitaillent les flottes républicaines loin de Coruscant. Certaines deviennent des cibles prioritaires pour les Séparatistes, qui cherchent à couper les routes d'approvisionnement. Après l'Ordre 66, l'Empire récupère nombre d'entre elles et les transforme en garnisons. Elles symbolisent l'organisation immense qui soutenait l'effort de guerre républicain. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Batteries défensives, boucliers, hangars pour chasseurs et docks de réparation.",
        "citation": ""
    },
    {
        "nom": "Citadelle de l'Empire",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Forteresse orbitale massive aux angles durs, la Citadelle dresse ses tours noires et grises au-dessus d'une planète soumise. Des baies de TIE, des antennes et des projecteurs parsèment sa coque blindée, marquée du symbole impérial. Son anneau d'amarrage accueille destroyers et navettes dans une discipline militaire visible. Elle ressemble à un palais-prison spatial, conçu autant pour surveiller que pour intimider les populations. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Installées après la proclamation de l'Empire, ces citadelles servent de quartiers généraux régionaux aux moffs et aux officiers du Bureau de la sécurité impériale. On y détient prisonniers politiques, on y interroge les suspects et on y planifie les opérations contre les rebelles. Leur présence permanente rappelle à chaque système que l'Empereur observe tout. Plusieurs deviennent des objectifs de la Rébellion, qui cherche leurs archives et leurs prisonniers. Après Endor, certaines restent aux mains de seigneurs de guerre impériaux. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Turbolasers lourds, escadrons de TIE, boucliers et cellules de détention.",
        "citation": ""
    },
    {
        "nom": "Destroyer de classe Interdictor",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Destroyer impérial reconnaissable à ses quatre dômes de générateurs de gravité qui gonflent sa coque triangulaire. Long d'environ six cents mètres, il conserve la tour de commandement, les tranchées latérales et la teinte grise des vaisseaux impériaux. Ses dômes sphériques trahissent sa mission spéciale : créer un puits de gravité artificiel. Il avance lentement, entouré de TIE, comme un piège flottant prêt à se refermer. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "L'Interdictor empêche les vaisseaux ennemis de passer en hyperespace en simulant la masse d'une planète. L'Empire l'utilise pour tendre des embuscades aux convois rebelles et capturer des fugitifs importants. Au-dessus d'Atollon, le Grand Amiral Thrawn s'en sert pour bloquer la flotte de la Rébellion, jusqu'au sacrifice du commandant Sato. Ces destroyers exigent une escorte constante car leurs générateurs sont vulnérables. Ils incarnent la stratégie impériale du contrôle total des routes spatiales. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Quatre générateurs de puits de gravité, turbolasers et chasseurs TIE.",
        "citation": "« Ils ne pourront pas fuir. »"
    },
    {
        "nom": "Croiseur de classe Dreadnought",
        "categorie": "Spatial",
        "affiliation": "République",
        "presentation": "Croiseur lourd massif et trapu, le Dreadnought aligne une coque épaisse, des tourelles nombreuses et un pont surélevé. Long d'environ six cents mètres, il paraît plus ancien et plus rustique que les destroyers triangulaires. Ses flancs portent des baies, des antennes et des marques d'usure de longues patrouilles. Conçu pour encaisser, il avance comme une forteresse lente au cœur d'une formation de combat. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Construit par Rendili avant la guerre des clones, le Dreadnought équipe la flotte de la République puis de nombreux systèmes locaux. La célèbre flotte Katana, composée de deux cents Dreadnoughts automatisés, disparaît mystérieusement avant d'être retrouvée des décennies plus tard. L'Empire, la Rébellion et des pirates récupèrent ces croiseurs robustes et faciles à entretenir. Leur équipage réduit grâce à l'automatisation en fait des navires précieux. Ils restent en service longtemps après leur conception, témoins d'une époque révolue. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Turbolasers, canons laser, lance-torpilles et coque très blindée.",
        "citation": ""
    },
    {
        "nom": "Frégate de classe Lancer",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Frégate impériale élancée de deux cent cinquante mètres, la Lancer possède une coque triangulaire étroite couverte de tourelles anti-chasseurs. Ses vingt canons laser quadruples pointent dans toutes les directions, formant une ceinture de feu autour du navire. Peu de baies et aucune silhouette de porte-vaisseaux : tout est pensé pour traquer les petits appareils. Elle escorte les destroyers comme un chien de garde nerveux et précis. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "L'Empire développe la Lancer après les succès des chasseurs rebelles contre ses grands vaisseaux. Sa mission est simple : détruire X-wing, Y-wing et A-wing avant qu'ils n'atteignent les destroyers. Mais son coût élevé et sa faible utilité contre les croiseurs limitent sa production. Les rebelles apprennent à l'éviter ou à la saturer de torpilles. Elle reste néanmoins redoutée des pilotes, car approcher une Lancer signifie traverser un mur de tirs rapides et coordonnés. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Vingt canons laser quadruples anti-chasseurs et boucliers renforcés.",
        "citation": ""
    },
    {
        "nom": "Corvette de classe Raider",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Petite corvette impériale de cent cinquante mètres aux lignes agressives, la Raider ressemble à un destroyer miniature. Sa coque triangulaire porte des tourelles, un pont compact et des moteurs puissants pour sa taille. Rapide et maniable, elle peut poursuivre des contrebandiers dans les champs d'astéroïdes. Ses marques grises et son profil bas en font un prédateur discret des routes commerciales surveillées par l'Empire. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Conçue pour lutter contre les chasseurs et les petits vaisseaux rebelles, la Raider patrouille les systèmes frontaliers et escorte les convois impériaux. Elle participe aux opérations anti-piraterie et aux blocus où un destroyer serait trop lent ou trop voyant. Les rebelles en capturent parfois pour leurs propres raids, appréciant sa vitesse. Après la chute de l'Empire, des seigneurs de guerre et des mercenaires continuent de l'utiliser. Elle prouve que même les petits navires impériaux peuvent être mortellement efficaces. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Turbolasers légers, canons ioniques et grande vitesse sublumineuse.",
        "citation": ""
    },
    {
        "nom": "Canonnière DP20",
        "categorie": "Spatial",
        "affiliation": "Rébellion",
        "presentation": "Canonnière corellienne compacte et trapue, la DP20 montre une coque rouge et grise, des tourelles dorsales et un cockpit vitré à l'avant. Longue d'environ cent vingt mètres, elle semble taillée pour foncer au milieu des chasseurs ennemis. Ses moteurs arrière et ses stabilisateurs lui donnent une allure de gros chasseur. Malgré sa taille modeste, son armement dense la rend immédiatement menaçante pour les escadrilles adverses. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Fabriquée par la Corporation d'ingénierie corellienne, la DP20 sert d'escorte anti-chasseurs à la Rébellion et à des forces locales. Elle protège les transports et les croiseurs contre les TIE pendant les retraites et les batailles rangées. Sa vitesse et ses huit tourelles doubles compensent son blindage limité. Les équipages rebelles apprécient sa fiabilité et sa facilité de réparation. On la voit souvent en première ligne, tirant sans relâche pour ouvrir un passage aux vaisseaux plus précieux. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Huit tourelles laser doubles, lance-missiles et excellente maniabilité.",
        "citation": ""
    },
    {
        "nom": "Transport GR-75",
        "categorie": "Spatial",
        "affiliation": "Rébellion",
        "presentation": "Transport moyen au ventre renflé et à la coque usée, le GR-75 ressemble à une baleine mécanique couverte de panneaux et de conteneurs. Long d'environ quatre-vingt-dix mètres, il possède un cockpit surélevé et de grandes soutes modulaires. Sa peinture écaillée témoigne de longues années de service civil. Lent et peu armé, il inspire confiance aux réfugiés qu'il évacue plutôt qu'aux soldats qui le protègent. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Transport civil très répandu, le GR-75 devient le cheval de trait de l'Alliance rebelle. Il évacue la base de Hoth sous le feu des destroyers, emportant personnel, matériel et espoir de survie. Les rebelles l'utilisent pour ravitailler leurs flottes, déplacer des réfugiés et transporter des pièces détachées. À Endor et ailleurs, ces transports vulnérables dépendent entièrement de l'escorte des chasseurs. Leur courage discret, sans gloire ni canons, permet à la Rébellion de continuer à exister. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Soutes modulaires, boucliers modestes et quelques canons défensifs.",
        "citation": "« Transport, préparez-vous à passer en hyperespace. »"
    },
    {
        "nom": "Navette de classe Sentinel",
        "categorie": "Spatial",
        "affiliation": "Empire",
        "presentation": "Navette impériale massive aux ailes repliables et à la coque grise allongée, la Sentinel dépasse largement la navette Lambda. Son cockpit vitré, ses tourelles et ses grandes soutes montrent une vocation militaire assumée. Longue d'environ trente-huit mètres, elle peut déployer des stormtroopers et des véhicules légers. Posée, ses ailes relevées lui donnent l'allure d'un oiseau de proie mécanique prêt à repartir. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Version militarisée de la Lambda, la Sentinel transporte troupes, prisonniers et matériel sensible pour l'Empire. Elle débarque des escouades de stormtroopers sur des mondes rebelles et évacue les officiers des zones de combat. Son armement renforcé lui permet de se défendre contre les chasseurs pendant les approches dangereuses. Les rebelles la redoutent car son arrivée annonce souvent une occupation ou une arrestation. Après Endor, des factions impériales et des mercenaires continuent de l'employer pour leurs opérations. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser, lance-missiles, soutes à troupes et boucliers militaires.",
        "citation": ""
    },
    {
        "nom": "Navette de classe Sheathipede",
        "categorie": "Spatial",
        "affiliation": "Séparatistes",
        "presentation": "Navette séparatiste aux ailes courbes relevées comme des nageoires, la Sheathipede possède une coque élégante aux tons bruns et gris. Son cockpit allongé et ses moteurs arrière lui donnent un profil d'insecte mécanique. Longue d'environ vingt mètres, elle transporte diplomates, officiers et droïdes de commandement. Elle se pose avec grâce sur ses trains, loin de la brutalité des vaisseaux de guerre séparatistes. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Utilisée par la Confédération des Systèmes Indépendants, la Sheathipede sert aux déplacements du Comte Dooku, du général Grievous et des dirigeants séparatistes. Elle relie les mondes du Conseil séparatiste et transporte des ordres secrets pendant la guerre des clones. Peu armée, elle compte sur sa vitesse et son escorte de chasseurs droïdes. Certaines sont capturées par la République pour des missions d'infiltration. Son élégance contraste avec les armées de droïdes qu'elle coordonne depuis l'ombre. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons légers, grande autonomie et cabine pour passagers importants.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Rogue",
        "categorie": "Spatial",
        "affiliation": "Indépendants",
        "presentation": "Chasseur robuste aux ailes inclinées et au fuselage épais, le Rogue semble construit pour survivre aux missions les plus dangereuses. Son cockpit blindé, ses moteurs puissants et ses canons latéraux lui donnent une allure de prédateur corellien. Des marques d'usure et des réparations de fortune couvrent souvent sa coque. Il évoque les pilotes indépendants qui acceptent les contrats que personne d'autre ne veut prendre. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le chasseur Rogue équipe des mercenaires, des contrebandiers et des escadrilles de défense locale dans les régions éloignées. Son blindage et sa puissance de feu compensent une maniabilité moyenne face aux TIE et aux X-wing. Les pilotes apprécient sa fiabilité, ses soutes modestes et sa capacité à encaisser les dégâts. On le croise dans les ports francs, les convois escortés et les guerres de cartels. Il symbolise la galaxie des marges, où la survie dépend d'un vaisseau solide et d'un pilote courageux. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser lourds, lance-torpilles et blindage renforcé.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe StarViper",
        "categorie": "Spatial",
        "affiliation": "Cartels",
        "presentation": "Chasseur élégant et menaçant aux ailes pivotantes en forme de X, le StarViper possède une coque sombre et des lignes de prédateur. Son cockpit central, ses canons et ses lance-torpilles sont intégrés dans une silhouette presque organique. Long d'environ quinze mètres, il peut modifier l'angle de ses ailes en vol. Il ressemble à une arme de luxe conçue pour des pilotes d'élite très bien payés. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Développé pour le Soleil Noir, le StarViper devient l'appareil de prestige des pilotes du syndicat criminel. Sa maniabilité exceptionnelle et sa puissance de feu le placent au niveau des meilleurs chasseurs militaires. Le prince Xizor en fait un symbole de son pouvoir pendant la guerre civile galactique. Après la chute du Soleil Noir, des exemplaires passent aux mains de mercenaires et de collectionneurs. Rare et coûteux, il reste associé au crime organisé et aux pilotes qui ne travaillent que pour les plus riches. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser, lance-torpilles à protons et ailes pivotantes très maniables.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Scyk",
        "categorie": "Spatial",
        "affiliation": "Cartels",
        "presentation": "Petit chasseur léger au fuselage étroit et aux ailes courtes, le Scyk semble assemblé à partir de pièces récupérées. Sa coque souvent peinte aux couleurs de gangs montre des canons modestes et un cockpit exigu. Rapide mais fragile, il mise tout sur la surprise et le nombre. On l'imagine décollant d'un hangar de Tatooine ou d'un astéroïde de pirates, prêt à fondre sur un convoi sans défense. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le Scyk est le chasseur bon marché des cartels, des pirates et des milices de la Bordure Extérieure. Facile à produire et à réparer, il équipe des escadrilles entières malgré son blindage faible. Les Hutts et les gangs l'utilisent pour escorter leurs convois d'épice et intimider les colonies isolées. Face à un X-wing ou à un TIE, son pilote doit compter sur la ruse et ses camarades. Il incarne la guerre des marges, pauvre, brutale et innombrable. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser légers, grande vitesse et coût de production très faible.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Kimogila",
        "categorie": "Spatial",
        "affiliation": "Cartels",
        "presentation": "Chasseur lourd au fuselage massif et aux ailes trapues, le Kimogila porte des canons imposants et un blindage épais. Sa silhouette rappelle un animal de guerre de la Bordure, lent mais presque impossible à abattre. Le cockpit blindé et les moteurs surdimensionnés occupent une grande partie de la coque. Peint aux couleurs des cartels, il avance comme un char volant au milieu des chasseurs plus légers. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le Kimogila sert aux cartels et aux mercenaires qui veulent un chasseur capable d'encaisser et de riposter lourdement. Il escorte les convois précieux, attaque les transports et tient tête aux patrouilles de sécurité. Sa lenteur le rend vulnérable aux pilotes habiles, mais ses canons punissent toute erreur adverse. Les gangs de la Bordure Extérieure l'apprécient pour intimider les colonies et les rivaux. Il montre que dans les marges, la puissance brute remplace souvent la technologie raffinée des grandes flottes. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser lourds, lance-missiles et blindage très épais.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Dunelizard",
        "categorie": "Spatial",
        "affiliation": "Cartels",
        "presentation": "Chasseur moyen aux formes anguleuses et à la coque sableuse, le Dunelizard semble taillé pour les déserts et les ports poussiéreux. Ses ailes courtes, son cockpit vitré et ses canons latéraux lui donnent un air de lézard mécanique. Long d'environ douze mètres, il combine une soute modeste et une bonne autonomie. Ses peintures usées racontent des années de contrebande et de missions mal payées. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le Dunelizard équipe contrebandiers, chasseurs de primes et milices locales de la Bordure Extérieure. Polyvalent, il peut escorter un convoi, transporter une petite cargaison ou traquer un fugitif. Son entretien simple et ses pièces communes en font un appareil apprécié loin des chantiers officiels. Les cartels l'utilisent pour des missions discrètes où un vaisseau militaire attirerait l'attention. Il représente ces milliers de chasseurs anonymes qui font vivre, et parfois mourir, les routes secondaires de la galaxie. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser, lance-missiles léger et soute pour petites cargaisons.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Ixiyen",
        "categorie": "Spatial",
        "affiliation": "Indépendants",
        "presentation": "Chasseur élancé aux ailes effilées et au fuselage poli, l'Ixiyen possède une silhouette rapide et presque sportive. Son cockpit en goutte d'eau, ses moteurs arrière et ses canons fins suggèrent un appareil coûteux et précis. Long d'environ treize mètres, il brille souvent sous des peintures personnalisées de pilotes indépendants. Il évoque les as mercenaires qui soignent leur image autant que leur tableau de chasse. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "L'Ixiyen est prisé des pilotes indépendants, des escortes privées et des mercenaires bien rémunérés. Sa vitesse et sa maniabilité lui permettent de rivaliser avec les chasseurs militaires, au prix d'un entretien exigeant. On le rencontre dans les systèmes riches, les courses illégales et les escortes de convois de luxe. Les cartels en achètent pour leurs pilotes vedettes afin d'afficher leur puissance. Rare hors des grandes routes, il reste un symbole de prestige dans le monde des pilotes de fortune. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser précis, grande vitesse et excellente maniabilité.",
        "citation": ""
    },
    {
        "nom": "Chasseur de classe Rihkxyrk",
        "categorie": "Spatial",
        "affiliation": "Cartels",
        "presentation": "Chasseur lourd et agressif au fuselage large, le Rihkxyrk montre des canons démesurés, des ailes courtes et un cockpit blindé. Sa coque sombre, souvent marquée de symboles de gangs, semble conçue pour effrayer avant de tirer. Long d'environ quinze mètres, il avance avec la lourdeur d'un prédateur sûr de sa force. Chaque détail, des moteurs aux lance-missiles, annonce un appareil de guerre des cartels. Son profil reste immédiatement reconnaissable au milieu d'une flotte, entre coque sombre, lumières de navigation et silhouette caractéristique de sa mission.",
        "histoire": "Le Rihkxyrk est l'arme des escadrilles de cartels qui veulent dominer les routes de la Bordure Extérieure. Il attaque les convois, défend les raffineries d'épice et affronte les patrouilles de la Nouvelle République. Son blindage et sa puissance de feu compensent une agilité limitée. Les pilotes de gangs s'en servent pour imposer le respect dans les ports où la loi est absente. Il incarne la violence organisée des syndicats criminels, capable de rivaliser localement avec les flottes officielles. Son souvenir demeure lié aux grandes batailles de son époque, aux équipages qui l'ont servi et aux décisions qui ont changé le destin de mondes entiers.",
        "arme": "Canons laser lourds, lance-torpilles et blindage renforcé.",
        "citation": ""
    },
    {
        "affiliation": "Empire",
        "arme": "Cinq canons laser, lance-torpilles et dispositif d’occultation temporaire.",
        "categorie": "Spatial",
        "citation": "Il n’était pas là… jusqu’à ce qu’il tire.",
        "histoire": "Développé dans le secret par les ingénieurs impériaux, le Phantom devait combiner la maniabilité des TIE avec un dispositif d’occultation rare. L’Empire espérait l’employer pour infiltrer les flottes rebelles, assassiner des commandants et semer la panique. Ses prototypes furent testés loin des regards, car le cristal nécessaire au camouflage restait difficile à produire. Le coût, la complexité et la fragilité du système empêchèrent une production massive. Il demeure pourtant l’un des chasseurs les plus inquiétants de l’Empire, symbole d’une guerre menée aussi par la peur. Les rapports rebelles mentionnaient des attaques venues de nulle part, alimentant rumeurs et superstitions parmi les équipages. Même rare, le Phantom obligeait les commandants ennemis à renforcer leurs patrouilles et à douter de leurs capteurs.",
        "nom": "Chasseur TIE Phantom",
        "presentation": "Le TIE Phantom est un chasseur impérial expérimental conçu pour apparaître, frapper puis disparaître avant que l’ennemi comprenne. Sa coque sombre prolonge le cockpit sphérique familier par un fuselage allongé et anguleux. Trois ailes inclinées, bordées de panneaux solaires gris, lui donnent une silhouette de flèche menaçante. Le nez pointu abrite capteurs et armement, tandis que les surfaces mates absorbent presque la lumière des étoiles. On le reconnaît à son allure furtive, plus proche d’un prédateur nocturne que d’un chasseur TIE ordinaire. Son camouflage brouille même les contours, ne laissant parfois qu’un reflet rouge fugitif."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser, canons ioniques, lance-missiles, boucliers et hyperdrive.",
        "categorie": "Spatial",
        "citation": "Un TIE qui chasse seul n’est jamais vraiment seul.",
        "histoire": "Après les pertes subies face aux X-wing, certains officiers impériaux réclamèrent un chasseur capable de rivaliser individuellement avec les appareils rebelles. Le Hunter reçut donc boucliers, hyperdrive et armement renforcé, au prix d’une fabrication beaucoup plus coûteuse. Il fut confié à des escadrons sélectionnés pour des missions d’interception et de chasse libre. Sa production limitée l’empêcha de changer le cours de la guerre. Malgré cela, les pilotes qui l’affrontèrent s’en souvenaient comme d’un adversaire rapide, résistant et étonnamment autonome. Les rares affrontements documentés montrent qu’il pouvait poursuivre un X-wing loin de sa flotte. Cette autonomie inquiétait les Rebelles, habitués à échapper aux TIE en sautant simplement en hyperespace.",
        "nom": "Chasseur TIE Hunter",
        "presentation": "Le TIE Hunter est un chasseur impérial d’élite pensé pour traquer les pilotes rebelles les plus expérimentés. Son cockpit sphérique est entouré de quatre ailes en flèche, repliées vers l’avant comme des griffes. Les panneaux solaires sombres encadrent une coque compacte, renforcée par des boucliers inhabituels pour un TIE. Un hyperdrive lui permet d’opérer loin des destroyers, sans dépendre constamment d’un vaisseau mère. Son profil agressif et symétrique évoque un rapace mécanique prêt à fondre sur sa proie. Des marques d’escadron discrètes distinguent les rares exemplaires confiés aux meilleurs pilotes impériaux."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser lourds, missiles à concussion, torpilles et bombes planétaires.",
        "categorie": "Spatial",
        "citation": "Quand l’Oppressor passe, le ciel devient un avertissement.",
        "histoire": "L’Empire cherchait un appareil capable d’appuyer les assauts planétaires sans mobiliser immédiatement un destroyer stellaire. L’Oppressor fut donc chargé de missiles, torpilles et bombes pour détruire bunkers, batteries et concentrations de véhicules. Sa lenteur relative le rendait vulnérable aux intercepteurs, exigeant une escorte de chasseurs plus agiles. Employé lors d’opérations de répression, il incarnait la doctrine impériale de domination par le feu. Peu célèbre, il reste représentatif des machines conçues pour inspirer la soumission autant que pour combattre. Lors des sièges, son premier passage servait souvent à ouvrir une brèche dans les défenses. Les stormtroopers avançaient ensuite sous sa couverture, pendant que les défenseurs cherchaient encore un abri contre les explosions.",
        "nom": "Chasseur TIE Oppressor",
        "presentation": "Le TIE Oppressor est un chasseur-bombardier impérial massif, destiné à écraser les défenses avant l’arrivée des troupes. Son cockpit central est flanqué de deux nacelles latérales portant moteurs et armements lourds. Les ailes solaires, larges et anguleuses, donnent à l’ensemble une silhouette trapue de forteresse volante. La coque grise, les renforts visibles et les lanceurs multiples inspirent davantage la puissance brute que l’élégance. On le distingue facilement des TIE légers par son volume et son aspect presque industriel. Son ventre blindé porte les trappes des soutes, visibles seulement lorsque l’attaque commence."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser avant, tourelle laser arrière et missiles légers.",
        "categorie": "Spatial",
        "citation": "Derrière lui, il n’y a pas d’angle mort.",
        "histoire": "Conçu pour soutenir les troupes impériales, l’Aggressor devait frapper les positions rebelles tout en se défendant contre les chasseurs qui le poursuivaient. Le second membre d’équipage gérait l’armement défensif et les systèmes de visée. Cette polyvalence avait un prix : l’appareil était moins agile et plus coûteux que les TIE produits en masse. Il servit dans des escadrons d’appui rapproché et lors d’attaques contre des convois. Son existence montre que l’Empire savait adapter ses chasseurs lorsque la mission l’exigeait vraiment. Les artilleurs appréciaient de pouvoir protéger l’arrière sans obliger le pilote à rompre son attaque. Cette coordination demandait toutefois un entraînement particulier, rare dans les escadrons impériaux ordinaires.",
        "nom": "Chasseur TIE Aggressor",
        "presentation": "Le TIE Aggressor est un chasseur impérial biplace spécialisé dans l’attaque au sol et la couverture arrière. Son cockpit allongé accueille un pilote et un artilleur chargé d’une tourelle dorsale pivotante. Deux grandes ailes solaires verticales encadrent le fuselage, selon la disposition classique des TIE. La verrière avant, les capteurs et les canons avant complètent une silhouette plus lourde que celle du chasseur standard. Il se reconnaît surtout à sa tourelle, rare sur un appareil impérial de cette taille. La tourelle arrière surveille constamment l’espace, prête à pivoter vers le premier poursuivant."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser, missiles, torpilles à protons et bombes guidées.",
        "categorie": "Spatial",
        "citation": "Une lame dans le noir, puis l’explosion.",
        "histoire": "Le Scimitar fut développé pour offrir à l’Empire un bombardier rapide, capable de pénétrer les défenses et de frapper des cibles capitales. Contrairement aux bombardiers lourds, il privilégiait la vitesse et la maniabilité pour survivre après le largage. Il participa à des attaques contre des installations rebelles et des vaisseaux de commandement. Sa production resta limitée par rapport aux modèles standardisés de la flotte impériale. Les équipages appréciaient son comportement en vol, mais redoutaient sa maintenance exigeante et ses systèmes délicats. Sa vitesse lui permettait de franchir les écrans de chasseurs avant que les batteries lourdes ne réagissent. Une fois sa cargaison larguée, il disparaissait souvent avant l’arrivée des renforts ennemis.",
        "nom": "Bombardier TIE Scimitar",
        "presentation": "Le bombardier TIE Scimitar est un appareil d’attaque impérial plus aérodynamique que le TIE Bomber classique. Son fuselage allongé se termine en pointe, avec un cockpit intégré à la structure avant. Deux ailes solaires inclinées vers l’arrière lui donnent l’allure d’un cimeterre fendant l’espace. Les soutes et points d’emport occupent une grande partie du ventre, prêts pour missiles et torpilles. Sa coque sombre et ses lignes tendues suggèrent vitesse, précision et frappes chirurgicales. Ses ailes relevées rappellent la lame courbe dont il tire son nom menaçant."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser lourds et lance-missiles à concussion.",
        "categorie": "Spatial",
        "citation": "Il ne danse pas. Il enfonce la porte.",
        "histoire": "Pendant les dernières années de l’Empire, certains commandants voulaient un TIE capable d’encaisser les tirs et de détruire de petits vaisseaux. Le Brute reçut donc un blindage renforcé et une puissance de feu supérieure à celle des chasseurs ordinaires. Il fut employé pour escorter des transports, attaquer des corvettes et briser des formations rebelles. Sa masse réduisait toutefois son agilité, le rendant vulnérable aux pilotes expérimentés. Il symbolise une Empire vieillissant, cherchant la force brute là où la supériorité numérique ne suffisait plus. Les pilotes rebelles apprirent à éviter son arc de tir frontal et à exploiter sa faible agilité. Malgré ce défaut, un Brute bien placé pouvait briser une formation entière en quelques salves.",
        "nom": "Chasseur TIE Brute",
        "presentation": "Le TIE Brute, ou TIE/rb, est un chasseur lourd impérial au fuselage épais et presque disproportionné. Son cockpit sphérique est intégré à une coque renforcée, prolongée par un nez massif portant l’armement. Les ailes solaires hexagonales, montées sur de courts pylônes, accentuent son aspect de bélier spatial. Des plaques supplémentaires protègent les zones vitales, tandis que les moteurs puissants compensent le poids. Il ressemble moins à un intercepteur élégant qu’à un engin de siège miniature. Le nez renforcé peut encaisser des impacts qui détruiraient un TIE ordinaire."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser, lance-missiles et compartiment pour troupes d’élite.",
        "categorie": "Spatial",
        "citation": "La rampe s’ouvre, et la mort descend.",
        "histoire": "L’Empire avait besoin d’un appareil capable d’insérer des escouades spécialisées au cœur d’une zone de combat. Le Reaper transportait notamment des death troopers et des unités d’élite lors d’opérations sensibles. Sa capacité d’emport restait modeste, mais sa vitesse et son armement compensaient cette limite. Il participa à des missions sur Scarif et d’autres mondes où la rapidité d’intervention était essentielle. Après la chute de l’Empire, quelques exemplaires furent récupérés par des factions criminelles ou des vestiges impériaux déterminés. Les unités transportées appréciaient sa rapidité d’insertion, surtout lors des raids contre des bases rebelles isolées. En revanche, son compartiment exigu limitait les missions longues et le transport de matériel volumineux.",
        "nom": "Chasseur TIE Reaper",
        "presentation": "Le TIE Reaper est un transport d’assaut impérial dérivé du bombardier TIE, reconnaissable à son fuselage élargi. Deux coques cylindriques parallèles portent cockpit, compartiment de troupes et moteurs. Les grandes ailes solaires verticales encadrent l’ensemble et lui donnent une présence imposante. Une rampe arrière permet de déployer rapidement soldats, droïdes ou matériel léger. Malgré son rôle de transport, ses canons et sa silhouette agressive rappellent immédiatement qu’il appartient à la machine de guerre impériale. Sa rampe large et ses projecteurs latéraux facilitent les débarquements nocturnes sous le feu."
    },
    {
        "affiliation": "Empire",
        "arme": "Léger canon laser défensif et compartiment passagers ou cargo.",
        "categorie": "Spatial",
        "citation": "Petite navette, grande machine impériale.",
        "histoire": "Les officiers, techniciens et courriers impériaux devaient circuler entre destroyers, stations et garnisons sans mobiliser de grandes navettes. La navette TIE répondit à ce besoin avec un appareil compact, économique et reconnaissable. Elle transportait personnel, documents et pièces détachées dans les zones sécurisées par la flotte. Peu armée, elle évitait les combats et comptait sur l’escorte des chasseurs. Dans les hangars impériaux, elle faisait partie du décor quotidien, témoin discret de l’immense bureaucratie militaire de Palpatine. Elle croisait dans les hangars des destroyers, entre chasseurs et navettes de commandement, sans attirer l’attention. Pourtant, sans ces liaisons modestes, l’administration impériale aurait rapidement sombré dans la confusion.",
        "nom": "Navette TIE",
        "presentation": "La navette TIE est un petit transport impérial utilisant la technologie des chasseurs TIE pour les liaisons rapides. Son cockpit sphérique est associé à un module arrière destiné aux passagers ou au fret léger. Deux ailes solaires verticales, plus modestes que celles des chasseurs, encadrent la coque grise. Les hublots réduits, les antennes et les marquages impériaux soulignent sa fonction administrative et militaire. Elle paraît fragile, mais sa simplicité la rendait facile à produire et à entretenir. Un petit hublot arrière permet aux passagers de surveiller les hangars pendant l’approche."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Canons laser, torpilles à protons et systèmes furtifs avancés.",
        "categorie": "Spatial",
        "citation": "On ne voit le StealthX que lorsqu’il est trop tard.",
        "histoire": "Après la guerre civile galactique, les Jedi eurent besoin d’un chasseur capable d’approcher des ennemis sans déclencher leurs alarmes. Le StealthX combina la fiabilité du X-wing à des matériaux furtifs et à des systèmes de brouillage avancés. Il servit lors d’opérations contre les Yuuzhan Vong et d’autres menaces que les flottes conventionnelles peinaient à localiser. Son coût et sa maintenance réservaient son usage à des pilotes exceptionnels. Il incarne l’évolution des Jedi, devenus autant éclaireurs et agents spéciaux que chevaliers. Les pilotes Jedi utilisaient aussi la Force pour anticiper les patrouilles et choisir des trajectoires impossibles. Le StealthX devenait alors presque indétectable, même pour des capteurs militaires de dernière génération.",
        "nom": "Chasseur X-wing StealthX",
        "presentation": "Le StealthX est une version furtive du X-wing, développée pour les missions secrètes des Jedi et des forces spéciales. Sa coque noire mate absorbe la lumière, tandis que les ailes en X restent immédiatement reconnaissables. Les surfaces sont lissées pour réduire les signatures de capteurs, et les émissions du vaisseau sont soigneusement masquées. Le cockpit étroit accueille un pilote, souvent sensible à la Force, sans droïde astromécano apparent. Il ressemble à une ombre de X-wing surgissant silencieusement dans le vide. Des revêtements absorbants couvrent jusqu’aux canons, réduisant encore sa signature électronique et thermique."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Trois canons laser, torpilles à protons, boucliers et hyperdrive.",
        "categorie": "Spatial",
        "citation": "Le successeur du X-wing ne demande pas la permission.",
        "histoire": "Après la chute de l’Empire, la Nouvelle République chercha un chasseur capable de remplacer progressivement les X-wing vieillissants. Le E-wing offrait vitesse, boucliers solides et armement supérieur, mais ses premiers modèles souffraient de problèmes de fiabilité. Les ingénieurs corrigèrent progressivement les défauts, notamment ceux liés aux canons et aux systèmes électroniques. Il servit ensuite dans des escadrons d’élite chargés de défendre les mondes de la République. Moins célèbre que le X-wing, il représentait pourtant l’avenir de l’aviation républicaine. Les escadrons qui reçurent les versions corrigées louèrent sa puissance et son autonomie en mission. Il ne remplaça jamais complètement le X-wing, mais prouva que la Nouvelle République pouvait innover.",
        "nom": "Chasseur E-wing",
        "presentation": "Le E-wing est un chasseur de supériorité spatiale de la Nouvelle République, plus moderne et massif que le X-wing. Son fuselage allongé porte un cockpit en tandem et un droïde astromécano intégré derrière le pilote. Deux ailes droites, terminées par des canons, encadrent un troisième canon monté au-dessus de la coque. Les moteurs puissants et les lignes anguleuses lui donnent un aspect robuste, presque industriel. Il se reconnaît à son profil chargé, conçu pour la performance plutôt que pour l’élégance. Le canon dorsal, monté sur pivot, renforce son allure de chasseur lourd et polyvalent."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Tourelles laser, missiles, torpilles, bombes et charges lourdes.",
        "categorie": "Spatial",
        "citation": "Quand le K-wing lâche tout, même les croiseurs reculent.",
        "histoire": "La Nouvelle République voulait un appareil capable de détruire des croiseurs et des installations fortifiées sans engager ses plus grands navires. Le K-wing fut donc conçu comme une plateforme de missiles volante, protégée par des boucliers et des tourelles. Il participa à des batailles contre les vestiges impériaux et les forces de la Main Noire. Sa lenteur exigeait une escorte, mais sa puissance de feu pouvait changer le sort d’un engagement. Les équipages le surnommaient parfois le monstre, avec respect et inquiétude. Un seul K-wing bien escorté pouvait menacer un croiseur léger ou détruire une batterie planétaire. Les commandants républicains le réservaient donc aux objectifs dont la destruction justifiait son coût considérable.",
        "nom": "Chasseur K-wing",
        "presentation": "Le K-wing est un bombardier lourd de la Nouvelle République, énorme comparé aux chasseurs ordinaires. Son fuselage épais accueille plusieurs membres d’équipage, des tourelles défensives et une vaste soute à munitions. De courtes ailes portent moteurs, lanceurs et points d’emport pour missiles de toutes tailles. La coque, couverte de panneaux et de capteurs, évoque un petit vaisseau de guerre plutôt qu’un chasseur. On le reconnaît à sa masse, sa lenteur apparente et son armement démesuré. Des trappes latérales laissent deviner la quantité impressionnante de munitions embarquées à bord."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Canons laser, lance-missiles et petites bombes d’appui.",
        "categorie": "Spatial",
        "citation": "Pas le plus beau, mais il revient toujours.",
        "histoire": "Développé pour des forces locales et des escadrons de défense, le H-wing devait offrir une puissance d’attaque correcte à moindre coût. Il servit à protéger des convois, bombarder des positions pirates et soutenir des garnisons isolées. Ses performances restaient inférieures à celles des chasseurs de première ligne de la Nouvelle République. En revanche, sa simplicité permettait aux mécaniciens de le maintenir en service loin des grands chantiers. Il illustre la diversité des appareils qui défendaient la galaxie après la chute de l’Empire. Les milices locales le maintenaient avec des pièces simples, parfois récupérées sur d’autres appareils. Cette rusticité expliquait sa longévité, bien après l’apparition de chasseurs beaucoup plus sophistiqués.",
        "nom": "Chasseur H-wing",
        "presentation": "Le H-wing est un chasseur-bombardier compact dont les ailes forment, vues de face, une silhouette proche d’un H. Son fuselage central, court et renforcé, porte un cockpit protégé et des lanceurs de missiles. Les surfaces portantes supérieures et inférieures sont reliées par des montants portant moteurs et capteurs. La coque utilitaire, sans recherche esthétique, privilégie la robustesse et la facilité de réparation. Il se distingue par son aspect ramassé, presque celui d’un engin de chantier militarisé. Son train renforcé lui permet de se poser sur des pistes sommaires et poussiéreuses."
    },
    {
        "affiliation": "République",
        "arme": "Canons laser, lance-missiles à concussion et moteurs de décollage vertical.",
        "categorie": "Spatial",
        "citation": "Trois ailes, un pilote clone, aucun recul.",
        "histoire": "Au début de la guerre des clones, la République avait besoin d’un chasseur capable de défendre ses croiseurs contre les essaims de droïdes vautours. Le V-19 Torrent fut déployé rapidement, notamment lors des premières grandes batailles spatiales du conflit. Sa capacité de décollage vertical facilitait les opérations depuis des hangars exigus. Il fut progressivement remplacé par des modèles plus performants comme l’ARC-170 et le V-wing. Malgré cela, il reste associé aux premiers pilotes clones et à l’effort de guerre républicain. Les pilotes clones apprirent vite ses limites face aux essaims droïdes, mais aussi sa maniabilité en atmosphère. Il participa à la défense de nombreux croiseurs pendant les premières campagnes de la guerre.",
        "nom": "Chasseur V-19 Torrent",
        "presentation": "Le V-19 Torrent est un chasseur de la République reconnaissable à ses trois ailes disposées en étoile. Deux ailes latérales se replient pour le décollage vertical, tandis qu’une aile inférieure stabilise l’appareil. Le cockpit, placé à l’avant, offre au pilote clone une vision dégagée sur le champ de bataille. La coque blanche et rouge, marquée des symboles républicains, contraste avec les moteurs sombres. En vol, sa silhouette tournoyante évoque une toupie armée fonçant vers l’ennemi. Au repos, ses ailes repliées réduisent son encombrement dans les hangars des croiseurs républicains."
    },
    {
        "affiliation": "République",
        "arme": "Canons laser expérimentaux et missiles légers.",
        "categorie": "Spatial",
        "citation": "Un prototype entre deux époques.",
        "histoire": "Les ingénieurs de la République multiplièrent les prototypes pour répondre à l’évolution rapide des chasseurs droïdes séparatistes. Le V-21 servit de banc d’essai pour de nouveaux moteurs, capteurs et configurations d’ailes. Peu d’exemplaires furent construits, car d’autres modèles répondaient mieux aux besoins urgents des flottes clones. Certaines de ses solutions techniques influencèrent néanmoins les chasseurs produits plus tard pour l’Empire. Il demeure une pièce rare de l’histoire aéronautique galactique, entre République mourante et Empire naissant. Les archives de ses essais furent dispersées après la proclamation de l’Empire, rendant son histoire difficile à reconstituer. Quelques schémas réapparurent plus tard dans les bureaux d’études des chasseurs impériaux.",
        "nom": "Chasseur V-21",
        "presentation": "Le V-21 est un chasseur républicain expérimental dérivé des concepts qui donnèrent naissance aux appareils de la guerre des clones. Son fuselage fin se prolonge par un nez pointu, tandis que deux ailes inclinées portent les moteurs. Le cockpit bulbeux, placé haut, rappelle les chasseurs Jedi de la même époque. Des panneaux solaires sombres et des renforts latéraux donnent à la coque un aspect technique et inachevé. On le reconnaît à son mélange de lignes républicaines et d’éléments annonçant les futurs TIE. Certains prototypes portaient des capteurs supplémentaires sous le nez et des antennes de télémétrie."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser, lance-missiles léger et capteurs de patrouille.",
        "categorie": "Spatial",
        "citation": "Le Cutlass ne brille pas, il veille.",
        "histoire": "Conçu pour les patrouilles planétaires, le Cutlass-9 devait intercepter contrebandiers et pirates sans coûter le prix d’un chasseur militaire de pointe. De nombreuses forces de défense l’adoptèrent pour protéger ports spatiaux et convois régionaux. Sa fiabilité compensait des performances modestes face aux appareils de la République ou de l’Empire. Après les guerres, des exemplaires passèrent aux mains de mercenaires et de milices. Il incarne les innombrables vaisseaux ordinaires qui maintenaient un semblant d’ordre dans les marges galactiques. Dans les ports éloignés, sa présence suffisait souvent à dissuader les pirates les moins déterminés. Les équipages de patrouille le considéraient comme un partenaire fiable, même face à des adversaires supérieurs.",
        "nom": "Chasseur Cutlass-9",
        "presentation": "Le Cutlass-9 est un chasseur de patrouille robuste, apprécié des forces de sécurité et des pilotes indépendants. Son fuselage court et épais se termine par un nez armé, tandis que deux ailes basses portent les moteurs. Le cockpit surélevé offre une bonne visibilité pour surveiller routes commerciales et stations orbitales. La coque, souvent peinte aux couleurs locales, montre des panneaux de maintenance faciles d’accès. Il ressemble à un sabre d’abordage spatial : simple, direct et fait pour durer. Les mécaniciens apprécient ses panneaux latéraux, qui donnent accès aux moteurs sans démontage complet."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Canons laser lourds, lance-missiles et hyperdrive.",
        "categorie": "Spatial",
        "citation": "Le chasseur de Grievous ne fuit pas, il survit.",
        "histoire": "Produit pour les forces séparatistes et leurs alliés, le Belbullab-22 privilégiait la puissance de feu et l’autonomie. Il pouvait escorter des convois, attaquer des vaisseaux républicains et opérer loin des bases principales. Grievous l’utilisa notamment pour fuir des batailles perdues, profitant de sa robustesse et de son hyperdrive. Sa taille le rendait moins agile que les chasseurs droïdes, mais beaucoup plus résistant. Après la guerre des clones, certains appareils furent récupérés par des pirates et des seigneurs de guerre. Son hyperdrive permettait à Grievous de quitter rapidement un champ de bataille devenu défavorable. Cette mobilité contribuait à sa réputation d’insaisissable, au grand désespoir des généraux Jedi lancés à sa poursuite.",
        "nom": "Chasseur Belbullab-22",
        "presentation": "Le Belbullab-22 est un chasseur lourd séparatiste au fuselage massif et aux lignes presque organiques. Son cockpit, placé au centre d’une coque renflée, est entouré de moteurs et de réservoirs imposants. Deux ailes courtes, inclinées vers le bas, portent canons et lanceurs de missiles. La verrière teintée et les plaques blindées donnent à l’appareil un aspect de prédateur cuirassé. Le général Grievous en possédait une version personnalisée, reconnaissable à sa silhouette menaçante et inhabituelle. Une soute arrière et des réservoirs externes prolongent ses missions loin des bases séparatistes."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Canons laser, missiles légers et capteurs de reconnaissance.",
        "categorie": "Spatial",
        "citation": "Rapide comme une rumeur de guerre.",
        "histoire": "Les alliés organiques des Séparatistes avaient besoin d’appareils pilotés capables de mener des missions plus complexes que les droïdes vautours. Le Porax-38 fut employé pour la reconnaissance armée, l’escorte et les frappes contre des cibles républicaines isolées. Sa vitesse constituait son principal atout, mais son blindage limité punissait la moindre erreur. Il servit surtout dans des secteurs secondaires de la guerre des clones. Peu connu du grand public, il témoigne de la diversité des forces coalisées contre la République. Les pilotes séparatistes l’utilisaient pour harceler les convois républicains puis disparaître avant l’arrivée des renforts. Cette tactique de guérilla spatiale compensait partiellement la supériorité numérique de la République.",
        "nom": "Chasseur Porax-38",
        "presentation": "Le Porax-38 est un chasseur séparatiste élancé, conçu pour la vitesse et les attaques éclair. Son fuselage étroit se prolonge par un long nez, tandis que deux ailes en flèche portent les moteurs. Le cockpit, intégré à la partie centrale, est protégé par une verrière sombre et des plaques latérales. Des stabilisateurs arrière et des capteurs fins accentuent son profil de dard spatial. Il se reconnaît à ses lignes tendues, très différentes des chasseurs droïdes produits en masse. Des ailettes de stabilisation corrigent sa trajectoire lors des virages à très grande vitesse."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Canons laser rapides et missiles d’interception.",
        "categorie": "Spatial",
        "citation": "Petit, nerveux, et déjà derrière vous.",
        "histoire": "Développé pour défendre les installations séparatistes, le Mankvim-814 devait intercepter rapidement les bombardiers et chasseurs de la République. Il opérait souvent depuis des stations orbitales ou des croiseurs, où sa petite taille facilitait le stockage. Ses pilotes appréciaient son accélération, mais critiquaient son autonomie et sa protection limitées. Il participa à de nombreuses escarmouches autour des mondes industriels de la Confédération. Après la défaite séparatiste, la plupart furent désarmés, démantelés ou vendus à des milices locales. Autour des usines séparatistes, il formait la première ligne de défense contre les raids républicains. Sa disparition rapide après la guerre explique pourquoi si peu d’exemplaires ont survécu jusqu’à aujourd’hui.",
        "nom": "Chasseur Mankvim-814",
        "presentation": "Le Mankvim-814 est un intercepteur séparatiste compact, au fuselage ramassé et aux ailes fortement inclinées. Le cockpit, placé à l’avant, est encadré par deux moteurs qui dominent la silhouette. Des panneaux sombres, des antennes et des canons latéraux donnent à l’appareil un aspect nerveux et technique. Sa coque, plus petite que celle des chasseurs républicains, semble faite pour bondir entre les tirs. On le reconnaît à son profil de guêpe mécanique, rapide et difficile à verrouiller. Son cockpit exigu ne laisse guère de place au confort, seulement aux instruments essentiels."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Canons laser, torpilles, charges sismiques et cellule de détention.",
        "categorie": "Spatial",
        "citation": "Quand le Firespray se pose, la chasse est finie.",
        "histoire": "Conçu à l’origine pour les forces de sécurité, le Firespray combinait transport de prisonniers, patrouille et puissance de feu. Jango Fett puis Boba Fett transformèrent leur exemplaire en véritable arsenal mobile, avec charges sismiques et systèmes de traque. Le vaisseau participa à des chasses dans toute la galaxie, de Kamino à Tatooine. Sa robustesse et son autonomie en faisaient un outil idéal pour les chasseurs de primes. Peu de vaisseaux personnels sont devenus aussi légendaires que le Slave I. Après Jango, Boba conserva le vaisseau comme un héritage autant qu’une arme de travail. Chaque modification racontait une chasse, une fuite ou une proie qui avait cru pouvoir lui échapper.",
        "nom": "Chasseur Firespray",
        "presentation": "Le Firespray est un vaisseau de patrouille et de chasse reconnaissable à sa coque en forme de fer à repasser. En vol, il se redresse verticalement, cockpit vers le haut et moteurs vers le bas, de façon très inhabituelle. Le fuselage blindé, les ailes courtes et les canons pivotants lui donnent un aspect utilitaire et menaçant. Le Slave I de Boba Fett, version modifiée, est le plus célèbre exemplaire de cette famille. Sa silhouette unique suffit à faire hésiter une proie. Des griffes d’amarrage et des projecteurs complètent son équipement de traque et d’abordage."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Canons ioniques, canons laser, missiles et systèmes de traque automatisés.",
        "categorie": "Spatial",
        "citation": "Aucune pitié. Aucun battement de cœur.",
        "histoire": "IG-88 fit construire ou adapter l’IG-2000 pour traquer ses cibles avec la même efficacité que lui. Le vaisseau servit lors de la chasse au Faucon Millenium et à de nombreuses primes dans les territoires de la Bordure Extérieure. Ses systèmes automatisés permettaient au droïde de coordonner armes, capteurs et navigation sans équipage organique. Après la destruction d’IG-88, le sort de l’appareil devint incertain. Il reste associé à l’idée terrifiante d’un chasseur de primes qui ne dort, ne doute et ne pardonne jamais. Les autres chasseurs de primes évitaient de croiser sa route, car IG-88 ne distinguait guère concurrents et cibles. Son vaisseau inspirait donc la même méfiance que le droïde assassin qui le commandait.",
        "nom": "Chasseur Aggressor IG-2000",
        "presentation": "L’IG-2000 est le vaisseau du droïde chasseur de primes IG-88, aussi froid et méthodique que son propriétaire. Sa coque anguleuse, presque insectoïde, associe un cockpit étroit à des moteurs et armes disposés asymétriquement. Des antennes, capteurs et bras mécaniques dépassent du fuselage, renforçant son aspect de machine prédatrice. Les surfaces métalliques sombres portent peu de marques, comme si le vaisseau refusait toute identité. Il semble moins piloté que contrôlé par une intelligence parfaitement inhumaine. Des capteurs optiques multiples scrutent l’espace dans toutes les directions, sans angle mort apparent."
    },
    {
        "affiliation": "République",
        "arme": "Canons laser latéraux, postes de tir pour clones et plateforme de transport pour environ trente soldats.",
        "categorie": "Terrestre",
        "citation": "« Descendez, soldats ! La République vous regarde. »",
        "histoire": "Déployé pendant la Guerre des clones, l'AT-OT servit surtout lors des grandes invasions planétaires, lorsque la République devait sécuriser une tête de pont avant l'arrivée des blindés lourds. Sur Felucia, Kashyyyk et plusieurs mondes de la Bordure, il transporta des clones sous le feu des droïdes, puis repartit chargé de blessés ou de prisonniers. Sa plateforme ouverte facilitait l'embarquement, mais rendait les passagers vulnérables aux tirs plongeants et aux explosifs. Les commandants l'utilisaient donc derrière des écrans de chars et de canonnières. Après l'Ordre 66, beaucoup furent réquisitionnés par l'Empire, puis abandonnés lorsque des transports fermés, mieux protégés, devinrent la norme impériale.",
        "nom": "AT-OT",
        "presentation": "L'AT-OT est un immense transporteur ouvert monté sur huit pattes articulées, conçu pour déposer rapidement des compagnies entières de soldats clones au cœur du combat. Sa longue plateforme blindée, bordée de rambardes et de postes de tir, repose sur une coque basse aux plaques gris clair marquées de rouge républicain. À l'avant, une cabine vitrée protège l'équipage, tandis que les flancs exposent les troupes prêtes à descendre. Malgré sa silhouette massive, il avance avec une étonnante stabilité sur les terrains brisés, les marécages et les ruines."
    },
    {
        "affiliation": "République",
        "arme": "Canons laser jumelés, lance-missiles latéraux et blindage léger de marcheur de reconnaissance.",
        "categorie": "Terrestre",
        "citation": "« Petit, rapide, et il tire avant de tomber. »",
        "histoire": "Conçu comme prototype pendant la Guerre des clones, l'AT-XT devait offrir à la République un marcheur léger capable d'appuyer l'infanterie sans la lenteur des AT-TE. Quelques exemplaires furent testés sur des champs de bataille secondaires, où leur mobilité impressionna les officiers clones. En revanche, leur blindage limité et leur centre de gravité élevé les rendaient fragiles face aux roquettes et aux droïdes araignées. La production resta donc restreinte, au profit de modèles plus robustes et plus simples à entretenir. Son concept influença néanmoins les marcheurs bipèdes ultérieurs, notamment l'AT-ST impérial, qui reprit son idée de cabine haute, de jambes agiles et d'appui rapproché.",
        "nom": "AT-XT",
        "presentation": "L'AT-XT est un marcheur d'assaut expérimental bipède, plus petit et plus nerveux que les grands transports républicains. Son cockpit blindé, presque sphérique, est suspendu entre deux longues jambes inversées terminées par de larges pieds métalliques. Deux canons jumelés dépassent sous la cabine, et des lance-missiles latéraux renforcent sa silhouette trapue. Peint en gris de guerre avec des marques rouges, il semble toujours prêt à bondir. Sa démarche rapide et saccadée lui permet de franchir fossés, décombres et pentes où les chars à répulseurs perdent leur stabilité."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser de défense, capteurs de commandement, communications cryptées et compartiment blindé pour officiers.",
        "categorie": "Terrestre",
        "citation": "« Le commandement avance. Que les rues restent calmes. »",
        "histoire": "L'Empire employa l'AT-IC pour encadrer les occupations, les perquisitions et les batailles urbaines où les communications devaient rester constantes. Depuis sa cabine, un officier pouvait suivre les patrouilles, ordonner des tirs d'appui et recevoir les rapports des stormtroopers déployés dans les rues. Sa présence visible servait aussi d'intimidation : les habitants comprenaient que la garnison locale disposait d'un centre de décision blindé. Il n'était pas fait pour charger seul, mais pour rester derrière les AT-ST et les escouades. Plusieurs furent détruits par la Rébellion grâce à des mines, des câbles ou des embuscades dans des passages étroits où ses pattes devenaient un handicap.",
        "nom": "AT-IC",
        "presentation": "L'AT-IC est un marcheur impérial de commandement et d'intervention, reconnaissable à sa coque anguleuse gris acier et à sa cabine surélevée percée d'étroites meurtrières. Quatre pattes puissantes portent un compartiment blindé où officiers, techniciens et soldats peuvent coordonner une opération sans quitter le front. Des antennes, des capteurs et des projecteurs hérissent son toit, tandis que des plaques supplémentaires protègent les articulations. Il dégage une impression froide et administrative, comme un poste de commandement mobile avançant lentement au milieu des ruines et de la fumée."
    },
    {
        "affiliation": "Empire",
        "arme": "Canons laser de tête, conteneur cargo détachable et blindage lourd de marcheur quadrupède.",
        "categorie": "Terrestre",
        "citation": "« Charge sécurisée. Avancez sans vous arrêter. »",
        "histoire": "L'Empire utilisa l'AT-ACT sur les chantiers militaires et les mondes occupés où il fallait déplacer de lourdes charges sans piste d'atterrissage. Sur Scarif, ces marcheurs transportaient des conteneurs vers la tour de transmission, au milieu d'une base pourtant protégée par un bouclier planétaire. Leur taille les rendait précieux, mais aussi impossibles à dissimuler : les rebelles les repéraient de loin et visaient leurs articulations ou leur cargaison. Pendant la bataille de Scarif, plusieurs furent endommagés par des chasseurs et des tirs au sol. Ils symbolisent parfaitement l'Empire : une logistique immense, lente, coûteuse, mais capable d'écraser un paysage entier sous sa simple présence.",
        "nom": "AT-ACT",
        "presentation": "L'AT-ACT est la version cargo du célèbre AT-AT, un colosse quadrupède au corps allongé et à la tête blindée portée par un cou articulé. Son ventre n'abrite pas seulement des troupes : il transporte un immense conteneur détachable rempli de matériel, de munitions ou de pièces de construction. Sa coque gris clair, ses pattes monumentales et ses canons de menton inspirent la même terreur que son cousin de combat. Lorsqu'il avance, le sol tremble, les câbles grincent et les soldats au sol s'écartent instinctivement de son ombre."
    },
    {
        "affiliation": "Empire",
        "arme": "Canon d'artillerie dorsal de gros calibre, blindage frontal et stabilisateurs de tir.",
        "categorie": "Terrestre",
        "citation": "« Cible verrouillée. Feu d'artillerie. »",
        "histoire": "Déployé par l'Empire pour briser les barricades, les bunkers et les véhicules rebelles, l'AT-DT servait d'artillerie mobile dans les combats urbains. Sur Lothal et d'autres mondes occupés, il pouvait démolir un bâtiment fortifié sans attendre un bombardement orbital. Sa puissance impressionnait les populations, mais sa cadence lente et son équipage réduit le rendaient vulnérable aux commandos. Les rebelles apprirent à le harceler, à aveugler ses capteurs ou à frapper ses jambes pendant qu'il rechargeait. Malgré ces faiblesses, l'AT-DT resta un symbole de la doctrine impériale : répondre à toute résistance par une démonstration de feu disproportionnée. Son grondement annonçait souvent l'assaut avant même le premier tir.",
        "nom": "AT-DT",
        "presentation": "L'AT-DT est un marcheur bipède impérial portant un énorme canon d'artillerie sur son dos blindé. Sa cabine compacte, perchée entre deux jambes robustes, semble presque écrasée par la longue pièce d'artillerie qui dépasse au-dessus d'elle. Des plaques grises protègent les mécanismes de recul, tandis que des stabilisateurs latéraux se déploient avant le tir. À distance, on reconnaît sa silhouette déséquilibrée : un petit corps de marcheur coiffé d'un canon démesuré. Il avance lentement, s'arrête, verrouille sa position, puis fait trembler tout le quartier."
    },
    {
        "affiliation": "République",
        "arme": "Canon principal de char, blasters secondaires, répulseurs de combat et blindage incliné.",
        "categorie": "Terrestre",
        "citation": "« Blindés en avant, infanterie derrière nous. »",
        "histoire": "Pendant la Guerre des clones, le RX-200 accompagna les offensives blindées de la République contre les chars séparatistes et les positions fortifiées. Il excellait dans les plaines, les avenues dévastées et les têtes de pont où sa mobilité à répulseurs compensait son blindage moyen. Les équipages clones appréciaient sa puissance de feu, mais craignaient les mines et les tirs concentrés des droïdes araignées. Sur plusieurs mondes, il servit d'écran mobile pour les AT-TE et les transports de troupes. Après la chute de la République, l'Empire récupéra certains exemplaires, les repeignit, puis les remplaça progressivement par des blindés plus intimidants et plus conformes à sa doctrine.",
        "nom": "Char de la République RX-200",
        "presentation": "Le RX-200 est un char d'assaut républicain à répulseurs, bas, large et couvert de plaques inclinées gris clair. Sa tourelle principale porte un canon puissant, tandis que des armes secondaires couvrent les flancs contre l'infanterie et les droïdes rapides. L'avant effilé fend l'air au-dessus du sol, et les jupes blindées protègent les générateurs de répulsion. Des marques rouges et des numéros d'unité identifient les compagnies clones qui l'utilisent. Il paraît moins élégant qu'un speeder, mais sa masse et son feu concentré rassurent les soldats qui avancent derrière lui."
    },
    {
        "affiliation": "République",
        "arme": "Canon de tourelle, blasters d'appui, répulseurs rapides et blindage léger d'escorte.",
        "categorie": "Terrestre",
        "citation": "« On tient le carrefour, coûte que coûte. »",
        "histoire": "L'A5-RX fut employé lorsque la République avait besoin d'un blindé rapide, moins coûteux et plus facile à déployer que ses grands marcheurs. Il protégeait les colonnes de ravitaillement, patrouillait autour des bases avancées et intervenait contre les embuscades de droïdes. Dans les villes, sa taille réduite lui permettait de tourner dans des rues où un AT-TE restait bloqué. En contrepartie, son blindage supportait mal les tirs lourds et ses répulseurs souffraient sur les terrains instables. Les clones le surnommaient parfois le petit frère des chars d'assaut : pas le plus puissant, mais toujours présent quand il fallait tenir une position quelques minutes de plus.",
        "nom": "Char de la République A5-RX",
        "presentation": "L'A5-RX est un char républicain plus compact que le RX-200, conçu pour escorter les convois et soutenir les clones dans les zones étroites. Sa coque basse à répulseurs, ses flancs inclinés et sa tourelle ramassée lui donnent une allure de bête prête à charger. Le canon principal dépasse nettement à l'avant, encadré par des capteurs et des projecteurs de combat. Peint aux couleurs de la Grande Armée, il porte souvent des éraflures, de la poussière et des marques de victoires ajoutées par son équipage après chaque engagement difficile."
    },
    {
        "affiliation": "République",
        "arme": "Blaster léger parfois monté, radio militaire, répulseurs rapides et faible blindage.",
        "categorie": "Terrestre",
        "citation": "« Accrochez-vous, on coupe par les niveaux inférieurs. »",
        "histoire": "Avant et pendant la Guerre des clones, ces speeders servaient aux officiers, aux messagers et aux unités de sécurité sur Coruscant comme sur les mondes alliés. Ils permettaient de traverser rapidement une base, de rejoindre un poste de commandement ou de poursuivre un suspect dans les rues basses. Les Jedi les utilisaient aussi lors d'enquêtes urgentes, même si beaucoup préféraient des modèles plus discrets. Leur faiblesse restait évidente : presque aucun blindage, une grande vulnérabilité aux tirs et une stabilité réduite à haute vitesse. Pourtant, leur simplicité en fit un véhicule omniprésent, reconnaissable au bruit de ses répulseurs dans les avenues de la capitale.",
        "nom": "Speeder de la République",
        "presentation": "Le speeder de la République est un véhicule léger à répulseurs, ouvert ou semi-caréné selon les versions, destiné aux patrouilles et aux liaisons rapides. Sa coque fuselée, ses deux sièges côte à côte et son pare-brise transparent rappellent les speeders civils de Coruscant, mais des plaques renforcées et des couleurs militaires trahissent son usage officiel. Des phares puissants, une radio de bord et un petit coffre d'équipement complètent l'ensemble. Il glisse à quelques centimètres du sol avec un ronronnement aigu, laissant derrière lui une traînée de poussière ou de pluie vaporisée."
    },
    {
        "affiliation": "République",
        "arme": "Canon blaster frontal, moteur à répulsion très rapide et grande maniabilité en terrain accidenté.",
        "categorie": "Terrestre",
        "citation": "« Éclaireurs en avant, restez bas et rapides. »",
        "histoire": "Les éclaireurs clones utilisaient la motojet pour reconnaître les positions ennemies, porter des messages et harceler les convois séparatistes. Sur Kashyyyk, Endor avant l'heure impériale et de nombreux mondes forestiers, sa maniabilité permettait de passer entre les troncs là où les chars restaient bloqués. Elle était rapide mais dangereuse : une racine, un tir chanceux ou une erreur de pilotage pouvaient projeter le clone à terre. Les unités de reconnaissance s'entraînaient donc longuement à tirer en mouvement et à communiquer sans ralentir. Son héritage se retrouve dans la motojet 74-Z impériale, devenue l'image même de la poursuite forestière à très grande vitesse.",
        "nom": "Motojet de la République",
        "presentation": "La motojet de la République est une machine fine et allongée, presque une flèche métallique sur laquelle le pilote s'allonge pour réduire la résistance de l'air. Son nez pointu, ses ailettes latérales et son moteur arrière puissant lui donnent une silhouette agressive, accentuée par les couleurs blanches et rouges des clones éclaireurs. Le guidon bas, les repose-pieds et le petit écran de visée placent le soldat au plus près de la machine. À pleine vitesse, elle frôle le sol, soulève un sillage de poussière et disparaît entre les arbres ou les ruines."
    },
    {
        "affiliation": "République",
        "arme": "Blindage urbain, blasters de défense, capteurs de foule et compartiment sécurisé pour gardes ou prisonniers.",
        "categorie": "Terrestre",
        "citation": "« Dégagez la voie, convoi du Sénat en approche. »",
        "histoire": "La Garde de Coruscant utilisait ces véhicules pour escorter des sénateurs, protéger des témoins, transporter des prisonniers et intervenir lors d'attentats ou d'émeutes dans la capitale. Pendant la Guerre des clones, leur présence devint familière autour du Sénat, des spatioports et des quartiers diplomatiques. Ils participaient aussi aux arrestations de séparatistes infiltrés et aux opérations de sécurité lors des discours du Chancelier. Leur blindage suffisait contre les armes légères, mais pas contre un véritable assaut militaire. Après la proclamation de l'Empire, beaucoup furent intégrés aux forces de sécurité impériales, annonçant le passage d'une garde républicaine à une police d'occupation. Leur silhouette devint familière aux habitants des quartiers officiels.",
        "nom": "Véhicule de la Garde de Coruscant",
        "presentation": "Le véhicule de la Garde de Coruscant est un transport blindé urbain aux lignes sévères, peint en gris sombre avec des accents rouges rappelant les soldats de choc du Sénat. Sa cabine fermée, ses vitres teintées et ses portes latérales renforcées protègent les gardes pendant les transferts sensibles. Des projecteurs, des sirènes discrètes et des capteurs de foule équipent le toit. Il avance au milieu du trafic avec une autorité tranquille, sans la brutalité d'un char de bataille, mais avec assez de masse pour écarter les speeders civils et imposer le respect."
    },
    {
        "affiliation": "République",
        "arme": "Canon léger de tourelle, blasters, lanceurs de gaz, haut-parleurs et blindage urbain.",
        "categorie": "Terrestre",
        "citation": "« Dispersez-vous. Cette zone est sous protection de la Garde. »",
        "histoire": "Conçu pour les crises urbaines, le char de la Garde intervenait lors des manifestations violentes, des attaques terroristes et des tentatives d'assassinat contre des dirigeants. Il pouvait former un barrage mobile devant le Sénat ou escorter un convoi dans les niveaux dangereux de Coruscant. Pendant la Guerre des clones, la menace séparatiste justifia son déploiement plus fréquent, parfois au détriment des libertés civiles. Les habitants le percevaient comme un signe que la capitale n'était plus totalement sûre. Après l'Ordre 66, ces chars participèrent à la sécurisation du nouveau régime, puis furent remplacés par des véhicules impériaux encore plus intimidants. Il restait pourtant un outil de crise, pas de guerre ouverte.",
        "nom": "Char de la Garde",
        "presentation": "Le char de la Garde est un blindé compact destiné aux rues de Coruscant et aux zones sensibles de la capitale. Sa coque basse à répulseurs, sa tourelle courte et ses plaques latérales renforcées lui permettent de bloquer une avenue ou de protéger un bâtiment officiel. Les couleurs sombres et rouges de la Garde contrastent avec les lumières de la ville. Des haut-parleurs, des projecteurs et des lanceurs de gaz lacrymogène montrent qu'il sert autant au maintien de l'ordre qu'au combat. Il semble massif sans être énorme, taillé pour impressionner une foule."
    },
    {
        "affiliation": "République",
        "arme": "Blasters légers, capteurs de poursuite, gyrophares, radio policière et répulseurs rapides.",
        "categorie": "Terrestre",
        "citation": "« Police de Coruscant, coupez vos moteurs ! »",
        "histoire": "La police de Coruscant employait ces speeders pour surveiller les artères aériennes, répondre aux accidents, traquer les contrebandiers et sécuriser les quartiers sensibles. Pendant la Guerre des clones, ils collaborèrent souvent avec la Garde et les Jedi lors d'enquêtes touchant au Sénat ou aux réseaux séparatistes. Les poursuites dans les niveaux inférieurs étaient célèbres : trafic imprévisible, enseignes lumineuses, tunnels étroits et criminels prêts à tirer. Le speeder devait être rapide sans devenir incontrôlable. Après la naissance de l'Empire, la police conserva des modèles semblables, mais ses missions glissèrent de la protection des citoyens vers la surveillance politique et la répression.",
        "nom": "Speeder de la police de Coruscant",
        "presentation": "Le speeder de la police de Coruscant est un véhicule de patrouille rapide, caréné, aux couleurs officielles et aux gyrophares lumineux visibles dans la circulation dense. Son cockpit fermé protège deux agents, tandis que des capteurs avant scannent les plaques, les armes et les comportements suspects. La coque aérodynamique, les ailettes stabilisatrices et les répulseurs puissants lui permettent de plonger entre les tours ou de poursuivre un fuyard dans les couloirs aériens. Malgré son aspect presque civil, ses renforts et ses armes discrètes rappellent qu'il patrouille dans une capitale en guerre."
    },
    {
        "affiliation": "Résistance",
        "arme": "Blaster monté, blindage improvisé, grande capacité de transport et faible signature électronique.",
        "categorie": "Terrestre",
        "citation": "« On charge, on part, et on ne laisse personne derrière. »",
        "histoire": "La Résistance, pauvre en vaisseaux et en blindés, dépendait de véhicules terrestres discrets pour ravitailler ses avant-postes et évacuer ses combattants. Sur des mondes comme D'Qar, Ajan Kloss ou des planètes occupées par le Premier Ordre, ces transports reliaient les pistes d'atterrissage aux campements camouflés. Les mécaniciens les réparaient avec des pièces de speeders civils, de chars impériaux abandonnés et de droïdes hors service. Ils n'étaient pas faits pour affronter un AT-M6, mais pour disparaître avant son arrivée. Leur valeur tenait à leur fiabilité relative et à la connaissance du terrain par leurs conducteurs, souvent des volontaires locaux. Chaque trajet réussi renforçait le moral des combattants cachés.",
        "nom": "Véhicule de la Résistance",
        "presentation": "Le véhicule de la Résistance est un transport tout-terrain bricolé à partir de pièces récupérées, avec une coque basse, des roues ou des répulseurs selon les missions, et des plaques de blindage rapportées. Sa peinture usée, ses câbles apparents et ses rangements extérieurs montrent une armée qui manque de matériel mais pas d'ingéniosité. Une cabine ouverte permet au conducteur de voir le terrain, tandis qu'un poste de tir arrière protège les passagers. Il transporte soldats, blessés, munitions ou droïdes entre les bases cachées, souvent de nuit et loin des routes surveillées."
    },
    {
        "affiliation": "Résistance",
        "arme": "Canon principal récupéré, blasters secondaires, blindage improvisé et camouflage de terrain.",
        "categorie": "Terrestre",
        "citation": "« Il ne tiendra pas longtemps, mais il tiendra. »",
        "histoire": "La Résistance ne possédait pas de véritable force blindée comparable à celle du Premier Ordre. Ses chars servaient donc à défendre des bases, couvrir des évacuations et tendre des embuscades dans des défilés ou des forêts. Un équipage expérimenté pouvait endommager un transport ennemi, détruire un speeder ou forcer un marcheur à ralentir assez longtemps pour que les X-wing interviennent. En terrain ouvert, en revanche, il devenait une cible facile. Chaque char perdu représentait des semaines de récupération et de réparation. Malgré cela, leur présence rassurait les fantassins : même bricolé, un canon ami derrière soi change le moral d'une ligne de défense.",
        "nom": "Char de la Résistance",
        "presentation": "Le char de la Résistance est un blindé léger assemblé pour tenir tête, quelques minutes cruciales, aux marcheurs du Premier Ordre. Sa coque trapue, sa tourelle modeste et ses plaques de métal recyclé portent les traces de nombreuses réparations. Des filets de camouflage, des caisses de munitions et des outils sont fixés sur les flancs. Le canon principal semble disproportionné par rapport au châssis, comme si les mécaniciens avaient monté la plus grosse arme disponible. Il avance lentement, bruyamment, mais avec la détermination d'une armée qui refuse de reculer sans combattre."
    },
    {
        "affiliation": "Résistance",
        "arme": "Blaster frontal, répulseurs rapides, radio de campagne et très faible blindage.",
        "categorie": "Terrestre",
        "citation": "« Je passe devant. Si ça tire, suivez ma poussière. »",
        "histoire": "Les éclaireurs de la Résistance utilisaient ces speeders pour reconnaître les patrouilles du Premier Ordre, guider les convois et porter des messages lorsque les communications risquaient d'être interceptées. Sur les mondes forestiers ou désertiques, leur vitesse compensait l'absence de blindage. Un pilote doué pouvait semer des stormtroopers, traverser un camp ennemi et revenir avec des informations vitales. En revanche, un seul tir bien placé suffisait à détruire la machine. Les mécaniciens amélioraient donc les moteurs, renforçaient les commandes et ajoutaient des leurres thermiques. Ces speeders incarnent l'esprit de la Résistance : peu de moyens, beaucoup de courage, et une confiance totale dans l'habileté humaine.",
        "nom": "Speeder de la Résistance",
        "presentation": "Le speeder de la Résistance est une machine légère, rapide et souvent modifiée par son pilote. Sa coque étroite, son siège unique ou double, ses répulseurs surdimensionnés et ses couleurs ternes lui permettent de filer entre les arbres, les rochers et les ruines. Des sacoches, une antenne radio et un blaster monté à l'avant complètent l'équipement. Certains portent des marques peintes à la main, des noms de camarades tombés ou des symboles de l'Alliance rebelle. Il ressemble davantage à un véhicule de contrebandier qu'à un engin militaire, ce qui aide à passer inaperçu."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Blindage de transport, blasters de défense, capteurs de surveillance et compartiment pour stormtroopers.",
        "categorie": "Terrestre",
        "citation": "« Déploiement immédiat. Sécurisez le secteur. »",
        "histoire": "Le Premier Ordre utilisa ces véhicules lors des occupations, des rafles et des opérations de recrutement forcé sur les mondes périphériques. Ils servaient à transporter les troupes depuis les navettes jusqu'aux objectifs, tout en offrant un poste de commandement local et une protection contre les armes légères. Leur présence annonçait souvent des arrestations, des interrogatoires ou la destruction d'un camp de résistants. Les populations apprirent à craindre leur bruit de répulseurs ou de chenilles, selon les modèles. Pendant les batailles contre la Résistance, ils couvraient l'avancée des marcheurs et évacuaient les officiers. Leur efficacité reposait moins sur la puissance que sur la discipline et la peur qu'ils inspiraient.",
        "nom": "Véhicule du Premier Ordre",
        "presentation": "Le véhicule du Premier Ordre est un transport blindé sombre, anguleux et impeccablement entretenu, conçu pour projeter l'autorité du régime dès son arrivée. Sa coque noire ou gris foncé, ses vitres étroites et ses portes arrière massives protègent les stormtroopers pendant les déploiements. Des projecteurs, des antennes et des capteurs de surveillance équipent le toit. Contrairement aux engins bricolés de la Résistance, tout semble standardisé, propre et interchangeable. Il avance en formation, s'arrête au centre d'un village ou d'une rue, puis déverse des soldats blancs qui sécurisent immédiatement le périmètre."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Canon principal lourd, lanceurs d'appui, blindage épais et capteurs de visée avancés.",
        "categorie": "Terrestre",
        "citation": "« Avancez. Rien ne doit rester debout devant nous. »",
        "histoire": "Inspiré des blindés impériaux mais modernisé, le char du Premier Ordre participait aux offensives contre les bases de la Résistance et les villes rebelles. Il ouvrait des brèches dans les murs, détruisait les véhicules légers et protégeait les stormtroopers pendant leur progression. Sa puissance de feu compensait sa taille, qui le rendait visible aux chasseurs et aux équipes antichars. Les résistants cherchaient à le piéger dans des rues étroites, à viser ses capteurs ou à saturer son blindage avec des explosifs. Malgré ces tactiques, il restait redoutable en terrain ouvert. Chaque apparition rappelait que le Premier Ordre disposait de ressources industrielles très supérieures à celles de ses ennemis.",
        "nom": "Char du Premier Ordre",
        "presentation": "Le char du Premier Ordre est un blindé d'assaut massif, à la coque sombre et aux angles agressifs, pensé pour écraser les défenses avant l'arrivée de l'infanterie. Sa tourelle porte un canon puissant, encadré par des lanceurs et des capteurs de visée. Les flancs épais, les jupes blindées et les répulseurs renforcés lui donnent une présence presque animale, comme une bête mécanique prête à charger. Des marques blanches ou rouges identifient les unités, mais l'ensemble reste froid, propre et intimidant, à l'image du régime qui l'a construit."
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Canon blaster frontal, capteurs thermiques, répulseurs rapides et blindage léger.",
        "categorie": "Terrestre",
        "citation": "« Patrouille en mouvement. Aucun fuyard ne passera. »",
        "histoire": "Le Premier Ordre déployait ces speeders pour surveiller les villages occupés, escorter les convois et poursuivre les éclaireurs de la Résistance. Sur Jakku, Takodana et d'autres mondes contestés, ils permettaient de réagir vite à une alerte ou à une fuite. Leur vitesse était un atout, mais leur pilote restait exposé aux tirs et aux pièges. Les résistants utilisaient des câbles, des mines et des embuscades pour les neutraliser. Malgré cela, les patrouilles en speeder faisaient partie du quotidien de l'occupation : un bruit aigu au loin suffisait à faire rentrer les habitants chez eux et à interrompre les conversations. Les officiers exigeaient des patrouilles constantes, jour et nuit.",
        "nom": "Speeder du Premier Ordre",
        "presentation": "Le speeder du Premier Ordre est une machine de patrouille rapide, sombre et profilée, pilotée par des stormtroopers en armure blanche. Sa coque étroite, son nez effilé et ses répulseurs puissants lui permettent de poursuivre les fuyards dans les déserts, les forêts et les rues détruites. Un canon blaster est intégré à l'avant, tandis que des capteurs thermiques aident à traquer les résistants cachés. Contrairement aux speeders improvisés de la Résistance, il est produit en série, entretenu avec rigueur et toujours prêt à partir en patrouille dès l'aube."
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Canon pivotant, blasters latéraux, blindage renforcé et compartiment de transport pour le clan.",
        "categorie": "Terrestre",
        "citation": "« Le clan avance ensemble, ou il ne recule pas. »",
        "histoire": "Les Mandaloriens, dispersés après les purges impériales, avaient besoin de véhicules capables de protéger un clan entier pendant ses déplacements. Ces transports servaient à évacuer des campements, escorter des convois, attaquer des bases ennemies ou rejoindre un vaisseau caché. Chaque clan les adaptait : blindage supplémentaire, canon plus gros, compartiment médical ou lance-flammes de défense. Leur valeur dépassait la mécanique, car ils transportaient aussi les traditions, les armes héritées et parfois la forge du clan. En combat, un véhicule mandalorien ne reculait que pour sauver les siens. Sa présence annonçait des guerriers disciplinés, difficiles à intimider et prêts à défendre chaque mètre.",
        "nom": "Véhicule mandalorien",
        "presentation": "Le véhicule mandalorien est un transport de combat robuste, souvent modifié selon le clan qui l'utilise, avec une coque épaisse, des plaques de beskar ou d'acier renforcé et des armes montées sur pivot. Sa silhouette trapue, ses roues larges ou ses répulseurs puissants et ses rangements extérieurs montrent un engin fait pour durer loin des ateliers. Les couleurs du clan, les symboles peints et les trophées fixés sur les flancs racontent l'histoire de son équipage. Il transporte guerriers, enfants, munitions et parfois un atelier mobile complet."
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Canon principal, lance-missiles, blasters d'appui et blindage renforcé au beskar ou à l'acier.",
        "categorie": "Terrestre",
        "citation": "« Pour Mandalore, feu ! »",
        "histoire": "Les chars mandaloriens apparurent lors des guerres de clans, des défenses de Mandalore et des opérations menées par des groupes de mercenaires ou de résistants. Ils servaient à briser des barricades, protéger des retraites et affronter des marcheurs impériaux avec des tactiques d'embuscade. Leur équipage, souvent lié par le sang ou par le serment, connaissait chaque faiblesse de la machine. En terrain ouvert, ils évitaient les duels prolongés contre les forces supérieures. En ville ou dans les canyons, en revanche, leur puissance et leur mobilité devenaient redoutables. Après la chute de l'Empire, certains chars participèrent à la reconquête de Mandalore, symbole d'un peuple qui refusait de disparaître.",
        "nom": "Char mandalorien",
        "presentation": "Le char mandalorien est un blindé d'assaut compact, couvert de plaques inclinées et parfois de beskar récupéré, conçu pour frapper fort malgré des ressources limitées. Sa tourelle porte un canon puissant, tandis que des lance-missiles et des blasters couvrent les angles morts. Les couleurs du clan, les marques de bataille et les réparations visibles donnent à chaque exemplaire une identité unique. Il est moins propre qu'un char du Premier Ordre, mais plus personnel : on sent qu'un équipage précis l'entretient, le connaît et compte sur lui pour rentrer vivant."
    },
    {
        "affiliation": "République",
        "arme": "Non armé ; répulseurs silencieux et coque renforcée contre les récifs.",
        "categorie": "Maritime",
        "citation": "« Naboo sait naviguer en beauté, même en temps de guerre. »",
        "histoire": "Ces bateaux servaient aux déplacements officiels de la reine et des dignitaires entre Theed et le Pays des Lacs, loin des routes surveillées. Pendant l'invasion de la Fédération du Commerce, plusieurs furent réquisitionnés pour évacuer des réfugiés par les rivières, échappant aux patrouilles de droïdes. Après la libération, ils redevinrent le symbole du raffinement naboo, utilisés lors des fêtes du lac et des visites diplomatiques. Sous l'Empire, leur usage fut restreint, mais les familles du Pays des Lacs continuèrent à les entretenir en secret, perpétuant un art de vivre que la guerre n'avait pas effacé. Aujourd'hui encore, croiser un de ces bateaux sur les lacs de Naboo reste un spectacle que les visiteurs photographient, tant il incarne l'élégance tranquille de la planète et de ses habitants.",
        "nom": "Bateau de la planète Naboo",
        "presentation": "Élégant navire de plaisance et de patrouille des lacs de Naboo, à la coque fuselée chromée et aux lignes douces inspirées des formes organiques de Theed. Sa cabine vitrée en dôme offre une vue panoramique sur les eaux turquoise, tandis que ses deux flotteurs latéraux stabilisent la navigation entre les cascades. Peint aux couleurs royales, jaune sable et vert profond, il arbore souvent l'emblème de la maison royale. Silencieux et gracieux, il glisse sur l'eau presque sans sillage, porté par des répulseurs discrets."
    },
    {
        "affiliation": "République",
        "arme": "Non armé ; coque anti-tempête et turbines immergées.",
        "categorie": "Maritime",
        "citation": "« Sur Kamino, même la mer obéit au protocole. »",
        "histoire": "Ces bateaux reliaient les plateformes de Tipoca City aux installations de clonage dispersées sur l'océan, transportant techniciens, échantillons génétiques et provisions. Pendant la Guerre des Clones, ils assurèrent la logistique discrète de l'armée républicaine, loin des regards séparatistes. Les tempêtes en firent chavirer plus d'un, et les Kaminoans durent renforcer leurs coques après plusieurs naufrages. À la chute de la République, l'Empire reprit les installations et les bateaux passèrent sous contrôle impérial, avant d'être abandonnés lorsque le programme de clonage fut déplacé ailleurs. Les rares exemplaires survivants sont aujourd'hui recherchés par les collectionneurs, car ils témoignent d'une époque où Kamino fournissait à la galaxie entière son armée de clones.",
        "nom": "Bateau de la planète Kamino",
        "presentation": "Embarcation utilitaire des cités sur pilotis de Kamino, conçue pour affronter les tempêtes permanentes de l'océan planétaire. Sa coque blanche et lisse, en forme de goutte allongée, épouse les vagues géantes sans chavirer. Un cockpit fermé et pressurisé protège l'équipage de la pluie battante, tandis que des stabilisateurs gyroscopiques maintiennent l'assiette. Sans mât ni voile, il avance grâce à des turbines immergées silencieuses. Son allure épurée, presque clinique, reflète la culture kaminoane, obsédée par la perfection et le contrôle. Il peut transporter une vingtaine de passagers."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Turbolasers lourds, canons ioniques, boucliers redondants et hangars de chasseurs.",
        "categorie": "Maritime",
        "citation": "« C'est un piège ! »",
        "histoire": "Construits dans les chantiers orbitaux et maritimes de Mon Cala, ces navires furent convertis en croiseurs de bataille lorsque l'Empire occupa la planète. L'amiral Ackbar en fit l'épine dorsale de la flotte rebelle, et le Home One mena l'assaut contre la seconde Étoile de la Mort à Endor. Leur coque capable de naviguer sous l'eau comme dans le vide en faisait des refuges idéaux pour la Rébellion. Après la guerre, ils formèrent le cœur de la flotte de la Nouvelle République, symboles de la liberté retrouvée des Mon Calamari. Leur silhouette bulbeuse, reconnaissable entre toutes, devint pour les pilotes rebelles le signe rassurant que la flotte de la liberté veillait sur eux, même dans les pires batailles.",
        "nom": "Navire de guerre mon calamari",
        "presentation": "Imposant bâtiment de guerre des Mon Calamari, à la coque bulbeuse et organique couverte de dômes et de protubérances coralliennes. Ses flancs arrondis, peints en gris bleuté, abritent des batteries de turbolasers dissimulées sous des trappes lisses. Conçu d'abord comme navire de croisière ou de recherche, chaque exemplaire est unique, sculpté selon l'inspiration de son constructeur. Ses hangars ventraux peuvent accueillir des chasseurs, et ses boucliers redondants en font une forteresse flottante aussi bien sur mer que dans l'espace. Son équipage compte habituellement six marins expérimentés."
    },
    {
        "affiliation": "Empire",
        "arme": "Tourelle de blasters lourds, lance-torpilles et communications orbitales.",
        "categorie": "Maritime",
        "citation": "« Au nom de l'Empire, coupez vos moteurs. »",
        "histoire": "L'Empire déploya ces patrouilleurs sur les mondes maritimes stratégiques comme Scarif, Mon Cala et Kamino, pour verrouiller les accès aux installations secrètes. Ils arraisonnaient les bateaux de pêche, fouillaient les cales et escortaient les convois de matériel. La Rébellion apprit à les éviter ou à les saboter, car un seul patrouilleur pouvait appeler un destroyer en orbite en quelques secondes. Après Endor, beaucoup furent capturés par la Nouvelle République ou vendus à des pirates, qui repeignirent leurs coques pour effacer le symbole impérial. Certains patrouilleurs, repeints aux couleurs rebelles, servirent ensuite à protéger les convois de réfugiés, retournant contre l'Empire les armes qu'il avait forgées pour opprimer les mondes océaniques.",
        "nom": "Bateau de l'Empire",
        "presentation": "Patrouilleur maritime impérial à la coque anguleuse gris acier, héritée des lignes des destroyers stellaires. Son étrave en pointe fend les vagues des mondes océaniques occupés, tandis qu'une tourelle de blasters lourds surveille l'horizon depuis le pont supérieur. Des projecteurs et des antennes de communication hérissent sa superstructure, et l'emblème impérial est peint en noir sur ses flancs. Rapide et intimidant, il est conçu pour contrôler les côtes, inspecter les cargos et traquer les contrebandiers qui tentent d'échapper au blocus orbital."
    },
    {
        "affiliation": "Résistance",
        "arme": "Non armé ; coque renforcée de plaques d'épave et moteur de répulseur.",
        "categorie": "Maritime",
        "citation": "« On a quitté leurs rangs, pas la mer. »",
        "histoire": "Après avoir déserté le Premier Ordre, Jannah et sa compagnie s'installèrent sur Kef Bir et construisirent ces bateaux pour survivre entre les îlots. Ils servaient à pêcher, à récupérer des pièces dans les épaves et à surveiller les approches de la lune. Lorsque Rey vint chercher le localisateur Sith dans les ruines de l'Étoile de la Mort, ces embarcations permirent de traverser la mer déchaînée. Après la bataille d'Exegol, les déserteurs gardèrent leurs bateaux comme symbole de leur liberté retrouvée, loin des uniformes et des ordres. Leurs coques rapiécées racontent mieux que des discours le parcours de ces anciens stormtroopers, qui avaient choisi la liberté plutôt que d'obéir à des ordres criminels.",
        "nom": "Bateau de la Résistance de Kef Bir",
        "presentation": "Embarcation robuste des compagnies de déserteurs installées sur Kef Bir, lune océanique couverte d'épaves. Sa coque, assemblée à partir de plaques récupérées sur les débris de la seconde Étoile de la Mort, est peinte en vert délavé et rouille. Un mât court porte une voile de fortune, secondée par un moteur de répulseur bricolé. Large et stable, elle affronte les vagues énormes qui battent les ruines impériales. Son pont dégagé permet de transporter vivres, blessés et matériel entre les camps de la côte."
    },
    {
        "affiliation": "République",
        "arme": "Non armé ; bras manipulateurs, sonar et projecteurs abyssaux.",
        "categorie": "Maritime",
        "citation": "« Il y a toujours un plus gros poisson. »",
        "histoire": "Les scientifiques naboo utilisaient ces sous-marins pour cartographier le noyau liquide de la planète et étudier les créatures des abysses, comme l'opee et le colo. Pendant l'invasion de la Fédération du Commerce, un modèle gungan similaire permit à Qui-Gon Jinn et Obi-Wan Kenobi de traverser le noyau pour rejoindre Theed. Les versions naboo, plus confortables, servaient aussi aux inspections des cités sous-marines et des conduites d'énergie. Après la guerre, ils furent employés pour surveiller la pollution des lacs et protéger les écosystèmes fragiles de la planète. Les pilotes de ces submersibles, surnommés les plongeurs du noyau, jouissaient d'un grand prestige à Theed, car peu de Naboo osaient descendre aussi profondément sous la surface de leur monde.",
        "nom": "Sous-marin de la planète Naboo",
        "presentation": "Petit submersible d'exploration des profondeurs de Naboo, à la coque sphérique renforcée et au grand hublot frontal en transparacier. Deux bras manipulateurs articulés permettent de prélever des échantillons dans les abysses, tandis que des projecteurs puissants percent l'obscurité des fosses. Sa propulsion par turbines silencieuses le rend presque indétectable pour la faune géante des profondeurs. Peint en jaune vif pour être repéré en cas d'avarie, il accueille deux passagers dans une cabine exiguë remplie d'instruments de navigation et de sonar."
    },
    {
        "affiliation": "République",
        "arme": "Non armé ; pinces de maintenance et soudeurs plasma.",
        "categorie": "Maritime",
        "citation": "« La perfection se vérifie aussi sous la surface. »",
        "histoire": "Ces sous-marins entretenaient les fondations de Tipoca City, rongées par les tempêtes et les courants de l'océan kaminoan. Pendant la Guerre des Clones, ils inspectaient aussi les conduites secrètes reliant les laboratoires de clonage, à l'abri des espions séparatistes. Après l'Ordre 66, l'Empire les utilisa pour démanteler discrètement certaines installations et effacer les traces du programme. Plusieurs furent abandonnés au fond de l'océan lorsque les Kaminoans furent chassés de leur propre cité, devenant des épaves silencieuses sous les vagues. On raconte que les courants portent encore parfois des signaux de détresse automatiques émis par ces sous-marins perdus, que les pêcheurs kaminoans évitent soigneusement d'approcher la nuit.",
        "nom": "Sous-marin de Tipoca",
        "presentation": "Submersible de service des installations de clonage de Tipoca City, long tube blanc aux extrémités arrondies, sans aucun hublot visible. Guidé uniquement par sonar et par les instruments de bord, il plonge sous les plateformes pour inspecter les piliers géants qui soutiennent la cité. Des pinces de maintenance et des soudeurs plasma sont montés sur sa coque lisse. Son intérieur, d'une blancheur clinique, ne laisse aucune place au confort : tout y est fonctionnel, comme l'exige la culture kaminoane de la perfection."
    },
    {
        "affiliation": "République",
        "arme": "Arbalètes wookiees de l'équipage ; coques en bois de wroshyr très résistant.",
        "categorie": "Maritime",
        "citation": "« La forêt et la mer ne font qu'une sur Kashyyyk. »",
        "histoire": "Les Wookiees naviguaient sur ces catamarans depuis des millénaires, reliant les cités arboricoles par les fleuves et les mers de leur monde. Pendant la Guerre des Clones, ils transportèrent des guerriers wookiees vers les plages de Kachirho pour défendre la planète contre les Séparatistes. Sous l'occupation impériale, ces bateaux devinrent des voies d'évasion pour les esclaves en fuite, cachés dans les mangroves inaccessibles aux patrouilles. Après la libération, ils reprirent leur rôle pacifique de pêche et de commerce entre les villages côtiers. Les plus anciens catamarans, transmis de génération en génération, portent sur leurs coques les marques des batailles et des tempêtes traversées par les familles wookiees depuis des siècles.",
        "nom": "Bateau de la planète Kashyyyk",
        "presentation": "Grand catamaran wookiee aux coques jumelles taillées dans le bois de wroshyr, reliées par un pont de lianes tressées. Une voile immense, tissée de fibres végétales, capte les vents des mers intérieures de Kashyyyk, tandis que des pagaies géantes permettent de manœuvrer dans les mangroves. Des huttes de branchages abritent l'équipage sur le pont, et des filets de pêche pendent le long des coques. Malgré sa taille, il glisse silencieusement entre les arbres géants, presque invisible depuis le ciel. Des filets de camouflage le dissimulent aux patrouilles aériennes."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canon de pont, blasters de défense et skiffs d'escorte.",
        "categorie": "Maritime",
        "citation": "« Jabba navigue sur le sable comme sur une mer. »",
        "histoire": "La barge à voiles Khetanna servait de yacht privé à Jabba le Hutt pour ses excursions dans la mer de dunes, notamment vers le puits de Carkoon où il nourrissait le sarlacc de ses prisonniers. C'est là que Luke Skywalker, condamné à être jeté dans le puits, retourna la situation et détruisit la barge dans une explosion spectaculaire. D'autres barges similaires continuèrent à transporter marchandises et esclaves entre Mos Eisley et les palais des Hutts, symboles d'un pouvoir criminel qui régnait sur Tatooine depuis des siècles. Les Jawas récupérèrent les débris de la Khetanna dans le désert, revendant pièces et ornements aux collectionneurs de Mos Eisley, qui s'arrachèrent ces souvenirs de la chute de Jabba.",
        "nom": "Bateau de la planète Tatooine",
        "presentation": "Barge de transport des mers de sable de Tatooine, en réalité un véhicule à répulseurs qui glisse au-dessus des dunes comme un navire sur l'eau. Sa coque large et plate, peinte aux couleurs des Hutts, porte un pont surélevé avec des cabines, des voiles décoratives et des canons de défense. Des skiffs d'escorte l'accompagnent dans le désert, et son ombre immense effraie les Tuskens. Lent et majestueux, il incarne la puissance de Jabba, qui y donnait ses fêtes les plus décadentes."
    },
    {
        "affiliation": "République",
        "arme": "Non armé ; bouclier déflecteur discret et répulseurs silencieux.",
        "categorie": "Maritime",
        "citation": "« Sur Coruscant, même l'eau est un privilège. »",
        "histoire": "Sur Coruscant, l'eau libre était un privilège réservé aux plus fortunés, et ces bateaux servaient aux réceptions diplomatiques loin des oreilles indiscrètes du Sénat. Palpatine lui-même y aurait tenu des conversations secrètes, à l'abri des micros. Pendant la Guerre des Clones, certains furent réquisitionnés comme postes de commandement flottants lors des alertes. Sous l'Empire, ils devinrent le symbole de la décadence des élites impériales, tandis que les niveaux inférieurs de la planète manquaient d'eau potable. Après la chute de l'Empire, la Nouvelle République ouvrit certains de ces bassins privés au public, offrant enfin aux habitants des niveaux inférieurs un accès à l'eau et à la lumière.",
        "nom": "Bateau de la planète Coruscant",
        "presentation": "Navire de plaisance des rares réservoirs et lacs artificiels de Coruscant, la planète-cité. Sa coque élancée, aux finitions dorées, contraste avec les tours de duracier qui l'entourent. Un pont promenade vitré permet aux sénateurs et aux riches marchands de dîner en regardant les reflets des néons sur l'eau. Propulsé par des répulseurs silencieux, il ne produit aucune vague, pour ne pas déranger les autres embarcations des bassins privés. C'est un luxe rare sur un monde où la nature a presque entièrement disparu."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Aucune, Alderaan étant un monde pacifique sans armes.",
        "categorie": "Maritime",
        "citation": "« Alderaan naviguait en paix, sans jamais porter d'armes. »",
        "histoire": "Ces voiliers faisaient partie du patrimoine d'Alderaan, utilisés pour les fêtes sur les lacs et les retraites des familles royales, dont celle de la princesse Leia. Quelques exemplaires se trouvaient hors de la planète lorsque l'Étoile de la Mort la détruisit, devenant des reliques précieuses pour les survivants alderaniens. La Rébellion en conserva certains comme symboles de ce qui avait été perdu. Après la guerre, des artisans exilés reconstruisirent des voiliers identiques sur d'autres mondes, pour transmettre la mémoire d'Alderaan aux nouvelles générations. Chaque année, les survivants d'Alderaan se réunissent sur les lacs d'autres mondes pour faire naviguer ces voiliers en mémoire de leur planète disparue, dans un silence recueilli.",
        "nom": "Bateau de la planète Alderaan",
        "presentation": "Voilier de plaisance d'Alderaan, aux lignes pures et à la coque blanche ornée de motifs argentés inspirés des montagnes enneigées. Ses voiles hautes, tissées d'un tissu léger qui capte le moindre souffle, le font glisser sur les lacs alpins de la planète. Un petit salon en bois clair abrite les passagers, et aucun moteur ne vient troubler le silence : Alderaan, monde pacifique, avait banni les armes et privilégié l'harmonie avec la nature. Chaque bateau était une œuvre d'art autant qu'un moyen de transport."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Non armé ; voiles solaires et moteur électrique silencieux.",
        "categorie": "Maritime",
        "citation": "« La démocratie se construit aussi au fil de l'eau. »",
        "histoire": "Lorsque Chandrila devint la première capitale de la Nouvelle République, ces bateaux transportèrent délégations et journalistes entre les îles du gouvernement. Mon Mothma les appréciait pour réfléchir loin de l'agitation du Sénat, face à l'horizon marin. Ils servirent aussi aux cérémonies officielles, comme la célébration de la victoire d'Endor retransmise depuis la baie de Hanna City. Après le transfert de la capitale vers Hosnian Prime, ils restèrent le symbole d'une République naissante, fragile mais pleine d'espoir. Les archives de Hanna City conservent les plans de ces bateaux, considérés comme un modèle de transport propre et démocratique que d'autres mondes de la Nouvelle République ont copié.",
        "nom": "Bateau de la planète Chandrila",
        "presentation": "Bateau de transport et de plaisance des mers calmes de Chandrila, planète natale de Mon Mothma. Sa coque arrondie, peinte en blanc et bleu pâle, rappelle les dômes de la capitale Hanna City. De larges baies vitrées éclairent un salon confortable où les sénateurs de la Nouvelle République tenaient leurs réunions informelles. Propulsé par des voiles solaires et un moteur électrique silencieux, il respecte les strictes lois environnementales chandrilanes. Son allure sereine reflète la culture de dialogue et de démocratie de ce monde."
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Boucliers déflecteurs et communications sénatoriales ; non armé.",
        "categorie": "Maritime",
        "citation": "« Hosnian Prime brillait comme un phare de la République. »",
        "histoire": "Ces navires servaient aux parades officielles et aux réceptions diplomatiques de la Nouvelle République, lorsque Hosnian Prime accueillait le Sénat galactique. Ils symbolisaient la paix durable que beaucoup croyaient acquise après la chute de l'Empire. Lorsque la base Starkiller du Premier Ordre détruisit le système Hosnian, les bateaux présents dans la baie furent vaporisés avec la capitale. Quelques exemplaires en mission sur d'autres mondes survécurent et devinrent des mémoriaux flottants pour les milliards de victimes de cette journée. Les musées de la Nouvelle République exposent maquettes et photos de ces navires, pour que nul n'oublie le prix payé par Hosnian Prime lors de l'attaque du Premier Ordre.",
        "nom": "Bateau de la planète Hosnian Prime",
        "presentation": "Navire officiel de la Nouvelle République sur Hosnian Prime, capitale galactique avant sa destruction. Sa coque moderne, aux lignes aérodynamiques argentées, arbore l'emblème de la République sur la proue. Un pont supérieur panoramique accueille les cérémonies, tandis que des cabines luxueuses reçoivent les chefs d'État en visite. Équipé des dernières technologies de communication, il pouvait suivre les sessions du Sénat en direct depuis la baie de la capitale. Sa silhouette élégante incarnait la confiance retrouvée de la galaxie. Des lanternes dorées éclairent son pont le soir."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Blaster de pont improvisé ; coque renforcée de plaques recyclées.",
        "categorie": "Maritime",
        "citation": "« Chez Maz, tout le monde trouve un bateau pour repartir. »",
        "histoire": "Depuis des siècles, ces bateaux reliaient le château de Maz Kanata aux villages du lac, transportant voyageurs, contrebandiers et fugitifs en quête d'un refuge neutre. Han Solo lui-même les aurait empruntés lors de ses visites chez Maz. Lorsque le Premier Ordre attaqua Takodana pour capturer BB-8, plusieurs bateaux furent coulés dans la bataille, tandis que d'autres évacuèrent les clients du château. Après la guerre, Maz fit reconstruire la flottille, fidèle à sa réputation d'hôtesse qui ne refuse jamais un voyageur. Maz Kanata, qui a vu passer mille générations de voyageurs, dit souvent que ces bateaux ont transporté plus d'histoires que toutes les archives de la République réunies.",
        "nom": "Bateau de la planète Takodana",
        "presentation": "Bateau de transport des lacs verdoyants de Takodana, aux abords du château de Maz Kanata. Sa coque en bois sombre, renforcée de plaques de métal recyclé, porte une petite cabine et un pont chargé de caisses. Des voiles rapiécées et un moteur de répulseur fatigué le font avancer lentement entre les îles brumeuses. Il sent l'épice, le carburant et les marchandises de contrebande. Discret et sans prétention, il est parfait pour les voyageurs qui préfèrent ne pas attirer l'attention des autorités."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune ; rames et voile de toile grossière.",
        "categorie": "Maritime",
        "citation": "« Les gardiennes veillent, la mer pourvoit. »",
        "histoire": "Les Lanais utilisaient ces barques pour pêcher et entretenir le premier Temple Jedi, veillant sur l'île en l'absence des Jedi. Lorsque Luke Skywalker s'exila sur Ahch-To, il emprunta parfois une barque pour pêcher, au grand agacement des gardiennes dont il dérangeait les habitudes. Rey découvrit aussi ces embarcations lors de son séjour sur l'île. Après le départ de Luke, les Lanais reprirent leur routine millénaire, réparant les barques et les huttes de pierre, gardiennes silencieuses d'un lieu sacré. Les porgs nichent parfois dans les barques amarrées, et les Lanais les chassent gentiment avant de prendre la mer, dans une routine immuable que même les Jedi n'ont pas troublée.",
        "nom": "Barque des Lanais",
        "presentation": "Petite barque de pêche des Lanais, les gardiennes de l'île Temple d'Ahch-To. Taillée dans un bois sombre et noueux, elle est à peine assez grande pour deux personnes et quelques paniers de poissons. Une voile unique, cousue de toile grossière, se dresse sur un mât tordu par le vent de l'océan. Des rames en bois permettent d'approcher les rochers où nichent les porgs. Simple et robuste, elle affronte les vagues de l'île depuis des générations, entretenue avec soin par les gardiennes."
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Cabine blindée et blasters de défense ; coque résistante à la chaleur.",
        "categorie": "Maritime",
        "citation": "« À Nevarro, même les bateaux ont une prime sur la tête. »",
        "histoire": "Ces barges reliaient la ville de Nevarro, siège de la Guilde des chasseurs de primes, aux mines et aux caches des environs. Din Djarin les emprunta lors de ses passages sur la planète, notamment pour échapper aux impériaux après avoir secouru Grogu. Greef Karga, devenu magistrat, les utilisa ensuite pour développer le commerce et faire de Nevarro une planète respectable. Après la bataille contre les pirates de Gorian Shard, les barges participèrent à la reconstruction, transportant matériaux et colons. Greef Karga fit peindre l'emblème de la Guilde sur les barges officielles, signe que Nevarro passait du statut de repaire de chasseurs de primes à celui de port respectable.",
        "nom": "Bateau de la planète Nevarro",
        "presentation": "Barge fluviale des rivières de lave et des canaux de Nevarro, monde volcanique des chasseurs de primes. Sa coque épaisse, noircie par la suie, résiste à la chaleur des coulées proches. Un pont plat transporte prisonniers, marchandises et droïdes entre la ville et les avant-postes. Des répulseurs puissants la maintiennent au-dessus des eaux sombres, et une cabine blindée protège le pilote des tirs éventuels. Son allure de forteresse flottante convient parfaitement à une planète où tout se négocie, primes comprises."
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Blasters de pont et râteliers d'armes ; coque renforcée au beskar.",
        "categorie": "Maritime",
        "citation": "« C'est la voie, même sur l'eau. »",
        "histoire": "Avant la Purge, ces navires reliaient Sundari aux autres cités de Mandalore, transportant guerriers, beskar et provisions. Pendant les guerres civiles mandaloriennes, ils servirent de plateformes de débarquement pour les clans rivaux. Après la Nuit des Mille Larmes, la plupart furent détruits ou abandonnés dans les ports en ruine. Lorsque Bo-Katan Kryze entreprit de réunifier son peuple, les Mandaloriens récupérèrent les épaves encore flottantes pour ravitailler les camps de réfugiés et préparer la reconquête de leur monde dévasté. Les forgerons mandaloriens, gardiens des traditions, bénissent chaque navire remis à flot, car pour leur peuple, reprendre la mer signifie aussi reprendre possession de leur avenir.",
        "nom": "Bateau de la planète Mandalore",
        "presentation": "Navire de transport mandalorien aux lignes anguleuses et à la coque gris beskar, portant le crâne de mythosaure sur la proue. Conçu pour les mers intérieures de Mandalore et les lacs des cités sous dômes, il combine voiles rigides et turbines de répulseur. Son pont peut accueillir une escouade de guerriers en armure, et des râteliers d'armes bordent les coursives. Sobre et fonctionnel, sans aucun ornement superflu, il reflète la culture mandalorienne : chaque pièce sert à survivre et à combattre."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune ; runes de protection et magie des Sœurs de la Nuit.",
        "categorie": "Maritime",
        "citation": "« Les eaux de Dathomir gardent leurs secrets. »",
        "histoire": "Les Sœurs de la Nuit utilisaient ces barques pour traverser les marais sacrés et rejoindre leurs lieux de rituels, loin des clans rivaux. Merrin, dernière survivante de son clan, connaissait chaque méandre de ces rivières hantées. Après le massacre des Sœurs par les Séparatistes, les barques restèrent amarrées dans la brume, témoins silencieux d'une culture presque éteinte. Les voyageurs qui s'aventurent encore sur Dathomir les aperçoivent parfois, et préfèrent faire demi-tour plutôt que de déranger les esprits des eaux rouges. Merrin elle-même évite de naviguer seule sur ces eaux, car les esprits de ses sœurs disparues semblent encore murmurer dans la brume qui couvre les rivières de Dathomir.",
        "nom": "Bateau de la planète Dathomir",
        "presentation": "Embarcation sombre des marais et des rivières rouges de Dathomir, monde des Sœurs de la Nuit. Sa coque, taillée dans un bois noirci et ornée de runes peintes en rouge, glisse silencieusement entre les arbres tordus. Des lanternes verdâtres pendent à la proue, éclairant la brume surnaturelle qui couvre les eaux. Aucun moteur : des perches et la magie des Sœurs font avancer la barque. Son allure funèbre suffit à éloigner les curieux, qui savent que Dathomir ne pardonne pas les intrus."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Non armé ; compartiments secrets et moteur de répulseur économique.",
        "categorie": "Maritime",
        "citation": "« Lothal se libère aussi par ses rivières. »",
        "histoire": "Sous l'Empire, Lothal fut exploité pour ses ressources, et ces bateaux transportaient les récoltes vers les dépôts impériaux. L'équipage du Ghost, mené par Hera Syndulla et Ezra Bridger, les utilisa pour infiltrer des convois et évacuer des prisonniers. Les fermiers lothaliens cachaient des rebelles dans les cales, au nez des patrouilles de stormtroopers. Après la libération de Lothal, les bateaux reprirent leur rôle pacifique, et Ezra, disparu avec Thrawn, laissa derrière lui une planète libre qui célébrait ses héros sur les quais. Les enfants de Lothal apprennent à l'école l'histoire de ces bateaux de la résistance, et les quais portent désormais les noms des héros qui ont libéré leur planète.",
        "nom": "Bateau de la planète Lothal",
        "presentation": "Bateau de transport des plaines et des lacs de Lothal, à la coque basse peinte en ocre et vert prairie. Conçu pour naviguer sur les rivières lentes et les réservoirs agricoles, il transporte céréales, droïdes fermiers et passagers entre les villages. Une cabine simple et un auvent de toile protègent du soleil, tandis qu'un moteur de répulseur économique le pousse sans bruit. Son allure modeste cache parfois des compartiments secrets, très utiles sous l'occupation impériale pour faire passer des messages et des fugitifs."
    },
    {
        "affiliation": "Empire",
        "arme": "Turbolasers lourds, canons ioniques, rayons tracteurs et escadrilles de chasseurs TIE.",
        "categorie": "Spatial",
        "citation": "« Ce n'est pas une lune. C'est une station spatiale. »",
        "histoire": "Héritier du Venator de la République, l'Impérial I devient le symbole de la doctrine Tarkin : gouverner par la peur. Des milliers d'exemplaires patrouillent les secteurs, écrasent les rébellions locales et transportent chacun une légion de stormtroopers, des AT-AT et des escadrilles de TIE. Le Devastator de Dark Vador capture la Tantive IV au-dessus de Tatooine, ouvrant la saga. Malgré sa puissance, il reste vulnérable aux chasseurs rapides et aux torpilles bien placées, ce que la Rébellion exploitera jusqu'à Endor. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Destroyer de classe Impérial I",
        "presentation": "Le Destroyer de classe Impérial I est la flèche géante gris acier de l'Empire : une coque triangulaire de plus de 1 600 mètres, une superstructure en terrasses au centre arrière, et une tour de commandement en T coiffée de deux globes boucliers. Son ventre abrite un hangar immense ouvert sur l'espace, ses flancs portent des rangées de turbolasers, et sa proue fend le vide comme une dague. Vu d'en dessous, il éclipse les étoiles et plonge les villes dans son ombre. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Turbolasers octuples, canons ioniques, lance-missiles et six escadrilles de TIE.",
        "categorie": "Spatial",
        "citation": "« Préparez-vous à passer en vitesse lumière. »",
        "histoire": "Entré en service peu avant Yavin, l'Impérial II devient le fer de lance des flottes de secteur et de l'Escadron de la Mort. L'Avenger de l'amiral Needa traque le Faucon Millenium dans le champ d'astéroïdes de Hoth, et des dizaines d'Impérial II forment le piège d'Endor autour de la seconde Étoile de la Mort. Après la chute de l'Empire, la Nouvelle République en capture plusieurs, tandis que les restes impériaux les conservent comme reliques de leur puissance passée, jusqu'à Jakku. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Destroyer de classe Impérial II",
        "presentation": "L'Impérial II reprend la silhouette triangulaire de son aîné, mais ses batteries sont plus denses : des turbolasers octuples en tourelles le long de la superstructure, des canons ioniques renforcés et des boucliers plus puissants. Sa coque gris clair, sa tour en T aux deux globes et son hangar ventral restent reconnaissables entre mille. C'est la version aboutie du destroyer impérial, pensée pour affronter les croiseurs rebelles en duel direct, sans laisser de zone morte à ses adversaires. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Batteries ventrales renforcées, turbolasers lourds et blindage ventral sans hangar.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Conçu pour le combat pur entre vaisseaux capitaux, le Tector sacrifie le transport de troupes et de chasseurs au profit du blindage et de la puissance de feu. L'Empire l'emploie dans les flottes de blocus et les batailles rangées, où il encaisse ce qui aurait percé un Impérial classique. On en aperçoit au moins un à Endor, au cœur de la flotte impériale. Rare et coûteux, il ne remplacera jamais l'Impérial, mais les amiraux qui en commandent un savent qu'ils tiennent une muraille. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Destroyer de classe Tector",
        "presentation": "Le Tector est le cousin sans hangar de l'Impérial : même coque triangulaire de 1 600 mètres, même tour de commandement, mais son ventre est blindé et dépourvu de la grande ouverture ventrale. À la place, des plaques de blindage supplémentaires et des batteries ventrales couvrent l'angle mort classique des destroyers. Il paraît plus massif, plus fermé, comme une forteresse volante qui n'a rien à débarquer, seulement des bordées à tirer sur tout ce qui s'approche. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Canon à particules orbital à très longue portée, plus turbolasers de défense.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "L'Onager naît du programme de siège impérial : briser les boucliers planétaires et les stations depuis une distance où l'ennemi ne peut pas riposter. Son canon à particules peut dévaster une flotte au mouillage ou ouvrir une brèche dans une défense orbitale avant l'assaut. En contrepartie, il est vulnérable de près et dépend de son escorte. Après Endor, les seigneurs de guerre impériaux se disputent ces rares pièces d'artillerie, capables à elles seules de faire capituler un monde. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Destroyer de classe Onager",
        "presentation": "L'Onager est un destroyer d'artillerie au profil étrange : une coque triangulaire allongée, dominée par deux rails géants qui courent sur toute sa longueur dorsale. Ces rails guident un canon à particules orbital capable de tirer à très longue distance. Sa tour de commandement est rejetée sur le côté, et tout le vaisseau semble n'être qu'une affût géant pour son arme unique. De loin, on dirait une arbalète de 1 600 mètres pointée sur sa cible. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Sith",
        "arme": "Superlaser axial destructeur de planète, turbolasers et escadrilles de TIE Dagger.",
        "categorie": "Spatial",
        "citation": "« Le Dernier Ordre commence. »",
        "histoire": "Forgée dans les chantiers cachés d'Exegol par les cultistes Sith, la flotte Xyston est l'arme finale de Palpatine ressuscité : chaque destroyer emporte un superlaser capable de détruire une planète. Le premier tir anéantit Kijimi, prouvant que la menace est réelle. Mais ces vaisseaux géants ont une faiblesse : leur canon axial, exposé sous la coque, et leur dépendance à une tour de navigation au sol. À Exegol, la flotte des citoyens libres les détruit un à un, canon après canon. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Destroyer de classe Xyston",
        "presentation": "Le Xyston ressemble à un Impérial I passé au noir : coque triangulaire sombre de 2 400 mètres, superstructure massive, et sous son ventre un canon axial géant qui descend comme un dard. Des lignes rouges de kyber parcourent sa coque, et ses moteurs brillent d'un éclat menaçant. Construit en secret sur Exegol, il porte l'emblème du Dernier Ordre. Sa seule silhouette suffit à annoncer qu'une planète entière peut disparaître en un tir. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Quatre générateurs de puits de gravité, turbolasers et canons ioniques.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "L'Empire crée l'Immobilizer pour interdire l'hyperespace aux contrebandiers et aux rebelles : son puits de gravité arrache les vaisseaux de leur saut et les piège à portée de ses canons. Le croiseur est fragile et doit être protégé par une escorte, mais bien employé, il transforme une embuscade en capture assurée. Thrawn en fait un usage redoutable contre la Rébellion. Après la guerre, la Nouvelle République en récupère plusieurs pour traquer les pirates et les restes impériaux. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Croiseur de classe Immobilizer 418",
        "presentation": "L'Immobilizer 418 est un croiseur impérial reconnaissable à ses quatre énormes sphères de générateurs de gravité, disposées en croix autour de sa coque allongée de 600 mètres. Ces globes, semblables à des bouées géantes, projettent des puits de gravité artificiels. Le reste du vaisseau est sobre : une proue effilée, une superstructure basse et quelques batteries. Il ne cherche pas à impressionner par sa taille, mais par ce qu'il empêche : toute fuite en hyperespace. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Armement modulaire : turbolasers, torpilles, hangars ou troupes selon la configuration.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "L'Empire, fatigué de déployer des destroyers géants pour chaque tâche, commande le Strike comme croiseur polyvalent : transport de troupes un jour, porte-chasseurs le lendemain, vaisseau d'assaut le surlendemain. Sa modularité plaît aux commandants de secteur, qui l'adaptent à leurs besoins. Il sert dans les blocus, les escortes de convois et les opérations anti-pirates. Après Endor, de nombreux Strike passent aux mains de seigneurs de guerre, de la Nouvelle République ou de mercenaires, preuve de sa robustesse. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Croiseur de classe Strike",
        "presentation": "Le croiseur Strike est un vaisseau impérial modulaire de 450 mètres, à la coque compacte et anguleuse, sans la grande flèche des destroyers. Sa particularité est invisible de l'extérieur : des modules interchangeables occupent son ventre, hangars, casernes, batteries ou entrepôts selon la mission. Sa silhouette trapue, sa tour de commandement basse et ses moteurs puissants en font un outil de travail plutôt qu'un symbole, taillé pour les patrouilles longues et les garnisons de secteur. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Turbolasers, canons ioniques, rayons tracteurs et une escadrille de TIE.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Conçu pour combler le vide entre les frégates et les destroyers, le Vindicator devient le croiseur de patrouille standard des secteurs extérieurs. Il escorte les convois, chasse les pirates et appuie les garnisons planétaires. Sa coque servira de base à l'Immobilizer 418, dont les générateurs de gravité remplacent une partie de l'armement. Après la chute de l'Empire, les Vindicator survivants sont très recherchés : assez puissants pour intimider, assez petits pour être entretenus par un seigneur de guerre. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Croiseur de classe Vindicator",
        "presentation": "Le Vindicator est un croiseur lourd impérial de 600 mètres à la coque triangulaire étroite, comme un destroyer miniature. Sa superstructure en terrasses, sa petite tour de commandement et ses batteries dorsales reprennent le langage visuel de l'Impérial, en plus ramassé. Il porte une escadrille de TIE et des troupes de débarquement, mais reste assez rapide pour patrouiller seul. C'est le vaisseau que les mondes de la Bordure voient arriver quand l'Empire veut montrer sa présence. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Turbolasers, canons laser anti-chasseurs et deux escadrilles de chasseurs.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "L'Alliance rebelle, qui manque de vaisseaux capitaux, transforme les frégates d'escorte impériales capturées en navires de guerre. La variante B2 reçoit des batteries supplémentaires et des hangars agrandis pour tenir tête aux croiseurs légers. Elle escorte les transports de la flotte rebelle, couvre les retraites et sert d'hôpital ou de poste de commandement secondaire. Après Endor, la Nouvelle République en conserve plusieurs dans ses flottes de patrouille, où leur silhouette familière rassure les mondes libérés. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Frégate de classe Nebulon-B2",
        "presentation": "La Nebulon-B2 est la version renforcée de la frégate rebelle : une longue poutre centrale relie la proue en forme de marteau à la section moteur arrière, couverte de batteries et de capteurs. Plus massive que la B classique, elle porte davantage de turbolasers et de chasseurs, avec une coque peinte aux couleurs de l'Alliance. Son profil squelettique, presque fragile, cache une frégate d'escorte endurante, pensée pour protéger les convois contre les TIE. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Turbolasers lourds, lance-torpilles à protons et batteries anti-chasseurs.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Quand la Rébellion capture des frégates impériales, ses ingénieurs les reconstruisent pour le combat frontal : blindage, armement et boucliers sont renforcés, au prix de la vitesse. Ces frégates d'assaut participent aux grandes batailles de la guerre civile, couvrant les croiseurs Mon Calamari et harcelant les destroyers. Elles incarnent l'esprit rebelle : prendre le matériel de l'Empire et le retourner contre lui. Plusieurs survivront à Endor et serviront dans la jeune flotte de la Nouvelle République. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Frégate de classe Assault",
        "presentation": "La frégate d'assaut est une Nebulon-B profondément remaniée par les chantiers rebelles : la poutre centrale est cuirassée, la proue reçoit des batteries lourdes et des lance-torpilles, et la section arrière gagne des moteurs plus puissants. Sa coque, souvent peinte en rouge et blanc, paraît plus trapue et agressive que l'originale. C'est un vaisseau bricolé mais sérieux, né de la nécessité de transformer une escorte en navire de ligne capable de tenir un échange de bordées. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Empire",
        "arme": "Turbolasers, lance-missiles à concussion et rayons tracteurs.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "L'Empire commande l'Assassin pour patrouiller les routes commerciales et intercepter les vaisseaux suspects que les destroyers sont trop lents à poursuivre. Ses missiles à concussion en font une menace sérieuse pour les cargos et les corvettes rebelles. Elle sert aussi d'escorte aux convois de ravitaillement et aux navettes de dignitaires. Après la guerre, beaucoup d'Assassin finissent aux mains de pirates, de chasseurs de primes ou de milices planétaires, qui apprécient sa vitesse et sa puissance de feu concentrée. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Corvette de classe Assassin",
        "presentation": "La corvette Assassin est la version militaire de la CR90 : même coque allongée de 150 mètres, même proue en marteau et moteurs en éventail, mais recouverte de batteries de turbolasers et de lance-missiles. Sa livrée impériale gris sombre et ses capteurs de ciblage la distinguent de la corvette diplomatique. Rapide et maniable, elle est faite pour rattraper les contrebandiers, escorter les convois et frapper les petites flottes rebelles avant qu'elles ne s'échappent. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "République",
        "arme": "Deux tourelles laser légères et boucliers déflecteurs, pensée pour la vitesse.",
        "categorie": "Spatial",
        "citation": "« Nous sommes sur une mission diplomatique. »",
        "histoire": "À l'époque de la République, la CR70 sillonne les routes de la galaxie au service du Sénat et des mondes membres. C'est à son bord que les Jedi voyagent vers Naboo au début de la crise de la Fédération du Commerce, et les corvettes de cette famille escortent les délégations pendant la Guerre des Clones. Robustes et faciles à entretenir, elles traversent les décennies : beaucoup sont converties en cargos, en vaisseaux de contrebande ou en corvettes de guerre par la Rébellion naissante. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Corvette de classe CR70",
        "presentation": "La CR70 est l'ancêtre de la célèbre CR90 : une corvette corellienne de 120 mètres, à la coque allongée, la proue en marteau percée de hublots et les onze moteurs en éventail à l'arrière. Sa livrée rouge et blanche de la République la rend immédiatement reconnaissable. Conçue comme vaisseau diplomatique et de transport rapide, elle est élégante, rapide et faiblement armée, faite pour transporter sénateurs et émissaires plutôt que pour livrer bataille. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Tourelles laser anti-chasseurs, lance-missiles à concussion et torpilles.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "La Rébellion a besoin d'escortes capables de protéger ses convois contre les essaims de TIE : la Braha'tok, produite par les chantiers de Dornea, répond à ce besoin avec une densité de feu anti-chasseurs remarquable. Ses missiles et ses tourelles en font la terreur des pilotes impériaux qui s'approchent des transports rebelles. Elle participe aux batailles de la guerre civile aux côtés des croiseurs Mon Calamari. Après Endor, la Nouvelle République en commande de nouvelles pour ses flottes de patrouille. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Canonnière de classe Braha'tok",
        "presentation": "La Braha'tok est une canonnière rebelle de 90 mètres au profil d'insecte : une coque compacte hérissée de tourelles laser et de lance-missiles, une proue basse et des moteurs latéraux qui la rendent très maniable. Sa coque, peinte aux couleurs de l'Alliance, est couverte d'antennes et de capteurs. Elle n'a ni la grâce d'un croiseur ni la taille d'une frégate, mais chaque mètre carré semble porter une arme, comme un porc-épic de l'espace. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Quelques tourelles laser défensives, l'essentiel étant ses soutes immenses.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Produit en masse par la Corporation d'ingénierie corellienne, l'Action VI transporte tout ce que la galaxie fait circuler : minerai, nourriture, colons et matériel militaire. Pendant la guerre civile, la Rébellion en utilise comme transports de troupes et navires de ravitaillement, tandis que l'Empire les réquisitionne pour sa logistique. Talon Karrde, le grand contrebandier, en fait même son vaisseau amiral, le Wild Karrde. Robuste et spacieux, l'Action VI reste en service des décennies après sa sortie. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Transport de classe Action VI",
        "presentation": "L'Action VI est un gros transport corellien de 125 mètres, à la coque massive et fonctionnelle : une proue de commandement, un long corps de soutes modulaires et des moteurs puissants à l'arrière. Sans élégance particulière, il est fait pour avaler du fret, des passagers ou des troupes, selon les conteneurs qu'on lui accroche. Sa silhouette de cargo honnête cache une grande capacité d'emport, ce qui en fait un favori des compagnies de transport et des contrebandiers prudents. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Deux tourelles laser, lance-missiles et moteurs corelliens très rapides.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Sorti des chantiers corelliens pour succéder au YT-1300, le YT-2000 séduit les contrebandiers fortunés et les transporteurs indépendants. L'Otana, piloté par la famille Azzameen, devient célèbre pendant la guerre civile en ravitaillant la Rébellion et en échappant aux patrouilles impériales. Sa vitesse et ses deux tourelles en font un cargo capable de se défendre seul contre les pirates. Comme tous les YT, chaque exemplaire finit unique, bricolé par son propriétaire au fil des années. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Cargo de classe YT-2000",
        "presentation": "Le YT-2000 est un cargo corellien au design inhabituel : une soucoupe décentrée, un cockpit monté sur le côté et deux tourelles laser, une dorsale et une ventrale, qui couvrent tous les angles. Plus grand et plus rapide que le YT-1300 du Faucon Millenium, il garde la même philosophie : une coque modifiable à l'infini, des soutes généreuses et des moteurs surpuissants. Sa silhouette asymétrique le rend reconnaissable dans tous les spatioports de la Bordure. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Rébellion",
        "arme": "Tourelle laser dorsale, canons avant et chasseur auxiliaire Phantom arrimé.",
        "categorie": "Spatial",
        "citation": "« Bienvenue à bord du Ghost. »",
        "histoire": "Conçu comme transport léger, le VCX-100 devient, entre les mains de l'équipage du Ghost, l'un des symboles de la rébellion naissante. Hera, Kanan, Sabine, Zeb, Ezra et Chopper y vivent, y combattent et y échappent à l'Empire pendant des années, de Lothal à Atollon. Le Ghost participe à la libération de Lothal puis à la bataille d'Endor. Sa robustesse, son chasseur Phantom arrimé et sa capacité à tout transporter en font le cargo rebelle par excellence. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Cargo de classe VCX-100",
        "presentation": "Le VCX-100 est un cargo corellien trapu de 44 mètres, à la coque anguleuse et aux ailes latérales qui portent ses moteurs. Son cockpit vitré surplombe la proue, une tourelle laser dorsale veille sur le dos du vaisseau, et un petit chasseur auxiliaire peut s'arrimer à l'arrière. Le Ghost d'Hera Syndulla, peint en gris et orange, en est l'exemple le plus célèbre : un vaisseau de famille autant qu'une machine de guerre, fait pour vivre à bord. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Une tourelle laser et des moteurs rapides pour un cargo de sa taille.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Pensé pour les petits transporteurs et les coursiers, le YT-1760 trouve vite sa place chez les contrebandiers qui veulent la fiabilité corellienne sans attirer l'attention. Il transporte des cargaisons précieuses, des passagers discrets et parfois des marchandises que l'Empire préférerait ne pas voir circuler. Pendant la guerre civile, des dizaines de YT-1760 ravitaillent en secret les cellules rebelles. Comme tous les cargos de la série YT, il se modifie facilement : moteurs gonflés, soutes cachées, armes ajoutées. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Cargo de classe YT-1760",
        "presentation": "Le YT-1760 est un petit cargo corellien compact, cousin réduit du Faucon Millenium : une coque en soucoupe de 21 mètres, un cockpit latéral, une tourelle laser et des soutes proportionnées à sa taille. Rapide et discret, il se faufile dans les spatioports bondés et les champs d'astéroïdes où les gros cargos n'osent pas aller. Sa silhouette familière rassure les douaniers, ce qui est précisément ce que recherchent ses pilotes, rarement tout à fait honnêtes. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser lourds, lance-missiles à concussion et boucliers renforcés.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Le Toscan équipe les milices planétaires, les escortes de convois et les pirates de la Bordure Extérieure pendant des décennies. Trop lent pour affronter les TIE Interceptor en duel, il excelle en revanche pour protéger les cargos et encaisser le feu ennemi. La Rébellion en utilise quelques-uns dans ses escadrilles de seconde ligne, et les seigneurs de guerre post-Endor en récupèrent des stocks entiers. Sa robustesse légendaire fait qu'on en croise encore longtemps après la chute de l'Empire. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Chasseur de classe Toscan",
        "presentation": "Le Toscan 8-Q est un chasseur lourd au profil massif : une coque allongée, deux ailes basses portant des canons, et un cockpit blindé qui le fait ressembler à un petit bombardier. Conçu par Shobquix Yards, il est plus lent qu'un X-wing mais bien mieux protégé, avec des boucliers épais et une coque capable d'encaisser. Sa silhouette trapue et ses couleurs de milice en font un favori des forces planétaires qui ne peuvent s'offrir les derniers modèles. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Indépendants",
        "arme": "Canons laser, lance-missiles à concussion et hyperdrive intégré.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Le Preybird devient l'un des chasseurs préférés des pirates et des compagnies de sécurité, qui apprécient son autonomie et sa puissance de feu. Il escorte les convois précieux, patrouille les routes de la Bordure et sert parfois de chasseur de primes volant. Pendant la guerre civile, il affronte aussi bien les TIE que les X-wing selon qui le paie. Après Endor, les stocks de Preybird alimentent les flottes des seigneurs de guerre et des syndicats du crime, toujours en quête de chasseurs autonomes. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Chasseur de classe Preybird",
        "presentation": "Le Preybird est un chasseur lourd au bec agressif : une coque effilée, deux ailes en flèche portant des lance-missiles, et un cockpit avancé qui lui donne l'air d'un oiseau de proie. Produit par SoroSuub, il est rapide, bien armé et doté d'un hyperdrive, ce qui le rend autonome loin de tout porte-chasseurs. Sa silhouette de rapace et ses couleurs sombres plaisent aux pirates, aux mercenaires et aux forces de sécurité des corporations. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    },
    {
        "affiliation": "Cartels",
        "arme": "Canons laser récupérés, lance-missiles bricolés et moteurs surpuissants.",
        "categorie": "Spatial",
        "citation": "",
        "histoire": "Les pirates de la Bordure, incapables d'acheter des chasseurs neufs, assemblent les Clutch à partir de TIE abattus et de pièces de récupération. Le résultat est étonnamment efficace : rapide, bien armé et terrifiant en essaim. Les syndicats du crime et les gangs de l'espace les emploient pour aborder les cargos et défendre leurs planques. L'Empire les méprise, la Rébellion s'en méfie, mais pour un pirate sans le sou, un Clutch reste le moyen le plus sûr de prendre l'espace et d'y survivre. Les équipages qui servent à son bord savent que sa réputation les précède dans chaque système visité, et les jeunes recrues apprennent son nom dès leur première affectation.",
        "nom": "Chasseur de classe Clutch",
        "presentation": "Le Clutch est un chasseur bricolé au premier coup d'œil : une boule de cockpit de TIE soudée entre deux ailes en forme de griffes, hérissées de canons et de moteurs récupérés. Assemblé par les pirates à partir d'épaves, aucun exemplaire ne ressemble exactement à un autre. Sa silhouette de crabe mécanique, ses câbles apparents et sa peinture de guerre en font une machine inquiétante, plus proche du monstre de ferraille que du chasseur de série. Ses lignes sont pensées pour être reconnues de loin, dans la poussière des batailles comme au-dessus des spatioports les plus reculés de la galaxie entière."
    }
];
