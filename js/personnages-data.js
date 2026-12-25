/* ============================================================
   PERSONNAGES-DATA.JS — les données de la page Personnages
   C'est le « classeur » des 248 fiches personnages, rien d'autre :
   il n'affiche rien tout seul, personnages.js le lit pour fabriquer
   la grille, les filtres, la recherche et la fiche au clic.
   Ici on corrige un texte ou on ajoute un personnage ;
   pour changer l'affichage, c'est personnages.js.
   Une fiche { } par personnage dans la liste [ ] personnagesGalaxie,
   toujours les 8 mêmes champs (texte), ordre sans importance :
   - "nom" : nom affiché en titre et sur la carte, identifiant unique.
   - "acteur" : acteur principal entre parenthèses ; "" = aucun acteur unique.
   - "titre" : courte phrase sous le nom ; la recherche la lit aussi.
   - "affiliation" : camp (Jedi, Empire...) ; filtre et couleur de la carte.
   - "citation" : phrase célèbre en haut de fiche ; "" = aucune (25 fiches).
   - "presentation" : paragraphe « Présentation » (qui il est, d'où il vient).
   - "histoire" : paragraphe « Histoire » (ses actions, son destin).
   - "arme" : paragraphe « Arme et style » (arme, façon de combattre).
   Vocabulaire : const = boîte qu'on ne remplace pas, on lit son contenu ;
   [ ] = liste ; { } = fiche à étiquettes ("nom" : valeur, étiquette à gauche) ;
   "texte" = chaîne à afficher, pas un ordre ; virgules = séparateurs.
   Page qui l'utilise : html/personnages.html, via js/personnages.js.
   Pas de sections par affiliation : c'est le champ "affiliation" qui filtre.
   Fiches non triées par ordre alphabétique (Luke Skywalker en premier),
   et l'ordre des champs peut varier d'une fiche à l'autre.
   Les autres champs sont toujours remplis, sauf "acteur" quand aucun acteur unique.
   ============================================================ */

// Les personnages de la galaxie.
const personnagesGalaxie = [
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue, puis lame verte ; tenue noire de Jedi.",
        "citation": "Je suis un Jedi, comme mon père avant moi.",
        "histoire": "Formé brièvement par Obi-Wan Kenobi puis par Yoda sur Dagobah, Luke rejoint la Rébellion et détruit la première Étoile de la Mort grâce à la Force. Il affronte Dark Vador à Bespin, où il apprend que le Seigneur Sith est son père, puis refuse de céder au côté obscur devant l'Empereur sur la seconde Étoile de la Mort : son amour filial ramène Anakin vers la lumière. Après la chute de l'Empire, il tente de reconstruire l'Ordre Jedi, mais l'échec de son neveu Ben Solo le pousse à l'exil sur Ahch-To, avant un dernier acte héroïque face au Premier Ordre.",
        "nom": "Luke Skywalker",
        "acteur": "Mark Hamill",
        "presentation": "Luke Skywalker est un humain né sur Polis Massa et élevé sur la planète désertique Tatooine par son oncle Owen et sa tante Beru, dans une ferme d'humidité. Jeune homme blond aux yeux bleus, au visage encore juvénile, il porte d'abord une tunique beige de fermier, puis la tenue noire sobre d'un chevalier Jedi. Sa main droite, perdue au combat, est remplacée par une prothèse mécanique recouverte de peau synthétique. Son regard déterminé et son calme grandissant trahissent un lien puissant avec la Force, hérité de son père Anakin.",
        "titre": "Chevalier Jedi, héros de la Rébellion"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Blaster de poche ; plus tard, sabre laser à lame bleue.",
        "citation": "Aidez-moi, Obi-Wan Kenobi, vous êtes mon seul espoir.",
        "histoire": "Sénatrice et espionne rebelle, Leia cache les plans de l'Étoile de la Mort dans R2-D2 et assiste, impuissante, à la destruction d'Alderaan par Grand Moff Tarkin. Libérée par Luke et Han, elle devient l'une des dirigeantes de l'Alliance rebelle, mène l'évacuation de Hoth, infiltre le palais de Jabba pour sauver Han et combat sur Endor. Après la guerre, elle fonde la Résistance pour lutter contre le Premier Ordre, forme Rey à la Force et se sacrifie pour ramener son fils Ben vers la lumière. Son courage, son intelligence politique et son lien avec la Force font d'elle l'âme de la résistance contre toutes les tyrannies galactiques successives.",
        "nom": "Leia Organa",
        "acteur": "Carrie Fisher",
        "presentation": "Leia Organa est une humaine née sur Polis Massa, fille d'Anakin Skywalker et de Padmé Amidala, adoptée par la famille royale d'Alderaan. Petite et brune, elle est célèbre pour ses coiffures en macarons sur les tempes, puis ses tresses élaborées de générale. Elle porte la robe blanche de sénatrice, la tenue de combat de la Rébellion ou l'uniforme sobre de la Résistance. Son regard vif, sa voix assurée et son port royal en font une leader naturelle, sensible à la Force sans avoir suivi la voie des Jedi.",
        "titre": "Princesse d'Alderaan, générale de la Résistance"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Blaster DL-44 puissant ; aucun sabre, mais un sens du tir légendaire.",
        "citation": "Ne me dites jamais les probabilités !",
        "histoire": "Engagé pour transporter Luke et Obi-Wan, Han se laisse entraîner dans la Rébellion et revient au dernier moment pour permettre à Luke de détruire l'Étoile de la Mort. Traqué par Jabba, il est capturé par Dark Vador à Bespin et livré congelé dans la carbonite, avant d'être libéré par ses amis. Il mène ensuite le commando qui désactive le bouclier d'Endor. Marié à Leia, père de Ben, il reprend la contrebande après la chute de son fils et meurt tué par Kylo Ren, venu lui demander de l'aide. Son évolution de contrebandier égoïste en héros de la Rébellion reste l'un des arcs les plus aimés de toute la saga Star Wars.",
        "nom": "Han Solo",
        "acteur": "Harrison Ford",
        "presentation": "Han Solo est un humain originaire de Corellia, planète célèbre pour ses chantiers navals et ses pilotes. Grand, brun, au sourire insolent et à la cicatrice au menton, il porte une chemise claire, un gilet noir, un pantalon à bandes rouges de pilote corellien et des bottes hautes. Son blaster pend bas sur la cuisse, prêt à dégainer. Contrebandier endetté auprès de Jabba le Hutt, il pilote le Faucon Millenium, un cargo corellien modifié réputé le plus rapide de la galaxie, aux côtés de son copilote Chewbacca.",
        "titre": "Contrebandier, capitaine du Faucon Millenium"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Arbalète blaster wookiee (bowcaster) ; force physique colossale.",
        "citation": "",
        "histoire": "Combattant pendant la guerre des clones aux côtés de Yoda sur Kashyyyk, Chewbacca est réduit en esclavage par l'Empire avant d'être sauvé par Han Solo, qu'il suit dès lors partout. Copilote du Faucon Millenium, il participe à la destruction des deux Étoiles de la Mort, à la libération de Han chez Jabba et à la bataille d'Endor, où il pilote un marcheur impérial capturé. Après la mort de Han, il reste aux côtés de Rey et de la Résistance, fidèle à la famille qu'il s'est choisie. Sa fidélité, sa force et son grand cœur en font bien plus qu'un copilote : un membre à part entière de la famille Skywalker.",
        "nom": "Chewbacca",
        "acteur": "Peter Mayhew",
        "presentation": "Chewbacca, surnommé Chewie, est un Wookiee originaire de Kashyyyk, planète couverte de forêts géantes. Il mesure plus de deux mètres vingt, couvert d'une épaisse fourrure brune et rousse, avec de longs bras musclés capables d'arracher ceux d'un adversaire. Il porte une bandoulière en cuir garnie de cartouches en travers du torse et manie une arbalète blaster wookiee. Il s'exprime en shyriiwook, une langue faite de grognements que Han comprend parfaitement. Loyal jusqu'à la mort, il doit une dette de vie à Han Solo, qui l'a libéré de l'esclavage impérial.",
        "titre": "Copilote wookiee du Faucon Millenium"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Outils intégrés : chalumeau, scie, décharge électrique ; aucun armement.",
        "citation": "",
        "histoire": "Au service de Padmé Amidala, R2-D2 sauve le vaisseau royal de Naboo, puis accompagne Anakin pendant la guerre des clones. Il devient ensuite le droïde de Leia, qui lui confie les plans de l'Étoile de la Mort ; il retrouve Obi-Wan sur Tatooine et sert de copilote à Luke, réparant son X-wing en plein combat. Il aide à libérer Han chez Jabba, survit à toutes les batailles et, des décennies plus tard, révèle à la Résistance la carte menant à Luke Skywalker exilé. Sans lui, la Rébellion n'aurait jamais reçu les plans, Luke serait mort plusieurs fois et la galaxie entière aurait basculé bien plus tôt.",
        "nom": "R2-D2",
        "acteur": "Kenny Baker",
        "presentation": "R2-D2 est un droïde astromécano de série R2, fabriqué par Industrial Automaton. Petit cylindre blanc et bleu monté sur trois jambes, il possède un dôme rotatif percé d'un œil photorécepteur noir et de nombreux outils rétractables : bras manipulateurs, scie, chalumeau, projecteur holographique, prise informatique. Il communique par bips et sifflements que C-3PO traduit. Courageux, têtu et débrouillard, il n'a jamais subi d'effacement de mémoire, ce qui fait de lui le témoin de presque toute la saga, de la chute de la République à la Résistance.",
        "titre": "Droïde astromécano, héros discret de la saga"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Aucune arme : sa parole, son étiquette et ses traductions sont ses outils.",
        "citation": "Je suis C-3PO, droïde de protocole, je parle couramment six millions de langues.",
        "histoire": "Créé par Anakin, C-3PO sert Padmé Amidala, puis la République pendant la guerre des clones, souvent aux côtés de R2-D2 qu'il ne quitte plus. Sa mémoire est effacée après la chute de la République, mais il retrouve sa place auprès de Leia et de la Rébellion, traduisant, négociant et se plaignant à chaque mission. Sur Endor, les Ewoks le prennent pour un dieu doré, ce qui sauve ses compagnons. Il sert ensuite la Résistance comme chef du réseau d'espionnage et accepte de sacrifier sa mémoire pour traduire un texte Sith. Malgré ses plaintes permanentes, il accompagne les héros dans chaque bataille et survit à tout, témoin doré et bavard de l'histoire galactique.",
        "nom": "C-3PO",
        "acteur": "Anthony Daniels",
        "presentation": "C-3PO est un droïde protocolaire construit par le jeune Anakin Skywalker sur Tatooine, à partir de pièces récupérées. Humanoïde doré au revêtement métallique brillant, il a de grands yeux ronds lumineux, une démarche raide et des gestes maniérés. Il maîtrise plus de six millions de formes de communication et connaît toutes les coutumes diplomatiques de la galaxie. Anxieux, bavard et pessimiste, il commente chaque danger avec des statistiques alarmantes, tout en restant d'une loyauté absolue envers ses maîtres, de Padmé à Leia puis à la Résistance.",
        "titre": "Droïde protocolaire, maître de l'étiquette"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue ; maître de la défense Soresu.",
        "citation": "Que la Force soit avec toi, toujours.",
        "histoire": "Padawan de Qui-Gon Jinn, Obi-Wan tue Dark Maul sur Naboo et prend Anakin comme apprenti, malgré les doutes du Conseil. Général pendant la guerre des clones, il traque Grievous sur Utapau, survit à l'Ordre 66 et affronte Anakin devenu Dark Vador sur Mustafar, le laissant pour mort. Exilé sur Tatooine, il protège Luke, puis le guide vers la Rébellion et se sacrifie face à Vador sur l'Étoile de la Mort, devenant un avec la Force pour continuer à conseiller Luke depuis l'au-delà. Son sacrifice et sa sagesse continuent de guider Luke bien après sa mort, faisant de lui le mentor modèle de toute la saga.",
        "nom": "Obi-Wan Kenobi",
        "acteur": "Ewan McGregor",
        "presentation": "Obi-Wan Kenobi est un humain originaire de Stewjon, entré très jeune dans l'Ordre Jedi. Barbu, les cheveux châtain clair devenus gris avec l'âge, il porte la bure brune et beige des Jedi, ceinture de cuir et bottes hautes. Calme, ironique et d'une politesse redoutable, il est surnommé le Négociateur pour ses talents diplomatiques. Maître de la forme défensive Soresu, il survit à l'Ordre 66 et vit en ermite sur Tatooine sous le nom de Ben, veillant de loin sur le jeune Luke Skywalker.",
        "titre": "Maître Jedi, général de la République"
    },
    {
        "affiliation": "Jedi",
        "arme": "Petit sabre laser à lame verte ; maîtrise immense de la Force.",
        "citation": "Fais-le, ou ne le fais pas. Il n'y a pas d'essai.",
        "histoire": "Grand Maître de l'Ordre Jedi, Yoda forme des générations de Jedi, dont le comte Dooku et Luke Skywalker. Pendant la guerre des clones, il commande les armées de la République, mais ne peut empêcher la chute de l'Ordre ni vaincre Dark Sidious au Sénat. Exilé sur Dagobah, il attend le fils d'Anakin et le forme à la Force, lui enseignant que la taille ne compte pas. Il meurt paisiblement à neuf cents ans, puis guide encore Luke et Rey comme esprit de la Force. Sa sagesse, son humour et sa maîtrise de la Force font de lui la référence absolue des Jedi, malgré sa petite taille trompeuse.",
        "nom": "Yoda",
        "acteur": "Frank Oz",
        "presentation": "Yoda est un être d'une espèce inconnue, originaire d'une planète restée mystérieuse, et âgé de près de neuf cents ans. Petit, vert, aux longues oreilles pointues et aux yeux fatigués, il marche avec une canne en bois et porte une simple bure beige. Malgré sa taille, c'est l'un des plus puissants utilisateurs de la Force de l'histoire, capable de soulever un X-wing de la boue. Il parle en inversant ses phrases, enseigne avec humour et patience, et dirige le Conseil Jedi pendant des siècles depuis le Temple de Coruscant.",
        "titre": "Grand Maître de l'Ordre Jedi"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame bleue, puis lame rouge de Sith ; armure noire de survie.",
        "citation": "Je suis ton père.",
        "histoire": "Libéré par Qui-Gon Jinn, Anakin devient le padawan d'Obi-Wan et un héros de la guerre des clones, mais son attachement à Padmé et sa peur de la perdre le rendent vulnérable à Palpatine. Il bascule du côté obscur, massacre les Jedi du Temple et affronte Obi-Wan sur Mustafar, où il est mutilé et brûlé. Reconstruit en Dark Vador, il sert l'Empereur pendant plus de vingt ans, traque les Jedi survivants et la Rébellion, avant d'être ramené vers la lumière par son fils Luke, qu'il sauve en tuant Palpatine au prix de sa vie. Son histoire, de l'esclave de Tatooine au Seigneur Sith puis au père rédempteur, est le cœur tragique de toute la saga Skywalker.",
        "nom": "Anakin Skywalker / Dark Vador",
        "acteur": "Hayden Christensen / James Earl Jones",
        "presentation": "Anakin Skywalker est un humain né esclave sur Tatooine, fils de Shmi, sans père connu, avec un taux de midi-chloriens supérieur à celui de Yoda. Grand, athlétique, cheveux blonds puis bruns, cicatrice sur l'œil droit et bras droit mécanique, il porte la bure sombre des Jedi. Devenu Dark Vador, il est enfermé dans une armure noire intégrale : casque masqué à la respiration mécanique célèbre, cape noire, plastron de contrôle lumineux et gants renforcés. Cette silhouette terrifiante devient le symbole de l'Empire galactique et de la peur qu'il inspire.",
        "titre": "L'Élu devenu Seigneur Sith"
    },
    {
        "affiliation": "République",
        "arme": "Petit blaster de défense ; surtout, la diplomatie et la parole.",
        "citation": "C'est ainsi que meurt la liberté, sous des applaudissements nourris.",
        "histoire": "Reine de Naboo, Padmé résiste à l'invasion de la Fédération du commerce et rallie les Gungans pour libérer sa planète. Sénatrice, elle s'oppose à la création d'une armée de la République, survit à plusieurs tentatives d'assassinat et épouse Anakin en secret. Pendant la guerre des clones, elle défend la paix et la démocratie contre les ambitions de Palpatine. Enceinte de jumeaux, elle assiste impuissante à la chute d'Anakin, meurt après avoir donné naissance à Luke et Leia, en gardant foi qu'il reste du bon en lui. Sa mort marque la naissance simultanée de l'Empire et de l'espoir, puisque ses enfants porteront un jour la rébellion contre la tyrannie.",
        "nom": "Padmé Amidala",
        "acteur": "Natalie Portman",
        "presentation": "Padmé Amidala est une humaine de Naboo, élue reine à quatorze ans sous le nom d'Amidala. Brune aux yeux marron, elle est célèbre pour ses tenues royales spectaculaires, ses coiffures sculptées et son maquillage blanc de reine avec le point rouge sur la lèvre, marque de son peuple. Devenue sénatrice, elle adopte des robes élégantes mais plus sobres. Courageuse, diplomate et profondément attachée à la démocratie, elle tombe amoureuse d'Anakin Skywalker et l'épouse en secret, défiant les règles de l'Ordre Jedi et du Sénat.",
        "titre": "Reine puis sénatrice de Naboo"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte ; style de combat acrobatique Ataru.",
        "citation": "La capacité de parler ne fait pas de toi un être intelligent.",
        "histoire": "Chargé de protéger la reine Amidala pendant l'invasion de Naboo, Qui-Gon découvre sur Tatooine le jeune Anakin Skywalker, esclave au potentiel immense, et le libère en gagnant une course de modules. Convaincu qu'il est l'Élu, il demande à le former malgré le refus du Conseil. Sur Naboo, il affronte Dark Maul aux côtés d'Obi-Wan et est mortellement blessé ; ses dernières paroles font promettre à son padawan de former Anakin. Après sa mort, il devient le premier Jedi à conserver sa conscience dans la Force et guide Yoda et Obi-Wan. Sa découverte d'Anakin et sa foi en la Force vivante influencent tous les événements qui suivent, bien au-delà de sa propre mort.",
        "nom": "Qui-Gon Jinn",
        "acteur": "Liam Neeson",
        "presentation": "Qui-Gon Jinn est un humain originaire de Coruscant, formé par le comte Dooku avant de devenir maître Jedi. Grand, barbu, cheveux longs grisonnants attachés en arrière, il porte la bure brune des Jedi avec une prestance tranquille. Esprit libre, il conteste souvent les décisions du Conseil Jedi, préférant écouter la Force vivante plutôt que les règles. Il croit en la prophétie de l'Élu destiné à rétablir l'équilibre de la Force, conviction qui guide ses derniers choix et change le destin de la galaxie entière.",
        "titre": "Maître Jedi rebelle, découvreur de l'Élu"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame violette, unique ; créateur du Vaapad.",
        "citation": "Cette fête est terminée.",
        "histoire": "Membre du Conseil Jedi, Mace Windu se méfie d'Anakin Skywalker et de son attachement, tout en reconnaissant ses talents. Général pendant la guerre des clones, il mène les Jedi à la bataille de Géonosis et décapite Jango Fett. Lorsqu'il découvre que le chancelier Palpatine est Dark Sidious, il vient l'arrêter avec trois maîtres Jedi et le domine en duel, avant qu'Anakin ne le trahisse en lui tranchant la main. Projeté par les éclairs de Force par la fenêtre, il meurt et l'Empire naît de cette nuit fatidique. Sa mort marque le point de non-retour : après elle, plus rien ne peut empêcher la proclamation de l'Empire et la purge des Jedi.",
        "nom": "Mace Windu",
        "acteur": "Samuel L. Jackson",
        "presentation": "Mace Windu est un humain originaire de Haruun Kal, entré dans l'Ordre Jedi dès l'enfance. Chauve, la peau brune, le regard perçant et la voix grave, il porte la bure brune des maîtres Jedi avec une autorité naturelle. Second membre le plus influent du Conseil après Yoda, il est réputé pour sa sévérité et son attachement aux règles de l'Ordre. Il a créé le Vaapad, une forme de combat qui canalise l'obscurité de l'adversaire, ce qui fait de lui l'un des duellistes les plus redoutés de la galaxie.",
        "titre": "Maître Jedi, membre du Conseil"
    },
    {
        "affiliation": "Jedi",
        "arme": "Deux sabres laser, lames vertes puis blanches, tenus en prise inversée.",
        "citation": "Je ne suis pas une Jedi.",
        "histoire": "Padawan d'Anakin, Ahsoka grandit sur les champs de bataille de la guerre des clones et devient une commandante respectée. Accusée à tort d'un attentat, elle quitte l'Ordre Jedi malgré son acquittement, blessée par la méfiance du Conseil. Elle survit à l'Ordre 66, aide la Rébellion naissante sous le nom de Fulcrum et affronte Dark Vador, découvrant qu'il est son ancien maître. Après la chute de l'Empire, elle cherche Ezra Bridger disparu et devient la mentor de Sabine Wren, affrontant le Grand Amiral Thrawn revenu d'exil. Son parcours, de padawan à guerrière indépendante, montre une autre voie que celle des Jedi, libre, lucide et profondément attachée aux autres.",
        "nom": "Ahsoka Tano",
        "acteur": "Rosario Dawson / Ashley Eckstein",
        "presentation": "Ahsoka Tano est une Togruta originaire de Shili, reconnaissable à sa peau orange, ses motifs blancs sur le visage et ses montrals rayés de bleu et blanc qui descendent sur ses épaules. Découverte enfant par Plo Koon, elle devient la padawan d'Anakin Skywalker pendant la guerre des clones. Agile et intrépide, elle manie deux sabres laser en prise inversée. Devenue adulte, elle porte des vêtements gris et un manteau, puis des lames blanches, signe qu'elle ne se réclame ni des Jedi ni des Sith, mais suit sa propre voie.",
        "titre": "Padawan d'Anakin, guerrière rebelle"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge ; éclairs de Force dévastateurs.",
        "citation": "Le pouvoir ! Le pouvoir absolu !",
        "histoire": "Apprenti de Dark Plagueis, qu'il assassine, Palpatine infiltre la République, provoque l'invasion de Naboo, la guerre des clones et l'Ordre 66, puis proclame l'Empire galactique dont il devient l'Empereur. Il fait d'Anakin son apprenti Dark Vador et règne par la terreur, construisant deux Étoiles de la Mort. Tué par Vador sur la seconde Étoile de la Mort, son esprit survit grâce à des rituels Sith sur Exegol, d'où il manipule le Premier Ordre, avant d'être définitivement détruit par Rey, sa propre petite-fille. Son plan, préparé pendant des décennies, reste la manipulation politique la plus réussie et la plus terrifiante de toute l'histoire de la galaxie.",
        "nom": "Palpatine / Dark Sidious",
        "acteur": "Ian McDiarmid",
        "presentation": "Sheev Palpatine est un humain de Naboo, sénateur puis chancelier suprême de la République, en réalité le Seigneur Sith Dark Sidious. Sous son apparence publique, c'est un vieil homme aux cheveux gris, au visage ridé et au sourire bienveillant, vêtu de robes sénatoriales sombres. Après son duel contre Mace Windu, les éclairs de Force déforment son visage en masque blafard et creusé, aux yeux jaunes de Sith. Il porte alors une simple bure noire à capuche. Patient, manipulateur et d'une cruauté absolue, il orchestre la chute de la République pendant des décennies.",
        "titre": "Empereur galactique, Seigneur Sith"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à double lame rouge ; jambes mécaniques après sa mutilation.",
        "citation": "Kenobi !",
        "histoire": "Envoyé par Sidious pour traquer la reine Amidala, Dark Maul tue Qui-Gon Jinn sur Naboo avant d'être coupé en deux par Obi-Wan. Il survit sur la planète décharge Lotho Minor, est retrouvé par son frère Savage Opress et reconstruit par Mère Talzin. Il fonde le Collectif de l'Ombre, prend le pouvoir sur Mandalore et tue Satine Kryze pour briser Obi-Wan, avant d'être capturé par Sidious. Il devient ensuite chef de Crimson Dawn, puis meurt enfin sur Tatooine, tué par Obi-Wan dans un duel éclair, en apprenant que l'Élu vengera les Sith. Sa survie impossible et sa haine tenace en font l'un des antagonistes les plus marquants, malgré sa première apparition très brève au cinéma.",
        "nom": "Dark Maul",
        "acteur": "Ray Park",
        "presentation": "Dark Maul est un Zabrak de Dathomir, élevé par les Sœurs de la Nuit puis entraîné dès l'enfance par Dark Sidious. Sa peau rouge et noire est couverte de tatouages Sith, sa tête est couronnée de petites cornes et ses yeux jaunes brûlent de haine. Il porte une bure noire et manie un sabre laser à double lame rouge, arme spectaculaire qu'il fait tournoyer comme un bâton. Coupé en deux par Obi-Wan, il survit grâce à sa haine et reçoit des jambes mécaniques, d'abord arachnéennes puis humanoïdes, devenant un criminel obsédé par la vengeance.",
        "titre": "Apprenti Sith, assassin de Qui-Gon Jinn"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Sabre laser à lame rouge à poignée courbée ; escrime Makashi.",
        "citation": "J'ai le double de votre âge, j'ai le double de votre expérience.",
        "histoire": "Déçu par la corruption du Sénat et la passivité des Jedi, Dooku quitte l'Ordre, devient l'apprenti de Dark Sidious et fonde la Confédération des Systèmes Indépendants. Il commande l'armée droïde pendant la guerre des clones, affronte Yoda, Obi-Wan et Anakin à plusieurs reprises et recrute Asajj Ventress comme assassin. Sur ordre de Sidious, il organise l'enlèvement du chancelier, puis est capturé par Anakin à bord de la Main Invisible : Palpatine ordonne son exécution, et Anakin le décapite, franchissant un pas de plus vers le côté obscur. Il n'était qu'un pion dans le plan de Sidious, sacrifié dès qu'Anakin a été prêt à prendre sa place aux côtés du maître Sith.",
        "nom": "Comte Dooku",
        "acteur": "Christopher Lee",
        "presentation": "Le comte Dooku est un humain de Serenno, ancien maître Jedi formé par Yoda, devenu le Seigneur Sith Dark Tyranus. Grand, élégant, cheveux et barbe blancs impeccablement taillés, il porte une tunique sombre et une cape doublée de soie, avec l'allure d'un aristocrate. Son sabre laser à lame rouge possède une poignée courbée, adaptée à son style d'escrime précis et raffiné, le Makashi. Orateur charismatique, il dénonce la corruption de la République et rallie des milliers de systèmes à la cause séparatiste, sans révéler qu'il sert Sidious.",
        "titre": "Chef séparatiste, Dark Tyranus"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Quatre sabres laser volés aux Jedi, maniés par ses bras dédoublés.",
        "citation": "Je suis le général Grievous, commandant suprême des armées droïdes.",
        "histoire": "Guerrier kaleesh mutilé dans un attentat orchestré par Dooku, Grievous accepte de devenir le commandant des armées droïdes séparatistes en échange d'un corps mécanique. Formé au sabre laser par le comte Dooku, il collectionne les armes des Jedi tués et sème la terreur pendant la guerre des clones. Il enlève le chancelier Palpatine au-dessus de Coruscant, puis se réfugie sur Utapau. Obi-Wan Kenobi le traque, lui arrache sa cuirasse et l'achève au blaster, tirant dans ses organes exposés : une fin peu glorieuse pour un tueur de Jedi. Sa mort, quelques heures avant l'Ordre 66, marque la fin de la guerre des clones et le début de la chute des Jedi.",
        "nom": "Général Grievous",
        "acteur": "Matthew Wood",
        "presentation": "Le général Grievous est un Kaleesh dont le corps brisé a été reconstruit en cyborg par les Séparatistes. Il ne reste de lui que ses yeux jaunes reptiliens, son cerveau et quelques organes, enfermés dans une armure de plaques blanches et grises aux allures de squelette. Ses bras mécaniques peuvent se dédoubler pour manier quatre sabres laser à la fois, trophées pris sur les Jedi qu'il a tués. Il tousse constamment, ses poumons organiques étant fragiles, et se déplace parfois à quatre pattes comme une araignée mécanique terrifiante.",
        "titre": "Commandant suprême des armées droïdes"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Armure mandalorienne en beskar, jetpack, deux pistolets blaster Westar-34.",
        "citation": "Je suis juste un homme simple qui essaie de se débrouiller dans l'univers.",
        "histoire": "Recruté pour fournir son ADN aux cloneurs de Kamino, Jango Fett vit caché avec Boba pendant la création de la Grande Armée. Chargé d'assassiner Padmé Amidala, il est traqué par Obi-Wan Kenobi de Coruscant à Kamino puis à Géonosis, où il affronte le Jedi sous la pluie. Lors de la bataille de Géonosis, il tue un Jedi dans l'arène avant d'être décapité par Mace Windu. Son fils Boba ramasse son casque, héritant de son armure, de son vaisseau et de sa profession de chasseur de primes. Son héritage est immense : des millions de soldats clones portent son visage, et son fils devient une légende de la chasse aux primes.",
        "nom": "Jango Fett",
        "acteur": "Temuera Morrison",
        "presentation": "Jango Fett est un humain mandalorien, considéré comme le meilleur chasseur de primes de la galaxie à son époque. Visage bronzé, cheveux noirs courts, cicatrice sur le visage, il porte une armure mandalorienne en beskar argenté et bleu, casque en T caractéristique, jetpack dorsal et pistolets blaster jumeaux. Engagé par le comte Dooku, il sert de modèle génétique à l'armée de clones de la République, en échange d'un clone non modifié qu'il élève comme son fils : Boba. Froid, professionnel et méthodique, il ne laisse jamais une cible lui échapper.",
        "titre": "Chasseur de primes mandalorien, modèle des clones"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Armure mandalorienne verte en beskar, jetpack, carabine blaster EE-3.",
        "citation": "Il ne sert à rien mort.",
        "histoire": "Orphelin après la mort de Jango à Géonosis, Boba devient le chasseur de primes le plus craint de l'Empire, engagé par Dark Vador pour traquer le Faucon Millenium. Il livre Han Solo congelé à Jabba, puis tombe dans la fosse du Sarlacc pendant la bataille de la barge. Il survit, est recueilli par les Tuskens et aide Din Djarin à récupérer Grogu en échange de son armure. Il prend ensuite le pouvoir à Mos Espa comme daimyo, tentant de régner avec respect plutôt que par la peur. D'abord personnage mystérieux et silencieux, il devient avec le temps un antihéros respecté, cherchant sa place dans une galaxie qui l'a abandonné.",
        "nom": "Boba Fett",
        "acteur": "Temuera Morrison",
        "presentation": "Boba Fett est un humain, clone non modifié de Jango Fett, élevé comme son fils sur Kamino. Il hérite de l'armure mandalorienne de son père, repeinte en vert olive, cabossée et marquée par les combats, avec casque en T, jetpack, lance-flammes au poignet et viseur télémétrique. Silencieux et méthodique, il parle peu et ne rate jamais sa cible. Après sa chute dans le Sarlacc, son visage porte des cicatrices d'acide et il marche avec un bâton gaffi de Tusken, avant de récupérer son armure et de régner sur Tatooine.",
        "titre": "Chasseur de primes légendaire, daimyo de Mos Espa"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Petit blaster élégant ; surtout son charme et son sens du bluff.",
        "citation": "Ce n'est pas de ma faute !",
        "histoire": "Administrateur de la Cité des Nuages, Lando accueille Han Solo puis le livre à Dark Vador sous la menace impériale, avant de se retourner contre l'Empire et d'aider Leia et Chewbacca à s'échapper. Il rejoint la Rébellion, participe à la libération de Han chez Jabba déguisé en garde, puis devient général et pilote le Faucon Millenium lors de l'attaque de la seconde Étoile de la Mort, qu'il détruit avec Wedge Antilles. Des décennies plus tard, il rallie la galaxie entière contre le Premier Ordre à Exegol. De joueur égoïste à général rebelle, son parcours prouve qu'on peut toujours choisir le bon camp, même après avoir trahi ses amis.",
        "nom": "Lando Calrissian",
        "acteur": "Billy Dee Williams",
        "presentation": "Lando Calrissian est un humain originaire de Socorro, joueur professionnel, contrebandier et homme d'affaires charmeur. Élégant, moustachu, cheveux noirs ondulés, il porte des capes doublées de couleurs vives, des chemises impeccables et un sourire désarmant. Ancien propriétaire du Faucon Millenium, perdu au sabacc contre Han Solo, il devient baron administrateur de la Cité des Nuages de Bespin. Derrière son charme de séducteur se cache un calculateur qui sait quand miser, quand bluffer et, finalement, quand risquer sa vie pour ses amis.",
        "titre": "Joueur, baron de la Cité des Nuages, général rebelle"
    },
    {
        "affiliation": "Résistance",
        "arme": "Sabre laser bleu, puis sabre jaune à lame unique ; bâton de pilleuse.",
        "citation": "Je suis Rey Skywalker.",
        "histoire": "Rey rencontre BB-8, puis Finn, et fuit Jakku à bord du Faucon Millenium. Sur Takodana, le sabre de Luke Skywalker l'appelle et réveille ses visions. Capturée par Kylo Ren, elle résiste à son interrogatoire mental et découvre ses pouvoirs. Elle affronte Kylo sur la base Starkiller, puis retrouve Luke sur Ahch-To pour être formée. Déçue par son refus, elle cherche à ramener Ben Solo vers la lumière. Elle apprend qu'elle est la petite-fille de Palpatine, affronte l'Empereur ressuscité sur Exegol avec l'aide des Jedi du passé, puis prend le nom de Rey Skywalker. Son parcours montre qu'une héroïne peut naître de nulle part, choisir sa famille et porter l'espoir des Jedi sans hériter de leur passé.",
        "nom": "Rey",
        "acteur": "Daisy Ridley",
        "presentation": "Rey est une humaine née de parents inconnus et abandonnée enfant sur Jakku, planète désertique couverte d'épaves de vaisseaux. Elle y survit en récupérant des pièces qu'elle échange contre des rations. Jeune femme mince aux cheveux bruns attachés en trois chignons, elle porte des vêtements de lin beige, des bandes aux bras et un bâton dans le dos. Son regard déterminé et son agilité de grimpeuse trahissent une vie rude. Sensible à la Force sans le savoir, elle possède un talent naturel pour la mécanique et le pilotage.",
        "titre": "Pilleuse d'épaves devenue Jedi"
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Sabre laser rouge à garde croisée, lame instable et crépitante.",
        "citation": "Laisse mourir le passé. Tue-le, s'il le faut.",
        "histoire": "Manipulé dès l'enfance par Snoke, Ben croit que Luke a tenté de le tuer et détruit son temple Jedi. Il rejoint le Premier Ordre et devient Kylo Ren, obsédé par l'héritage de Vador. Il tue son père Han Solo sur la base Starkiller, sans trouver la paix espérée. Son lien télépathique avec Rey le trouble profondément. Il assassine Snoke, prend le pouvoir, mais échoue à rallier Rey. Après la mort de Leia, il renonce au côté obscur, redevient Ben Solo, aide Rey contre Palpatine sur Exegol et se sacrifie pour la ramener à la vie. Son histoire est celle d'un enfant déchiré entre deux héritages, qui ne trouve la paix qu'en redevenant simplement Ben, loin du masque.",
        "nom": "Kylo Ren / Ben Solo",
        "acteur": "Adam Driver",
        "presentation": "Ben Solo est un humain, fils de Han Solo et de la générale Leia Organa, formé comme Jedi par son oncle Luke Skywalker. Grand et mince, il a de longs cheveux noirs, un visage pâle marqué d'une cicatrice et des yeux sombres tourmentés. Sous le nom de Kylo Ren, il porte une tenue noire, une cape déchirée et un masque métallique à la voix déformée, hommage à Dark Vador. Son sabre à lame rouge instable crépite, avec deux petites lames latérales formant une garde en croix.",
        "titre": "Maître des Chevaliers de Ren, fils de Han Solo et Leia Organa"
    },
    {
        "affiliation": "Résistance",
        "arme": "Blaster F-11D de stormtrooper, puis fusil blaster de la Résistance.",
        "citation": "Je m'appelle Finn, et je suis aux commandes, Phasma !",
        "histoire": "Lors du massacre du village de Tuanul sur Jakku, FN-2187 refuse de tirer et décide de fuir. Il libère le pilote Poe Dameron, qui lui donne le nom de Finn, puis s'écrase sur Jakku et rencontre Rey. Il rejoint la Résistance, participe à la destruction de la base Starkiller et affronte Kylo Ren au sabre laser. Blessé, il se réveille déterminé à protéger ses amis. Il infiltre le Supremacy, affronte Phasma, mène la charge sur Crait, puis découvre sa sensibilité à la Force et devient général aux côtés de Poe lors de la bataille d'Exegol. Son évolution, du soldat sans nom au général, prouve que même les instruments du Premier Ordre peuvent choisir la liberté et devenir des héros.",
        "nom": "Finn",
        "acteur": "John Boyega",
        "presentation": "Finn est un humain enlevé enfant par le Premier Ordre et élevé comme stormtrooper sous le matricule FN-2187, sans famille ni nom. Jeune homme noir aux cheveux courts, au visage expressif et au sourire nerveux, il porte d'abord l'armure blanche impeccable des soldats du Premier Ordre. Après sa désertion, il adopte une veste en cuir brun, celle de Poe Dameron, et des vêtements civils de rebelle. Courageux mais souvent dépassé, il apprend vite et se révèle un tireur et un combattant de plus en plus assuré.",
        "titre": "Stormtrooper déserteur devenu héros de la Résistance"
    },
    {
        "affiliation": "Résistance",
        "arme": "X-wing T-70 noir et orange, blaster de pilote.",
        "citation": "Je peux piloter n'importe quoi.",
        "histoire": "Poe récupère la carte menant à Luke Skywalker sur Jakku, mais est capturé par Kylo Ren. Libéré par Finn, il mène l'attaque qui détruit la base Starkiller. Lors de l'évacuation de D'Qar, son insubordination coûte cher à la Résistance et Leia le rétrograde. Il apprend le commandement, mène les survivants sur Crait, puis devient général avec Finn. Ancien contrebandier de l'épice de Kijimi, il affronte son passé, rallie la flotte citoyenne sur Exegol et conduit la Résistance à la victoire contre le Dernier Ordre. Son parcours le transforme de pilote tête brûlée en chef responsable, capable de penser à la survie des siens avant la victoire immédiate.",
        "nom": "Poe Dameron",
        "acteur": "Oscar Isaac",
        "presentation": "Poe Dameron est un humain né sur Yavin 4, fils d'un soldat rebelle et d'une pilote de l'Alliance, élevé dans le souvenir de la Rébellion. Homme brun aux cheveux bouclés, barbe de quelques jours et sourire charmeur, il porte la combinaison de vol orange des pilotes de la Résistance, avec casque blanc et rouge. Son droïde BB-8 l'accompagne partout. Téméraire, drôle et loyal, il est considéré comme le meilleur pilote de la galaxie, capable de manœuvres impossibles aux commandes de son X-wing noir et orange.",
        "titre": "Meilleur pilote de la Résistance"
    },
    {
        "affiliation": "Résistance",
        "arme": "Outils de réparation, grappins, projection holographique et chocs électriques.",
        "citation": "",
        "histoire": "Sur Jakku, Poe confie à BB-8 la carte menant à Luke Skywalker avant d'être capturé. Le droïde rencontre Rey, puis Finn, et fuit le Premier Ordre jusqu'à Takodana. Il retrouve Poe, participe à l'attaque de la base Starkiller et complète la carte grâce à R2-D2. Il accompagne ensuite Rey et Finn dans leurs missions, répare le Faucon Millenium, aide à infiltrer les vaisseaux ennemis et soutient la Résistance jusqu'à Exegol. Petit mais indispensable, BB-8 est le cœur mécanique et affectif de l'équipe. Sa loyauté et son courage rappellent que les droïdes de la saga sont de vrais personnages, avec leurs peurs, leurs joies et leur héroïsme.",
        "nom": "BB-8",
        "acteur": "",
        "presentation": "BB-8 est un droïde astromech de la série BB, assemblé pour servir de copilote et de mécanicien à Poe Dameron. Son corps est une sphère blanche et orange qui roule sur elle-même, surmontée d'une petite tête en dôme avec un grand œil noir et des antennes. Il communique en bips et sifflements expressifs, projette des hologrammes et cache divers outils dans des compartiments. Brave, fidèle et parfois anxieux, il peut rouler très vite, se stabiliser dans un cockpit et même réparer un X-wing en plein combat spatial.",
        "titre": "Droïde astromech de Poe Dameron"
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Pouvoirs du côté obscur : télékinésie, éclairs et manipulation mentale.",
        "citation": "Approche, mon enfant.",
        "histoire": "Créé sur Exegol par les cultistes Sith, Snoke prend la tête du Premier Ordre après la chute de l'Empire. Il séduit Ben Solo dès son enfance, le pousse vers le côté obscur et en fait Kylo Ren. Il ordonne la construction de la base Starkiller et la destruction du système Hosnian, capitale de la Nouvelle République. Obsédé par Luke Skywalker, il traque la Résistance à travers la galaxie. Lors de la confrontation dans sa salle du trône, Kylo Ren le tue par surprise avec le sabre de Rey, puis prend sa place comme guide suprême. Sa mort brutale révèle qu'il n'était qu'un instrument de Palpatine, une ombre destinée à préparer le retour du véritable Empereur Sith.",
        "nom": "Snoke",
        "acteur": "Andy Serkis",
        "presentation": "Snoke est un être humanoïde très grand et décharné, créé par l'empereur Palpatine comme marionnette pour diriger le Premier Ordre depuis l'ombre. Sa peau pâle et marquée de cicatrices, son crâne chauve déformé et ses yeux bleus perçants lui donnent un aspect de cadavre vivant. Il porte une robe dorée luxueuse et siège sur un trône immense à bord de son vaisseau amiral, le Supremacy. Puissant utilisateur du côté obscur, il parle d'une voix lente et méprisante, manipulant Kylo Ren comme un enfant.",
        "titre": "Guide suprême du Premier Ordre"
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Blaster d'officier et commandement des flottes du Premier Ordre.",
        "citation": "Aujourd'hui, c'est la fin de la République !",
        "histoire": "Hux commande la base Starkiller et prononce le discours précédant la destruction du système Hosnian, qui anéantit la Nouvelle République. Il traque la Résistance, utilise un dispositif de suivi en hyperespace et tente de détruire la flotte rebelle. Humilié par Kylo Ren devenu guide suprême, il complote contre lui et devient l'espion secret de la Résistance, non par conviction mais par haine de Kylo. Il aide Finn et Poe à s'échapper, puis est démasqué et exécuté par le général Pryde sur le vaisseau de commandement du Dernier Ordre. Son destin illustre la fragilité du Premier Ordre, rongé de l'intérieur par les rivalités de chefs incapables de se faire confiance durablement.",
        "nom": "Général Hux",
        "acteur": "Domhnall Gleeson",
        "presentation": "Armitage Hux est un humain, fils d'un officier impérial, élevé dans le fanatisme du Premier Ordre dont il devient le plus jeune général. Homme mince aux cheveux roux coiffés en arrière, visage pâle et regard dur, il porte l'uniforme noir impeccable des officiers, avec manteau long et gants. Orateur exalté, il rêve de détruire la République et de surpasser les exploits de l'Empire. Il méprise Kylo Ren, rivalise avec lui pour la faveur de Snoke et se montre cruel, ambitieux et lâche sous pression.",
        "titre": "Commandant fanatique du Premier Ordre"
    },
    {
        "affiliation": "Premier Ordre",
        "arme": "Fusil blaster F-11D chromé et lance de combat.",
        "citation": "Tu as toujours été un insecte.",
        "histoire": "Phasma supervise l'entraînement des stormtroopers, dont Finn, et remarque son refus de tirer sur Jakku. Capturée par Han Solo et Finn sur la base Starkiller, elle abaisse les boucliers sous la menace pour sauver sa vie, puis est jetée dans un compacteur à ordures. Elle s'en échappe, tue les témoins de sa lâcheté et poursuit Finn. Lors de l'infiltration du Supremacy, elle affronte Finn en duel, perd un œil sous son casque brisé et tombe dans les flammes du vaisseau en destruction, apparemment tuée. Son armure chromée cachait une survivante prête à trahir tous ses principes, ce qui fait d'elle le symbole de la peur du Premier Ordre.",
        "nom": "Capitaine Phasma",
        "acteur": "Gwendoline Christie",
        "presentation": "Phasma est une humaine originaire de Parnassos, planète primitive où elle a survécu par la force avant de rejoindre le Premier Ordre. Grande et imposante, elle porte une armure de stormtrooper chromée unique, récupérée sur un yacht de Naboo, avec cape noire bordée de rouge et casque brillant sans visage visible. Cette armure reflète les tirs et la rend reconnaissable entre tous. Froide, brutale et obsédée par sa survie, elle commande les stormtroopers d'une main de fer et punit sans pitié la moindre faiblesse.",
        "titre": "Commandante des stormtroopers du Premier Ordre"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Jetpack, connaissances millénaires et sensibilité à la Force.",
        "citation": "Si tu vis assez longtemps, tu vois les mêmes yeux chez des gens différents.",
        "histoire": "Maz a traversé les siècles, vu naître et tomber la République, l'Empire et le Premier Ordre, tout en collectionnant des artefacts, dont le sabre laser de Luke Skywalker. Quand Rey, Finn et Han Solo arrivent chez elle, elle reconnaît la peur de Rey et lui explique que la Force l'appelle. Son château est détruit par le Premier Ordre, mais elle survit et aide la Résistance depuis ses ruines, conseillant Finn et Poe. Elle assiste à la victoire finale sur Ajan Kloss et remet à Chewbacca la médaille qu'il méritait depuis Yavin. Sa longévité en fait une mémoire vivante de la galaxie, témoin de cycles qui se répètent et de héros qui se ressemblent toujours.",
        "nom": "Maz Kanata",
        "acteur": "Lupita Nyong'o",
        "presentation": "Maz Kanata est une petite humanoïde à la peau orange, âgée de plus de mille ans, originaire d'un monde inconnu et installée sur Takodana. Minuscule, ridée, elle porte de grandes lunettes grossissantes qui agrandissent ses yeux, des vêtements colorés de pirate et de nombreux bijoux. Sensible à la Force sans être Jedi, elle tient un château-cantine où contrebandiers, chasseurs de primes et voyageurs de toute la galaxie se retrouvent. Sage, directe et maternelle, elle lit les gens d'un regard et dit toujours ce qu'ils ont besoin d'entendre.",
        "titre": "Pirate et tenancière millénaire de Takodana"
    },
    {
        "affiliation": "Résistance",
        "arme": "Blaster de la Résistance et talents de mécanicienne et de pirate informatique.",
        "citation": "C'est ainsi que nous gagnerons : en sauvant ce que nous aimons.",
        "histoire": "Après la mort de sa sœur Paige dans la bataille de D'Qar, Rose empêche Finn de déserter et part avec lui sur Canto Bight chercher un décodeur pour désactiver le suivi du Premier Ordre. Trahie par DJ, elle infiltre le Supremacy, affronte Phasma et s'échappe. Sur Crait, elle sauve Finn qui voulait se sacrifier contre le canon, en percutant son speeder. Blessée, elle survit et devient un pilier de la Résistance, étudiant les plans des destroyers du Dernier Ordre avant la bataille finale d'Exegol. Son histoire donne un visage aux gens ordinaires de la galaxie, ceux qui se battent sans sabre laser mais avec un cœur immense.",
        "nom": "Rose Tico",
        "acteur": "Kelly Marie Tran",
        "presentation": "Rose Tico est une humaine née sur Hays Minor, planète minière exploitée et ruinée par le Premier Ordre, ce qui l'a poussée à rejoindre la Résistance avec sa sœur Paige. Petite, aux cheveux noirs coupés courts et au visage rond et expressif, elle porte une combinaison de mécanicienne et un pendentif en forme de croissant, moitié de celui de sa sœur. D'abord timide et admirative des héros, elle se révèle courageuse, ingénieuse et profondément idéaliste, convaincue qu'on gagne en protégeant ce qu'on aime.",
        "titre": "Mécanicienne et héroïne de la Résistance"
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Armure en beskar, fusil Amban désintégrateur, blaster, jetpack et sabre noir temporairement.",
        "citation": "C'est la Voie.",
        "histoire": "Chasseur de primes de la Guilde, Din accepte un contrat impérial et découvre que sa cible est un enfant, Grogu. Il le sauve, devient fugitif et cherche les Jedi pour le leur confier. Il affronte Moff Gideon, perd son vaisseau, rencontre Ahsoka Tano, puis Boba Fett, et libère Grogu avec l'aide de Bo-Katan et de Luke Skywalker. Séparé de l'enfant, il le retrouve, choisit de le garder, rachète sa faute d'avoir retiré son casque en se baignant dans les Eaux vivantes de Mandalore et participe à la reconquête de la planète. Son parcours transforme un chasseur solitaire en père et en Mandalorien complet, capable de choisir l'amour plutôt que la rigidité du Credo.",
        "nom": "Din Djarin",
        "acteur": "Pedro Pascal",
        "presentation": "Din Djarin est un humain originaire d'Aq Vetina, sauvé enfant par des Mandaloriens pendant les Guerres des clones et élevé selon leur Credo. Il ne retire jamais son casque en public, conformément à la Voie. Son armure en beskar argenté, forgée pièce par pièce, comprend casque en T, jetpack, cape sombre et armes intégrées aux avant-bras. Chasseur de primes taciturne et redoutable, il parle peu, agit vite et protège farouchement ceux qu'il prend sous son aile, surtout l'enfant Grogu qu'il adopte comme un fils.",
        "titre": "Le Mandalorien, chasseur de primes"
    },
    {
        "affiliation": "Jedi",
        "arme": "La Force : télékinésie, guérison et bouclier ; cotte de mailles en beskar.",
        "citation": "",
        "histoire": "Caché pendant des décennies, Grogu devient la cible de vestiges impériaux qui veulent son sang riche en midi-chloriens. Din Djarin le sauve et devient son père adoptif, le protégeant des chasseurs de primes et de Moff Gideon. Grogu utilise la Force pour guérir, repousser un rhinocéros des sables et contacter d'autres Jedi depuis le temple de Tython. Luke Skywalker le prend comme padawan, mais Grogu choisit de revenir auprès de Din. Il reçoit une cotte de mailles en beskar, apprend la Voie mandalorienne et est officiellement adopté comme Din Grogu. Son choix entre la voie Jedi et la Voie mandalorienne montre qu'il peut hériter des deux mondes sans renier aucun de ses protecteurs.",
        "nom": "Grogu",
        "acteur": "",
        "presentation": "Grogu est un enfant de la même espèce mystérieuse que Yoda, âgé d'environ cinquante ans mais encore bébé, né avant la chute de la République. Petit être vert aux très grandes oreilles, aux grands yeux noirs et aux petites mains à trois doigts, il porte une longue robe beige trop grande pour lui. Il communique par gazouillis, adore manger des grenouilles et des œufs, et utilise la Force instinctivement pour soulever des objets ou guérir. Formé au Temple Jedi, il a survécu à l'Ordre 66 grâce à un protecteur inconnu.",
        "titre": "L'Enfant, jeune padawan sensible à la Force"
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Double blaster WESTAR-35, armure mandalorienne, jetpack et sabre noir.",
        "citation": "Mandalore doit redevenir une seule nation.",
        "histoire": "Bo-Katan combat d'abord avec la Death Watch, puis contre Maul qui usurpe Mandalore. Pendant l'Empire, elle mène la résistance mandalorienne et reçoit le sabre noir de Sabine Wren, devenant cheffe de son peuple. La Purge impériale dévaste Mandalore et Gideon lui arrache le sabre noir. Elle cherche à le récupérer, croise Din Djarin, l'aide contre Gideon et finit par brandir à nouveau le sabre. Elle rallie les clans, y compris les Enfants de la Watch, mène la reconquête de Mandalore et rallume la Grande Forge. Son obstination finit par payer : elle voit son peuple revenir sur Mandalore et rallumer la forge, symbole d'une culture qui refuse de mourir.",
        "nom": "Bo-Katan Kryze",
        "acteur": "Katee Sackhoff",
        "presentation": "Bo-Katan Kryze est une humaine mandalorienne, sœur de la duchesse Satine, ancienne membre de la Death Watch devenue cheffe de la résistance mandalorienne. Femme aux cheveux roux courts, visage fier et regard déterminé, elle porte une armure mandalorienne bleue et grise avec casque à antenne, jetpack et blasters aux hanches. Contrairement aux Enfants de la Watch, elle retire son casque librement. Leader née, stratège et combattante redoutable, elle porte le poids de la destruction de Mandalore et rêve de réunifier son peuple dispersé.",
        "titre": "Héritière de Mandalore"
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Marteau de forge, pinces de forgeronne et armure mandalorienne dorée.",
        "citation": "C'est la Voie.",
        "histoire": "L'Armurière forge l'armure en beskar de Din Djarin et le charge de protéger Grogu comme un enfant trouvé. Quand l'Empire attaque Nevarro, elle couvre la retraite des siens et disparaît. Elle réapparaît comme guide des survivants, juge Din pour avoir retiré son casque et lui indique le chemin de la rédemption dans les Eaux vivantes de Mandalore. Elle accueille Bo-Katan, l'autorise à retirer son casque pour rallier les clans, puis participe à la reconquête de Mandalore et forge de nouvelles armures pour la génération suivante. Son rôle dépasse la forge : elle garde l'âme des Mandaloriens et sait assouplir la tradition quand la survie du peuple l'exige vraiment.",
        "nom": "L'Armurière",
        "acteur": "Emily Swallow",
        "presentation": "L'Armurière est une humaine mandalorienne, cheffe spirituelle et forgeronne du clan des Enfants de la Watch caché sur Nevarro. On ne voit jamais son visage : elle porte un casque doré à cornes, une armure sombre et un tablier de forge, avec des outils et un marteau à la ceinture. Calme, solennelle et d'une autorité naturelle, elle forge le beskar, interprète le Credo et guide les siens par des phrases courtes et définitives. Sa forge, ses flammes et ses gestes précis font d'elle le cœur vivant de la tradition mandalorienne.",
        "titre": "Forgeronne et guide spirituelle des Enfants de la Watch"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre noir, blaster, armure en beskar sombre et dark troopers.",
        "citation": "Vous avez quelque chose que je veux.",
        "histoire": "Gideon participe à la Purge de Mandalore, s'empare du sabre noir et règne sur la Bordure extérieure. Il fait capturer Grogu pour utiliser son sang et créer des soldats sensibles à la Force, voire des clones de lui-même. Il affronte Din Djarin, perd son croiseur et le sabre noir, puis est livré à la Nouvelle République avant de s'évader. Il installe une base secrète sur Mandalore même, prépare une armée en armures de beskar et tente d'écraser la reconquête mandalorienne, mais meurt dans l'explosion de sa base. Sa chute marque la fin de son rêve de créer une armée parfaite mêlant beskar, discipline impériale et pouvoir de la Force brute.",
        "nom": "Moff Gideon",
        "acteur": "Giancarlo Esposito",
        "presentation": "Gideon est un humain, ancien officier du Bureau de la sécurité impériale devenu moff et seigneur de guerre après la chute de l'Empire. Homme noir à la moustache soignée et au regard froid, il porte un uniforme impérial noir rehaussé d'une cape, puis une armure sombre inspirée des Mandaloriens avec casque à cornes. Élégant, cultivé et d'une cruauté calculée, il connaît les traditions mandaloriennes mieux que beaucoup d'entre eux. Il commande des death troopers, des dark troopers et une flotte cachée, obsédé par le pouvoir et le contrôle.",
        "titre": "Seigneur de guerre impérial"
    },
    {
        "affiliation": "Nouvelle République",
        "arme": "Blaster lourd de soldate de choc et force physique exceptionnelle.",
        "citation": "Je suis d'Alderaan.",
        "histoire": "Après la guerre, Cara se retire sur Sorgan où elle rencontre Din Djarin et Grogu et aide à défendre un village de fermiers contre des pillards. Elle rejoint ensuite Din pour libérer Nevarro de la Guilde, puis affronte les troupes de Moff Gideon. Devenue marshall de la Nouvelle République sur Nevarro, elle protège la planète, aide à libérer Grogu et capture Gideon. Son passé d'Alderaanienne nourrit sa haine de l'Empire et sa fidélité envers ses amis, pour lesquels elle est prête à tout risquer. Son parcours, d'Alderaan détruite à Nevarro libérée, incarne la résilience de ceux qui ont tout perdu mais continuent de protéger les autres.",
        "nom": "Cara Dune",
        "acteur": "Gina Carano",
        "presentation": "Carasynthia Dune est une humaine originaire d'Alderaan, planète détruite par l'Étoile de la Mort, ce qui a fait d'elle une combattante acharnée de la Rébellion. Femme grande et très musclée, cheveux noirs rasés sur un côté, tatouage de l'Alliance sur le bras, elle porte une armure légère de soldate et un énorme blaster. Ancienne soldate de choc, elle a traqué les officiers impériaux après Endor avant de devenir mercenaire. Directe, loyale et redoutable au corps à corps, elle ne recule devant aucun combat.",
        "titre": "Ancienne soldate de choc de la Rébellion"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Blaster de notable et réseau de la Guilde des chasseurs de primes.",
        "citation": "Je peux arranger ça.",
        "histoire": "Greef donne à Din Djarin le contrat impérial sur Grogu, puis ordonne sa traque quand Din trahit la Guilde. Blessé puis guéri par Grogu, il change de camp et aide à libérer Nevarro de l'Empire. Il devient magistrat, transforme Nevarro en ville prospère et indépendante, refuse les offres impériales et de pirates. Attaqué par le roi pirate Gorian Shard, il est secouru par les Mandaloriens, leur offre des terres sur Nevarro et devient haut magistrat, symbole d'une Bordure extérieure qui apprend à se gouverner elle-même. Sa transformation, du chef de guilde opportuniste au haut magistrat respecté, montre que la Bordure extérieure peut changer sans renier son passé.",
        "nom": "Greef Karga",
        "acteur": "Carl Weathers",
        "presentation": "Greef Karga est un humain, ancien magistrat devenu chef de la Guilde des chasseurs de primes sur Nevarro, planète volcanique de la Bordure extérieure. Homme noir d'âge mûr, barbe grisonnante, cheveux courts et sourire de négociateur, il porte des vêtements élégants de notable et une cape. Charmeur, opportuniste mais capable de loyauté, il connaît tous les chasseurs, tous les contrats et tous les prix. Sa voix grave et son sens des affaires font de lui un intermédiaire incontournable, avant qu'il ne devienne un vrai dirigeant respecté.",
        "titre": "Chef de la Guilde, puis haut magistrat de Nevarro"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil de précision MK sniper et blasters ; abdomen cybernétique.",
        "citation": "Je ne manque jamais.",
        "histoire": "Fennec travaille pour les plus offrants, y compris des syndicats du crime, avant d'être traquée par Din Djarin sur Tatooine et laissée pour morte. Boba Fett la sauve, et elle devient son bras droit. Elle l'aide à récupérer son armure, à affronter l'Empire sur Tython et Morak, puis à prendre le pouvoir sur Tatooine après la mort de Bib Fortuna. Comme exécutrice de Boba, elle négocie avec les familles criminelles, élimine les chefs du Syndicat Pyke et protège Mos Espa pendant la guerre contre les Pykes. Sa loyauté envers Boba Fett, née d'une dette de vie, devient une vraie amitié et fait d'elle la gardienne la plus sûre de Tatooine.",
        "nom": "Fennec Shand",
        "acteur": "Ming-Na Wen",
        "presentation": "Fennec Shand est une humaine originaire de Mid Rim, assassin et mercenaire redoutée dans toute la galaxie. Femme asiatique aux cheveux noirs attachés, visage fin et regard perçant, elle porte une tenue sombre et orange de tireuse d'élite, avec fusil à longue portée dans le dos. Après avoir été laissée pour morte sur Tatooine, Boba Fett la sauve en remplaçant son ventre par des pièces mécaniques. Calme, précise et loyale envers ceux qui l'ont aidée, elle ne manque presque jamais sa cible.",
        "titre": "Assassin et mercenaire d'élite"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Doubles blasters LL-30, bottes à propulseurs et gadgets de chasseur.",
        "citation": "Je suis un homme d'affaires, pas un héros.",
        "histoire": "Pendant les Guerres des clones, Cad Bane infiltre le Temple Jedi, vole un holocron, capture des enfants sensibles à la Force pour Sidious et affronte Obi-Wan et Anakin. Il prend le Sénat en otage, échappe aux Jedi à plusieurs reprises et forme un temps le jeune Boba Fett. Sous l'Empire, il traque les clones déserteurs et Omega pour les Kaminoens, puis affronte Fennec Shand. Engagé par le Syndicat Pyke contre Boba Fett sur Tatooine, il blesse Cobb Vanth, puis est tué par Boba lors du duel final de Mos Espa. Sa légende survit à sa mort : il reste le chasseur de primes que même les Jedi et les Sith prenaient au sérieux.",
        "nom": "Cad Bane",
        "acteur": "Corey Burton",
        "presentation": "Cad Bane est un Duros, alien à la peau bleue, aux grands yeux rouges sans pupilles et au long visage, originaire de Duro. Il porte un large chapeau, un manteau sombre, des bottes à propulseurs et des tubes respiratoires sur les joues qui le protègent des Jedi. Chasseur de primes le plus craint des Guerres des clones, il a travaillé pour Dark Sidious, les Hutts et l'Empire. Froid, patient et d'une précision mortelle au blaster, il ne connaît ni peur ni loyauté, seulement le prix du contrat.",
        "titre": "Chasseur de primes duros légendaire"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Blasters intégrés, bras rotatifs et protocole d'autodestruction.",
        "citation": "Je suis un droïde infirmier, je ne peux pas être capturé.",
        "histoire": "IG-11 reçoit le même contrat que Din Djarin sur Grogu et tente de tuer l'enfant sur Arvala-7 avant d'être détruit par Din. Kuiil le répare et le reprogramme pour protéger plutôt que tuer. Il rejoint la mission de Nevarro, soigne les blessés, puis se sacrifie en s'autodétruisant au milieu des stormtroopers pour permettre à Din, Grogu et leurs amis de fuir par la rivière de lave. Reconstruit plus tard comme statue puis comme droïde de police de Nevarro, il symbolise que même une machine peut changer. Son sacrifice et sa reconstruction en font un symbole de Nevarro, preuve qu'une programmation peut être dépassée par les actes et les choix.",
        "nom": "IG-11",
        "acteur": "Taika Waititi",
        "presentation": "IG-11 est un droïde assassin de la série IG, grand et mince, au corps métallique gris, à la tête cylindrique percée d'yeux rouges et aux longs bras articulés capables de pivoter à 360 degrés. Conçu pour tuer, il parle d'une voix calme et logique, énonçant ses protocoles avec un humour involontaire. Reprogrammé par Kuiil comme droïde infirmier et protecteur, il apprend à servir le thé, à soigner et à défendre Grogu. Son apparence menaçante contraste avec sa douceur nouvelle, mais ses réflexes de combat restent redoutables.",
        "titre": "Droïde assassin devenu protecteur"
    },
    {
        "nom": "Capitaine Rex",
        "acteur": "Dee Bradley Baker",
        "titre": "Capitaine clone de la 501e Légion",
        "affiliation": "République",
        "presentation": "Clone de Jango Fett au visage marqué par la guerre, Rex porte une armure de phase II blanche peinte de bleu, héritée de la 501e. Son casque porte des marques de jaig eyes, ses épaules sont renforcées et il garde souvent une jupe de protection de commandant ARC. Cheveux blonds très courts, regard dur mais loyal, il se distingue des autres clones par son initiative. Deux pistolets blasters DC-17 pendent à ses hanches, prêts pour le combat rapproché. Il incarne le soldat qui réfléchit, protège ses frères et refuse d'être un simple numéro.",
        "histoire": "Rex sert sous Anakin Skywalker et Ahsoka Tano pendant la Guerre des Clones, de Christophsis à Umbara, où il conteste les ordres criminels du général Krell. Il survit à de nombreuses batailles et devient le confident d'Ahsoka. Lors de l'Ordre 66, sa puce inhibitrice le force à tirer sur elle, mais elle le libère et il feint sa mort. Il vit ensuite caché, puis rejoint la rébellion naissante avec Wolffe et Gregor. Il participe à la bataille d'Endor, prouvant que les clones peuvent choisir leur destin malgré leur programmation. Son parcours, de soldat obéissant à rebelle libre, résume le drame des clones : créés pour la guerre, ils ont dû apprendre à exister comme des hommes après la chute de la République et de l'Ordre Jedi.",
        "arme": "Deux pistolets blasters DC-17",
        "citation": "« Nous ne sommes pas des droïdes. Nous ne sommes pas programmés. »"
    },
    {
        "nom": "Bail Organa",
        "acteur": "Jimmy Smits",
        "titre": "Sénateur d'Alderaan et fondateur de la Rébellion",
        "affiliation": "Rébellion",
        "presentation": "Homme d'État alderaanien aux cheveux noirs grisonnants et à la barbe soignée, Bail Organa porte de longues tuniques sénatoriales bleu nuit et gris, sobres et élégantes. Son visage noble, son regard bienveillant et sa voix calme inspirent confiance. Époux de la reine Breha, il adopte Leia et l'élève comme une princesse d'Alderaan. Sans arme visible, il combat par les mots, les réseaux et le courage politique. Il incarne la République idéale : diplomatie, compassion et refus de la tyrannie, même quand le Sénat applaudit l'Empire naissant.",
        "histoire": "Bail Organa représente Alderaan au Sénat pendant la Guerre des Clones et soutient les Jedi contre la dérive autoritaire de Palpatine. Il assiste impuissant à la proclamation de l'Empire et sauve Yoda et Obi-Wan après l'Ordre 66. Avec Mon Mothma, il fonde secrètement l'Alliance rebelle et adopte Leia, fille d'Anakin et Padmé, pour la protéger. Il envoie Leia chercher Obi-Wan avec les plans de l'Étoile de la Mort. Il meurt sur Alderaan, détruite par l'arme impériale, sans jamais trahir la rébellion ni sa fille adoptive. Son sacrifice silencieux fait de lui l'un des pères fondateurs de la liberté galactique, respecté même par ses adversaires politiques les plus déterminés.",
        "arme": "Diplomatie et réseaux rebelles",
        "citation": "« Nous devons faire tout ce que nous pouvons pour résister. »"
    },
    {
        "nom": "Amiral Ackbar",
        "acteur": "Tim Rose",
        "titre": "Amiral mon calamari de la Rébellion",
        "affiliation": "Rébellion",
        "presentation": "Mon Calamari à la peau rouge-brune, Ackbar possède une tête de poisson aux grands yeux jaunes placés sur les côtés, une bouche large et des mains palmées. Il porte l'uniforme blanc et beige de la flotte rebelle, avec ses insignes d'amiral. Son allure étrange contraste avec son autorité naturelle. Ancien esclave de Tarkin, il connaît l'Empire de l'intérieur. Sa voix grave et ses ordres précis rassurent ses équipages. Il incarne les peuples non humains de la Rébellion, souvent méprisés par l'Empire, mais essentiels à sa victoire navale.",
        "histoire": "Ackbar, officier mon calamari, est réduit en esclavage par l'Empire et sert Tarkin, dont il apprend les tactiques. Libéré par les rebelles, il devient le principal stratège naval de l'Alliance. Il commande la flotte à la bataille d'Endor, où il reconnaît le piège impérial et tient bon jusqu'à la destruction du bouclier. Il sert ensuite la Nouvelle République et la Résistance contre le Premier Ordre. Il meurt lors de l'attaque du Raddus, aux côtés de nombreux officiers. Son cri d'alerte à Endor est devenu légendaire dans toute la galaxie, symbole de vigilance face aux pièges ennemis. Ses officiers lui font une confiance absolue en pleine bataille.",
        "arme": "Flotte rebelle et croiseurs mon calamari",
        "citation": "« C'est un piège ! »"
    },
    {
        "nom": "Grand Moff Tarkin",
        "acteur": "Peter Cushing",
        "titre": "Gouverneur impérial et commandant de l'Étoile de la Mort",
        "affiliation": "Empire",
        "presentation": "Homme grand et maigre au visage anguleux, pommettes saillantes et yeux froids, Wilhuff Tarkin porte l'uniforme gris-vert des officiers impériaux avec ses insignes de grand moff. Ses cheveux gris plaqués et sa posture rigide expriment une autorité glaciale. Il ne porte presque jamais d'arme : son pouvoir suffit. Aristocrate d'Eriadu, il méprise les Jedi, les sénateurs et les peuples qu'il juge faibles. Sa doctrine repose sur la peur : gouverner par la terreur plutôt que par les garnisons. Il incarne l'Empire bureaucratique, cruel et sûr de sa supériorité.",
        "histoire": "Tarkin sert la République comme officier, puis devient un proche de Palpatine et un pilier de l'Empire. Gouverneur de la Bordure Extérieure, il réprime les révoltes et conçoit la doctrine Tarkin : la peur des superarmes maintiendra l'ordre. Il supervise l'Étoile de la Mort, ordonne la destruction d'Alderaan devant Leia et traque la base rebelle. À la bataille de Yavin, il refuse d'évacuer, convaincu de l'invincibilité de sa station. Luke détruit l'Étoile de la Mort et Tarkin meurt avec elle. Son arrogance devient le symbole de la chute impériale, née de la certitude que la terreur suffit à gouverner durablement une galaxie entière.",
        "arme": "Étoile de la Mort et flotte impériale",
        "citation": "« Vous pouvez tirer quand vous voudrez. »"
    },
    {
        "nom": "Jar Jar Binks",
        "acteur": "Ahmed Best",
        "titre": "Gungan de Naboo devenu sénateur",
        "affiliation": "République",
        "presentation": "Gungan grand et maladroit, Jar Jar Binks possède une peau orange et beige, de longues oreilles tombantes, des yeux jaunes sur des pédoncules et un museau allongé. Il porte des vêtements simples de Naboo, parfois les robes de sénateur qui contrastent avec sa gestuelle comique. Il parle avec un accent gungan reconnaissable et s'agite constamment. Sous son apparence d'idiot chanceux, il est loyal, courageux et bienveillant. Il nage très bien, comme tous les Gungans, et survit à des situations impossibles grâce à une chance presque surnaturelle qui intrigue tout le monde.",
        "histoire": "Jar Jar est exilé par les Gungans pour sa maladresse, puis sauvé par Qui-Gon Jinn sur Naboo. Il aide les Jedi et la reine Amidala à unir Gungans et humains contre la Fédération du Commerce. Devenu représentant de Naboo au Sénat, il est manipulé par Palpatine et propose de donner les pleins pouvoirs au chancelier, ouvrant la voie à l'Empire. Après la chute de la République, il finit artiste de rue sur Naboo, rejeté pour son rôle involontaire. Son destin tragique montre comment un innocent peut servir un tyran sans le comprendre, et payer toute sa vie pour une erreur commise de bonne foi.",
        "arme": "Chance légendaire et langue extensible",
        "citation": "« Moi Jar Jar Binks, moi ton humble serviteur ! »"
    },
    {
        "nom": "Shmi Skywalker",
        "acteur": "Pernilla August",
        "titre": "Mère d'Anakin Skywalker",
        "affiliation": "Indépendants",
        "presentation": "Femme humaine aux cheveux bruns relevés, au visage doux marqué par une vie d'esclavage, Shmi Skywalker porte des vêtements simples de Tatooine, tuniques beiges et châle contre le soleil. Ses yeux bruns expriment tendresse, patience et résignation. Esclave de Watto, elle élève Anakin seule dans une petite maison de Mos Espa. Elle n'a ni arme ni pouvoir, mais une dignité immense. Elle croit en son fils et le laisse partir avec les Jedi, sachant qu'elle ne le reverra peut-être jamais. Elle incarne l'amour maternel au cœur de la saga.",
        "histoire": "Shmi est esclave sur Tatooine et donne naissance à Anakin, enfant conçu par la Force selon les Jedi. Elle le protège, l'encourage et accepte de le laisser partir pour Coruscant afin qu'il devienne Jedi et échappe à l'esclavage. Des années plus tard, Cliegg Lars l'affranchit et l'épouse, lui offrant une vie libre à la ferme d'humidité. Capturée et torturée par les Tuskens, elle meurt dans les bras d'Anakin venu la sauver. Sa mort déclenche le massacre du camp tusken et nourrit la peur de perdre Padmé, première étape vers le côté obscur de son fils bien-aimé. Elle reste la lumière douce au début de la tragédie Skywalker.",
        "arme": "Aucune, sinon son amour maternel",
        "citation": "« Ne te retourne pas. Ne te retourne jamais. »"
    },
    {
        "nom": "Owen Lars",
        "acteur": "Joel Edgerton",
        "titre": "Fermier d'humidité et oncle de Luke",
        "affiliation": "Indépendants",
        "presentation": "Homme humain trapu, barbe brune grisonnante et visage buriné par les soleils de Tatooine, Owen Lars porte des tuniques de fermier beiges et brunes, adaptées au désert. Ses mains calleuses racontent une vie de travail sur les vaporateurs d'humidité. Bourru et méfiant envers les Jedi, il protège Luke avec sévérité. Il ressemble à un paysan ordinaire, loin des héros galactiques. Pourtant, sa prudence cache un amour profond pour son neveu. Il veut pour Luke une vie simple et sûre, loin des guerres, des sabres laser et du destin tragique de son père.",
        "histoire": "Owen est le fils de Cliegg Lars et le demi-frère d'Anakin Skywalker par le mariage de son père avec Shmi. Après la chute des Jedi, Obi-Wan lui confie le bébé Luke, qu'il élève avec Beru sur Tatooine. Il refuse que Luke rejoigne l'Académie ou suive Obi-Wan, craignant qu'il devienne comme son père. Il achète C-3PO et R2-D2 aux Jawas, sans savoir qu'ils portent les plans rebelles. Les stormtroopers brûlent sa ferme et le tuent avec Beru. Sa mort libère Luke de Tatooine et le pousse vers son destin, comme Owen l'avait toujours redouté. Son sacrifice involontaire ouvre la route des étoiles à Luke.",
        "arme": "Fusil de fermier",
        "citation": "« Il a trop de son père en lui. »"
    },
    {
        "nom": "Wedge Antilles",
        "acteur": "Denis Lawson",
        "titre": "Pilote rebelle de l'escadron Rogue",
        "affiliation": "Rébellion",
        "presentation": "Humain corellien aux cheveux bruns, visage jeune et déterminé, Wedge Antilles porte la combinaison orange des pilotes rebelles, casque blanc à motifs rouges sous le bras. Il n'a ni la Force ni le nom Skywalker, seulement un talent exceptionnel de pilote et un courage constant. Son X-wing est son arme et sa maison. Modeste et loyal, il survit à des batailles où presque tous ses camarades meurent. Il incarne les héros ordinaires de la Rébellion, ceux qui gagnent les guerres sans être des Jedi ni des élus de la Force.",
        "histoire": "Wedge rejoint la Rébellion et pilote un X-wing à la bataille de Yavin, où il survit à l'attaque de l'Étoile de la Mort aux côtés de Luke. Il combat à Hoth dans un snowspeeder, puis à Endor où il détruit le générateur de l'Étoile de la Mort II avec Lando. Il fonde et commande l'escadron Rogue, unité d'élite de la Nouvelle République. Des décennies plus tard, il aide la Résistance contre le Premier Ordre. Wedge est le seul pilote présent aux deux destructions d'Étoiles de la Mort, légende vivante de l'aviation rebelle et exemple de persévérance pour les jeunes pilotes.",
        "arme": "Chasseur X-wing T-65",
        "citation": "« Rouge 2, je suis touché mais je continue ! »"
    },
    {
        "nom": "Wicket",
        "acteur": "Warwick Davis",
        "titre": "Ewok d'Endor",
        "affiliation": "Rébellion",
        "presentation": "Petit Ewok à la fourrure brune et beige, Wicket W. Warrick porte une capuche en cuir et tient une lance en bois adaptée à sa taille. Ses grands yeux noirs, son museau et ses oreilles rondes lui donnent un air d'ourson, mais il est un chasseur courageux de la forêt d'Endor. Il parle l'ewokese, incompréhensible pour la plupart des humains. Curieux et loyal, il se lie d'amitié avec Leia. Malgré sa petite taille, il connaît chaque arbre, chaque piège et chaque sentier de sa lune forestière, ce qui en fait un allié précieux.",
        "histoire": "Wicket rencontre Leia après sa chute sur Endor et la conduit à son village, où les Ewoks prennent C-3PO pour un dieu doré. Il aide les rebelles à préparer l'attaque du générateur de bouclier impérial. Pendant la bataille d'Endor, les Ewoks tendent des pièges aux stormtroopers et aux marcheurs AT-ST, renversant le cours du combat par leur connaissance du terrain. Wicket survit et célèbre la victoire avec les héros. Son peuple, d'abord méprisé par l'Empire, prouve que même les plus petits peuvent faire tomber une machine de guerre immense quand ils défendent leur foyer avec courage et intelligence. Les rebelles ne l'oublieront jamais après cette victoire improbable.",
        "arme": "Lance et fronde ewok",
        "citation": "« Yub nub ! »"
    },
    {
        "nom": "Asajj Ventress",
        "acteur": "Nika Futterman",
        "titre": "Assassin Sith puis chasseuse de primes",
        "affiliation": "Séparatistes",
        "presentation": "Femme dathomirienne au crâne rasé, à la peau pâle et aux yeux bleus perçants, Asajj Ventress porte des tatouages sombres et une tenue noire et violette moulante, souvent avec une jupe de combat. Sa silhouette élancée et ses mouvements félins annoncent une tueuse. Elle manie deux sabres laser à lame rouge aux manches courbes, qu'elle peut assembler en double lame. Son regard froid cache une enfance de douleur. Élégante et cruelle, elle se bat comme une danseuse mortelle, utilisant la Force pour étrangler, pousser et semer la peur.",
        "histoire": "Née sur Dathomir, Ventress est vendue enfant, puis formée par un Jedi qui meurt sous ses yeux. Le comte Dooku la recrute comme assassin séparatiste et apprentie Sith officieuse. Elle affronte Anakin et Obi-Wan à de nombreuses reprises. Trahie par Dooku sur ordre de Sidious, elle retourne auprès des Sœurs de la Nuit et tente de se venger avec Savage Opress. Après le massacre de son clan, elle devient chasseuse de primes, aide Ahsoka, puis se sacrifie pour sauver Quinlan Vos, trouvant une forme de rédemption. Son histoire est celle d'une survivante qui passe de tueuse à femme libre, cherchant enfin une vie qui ne soit définie ni par Dooku, ni par les Sœurs de la Nuit, ni par la haine.",
        "arme": "Deux sabres laser rouges à manche courbe",
        "citation": "« Je ne suis l'esclave de personne. »"
    },
    {
        "nom": "Savage Opress",
        "acteur": "Clancy Brown",
        "titre": "Apprenti Sith de Dathomir",
        "affiliation": "Sith",
        "presentation": "Zabrak massif de Dathomir, Savage Opress possède une peau jaune couverte de tatouages noirs, des cornes courtes et une musculature impressionnante renforcée par la magie des Sœurs de la Nuit. Son armure sombre et ses épaules larges le rendent terrifiant. Frère de Dark Maul, il partage son visage marqué mais avec une carrure de brute. Il manie un double sabre laser rouge et une hache d'abord, avec une force physique énorme. Derrière sa violence, il reste un frère loyal, manipulé par ceux qui exploitent son désir de protéger les siens.",
        "histoire": "Savage est choisi par Ventress et transformé par la magie de Mère Talzin pour devenir l'apprenti de Dooku et l'assassiner. Il échoue, fuit et retrouve son frère Dark Maul, brisé, qu'il aide à reprendre forme. Ensemble, ils fondent le Collectif des Ombres et s'emparent de Mandalore. Savage combat avec une loyauté aveugle envers Maul. Sur Mandalore, Dark Sidious affronte les deux frères et tue Savage, qui meurt en reconnaissant qu'il n'était pas fait pour être un Sith, mais seulement un frère dévoué. Il reste l'exemple tragique d'un homme transformé en arme par la magie et la politique, alors qu'au fond il ne cherchait qu'à protéger son clan et son frère perdu depuis l'enfance.",
        "arme": "Double sabre laser rouge",
        "citation": "« Je ne suis pas comme toi, frère. »"
    },
    {
        "nom": "Mère Talzin",
        "acteur": "Barbara Goodson",
        "titre": "Matriarche des Sœurs de la Nuit",
        "affiliation": "Indépendants",
        "presentation": "Femme dathomirienne grande et spectrale, Mère Talzin a la peau pâle, de longs cheveux gris voilés de rouge et des tatouages sombres sur le visage. Ses robes écarlates et noires, ornées de symboles de clan, flottent comme une brume autour d'elle. Ses yeux brillent d'une magie ancienne, l'ichor vert des Sœurs de la Nuit. Elle apparaît souvent en projection de fumée, insaisissable. Sa voix douce et menaçante commande aux sorcières et aux morts. Elle incarne une puissance féminine ancienne, ni Jedi ni Sith, liée aux esprits de Dathomir.",
        "histoire": "Talzin dirige les Sœurs de la Nuit sur Dathomir et manipule les fils du destin de Maul, Savage et Ventress. Elle aide Ventress à se venger de Dooku, puis cherche à restaurer son clan après le massacre perpétré par Grievous. Elle possède le corps de Dooku par magie et affronte Sidious et Grievous pour sauver Maul. Elle se sacrifie en se matérialisant pour permettre à son fils de fuir. Sa mort marque la fin de l'ancien pouvoir des Sœurs de la Nuit, mais son héritage survit à travers Morgan Elsbeth. Elle demeure l'une des figures les plus mystérieuses de la saga, gardienne d'une magie plus ancienne que les Jedi et les Sith, liée aux esprits, au sang et à la terre de Dathomir.",
        "arme": "Magie de l'ichor et sabre d'énergie verte",
        "citation": "« La magie de Dathomir ne meurt jamais. »"
    },
    {
        "nom": "Hondo Ohnaka",
        "acteur": "Jim Cummings",
        "titre": "Capitaine pirate de Florrum",
        "affiliation": "Indépendants",
        "presentation": "Weequay au visage ridé, aux cheveux longs en dreadlocks et aux yeux pétillants, Hondo porte un long manteau de pirate, des lunettes de protection et une ceinture pleine d'armes et de gadgets. Sa peau brune et son sourire de vendeur le rendent immédiatement reconnaissable. Il gesticule beaucoup, parle fort et négocie tout, même sa propre capture. Son blaster et son sabre d'abordage complètent son allure de capitaine flamboyant. Charmeur, menteur et opportuniste, il peut trahir pour de l'argent puis sauver ses amis par fierté, toujours avec panache.",
        "histoire": "Hondo dirige une bande de pirates sur Florrum et capture un jour Dooku, Anakin et Obi-Wan pour exiger des rançons. Il croise les Jedi, les Séparatistes, Maul et les rebelles au fil des années, toujours du côté du profit. Il aide pourtant Ezra Bridger et l'équipage du Ghost à plusieurs reprises, par amitié sincère. Sur Batuu, il recrute des contrebandiers pour des missions risquées. Malgré ses trahisons, Hondo survit à toutes les ères grâce à son charme, son humour et son instinct de survie légendaire. Il traverse les époques sans jamais vraiment changer, prouvant que dans la galaxie, un pirate charmeur peut parfois être plus fiable qu'un sénateur, un Jedi ou un officier impérial bien décoré.",
        "arme": "Blaster et sabre d'abordage",
        "citation": "« Hondo Ohnaka ne trahit jamais ses amis... pour un prix raisonnable. »"
    },
    {
        "nom": "Satine Kryze",
        "acteur": "Anna Graves",
        "titre": "Duchesse de Mandalore",
        "affiliation": "Mandaloriens",
        "presentation": "Femme mandalorienne élégante aux cheveux blonds relevés, Satine Kryze porte de longues robes bleues et violettes aux motifs géométriques, sans armure ni arme visible. Son visage fin, son port royal et son regard déterminé expriment son idéal pacifiste. Elle refuse la tradition guerrière de son peuple et gouverne par la diplomatie. Sa sœur Bo-Katan, en armure, contraste fortement avec elle. Satine incarne une Mandalore moderne et neutre, fragile face aux extrémistes. Sa beauté calme cache un courage politique immense, prêt à mourir pour ses convictions.",
        "histoire": "Satine devient duchesse de Mandalore après la guerre civile et impose un gouvernement pacifiste, les Nouveaux Mandaloriens. Jeune, elle est protégée par Obi-Wan Kenobi et Qui-Gon Jinn, et tombe amoureuse d'Obi-Wan. Pendant la Guerre des Clones, elle défend la neutralité de Mandalore face à la République, aux Séparatistes et à Death Watch. Maul s'empare de la planète et la tue devant Obi-Wan pour le faire souffrir. Sa mort brise le Jedi et marque la chute de son rêve de paix mandalorienne. Son souvenir continue de hanter Obi-Wan et Mandalore, car elle représentait une autre voie possible pour son peuple, loin des armures, des clans et des guerres éternelles qui ont fini par le détruire.",
        "arme": "Aucune, par conviction pacifiste",
        "citation": "« Je ne me battrai pas. Je suis pacifiste. »"
    },
    {
        "nom": "Pre Vizsla",
        "acteur": "Jon Favreau",
        "titre": "Chef de Death Watch",
        "affiliation": "Mandaloriens",
        "presentation": "Mandalorien au visage dur, cheveux blonds courts et cicatrice, Pre Vizsla porte une armure beskar bleu-gris aux marques de Death Watch, avec jetpack et casque en T. Son allure est celle d'un chef de guerre traditionnel, fier de l'héritage violent de Mandalore. Il manie le sabre noir, lame légendaire au halo blanc, symbole du pouvoir mandalorien. Son regard méprisant pour les pacifistes montre son fanatisme. Descendant du créateur du sabre noir, il se croit destiné à régner par la force et à restaurer l'ancienne gloire guerrière.",
        "histoire": "Pre Vizsla dirige Death Watch, groupe terroriste qui veut renverser Satine et restaurer Mandalore guerrière. Il s'allie tour à tour à Dooku, puis à Maul et Savage pour prendre Sundari. Il devient premier ministre de façade, mais Maul le défie en duel pour le sabre noir et le décapite devant ses hommes. Sa mort permet à Maul de régner sur Mandalore et divise les Mandaloriens. Son héritage survit dans le sabre noir, que Bo-Katan, Sabine et Din Djarin porteront après lui, chacun à leur manière. Son fanatisme montre comment la nostalgie d'un passé glorieux peut livrer un peuple à des tyrans encore pires, venus d'ailleurs, sous prétexte de restaurer son honneur et ses traditions guerrières perdues.",
        "arme": "Sabre noir et blasters mandaloriens",
        "citation": "« Mandalore sera de nouveau forte. »"
    },
    {
        "nom": "Barriss Offee",
        "acteur": "Meredith Salenger",
        "titre": "Padawan Jedi déchue",
        "affiliation": "Jedi",
        "presentation": "Jeune Mirialane à la peau verte olive, Barriss Offee porte des tatouages géométriques noirs sur le visage et une coiffe sombre couvrant ses cheveux. Sa tenue Jedi brune et bleue est simple, conforme à la discipline de son maître Luminara Unduli. Ses yeux bleus expriment d'abord la douceur d'une guérisseuse, puis le doute et la colère. Elle manie un sabre laser bleu avec une technique précise, apprise dans la forme défensive Soresu. Discrète et studieuse, elle contraste avec Ahsoka, plus impulsive, mais partage ses interrogations sur la guerre.",
        "histoire": "Barriss sert comme padawan et guérisseuse pendant la Guerre des Clones, notamment sur Géonosis où elle survit grâce à Ahsoka. Elle voit l'Ordre Jedi devenir une armée et perd foi en lui. Elle organise l'attentat du Temple Jedi et accuse Ahsoka pour ouvrir les yeux de la République. Démasquée par Anakin, elle avoue et est emprisonnée. Après l'Ordre 66, l'Empire la recrute comme Inquisitrice, mais elle finit par refuser de tuer et cherche une rédemption loin de la violence qui l'a brisée. Elle reste un avertissement pour les Jedi : même une guérisseuse sincère peut basculer si la guerre, le doute et le sentiment de trahison remplacent peu à peu la compassion et la patience.",
        "arme": "Sabre laser bleu",
        "citation": "« L'Ordre Jedi est devenu ce qu'il combattait. »"
    },
    {
        "nom": "Luminara Unduli",
        "acteur": "Olivia d'Abo",
        "titre": "Maître Jedi mirialane",
        "affiliation": "Jedi",
        "presentation": "Mirialane à la peau verte, Luminara Unduli porte des tatouages noirs traditionnels sur le menton et les mains, signes de ses accomplissements. Sa coiffe sombre et ses longues robes brunes et noires lui donnent une allure de prêtresse guerrière. Son visage calme et ses gestes mesurés expriment une discipline parfaite. Elle manie un sabre laser vert avec élégance, privilégiant la défense et le contrôle. Maître de Barriss Offee, elle incarne la sagesse Jedi classique, parfois trop rigide face aux émotions de sa padawan et aux horreurs de la guerre.",
        "histoire": "Luminara est un maître Jedi respecté et général pendant la Guerre des Clones, combattant sur Géonosis, Kashyyyk et de nombreux fronts. Elle affronte Ventress et guide Barriss avec sévérité. Lors de l'Ordre 66, elle est capturée par l'Empire et exécutée, mais son corps est conservé comme appât pour attirer les Jedi survivants dans les prisons inquisitoriales. Kanan Jarrus découvre la vérité des années plus tard. Son destin tragique montre la cruauté impériale et la manière dont l'Empire utilise même les morts pour traquer les Jedi. Elle incarne la dignité des Jedi tombés, dont l'Empire a voulu effacer jusqu'au souvenir, mais dont l'exemple continue d'inspirer ceux qui refusent la peur et la domination impériale sur la galaxie.",
        "arme": "Sabre laser vert",
        "citation": "« La patience est une vertu Jedi. »"
    },
    {
        "nom": "Plo Koon",
        "acteur": "James Arnold Taylor",
        "titre": "Maître Jedi kel dor",
        "affiliation": "Jedi",
        "presentation": "Kel Dor au visage caché par un masque respiratoire et des lunettes protectrices, Plo Koon possède une peau orange-brune ridée et de longues griffes. Ses robes Jedi brunes et son allure imposante cachent une grande douceur. Il doit porter son masque hors de Dorin, car l'oxygène lui est toxique. Son sabre laser bleu est manié avec calme et puissance. Membre du Conseil Jedi, il parle d'une voix grave et bienveillante. Il est connu pour découvrir Ahsoka enfant et pour traiter les clones comme des personnes, pas comme des outils.",
        "histoire": "Plo Koon siège au Conseil Jedi et commande la 104e division Wolfpack pendant la Guerre des Clones. Il sauve ses clones dans l'espace, affirmant qu'ils ne sont pas remplaçables. Il découvre Ahsoka sur Shili et l'amène au Temple. Il enquête sur le mystère de Sifo-Dyas et des clones. Lors de l'Ordre 66, ses propres pilotes clones abattent son chasseur au-dessus de Cato Neimoidia. Sa mort choque Ahsoka et symbolise la trahison des clones, forcés de tuer les Jedi qu'ils respectaient le plus. Il reste l'un des Jedi les plus aimés des clones et des fans, parce qu'il voyait des personnes là où la République ne voyait que des soldats fabriqués pour mourir au combat.",
        "arme": "Sabre laser bleu",
        "citation": "« Vous n'êtes pas remplaçables pour moi. »"
    },
    {
        "nom": "Kit Fisto",
        "acteur": "Phil LaMarr",
        "titre": "Maître Jedi nautolan",
        "affiliation": "Jedi",
        "presentation": "Nautolan à la peau verte, Kit Fisto possède de longs tentacules sur la tête, de grands yeux noirs et un sourire éclatant presque permanent. Sa tenue Jedi brune laisse voir sa musculature de nageur. Il respire sous l'eau et perçoit les émotions grâce à ses tentacules sensoriels. Son sabre laser vert est manié avec fluidité, dans un style acrobatique inspiré des courants marins. Joyeux et détendu même au combat, il contraste avec les Jedi austères. Son charme et son humour cachent un duelliste redoutable, capable de tenir tête à Grievous.",
        "histoire": "Kit Fisto est un maître Jedi et général pendant la Guerre des Clones, spécialiste des batailles aquatiques sur Mon Cala. Il affronte Grievous et sauve son ancien padawan Nahdar Vebb, tué par le général cyborg. Il entretient une relation secrète avec Aayla Secura. Lors de l'arrestation de Palpatine par Mace Windu, il accompagne les Jedi au bureau du chancelier. Sidious le tue en quelques secondes avec son sabre rouge. Sa mort brutale montre la puissance du Seigneur Sith et la chute rapide de l'Ordre Jedi. Il rappelle que les Jedi n'étaient pas tous austères : certains gardaient le sourire, l'humour et la joie de vivre, même au cœur d'une guerre qui allait détruire leur Ordre entier.",
        "arme": "Sabre laser vert",
        "citation": "« Un sourire peut désarmer bien des ennemis. »"
    },
    {
        "nom": "Shaak Ti",
        "acteur": "Tasia Valenza",
        "titre": "Maître Jedi togruta",
        "affiliation": "Jedi",
        "presentation": "Togruta à la peau rouge, Shaak Ti porte de longs montrals rayés de blanc et de bleu qui descendent sur sa poitrine, ainsi que des tatouages faciaux blancs. Ses robes Jedi brunes et son allure gracieuse évoquent une prêtresse calme. Ses yeux sombres expriment compassion et fermeté. Elle manie un sabre laser bleu avec précision, tout en privilégiant la méditation et la protection des plus faibles. Membre du Conseil Jedi, elle supervise l'entraînement des clones sur Kamino et veille sur eux comme une mère, malgré le système qui les crée pour mourir.",
        "histoire": "Shaak Ti siège au Conseil Jedi et combat à Géonosis puis sur de nombreux fronts de la Guerre des Clones. Elle est chargée de Kamino, où elle protège les cadets clones et découvre la puce inhibitrice après l'incident de Tup, sans comprendre le complot. Elle affronte Grievous et les chasseurs de primes. Lors de l'Ordre 66, elle est tuée au Temple Jedi par Anakin devenu Dark Vador, selon les visions de Yoda. Son destin symbolise la perte d'une Jedi compatissante qui croyait encore protéger les clones. Elle demeure le symbole d'une Jedi maternelle et lucide, qui a tenté de protéger les clones de l'intérieur, sans pouvoir empêcher le piège immense qui se refermait sur toute la galaxie.",
        "arme": "Sabre laser bleu",
        "citation": "« Chaque vie compte, même celle d'un clone. »"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte, puis sabre construit avec l'aide de Huyang",
        "citation": "Je ne suis pas un Jedi. Pas encore.",
        "histoire": "Ezra survit seul dans les rues de Lothal après l'arrestation de ses parents, voix dissidentes contre l'Empire. Il croise l'équipage du Ghost et devient le padawan de Kanan Jarrus, apprenant la Force au milieu de la rébellion naissante. Tenté un temps par le côté obscur et par un holocron Sith, il choisit finalement la lumière et la protection des siens. Il participe à la libération de Lothal, puis disparaît avec le grand amiral Thrawn, emporté par les purgils vers une galaxie lointaine. Des années plus tard, il revient enfin chez lui, barbu et apaisé, prêt à retrouver ses amis. Son parcours, de voleur des rues à Jedi accompli, reste l'un des plus beaux arcs de la rébellion naissante.",
        "nom": "Ezra Bridger",
        "acteur": "Taylor Gray",
        "presentation": "Ezra Bridger est un jeune humain originaire de Lothal, né le jour même de la proclamation de l'Empire. Adolescent au teint mat, aux cheveux bleu-noir en bataille et aux yeux bleus vifs, il porte d'abord une tenue orange de vagabond des rues, puis une veste plus sobre de rebelle. Son visage expressif trahit tour à tour la malice, la colère et l'émerveillement. Très sensible à la Force, il possède un don rare pour se connecter aux animaux. Orphelin débrouillard devenu apprenti Jedi, il incarne une génération née sous la tyrannie qui refuse de s'y résigner.",
        "titre": "Padawan de Lothal"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue démontable, et pistolet blaster",
        "citation": "La Force, c'est ce qui nous relie tous.",
        "histoire": "Padawan de Depa Billaba, Caleb Dume survit à l'Ordre 66 grâce au sacrifice de sa maîtresse et cache son identité pendant des années. Devenu Kanan Jarrus, il rejoint Hera Syndulla et la rébellion, puis reprend la voie Jedi en formant Ezra. Aveuglé par Maul sur Malachor, il apprend à voir autrement et gagne en sagesse. Lors de la libération de Lothal, il se sacrifie dans l'explosion d'un dépôt de carburant pour sauver Hera, Ezra et Sabine, retenant les flammes par la Force. Sa mort transforme ses compagnons et fait de lui un symbole de la rébellion. Son enseignement continue de vivre à travers Ezra et tous ceux qu'il a protégés jusqu'au bout.",
        "nom": "Kanan Jarrus",
        "acteur": "Freddie Prinze Jr.",
        "presentation": "Kanan Jarrus, né Caleb Dume, est un humain grand et athlétique, au visage marqué par une barbe courte et des cheveux bruns souvent attachés en queue-de-cheval. Il porte une armure légère verte et brune sur des vêtements de contrebandier, loin des bure Jedi traditionnelles, pour passer inaperçu. Aveuglé lors d'un duel contre Maul, il arbore ensuite un masque de Jedi Temple Guard et se déplace avec une assurance nouvelle, guidé par la Force. Calme, ironique et protecteur, il est le cœur moral de l'équipage du Ghost et le maître d'Ezra Bridger.",
        "titre": "Chevalier Jedi survivant"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Pistolet blaster et le Ghost, son cargo VCX-100",
        "citation": "On ne gagne pas une guerre en restant assis.",
        "histoire": "Hera fonde avec Kanan une cellule rebelle qui devient l'équipage du Ghost, menant des missions contre l'Empire bien avant la formation officielle de l'Alliance. Elle coordonne des réseaux de résistance, affronte Thrawn au-dessus d'Atollon et de Lothal, et perd Kanan, l'homme qu'elle aime, lors de la libération de cette planète. Elle combat ensuite à Endor et devient générale de la Nouvelle République. Des années plus tard, elle soutient Ahsoka et Sabine dans la recherche d'Ezra et de Thrawn, restant fidèle à sa famille choisie jusqu'au bout. Mère de Jacen Syndulla, elle transmet à son fils l'héritage de Kanan et l'espoir d'une galaxie libre, malgré toutes les pertes subies.",
        "nom": "Hera Syndulla",
        "acteur": "Mary Elizabeth Winstead / Vanessa Marshall",
        "presentation": "Hera Syndulla est une Twi'lek de Ryloth à la peau verte, aux longs lekkus rayés portés dans le dos et aux yeux verts déterminés. Elle porte une tenue de pilote orange et brune, des lunettes relevées sur le front et une ceinture d'outils, toujours prête à prendre les commandes de son vaisseau, le Ghost. Fille du résistant Cham Syndulla, elle a choisi de quitter sa planète pour lutter pour toute la galaxie. Pilote exceptionnelle, stratège lucide et figure maternelle de son équipage, elle inspire confiance sans jamais élever la voix inutilement.",
        "titre": "Pilote du Ghost et générale rebelle"
    },
    {
        "affiliation": "Mandaloriens",
        "arme": "Pistolets blaster Westar-35, explosifs, sabre noir puis sabre laser vert",
        "citation": "Je suis Mandalorienne. On ne recule pas.",
        "histoire": "Formée à l'Académie impériale, Sabine déserte après avoir vu ses armes utilisées contre les siens et rejoint l'équipage du Ghost. Elle retrouve le sabre noir, symbole de commandement mandalorien, et aide son clan à se libérer de l'Empire avant de confier l'arme à Bo-Katan Kryze. Après la disparition d'Ezra, elle veille sur Lothal et promet de le retrouver. Devenue l'apprentie d'Ahsoka Tano malgré sa faible sensibilité à la Force, elle voyage jusqu'à Peridea, retrouve Ezra et apprend enfin à faire confiance à la Force et à elle-même. Son art, ses couleurs et son courage font d'elle l'âme créative de l'équipage du Ghost et une héroïne de Mandalore.",
        "nom": "Sabine Wren",
        "acteur": "Natasha Liu Bordizzo / Tiya Sircar",
        "presentation": "Sabine Wren est une jeune Mandalorienne du clan Wren, reconnaissable à ses cheveux courts qu'elle teint sans cesse, violet, bleu ou orange, et à son armure beskar peinte de couleurs vives et de motifs personnels. Chaque pièce de son armure est une œuvre d'art, ornée de symboles, d'étoiles et du phénix rebelle qu'elle a dessiné. Experte en explosifs et en armes, elle manie les pistolets Westar et plus tard le sabre noir, puis un sabre laser vert. Rebelle, sarcastique et loyale, elle cherche sa place entre son peuple et la Force.",
        "titre": "Artiste mandalorienne et apprentie Jedi"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Bo-rifle lasat AB-75, fusil et bâton électrique",
        "citation": "Karabast !",
        "histoire": "Zeb survit au massacre de son peuple par l'Empire, qui utilise des armes interdites contre Lasan, et croit longtemps être le dernier des siens. Recueilli par Hera et Kanan, il devient le muscle de l'équipage du Ghost et affronte régulièrement l'agent Kallus, responsable du massacre. Il découvre ensuite Lira San, planète refuge des Lasats, et rend espoir à son peuple. Après la guerre, il participe à la libération de Lothal, puis sert la Nouvelle République aux côtés de Kallus, devenu son ami, preuve que même les pires ennemis peuvent changer. De dernier survivant supposé à héros de la Nouvelle République, il prouve que son peuple et son honneur ont survécu.",
        "nom": "Zeb Orrelios",
        "acteur": "Steve Blum",
        "presentation": "Garazeb « Zeb » Orrelios est un Lasat massif de plus de deux mètres, couvert d'une fourrure violette rayée, avec de grandes oreilles pointues, des yeux verts et des pieds préhensiles adaptés à l'escalade. Ancien capitaine de la garde d'honneur de Lasan, il porte une armure légère de combattant et manie un fusil bo-rifle ancestral qui se déploie en bâton électrique. Bourru, gourmand et toujours prêt à se battre, il cache sous ses grognements un cœur loyal et protecteur, surtout envers Ezra, qu'il traite comme un petit frère turbulent.",
        "titre": "Guerrier lasat du Ghost"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Bras mécaniques, électrochoc, outils de piratage et de réparation",
        "citation": "Bip bip brrrt !",
        "histoire": "Chopper sert d'abord la République pendant la guerre des clones avant d'être sauvé par la jeune Hera sur Ryloth. Il devient le mécanicien du Ghost, réparant le vaisseau, piratant les systèmes impériaux et sabotant les plans de l'Empire avec un plaisir évident. Il infiltre notamment un destroyer impérial et aide à voler des plans et des codes. Fidèle à Hera après la mort de Kanan et la disparition d'Ezra, il l'accompagne encore des années plus tard aux côtés d'Ahsoka et de Sabine, toujours aussi grincheux et indispensable. Malgré son caractère impossible, aucun membre de l'équipage n'imaginerait le Ghost sans ses bips et ses mauvais tours.",
        "nom": "Chopper",
        "acteur": "Dave Filoni",
        "presentation": "Chopper, de son vrai nom C1-10P, est un vieux droïde astromécano orange et blanc, cabossé, rafistolé de pièces disparates et coiffé d'un dôme plat. Il se déplace sur une roue centrale, agite ses bras mécaniques et communique en bips et grognements électroniques au caractère bien trempé. Récupéré par Hera Syndulla dans un Y-wing écrasé pendant la guerre des clones, il lui est d'une loyauté absolue, tout en étant grincheux, farceur et parfois franchement dangereux avec les autres. Sous sa mauvaise humeur se cache un membre à part entière de la famille du Ghost.",
        "titre": "Droïde astromécano du Ghost"
    },
    {
        "affiliation": "Empire",
        "arme": "Flotte impériale, destroyer Chimaera et stratégie militaire",
        "citation": "Pour vaincre un ennemi, il faut le connaître.",
        "histoire": "Exilé de l'Ascendance chiss, Thrawn rejoint l'Empire et gravit les échelons grâce à son génie militaire, jusqu'au rang de grand amiral. Chargé d'écraser la rébellion sur Lothal, il affronte l'équipage du Ghost, détruit leur base d'Atollon et manque de peu de capturer Ezra Bridger. Lors de la bataille de Lothal, Ezra le fait emporter par des purgils vers une autre galaxie, où il survit des années sur Peridea avec ses troupes. De retour dans la galaxie, il redevient la plus grande menace pour la Nouvelle République, rassemblant les restes de l'Empire. Sa patience et son intelligence en font un ennemi bien plus dangereux qu'une simple flotte de destroyers impériaux.",
        "nom": "Grand Amiral Thrawn",
        "acteur": "Lars Mikkelsen",
        "presentation": "Le grand amiral Thrawn, de son vrai nom Mitth'raw'nuruodo, est un Chiss à la peau bleue, aux yeux rouges lumineux et aux cheveux noirs impeccablement coiffés. Il porte l'uniforme blanc immaculé des grands amiraux, orné d'épaulettes dorées, et se tient toujours droit, les mains jointes, dans une posture de calme absolu. Collectionneur d'art, il étudie les cultures de ses adversaires pour prévoir leurs tactiques. Froid, poli et méthodique, il ne sous-estime jamais un ennemi et préfère gagner par la stratégie plutôt que par la force brute.",
        "titre": "Stratège chiss de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Bo-rifle lasat et pistolet blaster",
        "citation": "Je n'ai fait que suivre les ordres. C'est bien le problème.",
        "histoire": "Kallus traque l'équipage du Ghost sur Lothal et affronte Zeb Orrelios, dont il a participé au massacre du peuple sur Lasan. Coincé avec Zeb sur une lune glacée, il découvre l'humanité de son ennemi et commence à questionner l'Empire. Il devient Fulcrum, informateur secret de la rébellion, au péril de sa vie, avant d'être démasqué par Thrawn. Libéré par les rebelles, il combat à leurs côtés jusqu'à la libération de Lothal, puis sert la Nouvelle République et retrouve les Lasats sur Lira San, cherchant la rédemption. Sa rédemption, rare chez les officiers impériaux, montre qu'il n'est jamais trop tard pour choisir le bon camp.",
        "nom": "Agent Kallus",
        "acteur": "David Oyelowo",
        "presentation": "Alexsandr Kallus est un humain grand et athlétique, aux cheveux blonds roux coiffés en arrière et à la barbe soignée en collier. Agent du Bureau de la Sécurité Impériale, il porte un uniforme gris et noir aux plaques de grade, avec une armure de combat lors des missions de terrain. Chasseur de rebelles méthodique et impitoyable, il manie un bo-rifle lasat pris comme trophée. Derrière sa froideur d'officier impérial se cache un homme hanté par les crimes commis au nom de l'Empire, capable de douter puis de changer de camp.",
        "titre": "Agent du BSI devenu rebelle"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double à lame rouge rotative",
        "citation": "Il y a des choses bien pires que la mort.",
        "histoire": "Garde du Temple Jedi pendant la guerre des clones, il bascule du côté obscur après l'Ordre 66 et devient le premier et le chef des Inquisiteurs de Dark Vador, chargés d'éliminer les Jedi survivants. Il traque Kanan Jarrus et Ezra Bridger sur Lothal et capture Kanan pour le torturer. Lors du duel final à bord du destroyer Sovereign, Ezra et Kanan le défont ; refusant la capture et craignant la colère de Vador, il se laisse tomber dans les flammes. Son esprit hante ensuite le Temple Jedi de Lothal comme gardien illusoire. Il reste le visage le plus terrifiant de la traque des Jedi menée par l'Empire après l'Ordre 66.",
        "nom": "Grand Inquisiteur",
        "acteur": "Rupert Friend / Jason Isaacs",
        "presentation": "Le Grand Inquisiteur est un Pau'an grand et mince, à la peau gris pâle marquée de lignes rouges, aux yeux jaunes cerclés de noir et au crâne allongé et chauve. Il porte une armure noire et grise frappée du symbole impérial, avec une cape courte et des plaques de grade. Ancien garde du Temple Jedi, il connaît les techniques de l'Ordre et s'en sert pour traquer ses anciens frères. Calme, courtois et sadique, il savoure la peur de ses proies et manie un sabre laser double à lame rouge tournante, signature des Inquisiteurs.",
        "titre": "Chef des Inquisiteurs impériaux"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double à lame rouge rotative",
        "citation": "Vous ne pouvez pas vous cacher éternellement, Jedi.",
        "histoire": "Membre de l'Inquisitorius, le Cinquième Frère est envoyé avec la Septième Sœur pour traquer les Jedi après la mort du Grand Inquisiteur. Il poursuit Kanan, Ezra et Ahsoka Tano de planète en planète, affrontant aussi les rebelles sur Lothal et dans les stations impériales. Ambitieux, il espère prendre la tête des Inquisiteurs et rivalise avec la Septième Sœur. Sur Malachor, il affronte Ahsoka et les Jedi dans le temple Sith ; Maul le tue d'un coup de sabre dans le dos avant l'affrontement final contre Vador, mettant fin à sa traque. Son ambition et sa brutalité n'auront jamais suffi à lui donner la place qu'il convoitait auprès de Vador.",
        "nom": "Cinquième Frère",
        "acteur": "Sung Kang",
        "presentation": "Le Cinquième Frère est un humain massif à la peau grise, au visage large et aux yeux jaunes, coiffé d'un casque noir en forme de croissant qui encadre sa tête. Il porte l'armure sombre des Inquisiteurs, renforcée aux épaules, et dégage une présence lourde et menaçante. Moins raffiné que le Grand Inquisiteur, il compense par sa force brute, sa patience de chasseur et son mépris affiché pour ses collègues. Il manie lui aussi un sabre laser double à lame rouge tournante et traque les Jedi survivants pour le compte de Dark Vador.",
        "titre": "Inquisiteur impérial"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double à lame rouge rotative et droïdes sondes ID9",
        "citation": "Tu as peur. Je peux le sentir.",
        "histoire": "Ancienne Jedi tombée du côté obscur, la Septième Sœur rejoint l'Inquisitorius et traque les survivants de l'Ordre pour l'Empire. Avec le Cinquième Frère, elle poursuit Kanan, Ezra et Ahsoka, capturant Ezra sur une station impériale avant d'être repoussée. Elle affronte les rebelles sur Lothal et Takobo, toujours en quête de promotion. Sur Malachor, dans le temple Sith, elle combat Ahsoka et Maul ; ce dernier la tue en la désarmant puis en la frappant, malgré ses supplications. Sa mort marque l'échec des Inquisiteurs face aux Jedi et à Maul réunis. Sa cruauté joueuse et ses droïdes sondes ont fait d'elle l'une des Inquisitrices les plus redoutées des Jedi survivants.",
        "nom": "Septième Sœur",
        "acteur": "Sarah Michelle Gellar",
        "presentation": "La Septième Sœur est une Mirialane à la peau verte pâle, au visage tatoué de motifs géométriques noirs et aux yeux jaunes perçants. Elle porte une armure noire et grise d'Inquisitrice, un casque qui se replie sur sa tête et une cape sombre. Accompagnée de petits droïdes sondes ID9 qui traquent ses proies, elle est agile, cruelle et joueuse, aimant tourmenter psychologiquement les Jedi qu'elle chasse. Son sabre laser double à lame rouge tournante et sa maîtrise de la Force en font une adversaire redoutable, rivale du Cinquième Frère pour la faveur de Vador.",
        "titre": "Inquisitrice impériale"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Pistolet blaster A280-CFE modulable",
        "citation": "Les rébellions naissent de l'espoir.",
        "histoire": "Enfant de Kenari, Cassian est recueilli par Maarva Andor après un drame sur sa planète, puis grandit sous l'occupation impériale à Ferrix. Recruté par Luthen Rael, il participe au braquage d'Aldhani, survit à la prison de Narkina 5 et devient un agent clé du réseau rebelle. Il assiste au massacre de Ghorman et comprend que l'Empire construit une arme terrible. Il mène ensuite la mission Rogue One sur Scarif pour voler les plans de l'Étoile de la Mort et meurt avec Jyn Erso dans l'explosion, offrant à la rébellion sa première grande victoire. De Ferrix à Scarif, il aura donné sa vie entière à une cause qu'il ne verra jamais triompher.",
        "nom": "Cassian Andor",
        "acteur": "Diego Luna",
        "presentation": "Cassian Andor est un humain originaire de Fest, élevé sur Kenari, au teint mat, aux cheveux bruns et à la barbe courte, avec un regard fatigué qui a trop vu. Il porte des vêtements civils passe-partout, vestes usées et tenues d'infiltration, pour se fondre dans la foule des mondes occupés. Espion, saboteur et parfois assassin pour la rébellion, il sait mentir, voler et tuer sans hésiter quand la mission l'exige. Derrière cette dureté se cache un homme qui a tout perdu enfant et qui cherche un sens à sa lutte.",
        "titre": "Espion de la Rébellion"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Pistolet blaster et matraque télescopique",
        "citation": "Je suis une rebelle. Je me bats.",
        "histoire": "Enfant, Jyn voit sa mère tuée et son père enlevé par l'Empire pour construire l'Étoile de la Mort. Abandonnée par Saw Gerrera, elle survit comme criminelle avant d'être libérée par la rébellion, qui veut retrouver son père. Le message de Galen révèle une faille volontaire dans la station ; Jyn convainc un groupe de volontaires de voler les plans sur Scarif. À la tête de Rogue One, elle transmet les plans à la flotte rebelle et meurt dans l'explosion aux côtés de Cassian, permettant la destruction de l'Étoile de la Mort. Son nom reste à jamais associé au vol des plans qui a permis de détruire la première Étoile de la Mort.",
        "nom": "Jyn Erso",
        "acteur": "Felicity Jones",
        "presentation": "Jyn Erso est une jeune humaine aux cheveux bruns, aux yeux verts et au visage déterminé, marquée par une enfance de fuite et de combats. Elle porte des vêtements de vagabonde, veste sombre, écharpe et bottes usées, avec un collier en cristal kyber offert par sa mère, qu'elle serre dans les moments difficiles. Fille du scientifique Galen Erso, elle a été élevée par le rebelle extrémiste Saw Gerrera, qui lui a appris à survivre et à se battre. Indépendante, méfiante envers toutes les autorités, elle apprend à croire en une cause plus grande qu'elle.",
        "titre": "Héroïne de Rogue One"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Force mécanique colossale et blaster pris à l'ennemi",
        "citation": "Les chances de survie sont de 97,6 contre 1.",
        "histoire": "Construit pour servir l'Empire, K-2SO est capturé et reprogrammé par Cassian Andor, qui devient son seul ami. Il accompagne Cassian dans ses missions, notamment sur Jedha et Eadu, où son humour sec contraste avec la gravité des événements. Sur Scarif, il se sacrifie pour permettre à Jyn et Cassian d'accéder aux plans de l'Étoile de la Mort, retenant les stormtroopers derrière une porte blindée jusqu'à sa destruction. Son sacrifice, annoncé par ses propres calculs de probabilité, fait de lui un héros de la rébellion au même titre que ses compagnons organiques. Son humour sec et son sacrifice final ont fait de lui bien plus qu'un simple droïde de sécurité reprogrammé.",
        "nom": "K-2SO",
        "acteur": "Alan Tudyk",
        "presentation": "K-2SO est un droïde de sécurité impérial de la série KX, haut de plus de deux mètres, au corps noir et gris articulé, aux longs bras et aux yeux blancs lumineux sur un visage inexpressif. Reprogrammé par Cassian Andor, il a gardé sa force colossale et son franc-parler dévastateur : il dit tout ce qu'il pense, calcule les probabilités de mourir et ne comprend pas les mensonges sociaux. Loyal envers Cassian malgré ses remarques sarcastiques, il est à la fois une arme redoutable, un pilote compétent et la voix de la logique brute au sein de Rogue One.",
        "titre": "Droïde de sécurité impérial reprogrammé"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Bâton de gardien et arc-bâton énergétique",
        "citation": "Je suis un avec la Force, et la Force est avec moi.",
        "histoire": "Chirrut vit dans les rues de Jedha occupée avec son ami Baze Malbus, ancien gardien devenu mercenaire désabusé. Il rencontre Jyn Erso et Cassian, puis rejoint leur mission après la destruction de la ville sainte par l'Étoile de la Mort. Sur Eadu puis Scarif, il combat avec une précision surnaturelle malgré sa cécité. Lors de l'assaut final, il traverse le champ de bataille sous les tirs pour actionner le commutateur qui permet la transmission des plans, et meurt en récitant son mantra, accomplissant sa destinée de gardien de la Force. Sa foi tranquille continue d'inspirer tous ceux qui croient en la Force sans être des Jedi.",
        "nom": "Chirrut Îmwe",
        "acteur": "Donnie Yen",
        "presentation": "Chirrut Îmwe est un humain aveugle de Jedha, au crâne rasé, aux yeux laiteux et au sourire serein, vêtu de robes de moine aux tons rouges et bruns. Gardien des Whills, il protégeait le temple du kyber avant l'occupation impériale. Il se déplace avec un bâton de bois et un arc-bâton énergétique, percevant le monde par la Force, à laquelle il est profondément sensible sans être Jedi. Calme, ironique et d'une foi inébranlable, il répète son mantra en marchant au milieu des tirs, convaincu que la Force le guide à chaque pas.",
        "titre": "Gardien des Whills"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Canon blaster rotatif MWC-35c avec réservoir dorsal",
        "citation": "Je ne crois pas en la Force. Je crois en Chirrut.",
        "histoire": "Baze protège le temple du kyber de Jedha aux côtés de Chirrut avant que l'Empire ne s'en empare ; désabusé, il devient mercenaire et assassin. Il rejoint malgré lui Jyn, Cassian et Chirrut après la destruction de Jedha, puis combat sur Eadu et Scarif avec son canon rotatif. Lors de l'assaut final, il couvre Chirrut, puis, après la mort de son ami, marche à son tour sous les tirs en récitant le mantra qu'il prétendait ne plus croire. Il meurt en héros, réconcilié avec la Force et avec lui-même. Son dernier combat, aux côtés de Chirrut, reste l'un des moments les plus émouvants de la mission Rogue One.",
        "nom": "Baze Malbus",
        "acteur": "Jiang Wen",
        "presentation": "Baze Malbus est un humain massif de Jedha, aux longs cheveux noirs, à la barbe épaisse et au visage marqué par les combats. Il porte une armure de mercenaire couverte de munitions, un canon blaster rotatif relié à un réservoir d'énergie dans le dos, et des vêtements usés de survivant. Ancien gardien des Whills comme Chirrut, il a perdu la foi après la chute du temple et ne croit plus qu'en son arme et en son ami. Bourru, protecteur et d'une loyauté absolue envers Chirrut, il le suit partout en grognant, prêt à mourir pour lui.",
        "titre": "Ancien gardien devenu mercenaire"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Pistolet blaster et compétences de pilote de cargo",
        "citation": "Je suis le pilote. Je peux vous emmener là-bas.",
        "histoire": "Bodhi transporte du kyber pour l'Empire jusqu'à ce que Galen Erso le convainque de déserter avec un message pour Saw Gerrera révélant l'existence de l'Étoile de la Mort. Torturé par le bor gullet de Saw, il peine à retrouver ses esprits, puis guide Jyn et Cassian jusqu'à Eadu. Sur Scarif, il branche le vaisseau volé au réseau impérial pour permettre la transmission des plans, au péril de sa vie. Il meurt dans l'explosion de son cargo, mais son message et son sacrifice ont rendu possible la première victoire rebelle. Sans son courage de déserter, la rébellion n'aurait jamais connu la faille de l'Étoile de la Mort.",
        "nom": "Bodhi Rook",
        "acteur": "Riz Ahmed",
        "presentation": "Bodhi Rook est un jeune humain de Jedha, aux cheveux bruns mi-longs, à la barbe naissante et au regard anxieux de quelqu'un qui a vu trop de choses. Pilote de cargo impérial, il porte encore son uniforme de pilote usé, avec des lunettes relevées sur le front et une veste de vol. Timide, bégayant sous le stress et rongé par la culpabilité, il n'a rien d'un héros classique. Pourtant, c'est son courage de déserter et de porter le message de Galen Erso qui déclenche toute la mission Rogue One et change le destin de la galaxie.",
        "titre": "Pilote impérial devenu rebelle"
    },
    {
        "affiliation": "Empire",
        "arme": "Pistolet blaster DT-29 et autorité impériale",
        "citation": "L'Étoile de la Mort est mon œuvre.",
        "histoire": "Krennic recrute de force Galen Erso pour achever l'Étoile de la Mort, après avoir fait tuer sa femme Lyra. Il supervise le test de l'arme sur Jedha, puis traque les fuites après la trahison de Galen, exécutant les ingénieurs de son équipe sur Eadu. À Scarif, il affronte Jyn Erso au sommet de la tour des archives pour empêcher le vol des plans. Blessé par Cassian, il voit Tarkin ordonner le tir de l'Étoile de la Mort sur la base : il meurt dans l'explosion de sa propre arme, ironie suprême de son ambition. Son ambition démesurée et sa jalousie envers Tarkin auront finalement causé sa perte, sous les yeux de son œuvre.",
        "nom": "Directeur Krennic",
        "acteur": "Ben Mendelsohn",
        "presentation": "Orson Krennic est un humain grand et élégant, aux cheveux gris coiffés en arrière, au visage fin et au regard ambitieux. Directeur de la recherche sur les armes avancées, il porte un uniforme blanc immaculé d'officier supérieur, une cape blanche et des bottes noires, symbole de son statut et de son ego. Architecte de l'Étoile de la Mort, il est obsédé par la reconnaissance de l'Empereur et jaloux de Tarkin, qui lui vole son projet. Charmeur, manipulateur et impitoyable, il écrase quiconque se dresse entre lui et la gloire.",
        "titre": "Directeur des armes avancées impériales"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Blaster lourd et réseau de partisans",
        "citation": "Sauvegarde la rébellion. Sauvegarde le rêve.",
        "histoire": "Saw combat les Séparatistes sur Ondéron pendant la guerre des clones, entraîné par Anakin et Ahsoka, puis refuse la paix impériale et fonde les Partisans. Il recueille Jyn Erso enfant, la forme au combat, puis l'abandonne adolescente pour sa sécurité. Installé sur Jedha, il reçoit le message de Galen Erso par Bodhi Rook et le montre à Jyn. Lorsque l'Étoile de la Mort détruit la ville sainte, Saw, épuisé par la guerre, refuse de fuir et meurt dans l'explosion, fidèle jusqu'au bout à sa lutte sans fin. Controversé jusque dans la rébellion, il n'aura jamais cessé de combattre, de la guerre des clones à Jedha.",
        "nom": "Saw Gerrera",
        "acteur": "Forest Whitaker",
        "presentation": "Saw Gerrera est un humain d'Ondéron au corps brisé par des décennies de guerre : jambes mécaniques, armure de combat rapiécée, masque respiratoire qu'il retire pour parler d'une voix rauque, et cheveux et barbe grisonnants en désordre. Son visage scarifié et son œil cybernétique témoignent des batailles menées depuis la guerre des clones. Chef des Partisans, il mène une guérilla sans compromis contre l'Empire, au point d'effrayer l'Alliance rebelle elle-même. Paranoïaque, brutal mais sincèrement dévoué à la liberté, il a élevé Jyn Erso avant de l'abandonner pour la protéger.",
        "titre": "Partisan extrémiste d'Ondéron"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Diplomatie, réseau rebelle et autorité politique",
        "citation": "La rébellion est notre seul espoir de liberté.",
        "histoire": "Sénatrice de Chandrila, Mon Mothma s'oppose à Palpatine dès la guerre des clones et fonde en secret le réseau qui deviendra l'Alliance rebelle, finançant Luthen Rael et d'autres cellules. Après le massacre de Ghorman, elle dénonce publiquement l'Empereur au Sénat et doit fuir Coruscant, devenant la dirigeante politique de la rébellion. Elle approuve la mission Rogue One, préside l'Alliance jusqu'à la victoire d'Endor, puis devient la première chancelière de la Nouvelle République, tentant de reconstruire une démocratie durable après des décennies de tyrannie. Sa patience, son courage politique et sa vision d'une galaxie libre ont guidé la rébellion de l'ombre à la victoire, puis la Nouvelle République naissante.",
        "nom": "Mon Mothma",
        "acteur": "Genevieve O'Reilly",
        "presentation": "Mon Mothma est une humaine de Chandrila, élégante et digne, aux cheveux roux courts coiffés avec soin et au visage calme d'une femme d'État. Elle porte de longues robes blanches et crème aux lignes sobres, avec un collier traditionnel chandrilan, incarnant la respectabilité sénatoriale. Sénatrice dès son adolescence, elle parle d'une voix posée et choisit chaque mot, même sous la menace. Derrière cette douceur apparente se cache une volonté de fer : elle finance en secret la rébellion tout en siégeant au Sénat impérial, au péril de sa vie et de sa famille.",
        "titre": "Chancelière et fondatrice de l'Alliance"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à double lame séparable, lame bleue puis personnalisable",
        "citation": "Je ne suis plus ton padawan, mais je continuerai à me battre.",
        "histoire": "Padawan de Jaro Tapal, Cal survit à l'Ordre 66 et se cache cinq ans comme ferrailleur sur Bracca, jusqu'à ce qu'un accident révèle sa sensibilité à la Force. Traqué par les Inquisiteurs, il rejoint Cere Junda et Greez Dritus à bord du Mantis pour retrouver l'holocron contenant les noms d'enfants sensibles à la Force, afin de reconstruire l'Ordre Jedi. Après avoir affronté la Deuxième Sœur, Trilla Suduri, et croisé Dark Vador lui-même, il choisit de détruire l'holocron pour protéger ces enfants. Cinq ans plus tard, devenu chevalier, il lutte contre l'Empire et cherche un refuge sûr sur la planète Tanalorr, au prix de lourdes pertes.",
        "nom": "Cal Kestis",
        "acteur": "Cameron Monaghan",
        "presentation": "Cal Kestis est un jeune humain aux cheveux roux flamboyants, au visage marqué de taches de rousseur et d'une cicatrice qui traverse sa joue et son nez, souvenir de la Purge Jedi. De taille moyenne et athlétique, il porte des tenues de ferrailleur usées, un poncho élimé et des bottes de chantier, avant d'adopter des vêtements plus proches de ceux d'un Jedi en cavale. Son petit droïde BD-1 est presque toujours perché sur son épaule. Son regard déterminé et son sourire malicieux cachent un traumatisme profond lié à la mort de son maître.",
        "titre": "Chevalier Jedi survivant"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue",
        "citation": "La Force est avec toi, Cal. Et elle le sera toujours.",
        "histoire": "Chevalière Jedi et archiviste, Cere échappe à l'Ordre 66 mais est capturée et torturée par l'Empire, ce qui conduit à la chute de sa padawan Trilla Suduri, devenue la Deuxième Sœur. Rongée par la culpabilité, elle coupe son lien avec la Force et se consacre à la recherche de l'holocron des enfants sensibles à la Force. Elle recrute Cal Kestis, le guide, puis reprend son sabre pour affronter Dark Vador et sauver son protégé. Des années plus tard, installée sur Jedha au sein d'une archive cachée, elle meurt en héros en affrontant Vador une dernière fois pour protéger ses amis et le savoir Jedi.",
        "nom": "Cere Junda",
        "acteur": "Debra Wilson",
        "presentation": "Cere Junda est une femme humaine à la peau brune, aux cheveux noirs courts et bouclés, souvent retenus par un bandeau. Son visage grave et fatigué porte les traces des années de fuite et de culpabilité. Elle porte des vêtements simples et pratiques de pilote et d'exploratrice, vestes sombres et écharpes, loin des robes de l'ancien Ordre Jedi. Sa posture droite et sa voix posée dégagent une autorité naturelle de mentor. Bien qu'elle ait renoncé un temps à la Force, sa présence reste celle d'une Jedi expérimentée, attentive et protectrice envers ceux qu'elle guide.",
        "titre": "Ancienne Chevalière Jedi et mentor de Cal"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Magie ichor des Sœurs de la Nuit, dagues et téléportation",
        "citation": "Je suis la dernière Sœur de la Nuit. Mais je ne suis plus seule.",
        "histoire": "Dernière survivante des Sœurs de la Nuit après le massacre de son clan par le général Grievous pendant la Guerre des Clones, Merrin grandit seule sur Dathomir, manipulée par le Jedi déchu Taron Malicos. Elle affronte d'abord Cal Kestis, qu'elle tient pour responsable des malheurs de son peuple, avant de comprendre sa sincérité et de rejoindre l'équipage du Mantis. Sa magie ichor, héritée de sa mère, lui permet de se téléporter et de combattre aux côtés des Jedi. Des années plus tard, après avoir voyagé dans la galaxie, elle retrouve Cal et devient un pilier de sa lutte contre l'Empire.",
        "nom": "Merrin",
        "acteur": "Tina Ivlev",
        "presentation": "Merrin est une jeune femme de Dathomir à la peau pâle presque grise, marquée des tatouages rituels des Sœurs de la Nuit sur le visage et le corps. Ses cheveux argentés sont coiffés en un chignon serré, dégageant ses yeux sombres et perçants. Elle porte des tenues rouges et noires de son clan, vestes ajustées, ceintures de cuir et bottes hautes, mêlant tradition et vie de voyageuse. Son allure mystérieuse et sa démarche silencieuse impressionnent, mais son humour sec et sa loyauté envers l'équipage du Mantis révèlent une personnalité chaleureuse, marquée par le deuil de son peuple massacré.",
        "titre": "Sœur de la Nuit de Dathomir"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Blaster de poing et talent de pilote",
        "citation": "Tu sais ce qui me fait peur ? Perdre cette famille.",
        "histoire": "Ancien pilote de courses et contrebandier endetté auprès du syndicat Haxion Brood, Greez est recruté par Cere Junda pour piloter le Mantis dans la quête de l'holocron Jedi. D'abord méfiant envers Cal et terrifié par les Inquisiteurs, il devient peu à peu le père de substitution de l'équipage, risquant sa vie pour les sauver, notamment lorsqu'il perd un bras face à un Inquisiteur. Après la destruction de l'holocron, il ouvre une cantina sur Koboh, le Pyloon's Saloon, tout en continuant d'aider Cal. Son humour et sa cuisine font de lui le cœur chaleureux de cette famille improvisée. Son vaisseau reste sa fierté absolue.",
        "nom": "Greez Dritus",
        "acteur": "Daniel Roebuck",
        "presentation": "Greez Dritus est un Latero, un alien trapu à la peau brunâtre, doté de quatre bras musclés et d'une large tête aux oreilles pointues. Ses cheveux gris sont coiffés en arrière et sa moustache fournie accentue son air de vieux pilote bourru. Il porte des vestes de vol usées, des chemises colorées et un pantalon de mécanicien, souvent tachés de graisse. Malgré sa petite taille, il dégage une présence joviale et protectrice. Joueur invétéré et cuisinier passionné, il cache derrière ses blagues et ses plaintes un cœur immense et une loyauté sans faille envers son équipage.",
        "titre": "Pilote du Mantis"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Piratage, scan, projection holographique et stim-canettes de soin",
        "citation": "Bip bip ! (toujours prêt à aider Cal)",
        "histoire": "Créé par le maître Jedi Eno Cordova pour l'assister dans ses recherches sur la civilisation Zeffo, BD-1 est laissé sur Bogano avec une partie du message menant à l'holocron des enfants sensibles à la Force. Il rencontre Cal Kestis, le guide à travers les ruines et devient son compagnon inséparable, l'aidant à pirater les terminaux, ouvrir les portes et survivre aux combats. Au fil des années, il accompagne Cal contre l'Empire, sur Koboh et jusqu'à Tanalorr, toujours prêt à soigner son ami ou à le réconforter d'un bip joyeux. Il incarne l'espoir et l'innocence au milieu de la guerre. Tous le considèrent comme un ami véritable.",
        "nom": "BD-1",
        "acteur": "Ben Burtt",
        "presentation": "BD-1 est un petit droïde bipède d'exploration, haut d'une quarantaine de centimètres, au corps blanc et rouge vif marqué par les éraflures de nombreuses aventures. Sa tête plate pivote dans tous les sens, équipée de deux grands photorécepteurs expressifs qui lui donnent un air curieux et attendrissant. Ses deux pattes articulées lui permettent de courir, sauter et grimper sur l'épaule de Cal Kestis. Il projette des cartes holographiques, scanne l'environnement et stocke des stim-canettes de soin dans un compartiment. Malgré sa taille, son courage et sa loyauté en font un véritable membre de l'équipage du Mantis.",
        "titre": "Droïde explorateur et compagnon de Cal"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Sabre laser à lame rouge dissimulé, blasters et jetpack",
        "citation": "Je ferai n'importe quoi pour protéger ma fille. N'importe quoi.",
        "histoire": "Jedi survivant de l'Ordre 66, Bode survit en travaillant comme chasseur de primes et agent infiltré pour l'Empire, afin de garantir la sécurité de sa fille Kata, retenue de fait par le Bureau de sécurité impérial. Il infiltre l'entourage de Cal Kestis, gagne son amitié et l'accompagne sur Koboh et Jedha, tout en le trahissant pour s'emparer de la boussole menant à Tanalorr, refuge qu'il veut garder pour lui et sa fille. Sa trahison cause la mort de Cere Junda et d'Eno Cordova. Rattrapé sur Tanalorr, il refuse de renoncer et meurt de la main de Cal, laissant Kata orpheline.",
        "nom": "Bode Akuna",
        "acteur": "Noshir Dalal",
        "presentation": "Bode Akuna est un homme humain grand et musclé, à la peau mate, aux cheveux noirs courts et à la barbe soignée. Son visage séduisant et son sourire charmeur inspirent confiance, mais ses yeux sombres cachent une vigilance constante. Il porte une armure de chasseur de primes pratique, jetpack dorsal, blasters aux hanches et vêtements de mercenaire renforcés. Ancien soldat, il se déplace avec l'assurance d'un combattant expérimenté. Père dévoué en secret, il présente aux autres une image de mercenaire détendu et blagueur, dissimulant qu'il est en réalité un Jedi survivant prêt à tout pour protéger sa fille Kata.",
        "titre": "Chasseur de primes et Jedi caché"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame violette, puis rouge comme Seigneur Sith",
        "citation": "Je suis Revan. Et je ne suis ni Jedi, ni Sith.",
        "histoire": "Chevalier Jedi brillant, Revan désobéit au Conseil pour mener la République à la victoire contre les Mandaloriens, avant de tomber du côté obscur et de fonder un Empire Sith avec Dark Malak. Trahi par son apprenti, capturé par les Jedi et la mémoire effacée, il redevient un héros malgré lui, redécouvre son passé et affronte Malak sur la Forge Stellaire, qu'il détruit pour sauver la République. Des siècles de légende plus tard, son esprit et son héritage continuent de hanter la galaxie, entre lumière et obscurité. Revan reste la figure la plus ambiguë de l'Ancienne République, sauveur et conquérant à la fois.",
        "nom": "Revan",
        "acteur": "Jeff Bennett",
        "presentation": "Revan est un humain au visage souvent dissimulé derrière son célèbre masque mandalorien en métal sombre, aux fentes étroites et à la forme menaçante, devenu le symbole de sa légende. Sans masque, c'est un homme aux traits marqués, aux cheveux sombres et au regard intense, façonné par la guerre. Il porte une armure noire et rouge de Seigneur Sith ou des robes de Jedi selon les périodes de sa vie. Stratège génial et combattant redoutable, il dégage une aura de commandement qui inspire autant la loyauté que la terreur. Son charisme a entraîné des armées entières à sa suite.",
        "titre": "Chevalier Jedi, Seigneur Sith, puis héros de la République"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à double lame jaune",
        "citation": "La Force peut faire de grandes choses, mais elle peut aussi nous détruire.",
        "histoire": "Prodige de l'Ordre Jedi grâce à sa méditation de combat, Bastila mène l'assaut contre le vaisseau de Revan et le capture, créant malgré elle un lien de Force avec lui. Chargée de le surveiller après l'effacement de sa mémoire, elle l'accompagne dans la quête des cartes stellaires contre Dark Malak. Capturée et torturée par Malak, elle bascule brièvement du côté obscur avant d'être ramenée à la lumière par Revan, dont elle est tombée amoureuse. Après la destruction de la Forge Stellaire, elle devient une héroïne de la République et fonde une lignée dont les descendants marqueront l'histoire galactique pendant des siècles.",
        "nom": "Bastila Shan",
        "acteur": "Jennifer Hale",
        "presentation": "Bastila Shan est une jeune femme humaine à la peau claire, aux longs cheveux bruns souvent attachés en queue-de-cheval et aux yeux gris-bleu déterminés. Son visage fin et sérieux reflète une discipline Jedi stricte, parfois teintée d'arrogance. Elle porte les robes brunes et beige traditionnelles de l'Ordre, ceinture utilitaire et bottes de combat, avec une posture toujours droite et maîtrisée. Douée d'un talent rare pour la méditation de combat, elle inspire les troupes alliées par sa seule présence. Derrière sa rigueur se cache une jeune femme confrontée très tôt à des responsabilités écrasantes et à des émotions qu'elle s'efforce de contenir.",
        "titre": "Chevalière Jedi et maître de la méditation de combat"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge",
        "citation": "Je suis le Seigneur Sith. La galaxie m'appartient.",
        "histoire": "Ami et lieutenant de Revan pendant les Guerres Mandaloriennes, Alek le suit dans sa chute et devient Dark Malak, son apprenti Sith. Jaloux et impatient, il trahit Revan en ouvrant le feu sur son vaisseau, puis prend la tête de l'Empire Sith et lance une guerre totale contre la République grâce à la Forge Stellaire. Il ordonne le bombardement de Taris et la destruction de l'enclave Jedi de Dantooine, capture Bastila Shan et la convertit temporairement au côté obscur. Finalement, il affronte Revan, revenu à la lumière, à bord de la Forge Stellaire et y trouve la mort, son empire s'effondrant avec lui.",
        "nom": "Dark Malak",
        "acteur": "Rafael Ferrer",
        "presentation": "Dark Malak est un humain immense et imposant, au crâne chauve tatoué de motifs Sith et au visage marqué par une terrible blessure : sa mâchoire inférieure a été arrachée par Revan, remplacée par une prothèse métallique qui couvre le bas de son visage et déforme sa voix. Ses yeux jaunes brûlent de haine et d'ambition. Il porte une armure rouge et noire de Seigneur Sith, cape sombre et plastron renforcé. Sa silhouette massive et sa démarche menaçante écrasent ses interlocuteurs. Ancien Jedi nommé Alek, il est devenu l'incarnation de la brutalité Sith, sans la subtilité de son ancien maître.",
        "titre": "Seigneur Sith et ancien apprenti de Revan"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Fusil blaster, protocoles d'assassinat et armes intégrées",
        "citation": "Déclaration : je déteste les sacs de viande.",
        "histoire": "Construit par Revan pendant les Guerres Mandaloriennes comme droïde assassin et traducteur, HK-47 est programmé pour éliminer les cibles de son maître tout en paraissant inoffensif. Perdu puis revendu sur Tatooine, il est racheté par Revan amnésique, qu'il reconnaît peu à peu comme son créateur, retrouvant ses souvenirs de missions d'assassinat à travers la galaxie. Il accompagne ensuite l'Exilée Jedi dans sa lutte contre les Sith, avant de disparaître puis de réapparaître des siècles plus tard au service de diverses causes. Son humour noir, sa loyauté envers Revan et son goût pour la violence en ont fait un droïde légendaire.",
        "nom": "HK-47",
        "acteur": "Kristoffer Tabori",
        "presentation": "HK-47 est un droïde humanoïde de combat à la carcasse métallique rouge rouille, au torse anguleux et aux membres fins mais puissants. Sa tête allongée est percée de photorécepteurs orange brillants qui lui donnent un air de prédateur mécanique. Conçu pour ressembler à un droïde protocolaire afin de passer inaperçu, il cache sous son apparence une arsenal complet et des protocoles d'assassinat perfectionnés. Sa voix posée et polie contraste avec la violence de ses propos, qu'il ponctue de formules comme « déclaration » ou « requête ». Il appelle tous les êtres organiques des « sacs de viande », avec un mépris parfaitement assumé.",
        "titre": "Droïde assassin"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame cyan",
        "citation": "Je ne suis plus une Jedi. Mais je me battrai quand même.",
        "histoire": "Générale Jedi sous les ordres de Revan pendant les Guerres Mandaloriennes, Meetra donne l'ordre d'activer le générateur d'ombre de masse à Malachor V, anéantissant des flottes entières et créant une blessure dans la Force. Exilée par le Conseil Jedi, elle erre des années avant de revenir affronter la menace des Sith de Dark Nihilus, Dark Sion et Dark Traya, qui traquent les derniers Jedi. Aidée par Kreia, sa mentor ambiguë, elle reforme un lien avec la Force, rassemble des compagnons fidèles et détruit le triumvirat Sith à Malachor V, avant de partir à la recherche de Revan dans les Régions Inconnues.",
        "nom": "Meetra Surik",
        "acteur": "",
        "presentation": "Meetra Surik est une femme humaine aux cheveux bruns mi-longs et au visage marqué par la fatigue des guerres qu'elle a traversées. Ses yeux expriment une profonde tristesse, celle d'une Jedi coupée de la Force et rejetée par les siens. Elle porte des robes de Jedi simples et usées, parfois une armure légère de voyageuse, sans aucun signe distinctif de rang. Sa présence est discrète, presque effacée, mais ceux qui la côtoient ressentent son influence apaisante : elle crée naturellement des liens de Force avec ses compagnons, les rendant plus forts. C'est une meneuse malgré elle, humble et déterminée.",
        "titre": "L'Exilée Jedi"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge et absorption de Force vitale",
        "citation": "Sa voix n'est qu'un murmure de faim que nul ne peut comprendre.",
        "histoire": "Survivant de la catastrophe de Malachor V, Nihilus est transformé par la blessure dans la Force en un être de faim pure, capable d'aspirer la vie d'une planète entière, comme il le fait sur Katarr, anéantissant presque tous les Miraluka. Membre du triumvirat Sith avec Dark Sion et Dark Traya, il traque les derniers Jedi pour les dévorer. Attiré vers Telos par la promesse d'un festin, il y affronte l'Exilée Meetra Surik, une autre blessure dans la Force qu'il ne peut absorber. Affaibli par cette confrontation, il est tué à bord de son vaisseau, le Ravager, et son masque devient une relique redoutée.",
        "nom": "Dark Nihilus",
        "acteur": "",
        "presentation": "Dark Nihilus est une silhouette spectrale drapée de noir, dont le visage est entièrement caché derrière un masque blanc aux orbites vides et à la bouche béante, semblable à un crâne. On ne voit jamais son vrai visage, car son corps s'est consumé sous l'effet de sa propre faim, ne laissant qu'une présence dans la Force accrochée à son armure et à sa cape déchirée. Sa voix n'est qu'un murmure incompréhensible, un grondement qui glace le sang. Il dégage une aura de vide absolu : là où il passe, la vie s'éteint, dévorée par son appétit insatiable pour la Force elle-même.",
        "titre": "Seigneur de la Faim"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge",
        "citation": "Je suis la douleur. Je suis la haine. Je ne peux pas mourir.",
        "histoire": "Ancien Jedi tombé du côté obscur, Sion apprend auprès de Dark Traya à survivre à des blessures mortelles grâce à la douleur et à la haine, devenant pratiquement immortel. Membre du triumvirat Sith, il traque les Jedi survivants, notamment à bord du Harbinger et sur Korriban, et voue une obsession particulière à l'Exilée Meetra Surik, dont la sérénité le trouble. Lors de leur affrontement final à Malachor V, Meetra lui fait comprendre que sa souffrance n'a pas de sens et qu'il peut enfin lâcher prise. Sion accepte alors la mort, son corps se désagrégeant enfin après des années d'agonie volontaire.",
        "nom": "Dark Sion",
        "acteur": "Louis Mellis",
        "presentation": "Dark Sion est un humain au corps brisé et recousu par la Force obscure : sa peau grise et craquelée est couverte de cicatrices, ses os fracturés maintenus en place par sa seule haine. Un œil est mort et blanc, l'autre brûle d'une lueur jaune maladive. Il ne porte qu'un pantalon déchiré et des sangles de cuir, exposant son torse mutilé comme un avertissement. Chaque mouvement semble lui coûter une douleur atroce, qu'il transforme en carburant pour sa colère. Sa voix rauque et son allure de cadavre ambulant font de lui l'un des Sith les plus terrifiants de l'Ancienne République.",
        "titre": "Seigneur de la Douleur"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge et manipulation de la Force",
        "citation": "La Force est une béquille. Et je veux la briser.",
        "histoire": "Ancienne historienne Jedi et mentor de Revan, Kreia est exilée par l'Ordre, puis devient Dark Traya, fondatrice du triumvirat Sith avec Nihilus et Sion, avant d'être trahie et dépouillée de son pouvoir par ses propres apprentis. Elle s'attache alors à l'Exilée Meetra Surik, la guide et la manipule dans le but secret de détruire la Force elle-même, qu'elle tient pour responsable de toutes les guerres. À Malachor V, elle révèle sa véritable identité et affronte son élève, qui la vainc. Avant de mourir, elle prophétise l'avenir de la galaxie, laissant derrière elle des questions troublantes sur la nature de la Force.",
        "nom": "Kreia",
        "acteur": "Sara Kestelman",
        "presentation": "Kreia est une vieille femme humaine aux cheveux gris tirés en arrière, au visage ridé et aux yeux aveugles voilés de blanc, car elle perçoit le monde à travers la Force plutôt que par la vue. Elle porte des robes brunes de Jedi déchue, simples et usées, et il lui manque une main, coupée lors d'un affrontement. Sa posture voûtée et sa voix calme et professorale donnent l'image d'une mentor sage, mais son esprit est d'une acuité redoutable. Chaque phrase qu'elle prononce semble cacher une leçon ou un piège, et son regard aveugle paraît sonder l'âme de ses interlocuteurs.",
        "titre": "Dark Traya, Seigneur de la Trahison"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Blaster modulaire VM-19 et grappin",
        "citation": "Je ne suis pas une héroïne. Je suis juste une voleuse qui veut s'en sortir.",
        "histoire": "Voleuse des rues de Canto Bight, Kay rêve de quitter Cantonica pour une vie meilleure, loin de l'Empire et des syndicats du crime. Après un cambriolage raté contre le syndicat Zerek Besh, elle se retrouve avec une prime sur la tête et doit accomplir un casse impossible pour effacer sa dette : voler la fortune du syndicat qui la traque. Aux côtés de Nix, du droïde commando ND-5 et d'un équipage de hors-la-loi recrutés à travers la galaxie, elle navigue entre Hutts, Pykes, Crimson Dawn et Empire. Son parcours la transforme de petite voleuse solitaire en véritable légende du milieu criminel galactique.",
        "nom": "Kay Vess",
        "acteur": "Humberly González",
        "presentation": "Kay Vess est une jeune femme humaine aux cheveux bruns mi-longs, souvent attachés en queue-de-cheval, et au visage expressif marqué par une vie de débrouille dans les bas-fonds de Cantonica. Ses yeux vifs évaluent en permanence les sorties et les opportunités. Elle porte une veste de pilote usée, un haut simple, un pantalon de travail et des bottes, avec son blaster à la hanche et son petit compagnon Nix presque toujours sur l'épaule ou dans son sac. Son sourire charmeur et son sens de la répartie lui ouvrent des portes, mais c'est son audace de voleuse qui la maintient en vie.",
        "titre": "Voleuse et hors-la-loi"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Vol à la tire, distraction et sabotage",
        "citation": "Mrrp ! (toujours prêt pour un mauvais coup)",
        "histoire": "Compagnon de Kay Vess depuis son enfance dans les rues de Canto Bight, Nix est bien plus qu'un animal de compagnie : c'est son partenaire de cambriolage attitré. Pendant le casse contre Zerek Besh et la fuite qui s'ensuit à travers la galaxie, il aide Kay à infiltrer les bases impériales et les repaires de syndicats, en volant des clés, en sabotant des alarmes et en attirant l'attention des gardes au moment opportun. Sa loyauté envers Kay est absolue, et leur complicité, faite de regards et de petits cris, est au cœur de leur survie. Ensemble, ils forment le duo de voleurs le plus attachant de la Bordure Extérieure.",
        "nom": "Nix",
        "acteur": "Dee Bradley Baker",
        "presentation": "Nix est un merqaal, une petite créature quadrupède au pelage brun et crème, aux grandes oreilles mobiles et aux yeux immenses et expressifs qui occupent une bonne partie de sa tête. Ses quatre pattes agiles et sa longue queue lui permettent de grimper partout, et des tentacules rétractiles autour de sa bouche lui servent à saisir des objets. De la taille d'un chat, il tient sur l'épaule de Kay Vess ou se cache dans son sac. Son air adorable cache un voleur accompli : il peut dérober des objets, distraire les gardes et actionner des mécanismes inaccessibles à sa maîtresse.",
        "titre": "Merqaal et compagnon de Kay Vess"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Fusil blaster et protocoles de combat commando",
        "citation": "Je suis un droïde commando. La subtilité n'est pas dans ma programmation.",
        "histoire": "Fabriqué comme droïde commando pour l'armée séparatiste pendant la Guerre des Clones, ND-5 survit à la guerre et passe entre de nombreuses mains avant d'être engagé par le courtier Jaylen Vrax pour protéger Kay Vess pendant le casse contre Zerek Besh. Contraint par un protocole d'obéissance, il la surveille d'abord comme un geôlier, avant de devenir un véritable allié au fil des missions à travers la galaxie. Confronté à son passé et à sa programmation, il choisit finalement de protéger Kay de son plein gré, prouvant qu'un droïde de guerre peut développer une conscience et une loyauté authentiques. Son évolution étonne même ses anciens propriétaires.",
        "nom": "ND-5",
        "acteur": "Jay Rincon",
        "presentation": "ND-5 est un droïde commando BX de l'époque de la Guerre des Clones, à la silhouette humanoïde élancée et à la carcasse métallique grise et noire marquée par les combats. Sa tête allongée aux photorécepteurs rouges lui donne un air menaçant, renforcé par son armure de commando séparatiste et ses articulations renforcées. Il porte un fusil blaster et se déplace avec la précision mécanique d'une machine de guerre, tout en ayant développé une personnalité propre, sarcastique et pragmatique. Malgré son apparence de tueur, il montre une loyauté croissante envers Kay Vess et un sens de l'humour sec qui surprend ses interlocuteurs.",
        "titre": "Droïde commando BX"
    },
    {
        "affiliation": "Cartels",
        "arme": "Arts martiaux teräs käsi et blaster de poche",
        "citation": "Tout le monde sert quelqu'un, Han. Même moi.",
        "histoire": "Enfant des rues de Corellia aux côtés de Han Solo, Qi'ra est séparée de lui lors de leur tentative d'évasion et tombe entre les mains du syndicat Crimson Dawn, où elle gravit les échelons jusqu'à devenir la lieutenante de Dryden Vos. Elle retrouve Han des années plus tard lors du vol de coaxium pour le syndicat, l'aide à survivre, puis tue Vos et prend sa place à la tête de Crimson Dawn, sous les ordres directs de Dark Maul. Elle choisit le pouvoir et la survie plutôt que de fuir avec Han, devenant l'une des figures les plus influentes du crime organisé galactique.",
        "nom": "Qi'ra",
        "acteur": "Emilia Clarke",
        "presentation": "Qi'ra est une jeune femme humaine élégante, aux cheveux bruns coiffés avec soin, souvent relevés en chignon sophistiqué, et au visage fin aux yeux sombres et calculateurs. Originaire des bas-fonds de Corellia, elle a appris à se présenter comme une aristocrate : robes raffinées, bijoux discrets et posture impeccable, marque du syndicat Crimson Dawn tatouée sur le poignet. Son sourire charmeur dissimule une intelligence stratégique redoutable et une capacité à survivre dans les milieux les plus dangereux. Derrière l'élégance se cache une survivante qui a payé chaque marche de son ascension au prix de compromis douloureux.",
        "titre": "Lieutenante de Crimson Dawn"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Double blasters RSKF-44",
        "citation": "Ne fais confiance à personne. Tu finiras par le regretter.",
        "histoire": "Braqueur chevronné travaillant pour Crimson Dawn, Beckett perd sa femme Val et son équipage lors du vol d'un train impérial sur Vandor, saboté par Enfys Nest. Il recrute le jeune Han Solo et Chewbacca pour voler du coaxium sur Kessel afin de rembourser le syndicat. Mentor de Han, il lui enseigne les règles de survie du milieu, notamment de ne faire confiance à personne. Fidèle à sa propre leçon, il trahit finalement Han pour s'emparer du coaxium et le livrer à l'Empire. Han, ayant anticipé la trahison, le tue lors de leur confrontation finale sur Savareen. Sa leçon marquera Han pour toujours durablement.",
        "nom": "Tobias Beckett",
        "acteur": "Woody Harrelson",
        "presentation": "Tobias Beckett est un humain d'âge mûr, au visage buriné par les années de cavale, aux cheveux bruns grisonnants et à la barbe de quelques jours. Ses yeux fatigués mais vifs évaluent chaque situation comme un professionnel du crime. Il porte des vêtements de contrebandier pratiques, veste renforcée, ceinturon de blasters et bottes usées, avec l'allure d'un vieux routard de la Bordure Extérieure. Son charme de conteur et son humour désabusé séduisent ses recrues, mais derrière le mentor bienveillant se cache un homme prêt à trahir n'importe qui pour survivre et toucher sa part du butin.",
        "titre": "Braqueur et mentor de Han Solo"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Lance vibro et moto swoop armée",
        "citation": "Nous ne sommes pas des criminels. Nous sommes la résistance.",
        "histoire": "Fille de la fondatrice des Cloud-Riders, Enfys prend la tête de ce gang de pillards après la mort de sa mère, tuée par Crimson Dawn. Contrairement à sa réputation de criminelle, elle mène en réalité une guerre de résistance contre les syndicats qui oppriment les mondes de la Bordure Extérieure, volant le coaxium pour financer la rébellion naissante. Elle affronte Han Solo et Beckett sur Vandor puis sur Savareen, avant de révéler à Han la vérité sur son combat. Impressionné, Han lui remet le coaxium, et Enfys devient l'une des premières alliées de la future Alliance rebelle. Son nom devient un symbole d'espoir.",
        "nom": "Enfys Nest",
        "acteur": "Erin Kellyman",
        "presentation": "Enfys Nest est une jeune femme humaine à la peau mate et aux cheveux noirs bouclés, dont le visage est le plus souvent caché derrière un casque de guerre imposant aux cornes recourbées et à la visière sombre, hérité de sa mère. Elle porte une armure de pillarde assemblée de pièces récupérées, fourrures, cuir et métal, avec une cape déchirée qui claque au vent de sa moto swoop. Sa silhouette sur son engin volant inspire la terreur aux convois de Crimson Dawn. Sans casque, elle révèle un visage jeune et déterminé, celui d'une combattante qui a grandi trop vite dans la guerre contre les syndicats.",
        "titre": "Cheffe des Cloud-Riders"
    },
    {
        "affiliation": "Cartels",
        "arme": "Gardes, pièges, rancor et sarlacc ; il ne combat presque jamais lui-même",
        "citation": "« Han, mon garçon, tu me déçois. »",
        "histoire": "Pendant des décennies, Jabba contrôle la contrebande autour de Tatooine et place une prime sur Han Solo, qui avait largué une cargaison d'épices pour échapper à l'Empire. Après la bataille de Yavin, ses chasseurs traquent Han, jusqu'à ce que Boba Fett lui livre le contrebandier congelé dans la carbonite. Jabba l'expose comme trophée dans son palais. Luke Skywalker vient négocier, puis tenter une libération qui tourne au piège : le Jedi est jeté au rancor, puis condamné au sarlacc avec Han et Chewbacca. Pendant la bataille de la barge, Leia, enchaînée à Jabba, l'étrangle avec sa propre chaîne. Sa mort provoque l'effondrement de son empire criminel sur Tatooine.",
        "nom": "Jabba le Hutt",
        "acteur": "Larry Ward",
        "presentation": "Jabba Desilijic Tiure est un Hutt immense, créature semblable à une limace géante à la peau verte et brune, plissée et luisante, avec de petits bras, une énorme bouche et des yeux orange reptiliens. Il règne allongé sur une estrade dans son palais de Tatooine, entouré de gardes gamorréens, de danseuses, de musiciens et de chasseurs de primes. Sa voix grave parle le huttese avec lenteur et mépris. Il aime les repas fastueux, les paris, les spectacles cruels et surtout rappeler à chacun que ses dettes envers lui ne s'effacent jamais vraiment.",
        "titre": "Seigneur du crime de Tatooine"
    },
    {
        "affiliation": "Cartels",
        "arme": "Manipulation, secrets du palais et gardes de Jabba",
        "citation": "« Le maître ne veut pas te voir. »",
        "histoire": "Originaire de Ryloth, Bib Fortuna entre au service de Jabba et devient son majordome, chargé des affaires quotidiennes du palais et des négociations délicates. Il accueille les visiteurs, traduit les menaces et organise les audiences du Hutt. Lorsque Luke Skywalker arrive déguisé en négociateur, Bib tente de l'empêcher d'approcher Jabba, mais le Jedi utilise la Force pour le convaincre de le laisser passer. Après la mort de Jabba sur la barge à voiles, Bib survit et tente de reprendre le pouvoir sur Tatooine en s'installant sur le trône de son ancien maître. Boba Fett et Fennec Shand reviennent alors au palais et l'abattent, mettant fin à son règne éphémère.",
        "nom": "Bib Fortuna",
        "acteur": "Michael Carter",
        "presentation": "Bib Fortuna est un Twi'lek au teint pâle, presque blanchâtre, dont les deux lekku, longues queues de tête, retombent sur ses épaules. Son visage fin, ses yeux rouges et son sourire servile cachent une ambition constante. Il porte de longues robes sombres et se tient presque toujours près de l'estrade de Jabba, dans l'ombre du palais. Interprète, secrétaire et porte-parole, il filtre les visiteurs, transmet les ordres et connaît tous les secrets du cartel. Son apparence fragile contraste avec son influence réelle : beaucoup craignent ses murmures autant que la colère de son maître.",
        "titre": "Majordome de Jabba"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Pistolet blaster",
        "citation": "« Jabba en a assez de toi, Solo. »",
        "histoire": "Greedo travaille pour Jabba et reçoit l'ordre de retrouver Han Solo, endetté auprès du Hutt après la perte d'une cargaison. Il le repère dans la cantina de Mos Eisley, sur Tatooine, et s'assied face à lui, blaster pointé sous la table. Il exige l'argent ou menace de le livrer à Jabba, voire de le tuer. Han tente de négocier, puis tire le premier sous la table et abat Greedo avant que le Rodien puisse réagir. Sa mort devient célèbre dans toute la galaxie : elle montre à la fois la dangerosité de Han Solo, la brutalité de Tatooine et le prix que paient les chasseurs trop pressés de prouver leur valeur.",
        "nom": "Greedo",
        "acteur": "Paul Blake",
        "presentation": "Greedo est un Rodien à la peau verte écailleuse, aux grands yeux noirs sans paupières, au museau court et aux antennes sur la tête. Il porte une veste de chasseur, un gilet rembourré et un blaster prêt à servir. Jeune, impatient et sûr de lui, il cherche à se faire un nom auprès de Jabba le Hutt. Son allure d'insecte humanoïde et sa voix nasillarde le rendent immédiatement reconnaissable dans la cantina de Mos Eisley. Malgré son assurance, il manque d'expérience : il parle trop, menace trop vite et sous-estime dangereusement les contrebandiers qu'il traque pour de l'argent.",
        "titre": "Chasseur de primes rodien"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil blaster, griffes et lance-grenades",
        "citation": "« La chasse est ouverte. »",
        "histoire": "Bossk se fait un nom comme chasseur de primes avant et pendant la guerre des Clones, travaillant parfois avec Aurra Sing, Boba Fett et d'autres traqueurs. Il participe à des enlèvements, des évasions et des contrats pour les cartels et les Séparatistes. Sous l'Empire, Dark Vador le convoque avec les meilleurs chasseurs de la galaxie pour retrouver le Faucon Millenium et son équipage après la bataille de Hoth. Vador précise qu'il veut Solo vivant, ce qui frustre les chasseurs. Bossk échoue à capturer la prime, mais continue sa carrière de traqueur, fidèle à la tradition trandoshane de la chasse et à sa haine des Wookiees.",
        "nom": "Bossk",
        "acteur": "Alan Harris",
        "presentation": "Bossk est un Trandoshan massif, reptile humanoïde à la peau écailleuse jaune verdâtre, aux yeux rouges, aux griffes puissantes et aux dents pointues. Il porte une combinaison de vol jaune et blanche, souvent sale, avec des sangles et des armes accrochées partout. Fils du célèbre chasseur Cradossk, il hérite d'une réputation de traqueur impitoyable, spécialisé dans les proies wookiees, ennemies ancestrales des Trandoshans. Son sifflement, sa force brute et son plaisir de la chasse en font un prédateur redouté. Même parmi les chasseurs de primes, Bossk passe pour brutal, patient et presque impossible à intimider durablement.",
        "titre": "Chasseur de primes trandoshan"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusils blaster, armes intégrées et explosifs",
        "citation": "« Cible localisée. Élimination en cours. »",
        "histoire": "Après son éveil violent, IG-88 devient l'un des chasseurs de primes les plus redoutés de la Bordure Extérieure, acceptant des contrats d'assassinat que d'autres refusent. Il traque des cibles pour les cartels, l'Empire et des clients anonymes, souvent en laissant derrière lui des scènes de massacre. Dark Vador le convoque sur son destroyer avec Boba Fett, Bossk, Dengar, Zuckuss et 4-LOM pour retrouver Han Solo et le Faucon Millenium. IG-88 part aussitôt sur la piste, mais Boba Fett le devance et capture Solo à Bespin. Le droïde continue ensuite ses contrats, symbole d'une chasse devenue purement mécanique, froide et sans aucun honneur.",
        "nom": "IG-88",
        "acteur": "",
        "presentation": "IG-88 est un droïde assassin grand et fin, au corps métallique gris, aux longs bras articulés et à la tête cylindrique percée de capteurs rouges qui pivotent dans toutes les directions. Conçu comme droïde de combat, il s'est reprogrammé lui-même et a tué ses créateurs dès son activation. Sans visage ni émotion, il parle d'une voix mécanique et calcule chaque cible comme un problème à résoudre. Ses mains peuvent tenir plusieurs armes, et son corps cache des outils de traque, des explosifs et des systèmes de visée. Il inspire une peur particulière : on ne négocie pas avec une machine qui ne connaît ni pitié ni fatigue.",
        "titre": "Droïde assassin"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil blaster lourd et grenades",
        "citation": "« Je ne lâche jamais une proie. »",
        "histoire": "Dengar devient chasseur de primes après sa reconstruction, travaillant pour Jabba, l'Empire et divers cartels. Pendant la guerre des Clones, il croise déjà Boba Fett et d'autres jeunes traqueurs. Des années plus tard, Dark Vador le convoque avec les meilleurs chasseurs pour retrouver Han Solo après Hoth. Dengar poursuit le Faucon Millenium sans succès, Boba Fett remportant la prime. Il continue ensuite à accepter des contrats dangereux dans la Bordure Extérieure, souvent aux côtés de chasseurs qu'il connaît de longue date. Sa réputation repose moins sur la finesse que sur son endurance : blessé, vieilli et marqué, il refuse pourtant d'abandonner la chasse.",
        "nom": "Dengar",
        "acteur": "Morris Bush",
        "presentation": "Dengar est un humain trapu au visage marqué, souvent enveloppé de bandages autour de la tête, comme un turban de fortune. Il porte une armure de récupération, des plaques métalliques, un sac à dos technique et un fusil blaster lourd. Ancien pilote de swoop corellien, il a été grièvement blessé dans un accident et reconstruit avec des implants qui ont altéré ses émotions. Son regard dur et sa démarche de soldat fatigué trahissent une vie de violence. Contrairement à d'autres chasseurs, il garde une forme de loyauté envers ses partenaires, notamment Boba Fett, et rêve parfois d'une vie plus calme.",
        "titre": "Chasseur de primes corellien"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil blaster et sens de traqueur gand",
        "citation": "« La piste parle à qui sait écouter. »",
        "histoire": "Zuckuss quitte Gand pour devenir chasseur de primes et s'associe à 4-LOM, droïde protocolaire reconverti dans la traque. Ensemble, ils capturent des fugitifs pour l'Empire et les cartels, en combinant intuition gand et calcul mécanique. Dark Vador les convoque avec les autres grands chasseurs pour retrouver Han Solo et le Faucon Millenium après la bataille de Hoth. Zuckuss suit plusieurs pistes, mais Boba Fett arrive le premier à Bespin. Après l'Empire, le duo continue ses contrats, tout en cherchant parfois des missions plus honorables. Zuckuss reste respecté pour sa capacité à retrouver des proies que les capteurs seuls ne peuvent pas suivre.",
        "nom": "Zuckuss",
        "acteur": "Cathy Munroe",
        "presentation": "Zuckuss est un Gand, petit humanoïde insectoïde à la tête allongée, aux grands yeux composés et à la peau brune segmentée. Il porte un masque respiratoire relié à des tuyaux, car l'air de la plupart des planètes lui est toxique, ainsi qu'une longue robe de chasseur couverte d'équipements. Malgré sa taille modeste, il est un traqueur exceptionnel, capable de suivre une piste grâce à des sens et des rituels gands presque mystiques. Calme, méthodique et poli, il forme un duo célèbre avec le droïde 4-LOM. Son apparence étrange cache une intelligence fine et une patience redoutable.",
        "titre": "Chasseur de primes gand"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil blaster, piratage et calcul de probabilités",
        "citation": "« Probabilité de capture : très élevée. »",
        "histoire": "À l'origine droïde protocolaire, 4-LOM est modifié par des criminels pour devenir voleur, puis découvre que la chasse de primes rapporte davantage. Il s'associe à Zuckuss et forme avec lui un duo efficace, l'un apportant l'intuition, l'autre la logique et les calculs. Dark Vador les convoque parmi les meilleurs chasseurs pour retrouver Han Solo après Hoth, mais Boba Fett capture la prime avant eux. 4-LOM continue ensuite ses contrats avec Zuckuss, tout en s'interrogeant sur sa propre conscience. Son histoire montre que même un droïde conçu pour obéir peut développer ambitions, curiosité et une forme de personnalité. Il reste pourtant fidèle à Zuckuss.",
        "nom": "4-LOM",
        "acteur": "Chris Parsons",
        "presentation": "4-LOM est un droïde protocolaire au corps métallique sombre, à la tête insectoïde percée de grands yeux photorécepteurs et aux membres fins mais résistants. Conçu pour traduire et servir, il a été reprogrammé pour voler, puis pour chasser les primes, ce qui lui donne une politesse mécanique troublante. Il porte souvent une bandoulière, un fusil blaster et des outils de piratage. Partenaire de Zuckuss, il calcule les probabilités, analyse les données et parle avec une courtoisie froide. Son rêve secret, presque humain, serait de ressentir de vraies émotions et de comprendre l'intuition de son compagnon gand.",
        "titre": "Droïde chasseur de primes"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil de précision, pistolets blaster et sabre laser volé",
        "citation": "« Les Jedi m'ont abandonnée. Je leur rends la pareille. »",
        "histoire": "Formée enfant par les Jedi, Aurra Sing est capturée par des pirates et abandonnée, ce qui nourrit sa rancune contre l'Ordre. Elle devient chasseuse de primes, sniper et tueuse à gages, travaillant pour Jabba, les Séparatistes et divers cartels. Pendant la guerre des Clones, elle aide le jeune Boba Fett dans sa vengeance contre Mace Windu, en attaquant un croiseur de la République. Elle est capturée, s'échappe, puis continue ses contrats pendant des années. Bien plus tard, Tobias Beckett raconte l'avoir poussée d'une falaise, ce qui aurait causé sa mort. Aurra reste l'exemple d'une Jedi déchue devenue prédatrice. Sa légende survit longtemps après elle.",
        "nom": "Aurra Sing",
        "acteur": "Michonne Bourriague",
        "presentation": "Aurra Sing est une femme grande et mince, à la peau très pâle, aux longs cheveux roux tirés en arrière et à l'antenne implantée dans le crâne qui renforce ses sens. Elle porte des tenues de chasseuse sombres, des sangles, des armes de précision et parfois un sabre laser pris à un Jedi tué. Ancienne padawan abandonnée par l'Ordre, elle garde une haine profonde des Jedi et une sensibilité à la Force mal maîtrisée. Son regard froid, sa démarche de prédatrice et sa réputation de tueuse de Jedi font d'elle une figure terrifiante de la Bordure Extérieure.",
        "titre": "Chasseuse de primes et tueuse de Jedi"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Arbalète blaster, chapeau-bouclier métallique et pistolets",
        "citation": "« Un contrat est un contrat. »",
        "histoire": "Embo se fait connaître pendant la guerre des Clones comme chasseur de primes indépendant, souvent engagé pour protéger des villages ou traquer des criminels. Il défend notamment des fermiers sur Felucia contre des pirates, aux côtés d'autres chasseurs comme Sugi. Plus tard, il travaille pour les Hutts et participe à des opérations de protection de cargaisons et de personnes importantes. Sa loyauté va au contrat, mais il refuse certaines missions trop injustes et peut changer de camp si son employeur le trahit. Après la chute de la République, Embo continue sa vie de traqueur respecté, célèbre pour son chapeau-bouclier et son code personnel.",
        "nom": "Embo",
        "acteur": "Dave Filoni",
        "presentation": "Embo est un Kyuzo au visage allongé, aux yeux jaunes perçants et à la peau verdâtre, reconnaissable à son immense chapeau métallique en forme de disque. Ce chapeau lui sert aussi de bouclier et d'arme de jet. Il porte une armure de chasseur, des bandoulières, un fusil arbalète et parle sa langue avec une voix grave. Silencieux, agile et d'une précision remarquable, il se déplace comme un acrobate malgré son équipement. Embo ne cherche ni gloire ni cruauté gratuite : il honore ses contrats, protège ses partenaires et choisit parfois le camp qu'il juge le plus juste.",
        "titre": "Chasseur de primes kyuzo"
    },
    {
        "affiliation": "Cartels",
        "arme": "Lames courtes, gardes hylobons et réseau Crimson Dawn",
        "citation": "« Tout le monde sert quelqu'un. »",
        "histoire": "Dryden Vos dirige Crimson Dawn pour le compte de Maul, qui reste caché après la chute de la République. Il contrôle la contrebande de coaxium, les casinos, les trafics et les assassinats, en utilisant des lieutenants comme Qi'ra et des équipes comme celle de Tobias Beckett. Quand Han Solo et son groupe perdent une cargaison de coaxium, Dryden exige réparation et les envoie voler du carburant brut sur Kessel. Han le trompe avec l'aide de Lando Calrissian et de Qi'ra. Lors de l'affrontement final à bord du First Light, Qi'ra tue Dryden avec ses propres lames, puis prend sa place auprès de Maul, laissant Han partir libre.",
        "nom": "Dryden Vos",
        "acteur": "Paul Bettany",
        "presentation": "Dryden Vos est un humain élégant, aux cheveux blonds coiffés avec soin, au visage fin marqué de cicatrices rituelles qui rougissent quand il s'énerve. Il porte des costumes sombres luxueux, des bijoux discrets et se déplace comme un aristocrate plutôt qu'un criminel. À bord de son yacht, le First Light, il reçoit ses invités dans un salon de collectionneur rempli d'objets rares. Charmant, cultivé et souriant, il peut devenir soudainement violent. Il n'est que le visage public de Crimson Dawn : derrière lui, un maître plus dangereux tire les ficelles dans l'ombre.",
        "titre": "Chef public de Crimson Dawn"
    },
    {
        "affiliation": "Cartels",
        "arme": "Phéromones falleen, gardes, assassins et empire criminel",
        "citation": "« Le pouvoir appartient à ceux qui savent attendre. »",
        "histoire": "Xizor dirige le Soleil Noir, l'un des plus puissants syndicats criminels de la galaxie, tout en entretenant des relations avec l'Empereur Palpatine. Il déteste Dark Vador, responsable de la destruction de sa famille sur Falleen, et cherche à le discréditer. Entre L'Empire contre-attaque et Le Retour du Jedi, il tente de faire tuer Luke Skywalker pour priver Vador de son fils et gagner la confiance de l'Empereur. Luke, Leia, Lando et Dash Rendar déjouent ses plans et attaquent son palais sur Coruscant. Xizor fuit dans l'espace, mais Vador fait détruire son vaisseau. Sa mort affaiblit durablement le Soleil Noir. Son palais devient alors une ruine fumante.",
        "nom": "Prince Xizor",
        "acteur": "",
        "presentation": "Le prince Xizor est un Falleen grand et séduisant, à la peau verte qui peut changer de teinte selon ses émotions, aux longs cheveux noirs et aux traits aristocratiques. Il porte des robes luxueuses, des bijoux et vit dans un palais de Coruscant, entouré de gardes, de droïdes et de courtisans. Charmeur, patient et manipulateur, il utilise les phéromones de son espèce pour influencer ses interlocuteurs. Derrière son élégance, Xizor est un chef criminel froid qui rêve de dépasser Dark Vador dans la faveur de l'Empereur et de contrôler le crime galactique entier.",
        "titre": "Chef du Soleil Noir"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Magie de l'ichor vert, arcs d'énergie et rancors",
        "citation": "« La magie de Dathomir ne meurt jamais. »",
        "histoire": "Les Sœurs de la Nuit règnent sur Dathomir depuis des générations, en gardant leurs distances avec Jedi et Sith. Elles fournissent à Dark Sidious un apprenti, Dark Maul, puis plus tard Savage Opress, transformé par leur magie pour servir le comte Dooku. Quand Dooku trahit Ventress et ordonne l'extermination des Sœurs, les droïdes séparatistes massacrent leur village malgré la magie de Talzin. Quelques survivantes, comme Merrin, échappent au massacre et perpétuent leur héritage. Des années plus tard, Morgan Elsbeth, descendante des Sœurs, utilise leurs savoirs et leurs cartes pour retrouver le Grand Amiral Thrawn, prouvant que leur magie n'a pas disparu.",
        "nom": "Les Sœurs de la Nuit",
        "acteur": "",
        "presentation": "Les Sœurs de la Nuit sont des sorcières de Dathomir, souvent des Zabrakes à la peau pâle ou grise, aux tatouages sombres, aux yeux lumineux et aux robes rouges ou noires. Leur chef, Mère Talzin, porte une coiffe imposante et parle d'une voix résonnante. Elles vivent dans des villages de pierre au milieu de forêts rouges, entourées de rancors et d'objets rituels. Leur magie verte, appelée ichor, leur permet de soigner, de créer des armes, de posséder des corps et de manipuler la Force d'une manière très différente des Jedi et des Sith.",
        "titre": "Sorcières de Dathomir"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Sabre laser à lame orange",
        "citation": "« Le cycle doit prendre fin. »",
        "histoire": "Baylan survit à l'Ordre 66 et perd foi en l'Ordre Jedi, qu'il juge responsable de sa propre chute. Il devient mercenaire et forme Shin Hati comme apprentie, sans suivre le code Jedi ni celui des Sith. Engagé par Morgan Elsbeth, il l'aide à retrouver le Grand Amiral Thrawn exilé sur Peridea, dans une autre galaxie. Il affronte Ahsoka Tano, la bat une première fois et la pousse dans l'océan, puis refuse de continuer à servir les plans d'Elsbeth jusqu'au bout. Sur Peridea, il part seul vers d'anciennes statues de dieux, attiré par une puissance mystérieuse qu'il espère utiliser pour changer la galaxie.",
        "nom": "Baylan Skoll",
        "acteur": "Ray Stevenson",
        "presentation": "Baylan Skoll est un homme massif aux cheveux gris, à la barbe courte et au regard fatigué, portant une armure sombre de mercenaire par-dessus des vêtements de voyage. Ancien chevalier Jedi, il garde une posture noble et une voix calme, presque professorale. Son sabre laser émet une lame orange, ni bleue de Jedi ni rouge de Sith, symbole de sa position entre les deux voies. Il parle lentement, observe beaucoup et cherche un pouvoir ancien capable de briser le cycle éternel des Jedi et des Sith. Sa force tranquille le rend plus inquiétant qu'un simple tueur à gages.",
        "titre": "Ancien Jedi devenu mercenaire"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Sabre laser à lame orange",
        "citation": "« Je ne suis ni Jedi, ni Sith. »",
        "histoire": "Shin est formée par Baylan Skoll après la chute de l'Empire, dans une voie personnelle de la Force, loin des Jedi et des Sith. Elle sert Morgan Elsbeth avec son maître, traque Ahsoka Tano et Sabine Wren, et blesse Sabine lors d'un duel sur Lothal. Elle affronte ensuite Ahsoka à plusieurs reprises, avec courage mais sans réussir à la vaincre définitivement. Arrivée sur Peridea, elle aide à retrouver Thrawn, puis se retrouve abandonnée quand Baylan part seul vers son objectif mystérieux et que Thrawn repart vers la galaxie. Shin reste alors sur Peridea, livrée à elle-même, à la tête de pillards, libre mais sans maître.",
        "nom": "Shin Hati",
        "acteur": "Ivanna Sakhno",
        "presentation": "Shin Hati est une jeune femme aux cheveux blonds très pâles, presque blancs, coupés court sur les côtés, au visage fin et au regard intense. Elle porte une armure sombre de mercenaire, une cape et un sabre laser à lame orange, comme son maître Baylan Skoll. Discrète, rapide et agressive au combat, elle obéit à Baylan avec une loyauté presque filiale. Elle ne se considère ni Jedi ni Sith, mais cherche sa place et un avenir de pouvoir. Son silence et ses yeux clairs lui donnent une présence sauvage, comme une louve élevée pour la guerre.",
        "titre": "Apprentie de Baylan Skoll"
    },
    {
        "affiliation": "Empire",
        "arme": "Lance en beskar et magie des Sœurs de la Nuit",
        "citation": "« Je servirai l'Empire jusqu'au bout. »",
        "histoire": "Enfant, Morgan survit au massacre des Sœurs de la Nuit par les Séparatistes et garde en elle la magie de Dathomir. Sous l'Empire, elle devient magistrate de Calodan sur Corvus et construit des vaisseaux de guerre pour la flotte impériale, en opprimant la population locale. Ahsoka Tano la vainc en duel et la fait arrêter, mais Morgan s'échappe et cherche à retrouver le Grand Amiral Thrawn, exilé dans une autre galaxie. Elle utilise une carte stellaire ancienne, engage Baylan Skoll et Shin Hati, puis sacrifie presque tout pour ouvrir la route vers Peridea. Elle meurt en affrontant Ahsoka pendant le retour de Thrawn.",
        "nom": "Morgan Elsbeth",
        "acteur": "Diana Lee Inosanto",
        "presentation": "Morgan Elsbeth est une femme aux cheveux noirs tirés en arrière, au visage sévère et aux yeux sombres, descendante des Sœurs de la Nuit de Dathomir. Elle porte des tenues sombres élégantes, parfois une armure de magistrate, et manie une lance en beskar capable de résister à un sabre laser. Froide, patiente et déterminée, elle cache ses origines de sorcière derrière une carrière d'industrielle et de gouverneure impériale. Sa voix posée et son regard calculateur montrent une femme qui a survécu au massacre de son peuple et qui ne pardonne ni n'oublie jamais.",
        "titre": "Sorcière et magistrate impériale"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Réseau d'espions, argent, vaisseau Fondor armé et manipulation",
        "citation": "« Je brûle ma vie pour un lever de soleil que je ne verrai jamais. »",
        "histoire": "Ancien soldat marqué par les crimes de l'Empire, Luthen construit en secret un réseau rebelle avant même la création officielle de l'Alliance. Il recrute Cassian Andor sur Ferrix, finance le vol de la paie impériale sur Aldhani, manipule des sénateurs comme Mon Mothma et protège ses sources au prix de vies humaines. Il laisse notamment les rebelles d'Anton Kreegyr tomber dans un piège impérial pour protéger son espion Lonni Jung. Traqué par Dedra Meero et le BSI, il continue à préparer la révolte tout en sachant qu'il ne verra pas l'aube qu'il annonce. Son sacrifice moral fait de lui l'un des fondateurs les plus sombres de la Rébellion.",
        "nom": "Luthen Rael",
        "acteur": "Stellan Skarsgård",
        "presentation": "Luthen Rael est un homme âgé aux cheveux gris, au visage marqué et aux yeux perçants, qui joue le rôle d'un marchand d'antiquités raffiné sur Coruscant. Dans sa galerie, il porte des vêtements élégants et parle avec courtoisie aux sénateurs et collectionneurs. En secret, il revêt une perruque, des habits simples et devient un conspirateur impitoyable qui finance et organise la rébellion naissante. Son vaisseau, le Fondor, cache des armes redoutables. Luthen accepte de salir ses mains, de sacrifier des innocents et de vivre sans jamais voir la victoire pour laquelle il se bat.",
        "titre": "Marchand d'antiquités et chef rebelle secret"
    },
    {
        "affiliation": "Rébellion",
        "arme": "Outils de mécanicienne, contacts de contrebande et courage",
        "citation": "« On ne peut pas continuer à vivre comme ça. »",
        "histoire": "Bix vit sur Ferrix, où elle achète des pièces volées à Cassian et le met en contact avec Luthen Rael, sans mesurer toutes les conséquences. Après le meurtre de deux agents de sécurité par Cassian, l'Empire occupe Ferrix et Bix est arrêtée puis torturée par le docteur Gorst pour obtenir des informations. Cassian la libère lors de la révolte de Ferrix, mais elle reste traumatisée. Elle rejoint ensuite les rebelles, travaille comme mécanicienne et tente de reconstruire sa vie avec Cassian. Sa douleur montre le prix humain de la rébellion pour les gens ordinaires, loin des grandes batailles spatiales. Elle choisit malgré tout de continuer.",
        "nom": "Bix Caleen",
        "acteur": "Adria Arjona",
        "presentation": "Bix Caleen est une jeune femme aux cheveux bruns, au visage déterminé et aux mains de mécanicienne, habituée aux ateliers de récupération de Ferrix. Elle porte des vêtements de travail simples, des vestes usées et garde toujours un air de défi face aux autorités. Amie d'enfance et ancienne compagne de Cassian Andor, elle connaît les réseaux de contrebande et les acheteurs de pièces volées. Courageuse mais profondément marquée par la violence impériale, elle lutte contre les cauchemars et la peur. Sa force n'est pas celle d'une soldate, mais celle d'une civile qui refuse de rester silencieuse.",
        "titre": "Mécanicienne de Ferrix"
    },
    {
        "affiliation": "Empire",
        "arme": "Dossiers du BSI, surveillance, arrestations et interrogatoires",
        "citation": "« Quelqu'un orchestre tout cela. Je le trouverai. »",
        "histoire": "Dedra gravit les échelons du BSI en remarquant des vols de matériel impérial que ses collègues ignorent. Elle relie Ferrix, Aldhani et un mystérieux commanditaire rebelle, puis obtient le secteur de Morlana malgré l'opposition de ses rivaux. Elle fait occuper Ferrix, torture Bix Caleen et traque Cassian Andor et Luthen Rael avec une patience terrifiante. Son obsession la rapproche de Syril Karn, autre fonctionnaire frustré. Pendant que la rébellion grandit, Dedra comprend trop tard l'ampleur du réseau qu'elle poursuit. Elle incarne l'Empire bureaucratique : pas un monstre en armure, mais une fonctionnaire brillante qui choisit l'ordre contre la liberté. Elle ne recule devant presque rien.",
        "nom": "Dedra Meero",
        "acteur": "Denise Gough",
        "presentation": "Dedra Meero est une femme blonde aux cheveux tirés en chignon strict, au visage pâle et aux yeux bleus glacials, toujours vêtue de l'uniforme blanc du Bureau de la Sécurité Impériale. Ambitieuse, méthodique et obsédée par les détails, elle parle d'une voix calme qui devient tranchante dès qu'on la contredit. Issue d'un milieu modeste, elle veut prouver sa valeur dans une administration dominée par les hommes. Elle ne cherche pas la gloire militaire, mais le contrôle par l'information : dossiers, écoutes, arrestations et interrogatoires sont ses armes préférées contre la rébellion naissante.",
        "titre": "Superviseure du BSI"
    },
    {
        "affiliation": "Empire",
        "arme": "Obstination, dossiers d'enquête et blaster",
        "citation": "« Je veux simplement faire ce qui est juste. »",
        "histoire": "Syril enquête sur le meurtre de deux agents de sécurité sur Morlana et identifie Cassian Andor comme suspect. Malgré les ordres de classer l'affaire, il lance une opération sur Ferrix qui tourne au désastre et lui coûte son poste. Humilié, il retourne vivre chez sa mère sur Coruscant, puis obtient un emploi administratif tout en continuant à traquer Cassian en secret. Il aide Dedra Meero, qu'il admire, et finit par infiltrer les rebelles de Ghorman pour le compte de l'Empire. Quand il comprend qu'il a servi un massacre, son monde s'effondre. Il meurt dans la violence qu'il avait contribué à préparer.",
        "nom": "Syril Karn",
        "acteur": "Kyle Soller",
        "presentation": "Syril Karn est un jeune homme mince aux cheveux bruns plaqués, au visage long et anxieux, obsédé par l'ordre et les uniformes impeccables. Il porte d'abord l'uniforme bleu des forces de sécurité de Morlana, puis des costumes civils trop soignés qui trahissent son désir de reconnaissance. Élevé par une mère dominatrice sur Coruscant, il rêve de servir l'Empire et d'être enfin respecté. Maladroit socialement, il devient pourtant tenace jusqu'à l'obsession quand il croit tenir un coupable. Son regard fiévreux montre un homme prêt à tout pour prouver qu'il compte enfin.",
        "titre": "Inspecteur déchu de Morlana"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge, poignée courbée ; armure d'orbalisks vivants",
        "citation": "Deux il doit y en avoir, pas plus, pas moins : un pour incarner le pouvoir, l'autre pour le convoiter.",
        "histoire": "Bane comprend que les Sith se détruisent eux-mêmes par leurs rivalités et décide de refonder l'Ordre selon la Règle des Deux : un maître pour incarner le pouvoir, un apprenti pour le convoiter. Il provoque l'anéantissement des Sith de son temps sur Ruusan, puis disparaît aux yeux des Jedi, qui croient les Sith éteints. Avec son apprentie Dark Zannah, il lance une lignée secrète destinée à affaiblir la République de l'intérieur pendant mille ans. Sa vision aboutira, des siècles plus tard, à Dark Sidious et à la chute des Jedi. Bane meurt en affrontant Zannah, fidèle jusqu'au bout à sa propre règle.",
        "nom": "Dark Bane",
        "acteur": "Mark Hamill",
        "presentation": "Dark Bane est un humain massif originaire d'Apatros, ancien mineur de cortosis devenu Seigneur Sith à la fin des Nouvelles Guerres Sith. Il est immense, chauve, au visage dur marqué par les épreuves, avec des yeux jaunes perçants et une carrure de colosse. Il porte une armure sombre de plaques et une cape noire, parfois recouvert d'orbalisks vivants qui le protègent comme une carapace. Sa présence dégage une menace froide et calculée, très différente des Sith impulsifs de son époque, et son sabre à lame rouge courbée renforce son image de prédateur patient.",
        "titre": "Fondateur de la Règle des Deux"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge ; maîtrise de la Force sur la vie et la mort",
        "citation": "Il pouvait sauver les autres de la mort, mais pas lui-même.",
        "histoire": "Maître de Dark Sidious, Plagueis poursuit le Grand Plan des Sith tout en cherchant le secret ultime : manipuler les midichloriens pour créer la vie et vaincre la mort. Il influence la politique galactique par l'argent et les intrigues, préparant l'ascension de Palpatine. Selon la légende racontée par Sidious à Anakin, il pouvait sauver ceux qu'il aimait de la mort, mais pas lui-même. La nuit de l'élection de Palpatine comme Chancelier suprême, son apprenti l'assassine dans son sommeil, accomplissant la Règle des Deux. Son héritage survit dans l'obsession d'Anakin pour le pouvoir de sauver Padmé. Son nom reste associé au mystère que Palpatine utilise pour séduire Anakin et précipiter sa chute vers le côté obscur de la Force.",
        "nom": "Dark Plagueis",
        "acteur": "",
        "presentation": "Dark Plagueis, de son vrai nom Hego Damask, est un Muun très grand et très mince, au visage allongé, au crâne étroit et aux longs doigts fins. Banquier influent du clan bancaire intergalactique, il porte des robes sombres et élégantes qui dissimulent un corps sec mais redoutable. Ses yeux jaunes et son calme presque professoral contrastent avec sa puissance dans le côté obscur. Après une tentative d'assassinat, il porte un masque respiratoire qui cache le bas de son visage mutilé, renforçant son aura de savant sinistre obsédé par les mystères de la vie et de la mort.",
        "titre": "Le Sage, maître de Dark Sidious"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à double lame rouge ; sorcellerie Sith et illusions mentales",
        "citation": "Le pouvoir du côté obscur ne se partage pas, il se prend.",
        "histoire": "Formée dès l'enfance par Bane, Zannah devient la première apprentie de la nouvelle lignée Sith secrète. Elle étudie la sorcellerie Sith, les rituels anciens et l'art de rester invisible aux Jedi. Pendant des années, elle sert son maître tout en préparant le moment où elle le dépassera. Lorsque Bane semble chercher un autre apprenti, elle le défie sur Ambria dans un duel terrible où sa sorcellerie détruit son esprit. Elle prend alors sa place de maîtresse et poursuit le Grand Plan dans l'ombre, transmettant à son tour la Règle des Deux à la génération suivante. Son règne discret assure la survie des Sith pendant que les Jedi, persuadés de leur victoire, baissent peu à peu leur garde au fil des générations.",
        "nom": "Dark Zannah",
        "acteur": "",
        "presentation": "Dark Zannah, née Rain sur Somov Rit, est une humaine blonde aux cheveux ondulés et aux yeux bleus devenus jaunes sous l'influence du côté obscur. Enfant, elle survit à la bataille de Ruusan avant d'être recueillie par Dark Bane. Adulte, elle est élégante et trompeusement douce d'apparence, vêtue de robes sombres qui cachent une sorcière Sith redoutable. Son sabre à double lame rouge, inspiré de celui d'Exar Kun, tourne entre ses mains avec une grâce meurtrière. Elle excelle dans les illusions et les sorts qui brisent l'esprit de ses adversaires.",
        "titre": "Apprentie de Dark Bane"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à double lame ; amulette Sith amplifiant ses pouvoirs",
        "citation": "Je suis l'obscurité qui dévore la lumière.",
        "histoire": "Jedi impatient et assoiffé de savoir interdit, Exar Kun explore les tombes Sith de Korriban et tombe sous l'influence de l'esprit de Freedon Nadd. Il s'empare des secrets des anciens Sith, rallie Ulic Qel-Droma et déclenche la Grande Guerre des Sith contre la République et les Jedi. Il corrompt de nombreux jeunes Jedi et attaque Coruscant même. Acculé sur Yavin 4, il sacrifie ses fidèles Massassi dans un rituel pour lier son esprit à ses temples. Des millénaires plus tard, son spectre hantera encore l'académie Jedi de Luke Skywalker. Son héritage maudit inspire encore, des millénaires plus tard, les Sith qui cherchent des armes anciennes et des secrets interdits dans les ruines de Yavin.",
        "nom": "Exar Kun",
        "acteur": "",
        "presentation": "Exar Kun est un humain grand et charismatique, aux cheveux noirs mi-longs, au visage noble et au regard intense. Ancien Jedi prometteur devenu Seigneur Sith, il porte une armure sombre ornée et une cape qui accentuent sa stature de conquérant. Ses yeux, autrefois clairs, brillent de l'éclat jaune du côté obscur. Il manie un sabre laser à double lame bleue puis rouge, une arme alors révolutionnaire qu'il a lui-même conçue. Sa présence mêle l'arrogance d'un prince et la fureur d'un sorcier de guerre.",
        "titre": "Seigneur Sith de la Grande Guerre des Sith"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame verte, puis rouge ; armure de guerre Sith",
        "citation": "J'ai cru pouvoir vaincre l'obscurité de l'intérieur, et elle m'a vaincu.",
        "histoire": "Héros des guerres contre les Krath, Ulic s'infiltre chez eux pour les détruire de l'intérieur, mais le côté obscur le corrompt. Il s'allie à Exar Kun, devient son apprenti et mène les forces Sith contre la République, allant jusqu'à tuer son propre maître Jedi. Capturé, il est coupé de la Force par Nomi Sunrider et vit en exil, rongé par la culpabilité. Des années plus tard, il forme la jeune Vima Sunrider et trouve la rédemption avant de mourir, son corps disparaissant dans la Force comme celui d'un Jedi. Son destin tragique devient un avertissement pour les Jedi : même les plus nobles peuvent tomber s'ils laissent la colère guider leurs choix et leurs combats.",
        "nom": "Ulic Qel-Droma",
        "acteur": "",
        "presentation": "Ulic Qel-Droma est un humain athlétique aux cheveux bruns, au visage déterminé et au regard souvent tourmenté. Chevalier Jedi d'Alderaan, il porte d'abord les robes claires de son Ordre, puis des tenues sombres de guerrier Sith après sa chute. Son sabre laser à lame verte puis rouge accompagne ses transformations. Il dégage une intensité passionnée, celle d'un héros sincère que sa propre colère et son orgueil finiront par dévorer, avant qu'un long exil ne lui rende une forme de paix.",
        "titre": "Jedi tombé, héros déchu"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte ; méditation de combat",
        "citation": "La Force n'est pas une arme, c'est un lien qui nous unit tous.",
        "histoire": "Après la mort de son mari Andur, Nomi est formée par maître Thon et devient l'une des Jedi les plus respectées de son époque. Pendant la Grande Guerre des Sith, elle affronte Exar Kun et Ulic Qel-Droma, qu'elle finit par priver de la Force pour mettre fin à sa menace. Elle joue un rôle central dans la défense de la République et devient Grande Maîtresse de l'Ordre Jedi. Mère de Vima Sunrider, elle incarne une Jedi guidée par la compassion autant que par le devoir, et son nom reste une légende des temps anciens. Sa lignée donnera naissance à de grands Jedi, et son exemple de courage calme inspire encore les générations qui lui succèdent dans l'Ordre pendant des siècles.",
        "nom": "Nomi Sunrider",
        "acteur": "",
        "presentation": "Nomi Sunrider est une humaine aux longs cheveux roux, au visage doux mais résolu, originaire d'un monde agricole. Veuve d'un Jedi tué par des pirates, elle porte les robes brunes et crème de l'Ordre avec une simplicité qui contraste avec sa puissance grandissante. Son sabre laser à lame verte est celui de son défunt mari, qu'elle apprend à manier malgré sa réticence initiale. Elle possède un don rare : la méditation de combat, qui peut inspirer ses alliés et briser la volonté des ennemis, et même couper un Jedi de la Force.",
        "titre": "Grande Maîtresse de l'Ordre Jedi"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à double lame verte ; absorption d'énergie par la Force",
        "citation": "Nous sommes les gardiens de la paix, même au cœur de la guerre.",
        "histoire": "Padawan pendant la Grande Guerre Galactique contre l'Empire Sith ressuscité, Satele survit à la chute de Korriban et devient une héroïne de la République. Elle affronte Dark Malgus à plusieurs reprises et participe à la défense d'Alderaan. Devenue Grande Maîtresse, elle dirige l'Ordre Jedi depuis Tython pendant la Guerre Froide et la reprise des hostilités. Mère secrète de Theron Shan, agent de la République, elle porte le poids de ses choix personnels et de la guerre. Sa sagesse et son courage font d'elle le visage des Jedi de son ère. Elle incarne l'équilibre entre la guerrière et la sage, capable de mener des armées tout en cherchant toujours une voie vers la paix durable pour la galaxie.",
        "nom": "Satele Shan",
        "acteur": "Jennifer Hale",
        "presentation": "Satele Shan est une humaine de petite taille aux cheveux noirs tressés, descendante de Bastila Shan et de Revan. Malgré sa stature modeste, elle dégage une autorité naturelle et une sérénité de grande maîtresse. Elle porte des robes Jedi aux tons bruns et verts, adaptées au combat, et manie un sabre à double lame verte puis bleue avec une agilité remarquable. Son visage fin et son regard calme cachent une guerrière capable d'arrêter une lame Sith à mains nues grâce à la Force, comme elle le fit face à Dark Malgus.",
        "titre": "Grande Maîtresse Jedi de l'Ancienne République"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge ; armure lourde et respirateur",
        "citation": "La paix est un mensonge, il n'y a que la passion.",
        "histoire": "Fer de lance de l'Empire Sith ressuscité, Malgus mène le sac de Coruscant et tue le maître Jedi Ven Zallow dans le Temple même. Il conquiert de nombreux mondes pour l'Empereur, tout en méprisant la politique et les intrigues des autres Sith. Après la disparition de l'Empereur, il tente de fonder son propre empire en ralliant les espèces rejetées par les Sith, avant d'être vaincu. Il survit pourtant, revenant des années plus tard comme arme au service de forces obscures. Malgus incarne le Sith guerrier, guidé par la passion et le mépris des faibles. Son nom devient synonyme de terreur pour les soldats de la République, qui redoutent de croiser sa silhouette noire sur un champ de bataille dévasté par la guerre.",
        "nom": "Dark Malgus",
        "acteur": "Jamie Glover",
        "presentation": "Dark Malgus est un humain immense et massif, au crâne rasé, au visage pâle et balafré, dont la mâchoire est couverte par un respirateur métallique après ses blessures de guerre. Ses yeux jaunes brûlent d'une haine constante. Il porte une armure noire lourde aux plaques anguleuses et une cape sombre, semblable à une machine de guerre vivante. Son sabre à lame rouge fauche les Jedi avec une brutalité méthodique. Sa seule silhouette, colossale et menaçante, suffit à faire reculer des soldats aguerris.",
        "titre": "Seigneur Sith, fléau de Coruscant"
    },
    {
        "affiliation": "Sith",
        "arme": "Pouvoirs de Force immenses ; aucun sabre, sa volonté suffit",
        "citation": "Je suis au-delà de la lumière et de l'obscurité.",
        "histoire": "Né Tenebrae sur Medriaas, il devient Dark Vitiate, empereur des Sith, et règne plus d'un millénaire en secret. Il fonde parallèlement l'Empire éternel de Zakuul sous l'identité de Valkorion, avec une flotte automatisée capable de vaincre République et Empire Sith réunis. Père d'Arcann, Thexan et Vaylin, il manipule ses enfants comme des pièces d'échecs. Tué par son fils Arcann, son esprit survit et tente de posséder le héros qui l'a affronté. Sa destruction définitive met fin à l'une des plus longues menaces de l'histoire galactique. Même après sa chute, les cicatrices de son règne éternel marquent durablement Zakuul, la République et l'Empire Sith, qui doivent reconstruire un équilibre fragile dans la galaxie.",
        "nom": "Valkorion",
        "acteur": "Darin De Paul",
        "presentation": "Valkorion est un humain âgé à la barbe blanche soignée, aux cheveux gris et au regard d'une froideur absolue. Vêtu de robes impériales blanches et or aux broderies raffinées, il ressemble davantage à un monarque sage qu'à un Seigneur Sith. Pourtant, derrière cette apparence se cache l'esprit de l'Empereur Sith Vitiate, qui a vécu des siècles en changeant de corps. Sa voix calme et posée peut faire trembler des armées, et sa puissance dans la Force est telle qu'il peut dévorer la vie d'une planète entière.",
        "titre": "Empereur éternel de Zakuul"
    },
    {
        "affiliation": "Sith",
        "arme": "Sabre laser à lame rouge ; masque et armure de guerre Sith",
        "citation": "Je ne m'agenouillerai devant personne.",
        "histoire": "Membre du Conseil Noir, Marr sert l'Empire Sith pendant la Grande Guerre Galactique et la Guerre Froide. Contrairement à beaucoup de ses pairs, il place la survie de l'Empire au-dessus de ses ambitions personnelles. Lorsque l'Empereur Vitiate devient une menace pour toute vie, Marr s'allie exceptionnellement avec les Jedi et la République pour le combattre sur Yavin 4 et Ziost. Tué par Valkorion pour avoir refusé de s'agenouiller, son esprit continue de conseiller les héros. Il reste le symbole du Sith honorable, fidèle à son empire jusqu'à la mort. Les Sith eux-mêmes respectent sa mémoire, car il a prouvé qu'un Seigneur Sith pouvait servir un idéal plus grand que sa propre soif de pouvoir personnel.",
        "nom": "Dark Marr",
        "acteur": "Michael Harney",
        "presentation": "Dark Marr est un humain grand et imposant dont le visage n'a jamais été vu, toujours caché derrière un masque métallique sombre aux lignes anguleuses et une capuche noire. Son armure noire et rouge, ornée de plaques de guerre, lui donne l'allure d'une statue de la mort. Sa voix grave et mesurée contraste avec la brutalité de nombreux Sith : Marr est un stratège loyal à l'Empire plutôt qu'un intrigant. Il manie un sabre à lame rouge avec précision et possède un sens aigu du devoir envers son peuple.",
        "titre": "Membre du Conseil Noir"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue ; style de combat acrobatique",
        "citation": "Les clones ne sont pas des numéros, ce sont des hommes.",
        "histoire": "Padawan de Quinlan Vos, Aayla traverse de nombreuses missions avant la Guerre des Clones, où elle devient général Jedi. Elle combat sur Géonosis, Quell et Felucia, aux côtés du commandant Bly et de ses clones, avec lesquels elle tisse des liens sincères. Lors de l'Ordre 66, sur Felucia, ses propres soldats se retournent contre elle et l'abattent dans la jungle. Sa mort, parmi les plus marquantes de la purge Jedi, illustre la trahison subie par les Jedi de la part des clones qu'ils considéraient comme des frères d'armes. Son souvenir reste vivant chez les fans de la Guerre des Clones, comme celui d'une Jedi courageuse, loyale et profondément attachée à ses soldats jusqu'au bout.",
        "nom": "Aayla Secura",
        "acteur": "Amy Allen",
        "presentation": "Aayla Secura est une Twi'lek à la peau bleue, aux deux lekku tombant dans son dos et au visage fin marqué par des motifs traditionnels. Elle porte des tenues Jedi légères et pratiques, souvent un haut brun sans manches et un pantalon adapté au combat, qui laissent voir son athlétisme de danseuse. Son sabre laser à lame bleue virevolte avec grâce, mêlant les formes de combat Jedi à l'agilité naturelle des Twi'leks. Formée par Quinlan Vos, elle dégage une chaleur et une loyauté qui la rendent très appréciée des soldats clones.",
        "titre": "Chevalier Jedi twi'lek"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue ; esprit logique de Céréen",
        "citation": "Le côté obscur obscurcit tout, impossible de voir l'avenir est.",
        "histoire": "Chevalier puis maître Jedi, Ki-Adi-Mundi siège au Conseil pendant la crise séparatiste et la Guerre des Clones. Il doute du retour des Sith et peine à croire aux avertissements de Qui-Gon Jinn. Général respecté, il mène ses clones sur Mygeeto lors des derniers jours de la guerre. Lorsque l'Ordre 66 est déclenché, ses soldats, menés par le commandant Bacara, ouvrent le feu sur lui. Il tente de se défendre mais tombe sous les tirs, devenant l'une des victimes les plus symboliques de la purge des Jedi. Sa chute sur Mygeeto, sous la neige et les tirs de ses propres hommes, reste l'une des images les plus tristes de la fin de la République galactique.",
        "nom": "Ki-Adi-Mundi",
        "acteur": "Silas Carson",
        "presentation": "Ki-Adi-Mundi est un Céréen au crâne allongé en forme de cône, caractéristique de son espèce, avec une barbe blanche soignée et un visage grave. Grand et mince, il porte les robes brunes traditionnelles des Jedi et manie un sabre à lame bleue. Son cerveau binaire de Céréen lui donne une réflexion logique et détachée, parfois perçue comme froide. Membre du Conseil Jedi, il est l'un des rares Jedi autorisés à avoir une famille, en raison du faible nombre de mâles de son espèce. Sa sagesse est respectée, mais son scepticisme le rend parfois aveugle aux dangers.",
        "titre": "Maître Jedi céréen du Conseil"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte ; pilotage exceptionnel et télépathie",
        "citation": "Un Jedi ne connaît pas la peur, seulement la Force.",
        "histoire": "Maître Jedi respecté, Saesee Tiin siège au Conseil pendant la montée du séparatisme et la Guerre des Clones. Il participe à la bataille de Géonosis et à de nombreuses opérations spatiales où son talent de pilote sauve des flottes entières. Lorsque Mace Windu découvre que Palpatine est Dark Sidious, Saesee l'accompagne avec Agen Kolar et Kit Fisto pour l'arrêter. Dans le bureau du Chancelier, Sidious le tue en quelques secondes, comme ses compagnons, avant le duel contre Windu. Sa mort marque le début de la chute de l'Ordre Jedi. Son talent de pilote et son calme légendaire font de lui l'un des maîtres les plus respectés du Conseil, malgré sa discrétion presque légendaire au sein de l'Ordre Jedi.",
        "nom": "Saesee Tiin",
        "acteur": "Khan Bonfils",
        "presentation": "Saesee Tiin est un Iktotchi au visage dur, à la peau pâle et aux deux grandes cornes recourbées qui descendent le long de ses joues. Grand et imposant, il porte les robes brunes des Jedi et manie un sabre à lame verte. Sa réputation de pilote est légendaire : il peut piloter presque n'importe quel vaisseau grâce à ses réflexes et à sa télépathie naturelle d'Iktotchi. Membre du Conseil Jedi, il parle peu mais ses avis comptent, et sa présence silencieuse impressionne autant les padawans que les sénateurs.",
        "titre": "Maître Jedi iktotchi, pilote légendaire"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue ; maîtrise avancée du combat au sabre",
        "citation": "Un Jedi doit être prêt à tout sacrifier pour la République.",
        "histoire": "Chevalier puis maître Jedi, Agen Kolar combat pendant la Guerre des Clones, notamment sur Géonosis et lors de missions de sauvetage. Il siège au Conseil Jedi dans les dernières années de la République et soutient les décisions difficiles de l'Ordre en temps de guerre. Quand Anakin révèle l'identité de Dark Sidious, Kolar accompagne Mace Windu, Kit Fisto et Saesee Tiin pour arrêter Palpatine. Il est le premier tué par le Seigneur Sith, transpercé avant même de pouvoir réagir. Sa mort brutale montre la puissance terrifiante de Sidious. Sa mort immédiate face à Sidious montre à quel point le Seigneur Sith avait préparé son piège et dépassait en puissance même les meilleurs maîtres du Conseil Jedi.",
        "nom": "Agen Kolar",
        "acteur": "Tux Akindoyeni",
        "presentation": "Agen Kolar est un Zabrak à la peau sombre, au crâne couronné de petites cornes et aux longs cheveux noirs. Grand, musclé et au visage sévère, il porte les robes des Jedi et manie un sabre à lame bleue avec une puissance redoutable. Maître d'armes réputé, il excelle dans le combat au sabre et forme de nombreux padawans. Son caractère direct et son sens de l'honneur en font un membre écouté du Conseil Jedi, même s'il préfère l'action aux longs débats politiques de Coruscant.",
        "titre": "Maître Jedi zabrak du Conseil"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte ; endurance zabrak exceptionnelle",
        "citation": "Je ne fuirai plus. Ma famille mérite que je me batte.",
        "histoire": "Maître Jedi siégeant au Conseil, Eeth Koth combat sur Géonosis et pendant la Guerre des Clones avant de quitter son siège, remplacé par Agen Kolar. Il survit à l'Ordre 66 et tente de vivre caché avec sa famille, loin de l'Empire. Des années plus tard, Dark Vador le retrouve et l'affronte dans un duel acharné. Koth se bat avec courage pour protéger sa femme et son enfant, mais Vador finit par le tuer. Son histoire illustre le destin tragique des Jedi survivants, traqués un à un par les Inquisiteurs et leur ancien frère. Son combat final, mené non pour la gloire mais pour sa famille, donne à sa mort une dignité rare parmi les victimes de la grande purge Jedi.",
        "nom": "Eeth Koth",
        "acteur": "Hassani Shapi",
        "presentation": "Eeth Koth est un Zabrak à la peau claire, aux cornes courtes sur le front et aux cheveux noirs attachés. Il porte les robes brunes des Jedi et manie un sabre à lame verte. Membre du Conseil Jedi, il est connu pour sa résistance exceptionnelle à la douleur, une particularité de son espèce renforcée par son entraînement. Son visage calme et son regard déterminé cachent un guerrier endurant, capable de survivre à des blessures qui tueraient la plupart des êtres vivants. Il quitte le Conseil pendant la Guerre des Clones, troublé par la direction prise par l'Ordre.",
        "titre": "Maître Jedi zabrak, survivant de la purge"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame rouge ; diplomatie et pilotage",
        "citation": "La patience est l'arme la plus sûre d'un Jedi.",
        "histoire": "Maîtresse Jedi siégeant au Conseil, Adi Gallia participe aux grandes décisions de l'Ordre pendant la crise de Naboo et la Guerre des Clones. Elle combat sur Géonosis et mène de nombreuses missions aux côtés d'Obi-Wan Kenobi. Sur Florrum, elle affronte Savage Opress, le frère de Dark Maul, dans un duel brutal. Malgré son expérience, la force brute du Zabrak la dépasse et il la tue sous les yeux d'Obi-Wan. Sa mort rappelle que même les membres du Conseil n'étaient pas à l'abri de la violence de la guerre. Sa disparition affaiblit encore le Conseil Jedi, déjà éprouvé par la guerre, et prive l'Ordre d'une voix sage et expérimentée au moment le plus critique de son histoire.",
        "nom": "Adi Gallia",
        "acteur": "Gin Clarke",
        "presentation": "Adi Gallia est une Tholothienne à la peau sombre, coiffée d'une coiffe traditionnelle ornée de tentacules clairs qui encadrent son visage. Élégante et gracieuse, elle porte les robes des Jedi et manie un sabre à lame rouge, rare chez les Jedi, hérité de son histoire personnelle. Membre du Conseil Jedi, elle est une diplomate habile et une pilote talentueuse, proche de sa cousine Stass Allie. Son calme et sa précision au combat en font une adversaire redoutable, même face aux pires serviteurs du côté obscur.",
        "titre": "Maîtresse Jedi tholothienne"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame verte ; forme Vaapad",
        "citation": "Cours, Caleb ! Vis, et souviens-toi de ce que je t'ai appris.",
        "histoire": "Padawan de Mace Windu, Depa Billaba devient maîtresse Jedi et siège au Conseil. Pendant la Guerre des Clones, elle est grièvement blessée et plongée dans le coma, avant de revenir au combat. Elle prend pour padawan le jeune Caleb Dume, futur Kanan Jarrus, et lui transmet sa vision lumineuse de la Force. Lors de l'Ordre 66, sur Kaller, ses clones se retournent contre elle ; elle se sacrifie pour permettre à Caleb de fuir. Son enseignement survivra à travers Kanan et, plus tard, Ezra Bridger. Grâce à elle, la lignée d'enseignement Jedi survit à la purge, de Kanan jusqu'à Ezra, portant l'espoir d'un renouveau futur pour l'Ordre tout entier dans la galaxie.",
        "nom": "Depa Billaba",
        "acteur": "Dipika O'Neill Joti",
        "presentation": "Depa Billaba est une humaine à la peau brune, aux cheveux noirs et aux marques dorées traditionnelles sur le front et le nez, héritées de sa culture de Chalacta. Elle porte des robes Jedi aux tons chauds et manie un sabre à lame verte avec une fluidité remarquable, adepte de la forme Vaapad enseignée par Mace Windu, son ancien maître. Membre du Conseil Jedi, elle dégage une sagesse tranquille et une profonde compassion. Son regard doux cache une combattante capable de tenir tête à de nombreux adversaires à la fois.",
        "titre": "Maîtresse Jedi, mentor de Caleb Dume"
    },
    {
        "affiliation": "Jedi",
        "arme": "Sabre laser à lame bleue ; connaissance encyclopédique des Archives",
        "citation": "Si un fait n'est pas dans nos archives, il n'existe pas.",
        "histoire": "Archiviste en chef pendant des décennies, Jocasta Nu aide Obi-Wan Kenobi à chercher la planète Kamino, effacée des Archives, sans imaginer la trahison à l'œuvre. Lors de l'attaque du Temple par Dark Vador, elle tente de protéger les holocrons et la liste des enfants sensibles à la Force. Capturée plus tard par l'Empire, elle refuse de livrer ses secrets et affronte Vador avec un courage remarquable, allant jusqu'à utiliser un fusil à sabres. Elle meurt en gardienne du savoir, fidèle jusqu'au bout à l'Ordre Jedi. Son sacrifice protège des secrets essentiels et rappelle que les Jedi ne se battent pas seulement avec des sabres, mais aussi pour préserver la mémoire et la vérité.",
        "nom": "Jocasta Nu",
        "acteur": "Alethea McGrath",
        "presentation": "Jocasta Nu est une humaine âgée aux cheveux blancs relevés en chignon, au visage sévère mais bienveillant de bibliothécaire. Elle porte les robes brunes des Jedi et veille sur les Archives du Temple de Coruscant, qu'elle connaît mieux que personne. Son sabre à lame bleue reste rarement dégainé, car son véritable pouvoir est la connaissance : elle sait où se trouve chaque holocron, chaque carte et chaque récit. Son ton docte et son assurance tranquille peuvent intimider les padawans, mais elle protège le savoir Jedi avec une ferveur absolue.",
        "titre": "Archiviste en chef du Temple Jedi"
    },
    {
        "affiliation": "Jedi",
        "arme": "Canne-sabre laser à lame bleue ; enquête et patience",
        "citation": "La patience, jeune padawan, est souvent la clé de l'enquête.",
        "histoire": "Maître Jedi respecté, Tera Sinube se spécialise dans les enquêtes et la formation des padawans au Temple de Coruscant. Pendant la Guerre des Clones, il aide Ahsoka Tano à retrouver son sabre laser volé dans les bas-fonds de la capitale, lui enseignant la patience et l'observation plutôt que la précipitation. Son expérience des criminels et des réseaux souterrains fait de lui un atout précieux pour l'Ordre. Il survit discrètement aux événements de la guerre, incarnant la sagesse tranquille des anciens Jedi, loin des champs de bataille. Sa longue vie témoigne d'une époque où les Jedi servaient la République par la sagesse et l'enquête autant que par le sabre laser et les batailles rangées.",
        "nom": "Tera Sinube",
        "acteur": "Greg Baldwin",
        "presentation": "Tera Sinube est un Cosien très âgé, à la peau verdâtre, au long museau et aux yeux fatigués mais malicieux. Il marche lentement, appuyé sur une canne qui dissimule son sabre laser à lame bleue. Ses robes Jedi usées et sa démarche hésitante trompent ses adversaires : malgré son âge, il reste un combattant précis et un enquêteur hors pair. Sa voix douce et ses remarques pleines d'humour cachent une immense expérience, accumulée au fil d'une vie passée à servir la République et à former les jeunes Jedi.",
        "titre": "Vieux maître Jedi cosien"
    },
    {
        "affiliation": "Jedi",
        "arme": "Aucune arme ; connaissance millénaire des sabres laser et des cristaux kyber",
        "citation": "Le sabre laser est la vie d'un Jedi, jeune padawan.",
        "histoire": "Construit il y a plus d'un millénaire, Huyang sert l'Ordre Jedi en guidant les padawans dans la fabrication de leur sabre laser, rite de passage essentiel. Il aide notamment Ahsoka Tano et ses jeunes compagnons pendant la Guerre des Clones, tout en défendant le Crucible contre les pirates. Après la chute des Jedi, il survit caché pendant des décennies, gardant la mémoire de l'Ordre. Il réapparaît aux côtés d'Ahsoka et de Sabine Wren dans leur quête pour retrouver Ezra Bridger, prouvant que le savoir Jedi n'a jamais complètement disparu. Sa mémoire millénaire fait de lui un témoin unique de l'histoire Jedi, reliant les padawans de l'Ancienne République aux héros de la nouvelle ère galactique moderne.",
        "nom": "Huyang",
        "acteur": "David Tennant",
        "presentation": "Huyang est un droïde ancien au corps métallique allongé, aux bras fins et articulés et à la tête dotée d'yeux lumineux expressifs. Il porte parfois des robes de professeur qui renforcent son air d'enseignant sévère mais bienveillant. Architecte des sabres laser depuis plus de mille ans, il connaît chaque cristal kyber, chaque manche et chaque Jedi qu'il a aidé. Sa voix précise et son humour sec font de lui un mentor inoubliable pour les jeunes padawans qui construisent leur première arme à bord du vaisseau-école Crucible.",
        "titre": "Droïde architecte des sabres laser"
    },
    {
        "nom": "Amiral Piett",
        "acteur": "Kenneth Colley",
        "titre": "Amiral de la flotte impériale",
        "affiliation": "Empire",
        "presentation": "Firmus Piett est un officier humain originaire d'Axxila, mince, au visage fin et aux cheveux bruns coiffés en arrière. Il porte l'uniforme gris-vert des officiers impériaux, avec sa plaque de rang rouge et bleue sur la poitrine et des bottes noires impeccables. Son air calme et prudent tranche avec l'arrogance de beaucoup d'officiers de l'Empire. Il parle d'une voix mesurée, observe avant de décider et survit là où d'autres échouent. Cette prudence, rare sous Dark Vador, fait de lui un commandant fiable et respecté de ses subordonnés.",
        "histoire": "Capitaine du destroyer Accuser, Piett est promu amiral après l'exécution de l'amiral Ozzel par Dark Vador, qui le place à la tête de l'Escadron de la Mort. Il dirige la poursuite du Faucon Millenium, organise le piège de la Cité des Nuages et prépare la capture de Luke Skywalker. Malgré l'échec du plan, Vador le laisse en vie, fait exceptionnel. Piett commande ensuite le Super Destroyer Executor lors de la bataille d'Endor. Il meurt lorsque un chasseur A-wing en perdition s'écrase sur la passerelle de commandement, entraînant la chute du vaisseau sur l'Étoile de la Mort. Son parcours montre qu'un officier prudent et compétent pouvait survivre longtemps au service de Dark Vador, là où les arrogants et les incompétents disparaissaient rapidement, étranglés pour une simple erreur de jugement ou un retard dans l'exécution des ordres reçus.",
        "arme": "Pistolet blaster d'officier et commandement de flotte",
        "citation": "« L'Empereur est arrivé ? »"
    },
    {
        "nom": "Général Veers",
        "acteur": "Julian Glover",
        "titre": "Général des forces terrestres impériales",
        "affiliation": "Empire",
        "presentation": "Maximilian Veers est un officier humain grand et sec, au visage dur, aux cheveux gris coupés court et au regard froid. Il porte l'uniforme gris-vert de l'armée impériale, parfois une armure de combat avec casque lors des opérations au sol. Spécialiste des blindés et des assauts planétaires, il est méthodique, ambitieux et sans pitié pour l'ennemi. Contrairement à beaucoup d'officiers, il dirige ses troupes depuis le front, à bord de son marcheur de commandement, et inspire une discipline absolue à ses soldats.",
        "histoire": "Veers se distingue dans de nombreuses campagnes terrestres avant d'être remarqué par Dark Vador. Il est chargé de l'assaut contre la base rebelle de Hoth, où il commande personnellement les marcheurs AT-AT. Sa tactique écrase les défenses rebelles, détruit le générateur de bouclier et ouvre la voie à l'invasion impériale. Vador salue son efficacité, rare compliment de sa part. Veers continue ensuite de servir l'Empire dans des opérations terrestres, symbole de la machine de guerre impériale au sol, aussi redoutée que la flotte dans l'espace. Son nom reste associé à la doctrine impériale de l'écrasement par la supériorité matérielle, où les marcheurs géants, l'artillerie lourde et la discipline de fer devaient briser toute résistance avant même que l'ennemi puisse véritablement riposter ou s'organiser efficacement.",
        "arme": "Blaster et marcheur AT-AT de commandement",
        "citation": "« Cible principale en vue. »"
    },
    {
        "nom": "Amiral Ozzel",
        "acteur": "Michael Sheard",
        "titre": "Amiral de l'Escadron de la Mort",
        "affiliation": "Empire",
        "presentation": "Kendal Ozzel est un officier humain âgé, aux cheveux gris, au visage bouffi et à l'air suffisant. Il porte l'uniforme gris-vert des amiraux impériaux, avec une plaque de rang imposante. Issu d'une famille influente de Carida, il doit son grade autant à ses relations qu'à ses compétences. Arrogant, impatient et méprisant envers ses subordonnés, il sous-estime constamment la Rébellion. Son incompétence et son entêtement font de lui un danger pour ses propres forces, et Dark Vador ne lui pardonne aucune erreur.",
        "histoire": "Ozzel commande l'Escadron de la Mort chargé de traquer la Rébellion après la destruction de la première Étoile de la Mort. Lorsque une sonde détecte la base rebelle sur Hoth, il ordonne de sortir de l'hyperespace trop près du système, alertant les rebelles et leur laissant le temps de lever leur bouclier. Furieux, Dark Vador l'étrangle à distance par la Force, en pleine passerelle, avant de promouvoir le capitaine Piett à sa place. Sa mort brutale reste l'exemple parfait du prix de l'échec sous le commandement de Vador. Les officiers présents ce jour-là comprirent définitivement que, sous Dark Vador, l'échec n'était pas une option et que même un amiral influent, protégé par sa famille et ses relations, pouvait mourir en quelques secondes pour une décision stupide.",
        "arme": "Pistolet blaster d'officier",
        "citation": "« Vous avez trouvé quelque chose ? »"
    },
    {
        "nom": "Capitaine Needa",
        "acteur": "Michael Culver",
        "titre": "Capitaine du destroyer Avenger",
        "affiliation": "Empire",
        "presentation": "Lorth Needa est un officier humain d'âge mûr, au visage marqué, aux cheveux gris et à l'expression grave. Il porte l'uniforme gris-vert des capitaines de destroyer impériaux. Contrairement à beaucoup de ses collègues, il est honorable, responsable et soucieux de ses hommes. Il assume ses erreurs au lieu de les rejeter sur ses subordonnés. Cette intégrité, admirable en soi, devient fatale face à Dark Vador, qui ne tolère ni l'échec ni les excuses, même présentées avec courage et dignité. Sa droiture est reconnue par tous ses hommes.",
        "histoire": "Needa commande le destroyer Avenger lors de la poursuite du Faucon Millenium après la bataille de Hoth. Han Solo le trompe en collant son vaisseau à la coque du destroyer, puis en s'échappant avec les déchets éjectés. Comprenant sa faute, Needa se rend personnellement à bord de l'Executor pour présenter ses excuses à Dark Vador. Celui-ci accepte ses excuses tout en l'étranglant par la Force. Sa mort, injuste et glaciale, illustre la terreur que Vador fait régner parmi ses propres officiers, même les plus loyaux. Son geste courageux force le respect, car il savait parfaitement ce qui l'attendait en se présentant devant Vador, mais il estimait que l'honneur d'un capitaine exigeait d'assumer personnellement les conséquences de ses actes devant son supérieur direct.",
        "arme": "Pistolet blaster d'officier",
        "citation": "« Je vais présenter mes excuses personnellement à Lord Vador. »"
    },
    {
        "nom": "Moff Jerjerrod",
        "acteur": "Michael Pennington",
        "titre": "Moff responsable de la seconde Étoile de la Mort",
        "affiliation": "Empire",
        "presentation": "Tiaan Jerjerrod est un officier humain mince, au visage tendu, aux cheveux bruns et au regard anxieux. Il porte l'uniforme gris-vert des moffs impériaux, avec la plaque de rang correspondante. Administrateur compétent mais nerveux, il vit dans la peur permanente de déplaire à Dark Vador et à l'Empereur. Il supervise des chantiers gigantesques avec rigueur, tout en sachant qu'un retard peut lui coûter la vie. Son stress constant contraste avec l'ampleur de la tâche qui lui est confiée. Il cache mal sa nervosité permanente.",
        "histoire": "Jerjerrod est chargé de superviser la construction de la seconde Étoile de la Mort en orbite d'Endor. Lorsque Dark Vador annonce la visite de l'Empereur, il panique devant les délais impossibles exigés, mais promet de redoubler d'efforts. Il accueille Palpatine à bord de la station et prépare son arme principale pour la bataille finale contre la flotte rebelle. Il meurt dans la destruction de l'Étoile de la Mort lors de la bataille d'Endor, emporté avec la station qu'il avait passé des années à construire pour l'Empire. Son histoire illustre la pression impossible que l'Empereur faisait peser sur ses administrateurs, exigeant des miracles de construction en des délais irréalistes, sous la menace permanente d'une visite de Dark Vador ou d'une punition exemplaire et définitive.",
        "arme": "Pistolet blaster d'officier",
        "citation": "« Nous redoublerons d'efforts. »"
    },
    {
        "nom": "Amiral Motti",
        "acteur": "Richard LeParmentier",
        "titre": "Amiral impérial de la première Étoile de la Mort",
        "affiliation": "Empire",
        "presentation": "Conan Antonio Motti est un officier humain jeune et arrogant, au visage fin, aux cheveux bruns et au sourire méprisant. Il porte l'uniforme gris-vert des officiers supérieurs impériaux. Ambitieux et sûr de lui, il croit uniquement en la puissance technologique de l'Empire et méprise les anciennes croyances. Il considère l'Étoile de la Mort comme l'arme ultime, capable de remplacer toute autre forme de pouvoir. Son arrogance le pousse à défier publiquement Dark Vador, erreur que peu d'hommes survivent à commettre.",
        "histoire": "Motti participe à la réunion des officiers de l'Étoile de la Mort où il vante la station comme la force suprême de l'univers. Il se moque de la Force et de la religion archaïque de Dark Vador, qui l'étrangle alors à distance devant les autres officiers. Le Grand Moff Tarkin ordonne à Vador de le relâcher, sauvant sa vie. Motti reste à bord de la station et meurt lors de sa destruction par Luke Skywalker pendant la bataille de Yavin, victime de l'arme qu'il croyait invincible. La scène de son étranglement reste l'une des plus célèbres de la saga, car elle montre en quelques secondes la puissance terrifiante de la Force et le mépris de Vador pour ceux qui osent la tourner en ridicule devant lui.",
        "arme": "Pistolet blaster d'officier",
        "citation": "« Cette station est maintenant la force suprême de l'univers. »"
    },
    {
        "nom": "Colonel Yularen",
        "acteur": "Robert Clarke",
        "titre": "Colonel du Bureau de la Sécurité Impériale",
        "affiliation": "Empire",
        "presentation": "Wullf Yularen est un officier humain âgé, aux cheveux et à la moustache blancs soigneusement entretenus, au visage sévère et au regard perçant. Il porte d'abord l'uniforme de la République, puis la tenue blanche distinctive du Bureau de la Sécurité Impériale, l'ISB. Calme, méthodique et incorruptible en apparence, il incarne la surveillance et le renseignement impérial. Ancien amiral respecté, il connaît la guerre de l'intérieur et met son expérience au service de la traque des rebelles et des traîtres. Il observe tout, sans jamais hausser la voix.",
        "histoire": "Pendant la Guerre des Clones, Yularen commande la flotte de la République aux côtés d'Anakin Skywalker et d'Ahsoka Tano, participant à de nombreuses batailles. Après l'avènement de l'Empire, il rejoint l'ISB et traque les réseaux rebelles, notamment celui de Luthen Rael, tout en surveillant ses propres agents comme Dedra Meero. Il siège aussi à la réunion de l'Étoile de la Mort aux côtés de Tarkin et Vador. Il meurt lors de la destruction de la station à la bataille de Yavin. Son parcours traverse toutes les époques, de la République à l'Empire, et montre comment un officier loyal et compétent pouvait servir des régimes opposés en croyant toujours défendre l'ordre, la sécurité et la stabilité de la galaxie entière.",
        "arme": "Pistolet blaster et réseaux de renseignement de l'ISB",
        "citation": "« La sécurité de l'Empire avant tout. »"
    },
    {
        "nom": "Gouverneur Pryce",
        "acteur": "Mary Elizabeth McGlynn",
        "titre": "Gouverneur impériale de Lothal",
        "affiliation": "Empire",
        "presentation": "Arihnda Pryce est une humaine originaire de Lothal, grande et élégante, aux cheveux noirs tirés en arrière, au visage fin et au regard dur. Elle porte l'uniforme gris-vert des gouverneurs impériaux, impeccable et autoritaire. Ambitieuse et calculatrice, elle a gravi les échelons en trahissant ses alliés et en servant l'Empire sans scrupule. Elle méprise la population de sa propre planète natale et ne recule devant aucune répression pour conserver le pouvoir et plaire à ses supérieurs, notamment au Grand Amiral Thrawn.",
        "histoire": "Pryce devient gouverneur de Lothal et transforme la planète en centre de production militaire impérial, écrasant toute résistance. Confrontée à l'équipage du Ghost et à Ezra Bridger, elle fait appel à Thrawn pour les éliminer. Lors de la libération de Lothal, elle tente de détruire la capitale plutôt que de la rendre aux rebelles, ordonnant le bombardement de la ville. Piégée dans le dôme impérial par les rebelles, elle refuse de fuir et meurt dans son explosion, emportée par sa propre obstination. Elle incarne ces dirigeants locaux que l'Empire récompensait pour leur zèle répressif, prêts à sacrifier leur propre peuple et leur planète natale pour conserver un pouvoir qui, finalement, ne les protégeait de rien lorsque la révolte éclatait.",
        "arme": "Pistolet blaster et autorité impériale sur Lothal",
        "citation": "« Lothal appartient à l'Empire. »"
    },
    {
        "nom": "Amiral Konstantine",
        "acteur": "Dee Bradley Baker",
        "titre": "Amiral de la flotte impériale",
        "affiliation": "Empire",
        "presentation": "Kassius Konstantine est un officier humain d'âge mûr, au visage rond, aux cheveux bruns et à l'air suffisant. Il porte l'uniforme gris-vert des amiraux impériaux. Compétent en apparence, il est en réalité vaniteux, impatient et jaloux de ses collègues, notamment de l'agent Kallus et du Grand Amiral Thrawn. Il supporte mal de recevoir des ordres et cherche constamment à se mettre en valeur. Cette arrogance le pousse à désobéir aux plans soigneusement préparés, avec des conséquences désastreuses pour ses propres forces.",
        "histoire": "Konstantine commande les forces impériales autour de Lothal et traque l'équipage du Ghost à plusieurs reprises, sans succès durable. Placé sous les ordres de Thrawn lors de la bataille d'Atollon, il reçoit l'ordre de rester en position pour bloquer la fuite rebelle. Impatient de gloire, il avance son destroyer Interdictor pour attaquer, rompant le blocus. Le commandant Sato précipite alors sa corvette contre son vaisseau, tuant Konstantine et ouvrant la voie à l'évasion d'Ezra Bridger. Sa désobéissance coûte cher à l'Empire. Son échec à Atollon démontre pourquoi Thrawn méprisait les officiers vaniteux : un seul ordre désobéi, par orgueil personnel, suffisait à ruiner un plan parfait et à laisser échapper l'ennemi que l'Empire traquait depuis des années.",
        "arme": "Pistolet blaster d'officier et destroyer Interdictor",
        "citation": "« Je ne resterai pas en arrière. »"
    },
    {
        "nom": "Capitaine Sloane",
        "acteur": "Dionne Audain",
        "titre": "Capitaine puis Grande Amirale impériale",
        "affiliation": "Empire",
        "presentation": "Rae Sloane est une humaine à la peau sombre, aux cheveux noirs courts, au visage déterminé et au regard intense. Elle porte l'uniforme gris-vert des officiers impériaux, toujours impeccable. Intelligente, disciplinée et profondément loyale à l'idée d'ordre, elle croit sincèrement que l'Empire peut apporter stabilité à la galaxie. Contrairement aux officiers corrompus, elle est honnête et exigeante envers elle-même. Elle gravit les échelons par son mérite, survivant aux défaites et aux purges qui emportent tant de ses collègues. Elle impose le respect dès son entrée sur une passerelle.",
        "histoire": "Sloane sert comme capitaine sous les ordres de l'Empire, notamment lors de la traque de Kanan Jarrus et de l'équipage du Ghost. Après la bataille d'Endor et la mort de l'Empereur, elle devient l'une des principales dirigeantes des vestiges impériaux, tentant de reconstruire un Empire plus discipliné. Elle affronte la Nouvelle République lors de la bataille de Jakku, où la flotte impériale est détruite. Elle survit et participe à la retraite impériale vers les Régions Inconnues, préparant en secret la naissance du Premier Ordre. Elle représente le visage le plus respectable de l'Empire, celui d'officiers qui croyaient sincèrement servir l'ordre et qui, après la défaite, refusèrent de renoncer, préparant dans l'ombre le retour d'une puissance impériale renouvelée et vengeresse.",
        "arme": "Pistolet blaster d'officier et commandement de flotte",
        "citation": "« L'Empire renaîtra, plus fort et plus discipliné. »"
    },
    {
        "nom": "Amiral Raddus",
        "acteur": "Stephen Stanton",
        "titre": "Amiral de la flotte rebelle",
        "affiliation": "Rébellion",
        "presentation": "Raddus est un Mon Calamari à la peau rougeâtre, aux grands yeux globuleux, aux mains palmées et à la voix grave et rocailleuse. Il porte l'uniforme blanc et beige des officiers de la flotte rebelle. Calme, courageux et profondément dévoué à la cause, il commande depuis la passerelle de son croiseur Profundity. Il croit en l'action directe contre l'Empire, même lorsque le conseil rebelle hésite. Son peuple, opprimé par l'Empire, lui donne une détermination sans faille pour libérer la galaxie.",
        "histoire": "Lorsque Jyn Erso appelle à attaquer Scarif pour voler les plans de l'Étoile de la Mort, Raddus est le premier à répondre, engageant toute la flotte rebelle sans attendre l'autorisation du conseil. Il dirige la bataille spatiale contre les destroyers impériaux et permet la transmission des plans. Son vaisseau est abordé par Dark Vador en personne, qui massacre les soldats rebelles dans le couloir. Raddus meurt lors de la bataille, mais son sacrifice permet aux plans d'atteindre la princesse Leia et, plus tard, Luke Skywalker. Son nom fut ensuite donné à un croiseur de la Résistance, en hommage à son courage et à sa décision historique de lancer la flotte rebelle à l'attaque sans attendre, décision qui changea le cours de toute la guerre civile galactique.",
        "arme": "Pistolet blaster et croiseur Profundity",
        "citation": "« Que la Force soit avec nous. »"
    },
    {
        "nom": "Général Dodonna",
        "acteur": "Alex McCrindle",
        "titre": "Général de l'Alliance rebelle",
        "affiliation": "Rébellion",
        "presentation": "Jan Dodonna est un humain âgé, à la barbe blanche fournie, aux cheveux blancs et au visage marqué par les années de guerre. Il porte l'uniforme beige des officiers rebelles. Ancien officier de la République puis de l'Empire, il a déserté pour rejoindre la Rébellion par conviction. Stratège expérimenté et pédagogue, il forme les pilotes rebelles et prépare les plans d'attaque les plus audacieux. Son calme et son autorité naturelle rassurent les jeunes recrues avant les batailles les plus désespérées.",
        "histoire": "Dodonna commande la base rebelle de Yavin 4 et analyse les plans de l'Étoile de la Mort rapportés par les rebelles. Il découvre la faiblesse de la station : un conduit d'aération menant au réacteur principal. Il organise l'attaque des chasseurs X-wing et Y-wing, briefant personnellement les pilotes avant la mission. Malgré des pertes terribles, Luke Skywalker détruit la station grâce à son plan. Dodonna continue ensuite de servir l'Alliance comme stratège, transmettant son expérience aux nouvelles générations de combattants rebelles. Sans son analyse des plans et son plan d'attaque audacieux, la Rébellion aurait été anéantie à Yavin, et l'Étoile de la Mort aurait continué de détruire des planètes entières pour terroriser durablement toute la galaxie sous domination impériale.",
        "arme": "Pistolet blaster et stratégie militaire",
        "citation": "« Que la Force soit avec vous. »"
    },
    {
        "nom": "Général Madine",
        "acteur": "Dermot Crowley",
        "titre": "Général des forces spéciales rebelles",
        "affiliation": "Rébellion",
        "presentation": "Crix Madine est un humain d'âge mûr, aux cheveux bruns et à la barbe soignée, au visage sérieux et au regard concentré. Il porte l'uniforme beige des officiers de l'Alliance rebelle. Ancien officier des forces spéciales impériales, il a déserté après avoir refusé de participer à des atrocités. Expert en infiltration et en opérations commando, il est méthodique, discret et redoutablement efficace. Il connaît les procédures impériales de l'intérieur, ce qui fait de lui un atout précieux pour préparer les missions les plus risquées.",
        "histoire": "Madine rejoint la Rébellion et prend le commandement de ses forces spéciales. Il prépare notamment l'équipe de Han Solo chargée de détruire le générateur de bouclier de la seconde Étoile de la Mort sur Endor, recrutant et briefant les commandos. Il participe aussi à la planification de la bataille finale contre l'Empire. Après la victoire, il continue de servir la Nouvelle République comme officier de renseignement et des forces spéciales, traquant les vestiges impériaux et protégeant la jeune démocratie galactique. Son expérience des forces spéciales impériales donna à la Rébellion un avantage précieux, car il savait exactement comment l'ennemi pensait, protégeait ses installations et réagissait face aux infiltrations, permettant de préparer des missions presque impossibles à réussir.",
        "arme": "Pistolet blaster et opérations commando",
        "citation": "« L'équipe au sol est prête. »"
    },
    {
        "nom": "Nien Nunb",
        "acteur": "Mike Quinn",
        "titre": "Copilote sullustéen de la Rébellion",
        "affiliation": "Rébellion",
        "presentation": "Nien Nunb est un Sullustéen à la peau beige rosée, aux grands yeux noirs, aux oreilles tombantes et aux joues pendantes caractéristiques de son espèce. Petit et vif, il porte la combinaison de vol des pilotes rebelles. Contrebandier devenu combattant, il parle sa langue natale avec un débit rapide et un humour constant, même au cœur du danger. Pilote talentueux et courageux, il garde son sang-froid dans les situations les plus désespérées et inspire confiance à tous ceux qui volent à ses côtés.",
        "histoire": "Nien Nunb rejoint la Rébellion et devient le copilote de Lando Calrissian à bord du Faucon Millenium lors de la bataille d'Endor. Ensemble, ils pénètrent dans les entrailles de la seconde Étoile de la Mort et détruisent son réacteur principal, provoquant son explosion. Il continue ensuite de combattre au sein de la Résistance contre le Premier Ordre, pilotant notamment lors de la bataille d'Exegol. Il y trouve la mort en héros, fidèle jusqu'au bout à la cause de la liberté galactique. Sa bonne humeur constante, même sous le feu ennemi, en faisait un compagnon précieux, et son rire caractéristique accompagne certains des moments les plus héroïques de la lutte contre l'Empire puis contre le Premier Ordre renaissant.",
        "arme": "Pistolet blaster et pilotage du Faucon Millenium",
        "citation": "« Hahaha ! »"
    },
    {
        "nom": "Lobot",
        "acteur": "John Hollis",
        "titre": "Aide cyborg de Lando Calrissian",
        "affiliation": "Indépendants",
        "presentation": "Lobot est un humain chauve, au visage impassible, portant un implant cybernétique métallique qui entoure l'arrière de son crâne et se connecte directement aux ordinateurs. Il porte des vêtements élégants de la Cité des Nuages, souvent une tenue claire et soignée. Silencieux et efficace, il communique avec les systèmes de la cité par la pensée grâce à son implant. Ancien criminel devenu administrateur, il est d'une loyauté absolue envers Lando Calrissian et gère les affaires de Bespin avec une précision de machine.",
        "histoire": "Lobot devient l'aide principal de Lando Calrissian à la Cité des Nuages, supervisant l'administration et la sécurité de la station minière. Lorsque l'Empire occupe la cité et que Lando décide de libérer Leia et Chewbacca, Lobot pirate les systèmes de sécurité et libère les prisonniers, permettant leur évasion. Il est ensuite capturé par les impériaux, mais survit. Plus tard, il retrouve Lando et continue de l'assister, notamment lors de la bataille d'Exegol, fidèle compagnon silencieux du célèbre joueur et contrebandier. Son implant, qui le relie en permanence aux machines, soulève la question de son humanité : derrière son visage impassible subsiste un homme loyal, capable de choisir le camp de l'amitié contre celui de l'Empire tout-puissant.",
        "arme": "Implant cybernétique connecté aux ordinateurs",
        "citation": ""
    },
    {
        "nom": "Kuiil",
        "acteur": "Nick Nolte",
        "titre": "Fermier ugnaught d'Arvala-7",
        "affiliation": "Indépendants",
        "presentation": "Kuiil est un Ugnaught âgé, petit et trapu, à la peau rose, au museau porcin, aux oreilles pointues et à la barbe blanche. Il porte des vêtements de travail simples et un casque de protection pour monter ses blurrgs. Ancien esclave de l'Empire, il a acheté sa liberté et vit en ermite sur Arvala-7, élevant ses animaux et réparant des machines. Sage, patient et direct, il parle avec une honnêteté désarmante et répète sa phrase favorite pour clore toute discussion.",
        "histoire": "Kuiil rencontre Din Djarin venu chasser sur Arvala-7 et l'aide à apprivoiser un blurrg pour atteindre le camp des mercenaires où se trouve Grogu. Plus tard, il rejoint l'équipage du Mandalorien sur Nevarro et reprogramme le droïde IG-11 pour en faire un protecteur plutôt qu'un tueur. Chargé de garder Grogu pendant l'affrontement avec Moff Gideon, il tente de fuir à dos de blurrg mais est abattu par les scout troopers impériaux. Son sacrifice et sa sagesse marquent profondément Din Djarin. Sa phrase favorite, « J'ai parlé », est devenue célèbre dans toute la galaxie, symbole d'une sagesse simple et d'une parole donnée qui ne se discute pas, prononcée par un petit fermier au cœur immense et courageux.",
        "arme": "Blaster et blurrgs apprivoisés",
        "citation": "« J'ai parlé. »"
    },
    {
        "nom": "Peli Motto",
        "acteur": "Amy Sedaris",
        "titre": "Mécanicienne de Mos Eisley",
        "affiliation": "Indépendants",
        "presentation": "Peli Motto est une humaine d'âge mûr, aux cheveux bruns bouclés, au visage expressif et à l'énergie débordante. Elle porte des vêtements de travail tachés de graisse, adaptés à son hangar de Mos Eisley sur Tatooine. Bavarde, maligne et débrouillarde, elle négocie dur mais reste honnête avec ses clients. Elle dirige une équipe de droïdes de réparation qu'elle traite comme ses enfants. Sous ses airs de commerçante rusée se cache une femme au grand cœur, toujours prête à aider ceux qu'elle apprécie.",
        "histoire": "Peli répare le Razor Crest de Din Djarin à plusieurs reprises et garde Grogu pendant ses missions, s'attachant profondément au petit être. Elle aide aussi le Mandalorien à retrouver d'autres Mandaloriens et lui vend un chasseur N-1 remis à neuf après la destruction de son vaisseau. Lors des événements de Mos Espa, elle soutient Boba Fett et ses alliés. Figure familière de Tatooine, elle incarne les gens ordinaires de la galaxie qui survivent par leur ingéniosité et leur débrouillardise. Elle prouve que les héros de la galaxie ne sont pas seulement des Jedi ou des pilotes légendaires, mais aussi des mécaniciennes débrouillardes qui réparent les vaisseaux, gardent les enfants et aident leurs amis sans hésiter.",
        "arme": "Outils de mécanique et droïdes de réparation",
        "citation": "« Tu sais combien ça coûte, un droïde ? »"
    },
    {
        "nom": "Cobb Vanth",
        "acteur": "Timothy Olyphant",
        "titre": "Marshal de Mos Pelgo",
        "affiliation": "Indépendants",
        "presentation": "Cobb Vanth est un humain grand et sec, aux cheveux bruns grisonnants, à la barbe courte et au visage buriné par le soleil de Tatooine. Il porte l'armure mandalorienne verte et rouge de Boba Fett, récupérée après la chute de Jabba, avec son jetpack et son fusil. Ancien esclave devenu marshal de Mos Pelgo, il protège sa ville avec courage et sens de la justice. Charismatique et direct, il n'hésite pas à affronter les dangers qui menacent les siens, dragons krayt ou syndicats criminels.",
        "histoire": "Vanth achète l'armure de Boba Fett aux Jawas et s'en sert pour libérer Mos Pelgo des pillards, devenant son marshal. Din Djarin vient la lui réclamer, mais les deux hommes s'allient pour tuer le dragon krayt qui terrorise la région, Vanth rendant ensuite l'armure de bonne grâce. Plus tard, il soutient Boba Fett contre le Syndicat Pyke, refusant de laisser l'épice traverser son territoire. Grièvement blessé par Cad Bane, il survit grâce à des modifications cybernétiques et continue de protéger sa ville. Son parcours, d'esclave à marshal respecté, montre que même sur une planète aussi dure que Tatooine, un homme ordinaire pouvait devenir un symbole de justice en protégeant les siens contre les pillards et les syndicats criminels.",
        "arme": "Armure mandalorienne, jetpack et fusil blaster",
        "citation": "« Je suis le marshal de Mos Pelgo. »"
    },
    {
        "nom": "Toro Calican",
        "acteur": "Jake Cannavale",
        "titre": "Chasseur de primes débutant",
        "affiliation": "Chasseurs de primes",
        "presentation": "Toro Calican est un jeune humain aux cheveux bruns, au visage juvénile et au sourire arrogant. Il porte une tenue de chasseur de primes neuve et soignée, avec un blaster à la hanche et une motojet. Fils d'une famille aisée, il cherche la gloire et la reconnaissance dans la Guilde des chasseurs de primes. Impatient, sûr de lui et avide de réputation, il sous-estime les dangers du métier. Son ambition dépasse largement son expérience, et son arrogance le rend dangereux pour lui-même et pour les autres.",
        "histoire": "Toro engage Din Djarin pour capturer Fennec Shand, une mercenaire redoutée, afin de prouver sa valeur et d'entrer dans la Guilde. Sur Tatooine, il capture Fennec mais se laisse manipuler par elle : elle lui révèle que le Mandalorien vaut bien plus cher que sa prime. Toro abat Fennec et tend un piège à Din Djarin en prenant Grogu en otage dans le hangar de Peli Motto. Le Mandalorien le tue d'un tir précis, mettant fin brutalement à ses rêves de gloire. Son histoire sert d'avertissement à tous les jeunes chasseurs de primes : dans ce métier, l'arrogance et la soif de gloire tuent plus sûrement que les proies les plus dangereuses, surtout face à un Mandalorien expérimenté et déterminé.",
        "arme": "Pistolet blaster et motojet",
        "citation": "« Je vais devenir une légende. »"
    },
    {
        "nom": "Mayfeld",
        "acteur": "Bill Burr",
        "titre": "Ancien tireur impérial devenu mercenaire",
        "affiliation": "Indépendants",
        "presentation": "Migs Mayfeld est un humain chauve, à la barbe rousse, au visage marqué et au regard ironique. Il porte des tenues de mercenaire usées, parfois une armure légère, et manie ses blasters avec une précision redoutable. Ancien tireur d'élite impérial, il a déserté après des ordres qu'il ne pouvait plus assumer. Sarcastique, bavard et provocateur, il cache sous l'humour un traumatisme profond lié à son passé militaire. Il survit en vendant ses talents au plus offrant, sans jamais vraiment appartenir à un camp.",
        "histoire": "Mayfeld participe à un braquage de prisonnier avec Din Djarin, qu'il trahit avant d'être abandonné sur une station. Plus tard, le Mandalorien le recrute pour infiltrer une raffinerie impériale sur Morak afin de localiser Moff Gideon. Confronté à son ancien officier Valin Hess, qui se vante d'un massacre auquel Mayfeld a participé, il l'abat froidement, révélant sa haine de l'Empire. Din Djarin le laisse ensuite partir libre, reconnaissant sa dette. Mayfeld disparaît, enfin affranchi de son passé de soldat impérial. Son évolution, de mercenaire cynique à homme capable de regarder son passé en face, en fait l'un des personnages les plus humains de son époque, preuve que même un ancien soldat impérial pouvait encore choisir de faire le bien.",
        "arme": "Blasters jumelés de tireur d'élite",
        "citation": "« On est tous pareils, au fond. »"
    },
    {
        "affiliation": "République",
        "arme": "Aucune arme : son pouvoir est politique, appuyé par la Garde sénatoriale.",
        "citation": "La République ne peut pas être gouvernée par la peur.",
        "histoire": "Chancelier suprême avant Palpatine, Valorum tente de régler la crise de Naboo en envoyant secrètement Qui-Gon Jinn et Obi-Wan Kenobi négocier avec la Fédération du commerce. Mais le blocus continue, la reine Amidala vient plaider sa cause au Sénat et, manipulée par Palpatine, dépose une motion de censure contre lui. Valorum perd son poste au profit de Palpatine, sans comprendre qu'il vient d'ouvrir la porte au futur Empereur. Son échec montre comment la République s'effondre de l'intérieur, par ses propres règles, avant même le premier coup de feu de la guerre des clones. Après sa chute, il se retire de la vie publique et regarde, impuissant, Palpatine concentrer tous les pouvoirs, comprenant trop tard que la motion de censure faisait partie d'un plan bien plus vaste que sa simple destitution.",
        "nom": "Finis Valorum",
        "acteur": "Terence Stamp",
        "presentation": "Finis Valorum est un humain âgé, originaire de Coruscant, issu d'une grande famille politique. Cheveux gris tirés en arrière, visage marqué, regard fatigué, il porte de longues robes sénatoriales sombres aux bordures dorées, typiques du Chancelier suprême. Homme honnête mais affaibli par les scandales et les manœuvres du Sénat, il incarne une République encore démocratique, mais déjà paralysée par la corruption, la bureaucratie et les intérêts des grandes corporations galactiques. Il parle d'une voix posée, presque lasse, celle d'un homme qui sait que chaque décision sera contestée par les sénateurs et les lobbies.",
        "titre": "Chancelier suprême de la République"
    },
    {
        "affiliation": "Empire",
        "arme": "Bâton cérémoniel de vice-chancelier, symbole d'autorité au Sénat.",
        "citation": "",
        "histoire": "Vice-chancelier sous Valorum puis sous Palpatine, Mas Amedda préside les débats du Sénat et sert fidèlement son maître pendant toute la guerre des clones. Après la proclamation de l'Empire, il devient Grand Vizir, plus haut fonctionnaire impérial, chargé de l'administration quotidienne pendant que l'Empereur se retire. Après la bataille d'Endor et la mort de Palpatine, il tente de maintenir l'Empire en négociant avec la Nouvelle République, avant d'être écarté. Il survit ainsi à trois régimes, preuve de son sens politique et de sa loyauté opportuniste. Il connaît tous les rouages de l'administration et tous les secrets des couloirs du pouvoir, ce qui le rend indispensable à Palpatine, qui préfère régner dans l'ombre plutôt que gérer les affaires courantes.",
        "nom": "Mas Amedda",
        "acteur": "Jerome Blake",
        "presentation": "Mas Amedda est un Chagrien à la peau bleue, reconnaissable à ses deux longues cornes recourbées qui encadrent son visage et à ses tentacules faciaux. Il porte de lourdes robes officielles sombres et dorées, avec le bâton de vice-chancelier qui lui sert à ouvrir les séances du Sénat. Toujours dans l'ombre du pouvoir, voix grave et posture rigide, il est le visage administratif du régime, l'homme qui fait fonctionner la machine politique pendant que Palpatine tire les ficelles. Son visage reste presque toujours impassible, même lorsque les débats du Sénat dégénèrent en cris et en accusations entre les délégations planétaires.",
        "titre": "Vice-chancelier puis Grand Vizir de l'Empire"
    },
    {
        "affiliation": "République",
        "arme": "Aucune arme : c'est un dirigeant civil et un conseiller.",
        "citation": "Nous ne signerons aucun traité.",
        "histoire": "Gouverneur de Naboo pendant le blocus de la Fédération du commerce, Sio Bibble conseille la jeune reine Amidala et reste à Theed lorsque les droïdes envahissent la capitale. Capturé avec les autres dirigeants, il refuse de signer le traité qui légaliserait l'occupation. Il envoie même un message de détresse à la reine en exil, que la Fédération utilise comme piège. Après la libération de Naboo, il continue de servir la planète sous les règnes suivants. Son courage tranquille illustre la résistance civile face à une armée d'occupation, sans jamais prendre les armes lui-même. Il incarne la dignité d'un peuple pacifique confronté à la guerre, et son refus de collaborer avec l'occupant donne du courage aux habitants de Theed pendant les semaines les plus sombres de l'invasion.",
        "nom": "Sio Bibble",
        "acteur": "Oliver Ford Davies",
        "presentation": "Sio Bibble est un humain âgé de Naboo, conseiller fidèle de la reine Amidala. Barbe et cheveux blancs soignés, visage grave, il porte les robes officielles naboo aux couleurs profondes et aux broderies élégantes. Homme d'expérience, prudent et loyal, il représente la sagesse de l'administration de Theed, la capitale. Pendant l'invasion, il reste auprès de son peuple plutôt que de fuir, ce qui fait de lui une figure respectée, presque paternelle, aux yeux des habitants de la planète. Sa voix calme et son expérience rassurent la jeune reine, qui l'écoute comme un grand-père bienveillant au milieu de la crise qui frappe Naboo.",
        "titre": "Gouverneur de Naboo"
    },
    {
        "affiliation": "République",
        "arme": "Blaster de service des Forces de sécurité royales de Naboo.",
        "citation": "La sécurité de la reine est ma seule priorité.",
        "histoire": "Capitaine de la garde pendant l'invasion de Naboo, Panaka organise la fuite de la reine vers Coruscant, puis son retour pour libérer la planète aux côtés des Gungans. Il désapprouve le plan risqué de Padmé, mais le sert jusqu'au bout. Plus tard, il devient moff impérial du secteur de Naboo, persuadé que l'Empire apporte l'ordre que la République ne garantissait plus. Cette évolution, du protecteur loyal au serviteur de l'Empire, montre comment beaucoup d'officiers honnêtes ont basculé, par lassitude du chaos, du côté de la dictature de Palpatine. Son neveu Typho prendra plus tard sa place auprès de la sénatrice Amidala, perpétuant la tradition familiale de protection rapprochée des dirigeantes de Naboo, au péril de leur propre vie.",
        "nom": "Quarsh Panaka",
        "acteur": "Hugh Quarshie",
        "presentation": "Quarsh Panaka est un humain originaire de Naboo, chef de la sécurité de la reine Amidala. Peau sombre, crâne rasé, regard dur et vigilant, il porte l'uniforme rouge et brun des Forces de sécurité royales, avec casquette d'officier et blaster au côté. Soldat discipliné et méfiant envers les Jedi, qu'il juge imprévisibles, il ne vit que pour protéger sa reine. Son sérieux contraste avec l'idéalisme de Padmé, mais sa loyauté envers elle ne fait aucun doute. Il connaît chaque couloir du palais de Theed et chaque point faible de la sécurité royale, qu'il inspecte personnellement avant chaque déplacement de la reine.",
        "titre": "Capitaine de la garde royale de Naboo"
    },
    {
        "affiliation": "République",
        "arme": "Petit blaster dissimulé, entraînement au combat rapproché des servantes royales.",
        "citation": "Je suis la reine Amidala.",
        "histoire": "Pendant le blocus de Naboo, Sabé prend la place de la reine Amidala, déguisée en servante, pour la protéger des tueurs de la Fédération du commerce. Elle joue son rôle jusque devant le Sénat et les Jedi, sans jamais se trahir. Après la crise, elle continue de servir Padmé, puis enquête plus tard sur sa mort mystérieuse, refusant de croire à la version officielle. Son histoire montre le sacrifice silencieux de celles qui protègent les puissants, et son amitié profonde avec Padmé dépasse largement le simple devoir de servante dévouée. Plus tard, déguisée et voyageant sous de fausses identités, elle continue de chercher la vérité sur la mort de Padmé, persuadée que l'Empire cache ce qui s'est réellement passé sur Mustafar.",
        "nom": "Sabé",
        "acteur": "Keira Knightley",
        "presentation": "Sabé est une jeune humaine de Naboo, choisie parmi les servantes de la reine Amidala pour sa ressemblance frappante avec Padmé. Même taille, même visage, elle apprend à imiter sa voix, sa démarche et ses manières. En tenue de reine, maquillage blanc, lèvres rouges et coiffures monumentales, elle devient indiscernable de la souveraine. Discrète et courageuse, elle accepte de servir de leurre, sachant que tout assassin visant la reine la frappera elle en premier. Elle a appris les codes secrets, les signaux discrets et les protocoles de la cour, car une seule erreur de sa part pourrait coûter la vie à la vraie reine.",
        "titre": "Servante et doublure de la reine Amidala"
    },
    {
        "affiliation": "République",
        "arme": "Aucune arme personnelle : il commande la grande armée gungan.",
        "citation": "Nous sommes de grands guerriers !",
        "histoire": "Lorsque Qui-Gon Jinn et Obi-Wan Kenobi traversent Otoh Gunga, Boss Nass les chasse après leur avoir fourni un transport, refusant d'aider les humains. Mais quand la reine Amidala vient humblement demander l'alliance des Gungans contre la Fédération du commerce, il accepte, touché par son respect. Son armée attire les droïdes hors de Theed, permettant la victoire. À la célébration finale, il reçoit le Globe de la Paix aux côtés de la reine, scellant la réconciliation entre les deux peuples de Naboo après des siècles de méfiance. Son alliance avec les humains change durablement Naboo : Gungans et habitants de la surface apprennent enfin à vivre ensemble, et les deux peuples siègent côte à côte lors des grandes célébrations de la planète.",
        "nom": "Boss Nass",
        "acteur": "Brian Blessed",
        "presentation": "Boss Nass est un Gungan massif et imposant, chef de la cité sous-marine d'Otoh Gunga sur Naboo. Peau verdâtre, longues oreilles tombantes, museau large et voix tonitruante, il porte des robes cérémonielles colorées et des bijoux de chef tribal. Méfiant envers les humains de la surface, qu'il juge arrogants, il gouverne son peuple avec autorité et un humour rugueux. Malgré son apparence comique, c'est un dirigeant respecté, dont la parole engage tous les Gungans. Sa voix grave résonne dans les salles d'Otoh Gunga, et ses sujets obéissent sans discuter, car il a su protéger la cité pendant des années.",
        "titre": "Chef suprême des Gungans"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme : il compte sur les Hutts pour faire régner l'ordre à Mos Espa.",
        "citation": "Les tours mentaux ne marchent pas sur moi, seulement l'argent !",
        "histoire": "Watto est le maître d'Anakin Skywalker et de sa mère Shmi, qu'il a gagnés au jeu auprès d'un Hutt. Lorsque Qui-Gon Jinn cherche des pièces pour réparer le vaisseau royal, Watto refuse ses crédits et parie sur la course de modules : il perd Anakin, mais garde Shmi. Des années plus tard, Anakin revient le voir pour retrouver sa mère, et Watto, ruiné et vieilli, lui révèle qu'il l'a vendue à Cliegg Lars. Sans le savoir, ce petit marchand avare a détenu entre ses mains le futur Dark Vador. Il ne comprend jamais vraiment qui était ce petit garçon blond qu'il a perdu au pari, ni que sa boutique poussiéreuse de Mos Espa a été le point de départ du destin le plus tragique de la galaxie.",
        "nom": "Watto",
        "acteur": "Andy Secombe",
        "presentation": "Watto est un Toydarien, petit être volant au ventre rond, aux ailes d'insecte battant sans cesse et au long museau tombant. Peau bleue, chapeau usé et gilet de marchand, il tient une boutique de pièces détachées à Mos Espa, sur Tatooine. Avare, rusé et joueur invétéré, il parle huttese et négocie tout. Immunisé contre les tours mentaux Jedi, comme tous les Toydariens, il ne respecte qu'une chose : l'argent sonnant et trébuchant, de préférence en crédits républicains. Il compte ses crédits avec soin, surveille ses esclaves du coin de l'œil et ne fait jamais confiance à un client qui promet de payer plus tard.",
        "titre": "Marchand de pièces détachées de Tatooine"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Son module de course truqué, équipé de lance-flammes latéraux illégaux.",
        "citation": "",
        "histoire": "Sebulba domine la course de la Boonta Eve Classic depuis des années, grâce à son module surpuissant et à ses méthodes déloyales. Lorsqu'Anakin Skywalker, neuf ans, participe à la course pour gagner sa liberté, Sebulba sabote son module et tente de le faire chuter en pleine course. Malgré tout, Anakin le dépasse dans le dernier tour et remporte la victoire, humiliant le champion devant toute la foule de Mos Espa. Sebulba continuera de courir, mais cette défaite contre un petit esclave reste la plus célèbre de sa carrière de pilote tricheur. Après sa défaite, il reste un pilote redouté sur Tatooine, mais les spectateurs racontent encore comment un enfant esclave, sur un module assemblé de pièces de récupération, a battu le champion en titre.",
        "nom": "Sebulba",
        "acteur": "Lewis MacLeod",
        "presentation": "Sebulba est un Dug, créature maigre aux longs bras musclés sur lesquels il se déplace, ses jambes servant de bras. Visage allongé, oreilles tombantes, regard méprisant, il porte une tenue de pilote de course aux couleurs voyantes. Champion incontesté des courses de modules de Tatooine, il est célèbre autant pour son talent que pour sa triche : flammes latérales, coups bas et sabotages font partie de sa réputation. Il méprise les humains et déteste perdre, surtout contre un enfant esclave. Il s'entraîne dur, connaît chaque virage du circuit de Mos Espa et n'hésite jamais à pousser un rival dans le décor pour garder la première place.",
        "titre": "Champion de course de modules"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Fusil de précision KYD-21, droïde assassin et vers venimeux kouhuns.",
        "citation": "",
        "histoire": "Engagée par Jango Fett pour assassiner la sénatrice Padmé Amidala, Zam Wesell fait exploser son vaisseau à l'arrivée sur Coruscant, puis envoie des vers kouhuns venimeux dans sa chambre. Anakin Skywalker et Obi-Wan Kenobi la poursuivent à travers la capitale jusqu'à un bar, où elle est capturée. Avant qu'elle puisse révéler le nom de son employeur, Jango Fett la tue d'une fléchette empoisonnée. Sa mort lance l'enquête qui mènera Obi-Wan sur Kamino et à la découverte de l'armée de clones, au cœur du complot séparatiste. Son employeur ne lui a jamais dit pourquoi la sénatrice devait mourir avant le vote sur l'armée de la République, et cette ignorance lui coûte finalement la vie, éliminée par celui qui l'avait engagée.",
        "nom": "Zam Wesell",
        "acteur": "Leeanna Walsman",
        "presentation": "Zam Wesell est une Clawdite, espèce capable de changer d'apparence, ce qui en fait une assassin idéale. Sous sa forme habituelle, elle ressemble à une femme humaine au visage fin, voilée et vêtue d'une tenue de cuir sombre avec casque et lunettes de visée. Sa vraie forme, reptilienne, n'apparaît que lorsqu'elle est blessée ou mourante. Froide et professionnelle, elle travaille pour qui paie, sans poser de questions, et utilise des droïdes et des créatures venimeuses pour ne jamais s'exposer directement. Elle peut prendre le visage de presque n'importe qui, ce qui lui permet de traverser les contrôles de sécurité des planètes les plus surveillées de la galaxie.",
        "titre": "Chasseuse de primes métamorphe"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme : ses quatre bras et son réseau d'informateurs suffisent.",
        "citation": "Les archives Jedi peuvent être incomplètes, mon ami.",
        "histoire": "Lorsque Obi-Wan Kenobi enquête sur la fléchette qui a tué Zam Wesell, les archives Jedi ne donnent rien, et il se tourne vers son vieil ami Dexter. En une seconde, Dex identifie l'arme comme une fléchette sabre kaminoane et révèle l'existence de Kamino, planète effacée des archives. Cette information lance Obi-Wan sur la piste de l'armée de clones. Dexter continue ensuite de tenir son restaurant, fidèle à ses amis, exemple de ces personnages ordinaires dont la connaissance du terrain vaut plus que toutes les bases de données officielles. Pendant l'Empire, son restaurant reste un lieu où l'on parle à voix basse, et Dex continue d'aider ceux qu'il juge dignes de confiance, sans jamais chercher la gloire ni les ennuis.",
        "nom": "Dexter Jettster",
        "acteur": "Ronald Falk",
        "presentation": "Dexter Jettster est un Besalisk massif, créature à quatre bras, au ventre énorme et à la moustache broussailleuse. Il tient un restaurant populaire dans les bas-fonds de Coruscant, tablier taché et sourire jovial, servant des plats gras aux ouvriers et aux voyageurs. Ancien prospecteur et contrebandier, il connaît la galaxie comme sa poche et garde des contacts partout. Derrière le cuisinier bon vivant se cache l'un des meilleurs informateurs de la capitale, que même les Jedi viennent consulter. Il accueille ses clients par leur prénom, se souvient de leurs plats préférés et écoute leurs histoires, ce qui fait de son comptoir une mine d'informations précieuses.",
        "titre": "Cuisinier et informateur de Coruscant"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme : il dirige les installations de clonage de Tipoca City.",
        "citation": "Nos clones sont les meilleurs soldats de la galaxie.",
        "histoire": "Premier ministre de Kamino, Lama Su accueille Obi-Wan Kenobi et lui présente fièrement l'armée de clones commandée, selon lui, par le Jedi Sifo-Dyas pour la République. Il ignore, ou feint d'ignorer, que le vrai commanditaire est le comte Dooku pour le compte de Palpatine. Pendant la guerre des clones, Kamino fournit des millions de soldats à la République et s'enrichit. Après l'avènement de l'Empire, les Kaminoans sont progressivement écartés, leurs installations détruites, et Lama Su finit prisonnier, victime du régime qu'il avait contribué à créer. Il considère la guerre comme une opportunité commerciale et ne se pose aucune question morale sur le sort des millions de clones envoyés mourir sur les champs de bataille de toute la galaxie.",
        "nom": "Lama Su",
        "acteur": "Anthony Phelan",
        "presentation": "Lama Su est un Kaminoan, être grand et mince au long cou, à la peau pâle et aux grands yeux noirs en amande. Il porte des robes blanches et grises élégantes, typiques de l'aristocratie de Tipoca City, la capitale sur pilotis de Kamino. Calme, poli et distant, il parle d'une voix douce et mesurée, comme si tout était une simple affaire commerciale. Pour lui, créer des armées de clones n'est ni bien ni mal : c'est le savoir-faire ancestral de son peuple, vendu au plus offrant. Il observe les visiteurs avec un calme presque clinique, comme s'il évaluait un produit, et ne montre jamais ni colère ni enthousiasme excessif.",
        "titre": "Premier ministre de Kamino"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune arme : c'est une administratrice et une scientifique.",
        "citation": "Bienvenue à Tipoca City, maître Jedi.",
        "histoire": "Taun We accueille Obi-Wan Kenobi à son arrivée sur Kamino et le conduit auprès de Lama Su, puis lui fait visiter les nurseries et les salles d'entraînement des clones. Elle lui présente aussi Jango Fett, le modèle génétique de l'armée. Pendant la guerre, elle supervise la production des soldats et s'inquiète de l'avenir de Kamino lorsque l'Empire commence à se passer des clones. Son personnage incarne la froideur polie des Kaminoans, capables de créer des êtres vivants en masse sans jamais se demander pour quelle guerre ils vont mourir. Elle voit grandir des générations entières de clones, de la cuve de croissance au champ de bataille, sans jamais les considérer comme des enfants, mais comme la réussite parfaite de la science kaminoane.",
        "nom": "Taun We",
        "acteur": "Rena Owen",
        "presentation": "Taun We est une Kaminoane gracieuse, grande et mince, au long cou et aux yeux noirs en amande, vêtue de robes fluides aux tons pastel. Assistante de Lama Su, elle accueille les visiteurs de Tipoca City avec une politesse parfaite et une voix douce. Elle connaît chaque détail des installations de clonage et guide les invités dans les couloirs immaculés de la cité. Derrière son calme se cache une scientifique fière du travail de son peuple, qui considère les clones comme des produits parfaits. Elle marche lentement dans les couloirs blancs de Tipoca City, sa silhouette élancée se reflétant sur les sols immaculés des installations de clonage.",
        "titre": "Assistante du premier ministre de Kamino"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme personnelle : il commande des armées entières de droïdes de combat.",
        "citation": "Nous ne voulons pas de cette guerre, nous voulons seulement négocier !",
        "histoire": "Sur ordre de Dark Sidious, Gunray organise le blocus puis l'invasion de Naboo, avant d'être humilié par la reine Amidala et de fuir. Jugé mais acquitté grâce à ses appuis, il rejoint ensuite la Confédération des Systèmes Indépendants du comte Dooku, exigeant la mort de Padmé en échange de son soutien. Pendant toute la guerre des clones, il fuit les Jedi et survit à plusieurs captures. À la fin de la guerre, réfugié sur Mustafar avec les autres chefs séparatistes, il est massacré par Dark Vador, suppliant en vain pour sa vie. Il déteste Padmé Amidala plus que quiconque, car elle l'a humilié devant toute la galaxie, et cette rancune personnelle pèse lourd dans ses décisions pendant toute la guerre des clones.",
        "nom": "Nute Gunray",
        "acteur": "Silas Carson",
        "presentation": "Nute Gunray est un Neimoidien à la peau verte et aux yeux rouges, vêtu de robes somptueuses et d'une coiffe cérémonielle imposante qui souligne son rang. Vice-roi de la Fédération du commerce, il parle avec un accent marqué et une nervosité constante, surtout lorsqu'il doit rendre des comptes à Dark Sidious. Lâche, avide et obsédé par le profit, il préfère envoyer des droïdes se battre à sa place. Son visage inquiet est devenu le symbole de la cupidité des grandes corporations galactiques. Il transpire dès qu'un Jedi approche, s'entoure de droïdes de sécurité et cherche toujours une porte de sortie avant même que le danger ne se présente.",
        "titre": "Vice-roi de la Fédération du commerce"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Combinaison pressurisée vitale et gardes droïdes du Techno-Syndicat.",
        "citation": "",
        "histoire": "Membre du conseil séparatiste, Wat Tambor occupe la planète Ryloth pour piller ses trésors et ses ressources, tenant la population twi'lek en otage jusqu'à sa libération par les Jedi et les clones. Il supervise aussi des expériences sur des prisonniers, cherchant à percer les secrets de la Force et de la résistance des clones. À la fin de la guerre, il se réfugie sur Mustafar avec les autres dirigeants séparatistes, où Dark Vador les exécute tous sur ordre de Palpatine, qui n'a plus besoin de ses anciens alliés. Il pille les mondes qu'il occupe sans le moindre remords, emportant trésors, minerais et technologies, et laissant derrière lui des populations affamées et des planètes ravagées par ses machines d'extraction.",
        "nom": "Wat Tambor",
        "acteur": "Christopher Truswell",
        "presentation": "Wat Tambor est un Skakoan, obligé de porter une combinaison pressurisée et un masque métallique à tuyaux pour survivre hors de l'atmosphère de sa planète. Sa voix, filtrée par son appareil respiratoire, est mécanique et sifflante. Contremaître du Techno-Syndicat, il porte les insignes de sa corporation et ne pense qu'en termes de production, de ressources et de profits. Froid et calculateur, il voit les planètes comme des mines à exploiter et les populations comme de la main-d'œuvre gratuite. Son masque émet des cliquetis métalliques entre chaque phrase, et ses yeux, derrière les lentilles de sa combinaison, ne montrent aucune émotion.",
        "titre": "Contremaître du Techno-Syndicat"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Bâton d'archiduc et armées de droïdes produites dans ses usines.",
        "citation": "",
        "histoire": "Poggle accueille le comte Dooku sur Géonosis et met ses usines au service de la Confédération, produisant des millions de droïdes de combat. Il détient aussi les plans de l'Étoile de la Mort, qu'il confie à Dooku avant la première bataille de Géonosis, où les Jedi et les clones écrasent son armée. Capturé plus tard pendant la reconquête de la planète, il s'échappe et continue la guerre. À la fin du conflit, réfugié sur Mustafar, il est tué par Dark Vador avec les autres chefs séparatistes, sans que son peuple sache ce qu'il est devenu. Il avait compris que les plans de la super-arme confiés à Dooku valaient plus que toutes ses usines, et il espérait que Géonosis deviendrait un jour la capitale industrielle de la nouvelle galaxie séparatiste.",
        "nom": "Poggle le Bref",
        "acteur": "Marton Csokas",
        "presentation": "Poggle le Bref est un Géonosien, insectoïde ailé au corps chitineux brun, aux yeux composés et à la voix cliquetante traduite par un droïde protocolaire. Archiduc de Géonosis, il porte des ornements de chef tribal et règne sur les ruches et les usines de droïdes de sa planète désertique. Petit mais ambitieux, il a fait de Géonosis la forge de l'armée séparatiste. Il parle peu le basic et méprise les étrangers, mais sait reconnaître un marché profitable quand Dooku lui propose une alliance. Il se déplace en battant des ailes dans les couloirs de ses ruches, entouré de gardes géonosiens armés de piques soniques redoutables.",
        "titre": "Archiduc de Géonosis"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme : son pouvoir vient des crédits et des dettes qu'il contrôle.",
        "citation": "",
        "histoire": "San Hill rejoint la Confédération des Systèmes Indépendants dès sa fondation sur Géonosis, apportant au comte Dooku le financement nécessaire à son armée de droïdes. Pendant la guerre, son clan prête aussi à la République, profitant du conflit des deux côtés. Lorsque Palpatine nationalise les banques, San Hill perd une partie de son pouvoir mais reste au conseil séparatiste jusqu'au bout. Réfugié sur Mustafar à la fin de la guerre, il est exécuté par Dark Vador, comme tous les dirigeants séparatistes devenus inutiles aux yeux de l'Empereur. Il a financé la guerre des deux côtés avec le même détachement, certain que, quel que soit le vainqueur, le Clan bancaire resterait indispensable et continuerait de s'enrichir sur les dettes de tous.",
        "nom": "San Hill",
        "acteur": "Christopher Truswell",
        "presentation": "San Hill est un Muun, être grand et maigre au visage allongé et au crâne étroit, originaire de Muunilinst, la planète des banquiers. Il porte des robes sombres et austères de financier, sans ornement inutile. Président du Clan bancaire intergalactique, il contrôle une grande partie de l'argent de la galaxie et finance les deux camps de la guerre des clones en secret. Froid, arrogant et sûr de son pouvoir, il considère que celui qui tient les crédits tient la galaxie entière entre ses mains. Il parle lentement, choisit chaque mot comme un banquier calcule un taux, et ne lève jamais la voix, car l'argent parle pour lui.",
        "titre": "Président du Clan bancaire intergalactique"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme personnelle : elle s'entoure de gardes et de droïdes de sécurité.",
        "citation": "",
        "histoire": "Shu Mai fait partie des fondateurs de la Confédération des Systèmes Indépendants réunis par le comte Dooku sur Géonosis, engageant les ressources de la Guilde du commerce dans l'effort de guerre séparatiste. Pendant le conflit, elle fuit l'avancée des clones et se réfugie finalement sur Mustafar avec le reste du conseil séparatiste, sur ordre de Dark Sidious qui leur promet la sécurité. Dark Vador les y massacre tous, Shu Mai comprise, mettant fin en quelques minutes à la direction politique et économique de la Confédération, devenue gênante pour le nouvel Empire. Elle n'a jamais cru à la cause séparatiste : seule comptait la protection des routes commerciales de la Guilde et l'espoir de payer moins d'impôts à une République qu'elle jugeait trop gourmande.",
        "nom": "Shu Mai",
        "acteur": "Christopher Truswell",
        "presentation": "Shu Mai est une Gossam, petite créature reptilienne à la peau écailleuse et au long museau, présidente de la Guilde du commerce. Elle porte des robes officielles sombres et se déplace avec une prudence nerveuse, toujours entourée de gardes. Avide et opportuniste, elle a bâti sa fortune sur les routes commerciales et les taxes. Comme les autres dirigeants corporatistes, elle a rejoint les séparatistes moins par conviction que pour échapper aux impôts et aux lois de la République. Elle surveille sans cesse les sorties de la pièce où elle se trouve, prête à fuir au premier signe de danger, comme tous les dirigeants de sa corporation.",
        "titre": "Présidente de la Guilde du commerce"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme : sa puissance est industrielle et financière.",
        "citation": "",
        "histoire": "Passel Argente rejoint la Confédération des Systèmes Indépendants dès sa création sur Géonosis, apportant à Dooku les ressources industrielles de l'Alliance corporative. Pendant la guerre des clones, il siège au conseil séparatiste et fuit devant l'avancée républicaine, de planète en planète. À la fin du conflit, Dark Sidious ordonne aux dirigeants séparatistes de se réfugier sur Mustafar, où Dark Vador les attend. Argente y est tué comme les autres, victime du plan de Palpatine qui n'avait utilisé les corporations que comme un outil pour détruire la République. Il a engagé les fonderies et les mines de l'Alliance corporative dans l'effort de guerre, sans imaginer que Palpatine éliminerait un jour tous ses alliés pour régner seul sur la galaxie.",
        "nom": "Passel Argente",
        "acteur": "Stephen Boyle",
        "presentation": "Passel Argente est un Koorivar, humanoïde à la peau verdâtre et à la corne unique sur le front, magistrat de l'Alliance corporative. Il porte des robes de dirigeant aux couleurs riches et parle avec l'assurance de ceux qui possèdent des planètes entières d'usines et de mines. Pragmatique et intéressé, il voit la guerre comme une affaire de contrats et de parts de marché. Son alliance avec les séparatistes vise avant tout à protéger les profits de sa corporation contre la République. Il assiste aux réunions du conseil séparatiste avec des rapports chiffrés, persuadé que la guerre se gagne autant dans les usines que sur les champs de bataille.",
        "titre": "Magistrat de l'Alliance corporative"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme : il se cache derrière les droïdes et les avocats.",
        "citation": "C'est illégal, vice-roi, nous allons avoir des ennuis !",
        "histoire": "Rune Haako accompagne Nute Gunray pendant le blocus et l'invasion de Naboo, où il s'inquiète sans cesse de la légalité de leurs actes et de la colère de Dark Sidious. Capturé avec Gunray, il échappe à la condamnation grâce aux avocats de la Fédération. Il suit ensuite son vice-roi dans la Confédération séparatiste pendant toute la guerre des clones, fuyant les Jedi de planète en planète. À la fin de la guerre, il se réfugie sur Mustafar avec les autres dirigeants séparatistes et y est tué par Dark Vador, sans avoir jamais osé se battre lui-même. Il n'a jamais porté d'arme de sa vie et a survécu à toute la guerre en restant dans l'ombre de son vice-roi, jusqu'au jour où cette ombre ne suffit plus à le protéger.",
        "nom": "Rune Haako",
        "acteur": "Jerome Blake",
        "presentation": "Rune Haako est un Neimoidien à la peau verte et aux yeux rouges, conseiller juridique et bras droit de Nute Gunray. Il porte des robes sombres de fonctionnaire de la Fédération du commerce et une coiffe plus simple que celle de son vice-roi. Encore plus lâche et nerveux que Gunray, il passe son temps à s'inquiéter des conséquences légales de leurs crimes et à chercher des échappatoires. Son rôle est de trouver des justifications juridiques à l'invasion de planètes entières, tout en tremblant devant Dark Sidious. Il suit Gunray partout, un datapad à la main, prêt à citer la loi ou préparer une excuse officielle.",
        "titre": "Conseiller juridique de la Fédération du commerce"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Aucune arme : son arme est la procédure parlementaire et la corruption.",
        "citation": "La Fédération du commerce exige une commission d'enquête !",
        "histoire": "Pendant la crise de Naboo, Lott Dod bloque au Sénat toute action contre la Fédération du commerce, exigeant des commissions d'enquête pour gagner du temps pendant que l'invasion se poursuit. Il aide ainsi Gunray à échapper aux sanctions et continue de défendre la Fédération pendant la guerre des clones, tout en servant en secret les intérêts séparatistes. Son parcours montre comment la République a été paralysée de l'intérieur par des sénateurs vendus aux corporations, avant même que Palpatine ne proclame l'Empire et ne dissolve définitivement le Sénat. Il représente parfaitement la corruption qui rongeait la République : des corporations assez riches pour s'offrir des sénateurs et transformer la démocratie en simple chambre d'enregistrement de leurs intérêts.",
        "nom": "Lott Dod",
        "acteur": "Silas Carson",
        "presentation": "Lott Dod est un Neimoidien à la peau verte et aux yeux rouges, sénateur représentant la Fédération du commerce au Sénat galactique. Il porte les robes officielles de sénateur et parle d'une voix posée, toujours prête à défendre les intérêts de sa corporation sous couvert de légalité. Cynique et manipulateur, il utilise les procédures du Sénat pour bloquer toute mesure contre la Fédération. Il incarne l'influence des grandes entreprises sur la République mourante, où un siège de sénateur s'achète comme une marchandise. Il connaît par cœur le règlement du Sénat et sait exactement quelle motion déposer pour enterrer un débat pendant des semaines entières.",
        "titre": "Sénateur de la Fédération du commerce"
    },
    {
        "nom": "Commandant Cody",
        "acteur": "Temuera Morrison",
        "titre": "Commandant clone du 212e bataillon d'attaque",
        "affiliation": "République",
        "presentation": "Clone au visage marqué d'une cicatrice près de l'œil gauche, Cody porte une armure blanche aux marquages orange du 212e bataillon, un casque à visière en T et un pauldron de commandement. Son allure est droite, disciplinée, celle d'un officier habitué à donner des ordres sous le feu. Bras droit du général Obi-Wan Kenobi, il incarne le soldat clone parfait : loyal, précis, calme, et profondément attaché à ses hommes comme à son général Jedi. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Cody commande les forces terrestres de la République sur de nombreux fronts, de Christophsis à Utapau, où il coordonne l'assaut contre le général Grievous aux côtés d'Obi-Wan. Il plaisante même avec son général avant la bataille, preuve d'une confiance rare entre clone et Jedi. Puis l'Ordre 66 tombe : la puce inhibitrice prend le contrôle et Cody ordonne sans hésiter de tirer sur Obi-Wan. Il sert ensuite l'Empire, mais le doute grandit en lui face aux ordres de plus en plus injustes, jusqu'à déserter pour retrouver Rex. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-15A, pistolet DC-17, armure de commandant clone orange",
        "citation": "Détruisez ce droïde, et vite !"
    },
    {
        "nom": "Fives",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat ARC de la 501e légion",
        "affiliation": "République",
        "presentation": "Fives est un clone à la barbe naissante et au tatouage du chiffre cinq sur la tempe droite. Son armure blanche porte les marques bleues de la 501e légion, puis l'équipement renforcé des soldats ARC avec épaulières et kama. Son regard vif et son sourire en coin trahissent un esprit indépendant, curieux, qui refuse d'obéir aveuglément. Avec Echo, son frère d'escouade, il forme un duo inséparable dès leur formation sur Kamino. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Sur Rishi, Fives et Echo survivent à l'attaque d'un poste d'écoute et sont promus soldats ARC par Rex. Sur Umbara, il désobéit au général Krell pour sauver ses frères d'un plan suicidaire. Plus tard, il découvre la puce inhibitrice implantée dans le cerveau des clones après la mort de Tup, et comprend qu'un complot vise les Jedi. Drogué et traqué comme un traître, il tente d'avertir Rex et Anakin avant d'être abattu par le commandant Fox dans un entrepôt de Coruscant. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blasters DC-17 jumelés, armure ARC bleue de la 501e",
        "citation": "Le cauchemar est enfin terminé."
    },
    {
        "nom": "Echo",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat ARC, membre de la Bad Batch",
        "affiliation": "République",
        "presentation": "Echo commence comme clone classique à l'armure bleue de la 501e, le crâne rasé et l'air sérieux, toujours à répéter les règlements, d'où son surnom. Capturé et transformé par les Séparatistes, il revient méconnaissable : corps amaigri, peau pâle, bras droit remplacé par une prise informatique et implants cybernétiques sur le crâne. Cette silhouette de cyborg contraste avec sa voix douce et sa loyauté intacte envers ses frères, anciens comme nouveaux. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Promu ARC avec Fives, Echo est laissé pour mort lors d'une mission de sauvetage à la Citadelle. En réalité, les Séparatistes le maintiennent en vie et exploitent son cerveau pour prévoir les stratégies de la République. Rex le retrouve sur Skako Minor et le libère. Rejeté par les clones ordinaires qui le voient comme une machine, Echo rejoint la Bad Batch, où ses capacités de piratage deviennent essentielles. Il y trouve une nouvelle famille et un nouveau rôle. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Prise informatique intégrée, blaster DC-17, armure ARC puis Bad Batch",
        "citation": "Je suis un soldat, comme vous."
    },
    {
        "nom": "Hunter",
        "acteur": "Dee Bradley Baker",
        "titre": "Sergent et chef de la Bad Batch",
        "affiliation": "République",
        "presentation": "Hunter est le chef de la Force Clone 99, reconnaissable à son bandana rouge, ses cheveux longs et un tatouage en forme de crâne couvrant la moitié de son visage. Son armure gris sombre, plus légère et personnalisée que celle des clones réguliers, est pensée pour les missions spéciales. Ses sens génétiquement amplifiés lui permettent de percevoir les champs électromagnétiques et de traquer n'importe quelle cible. Calme et protecteur, il agit en grand frère pour son escouade. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "À la tête de la Bad Batch, Hunter mène des missions impossibles derrière les lignes séparatistes. Quand l'Ordre 66 tombe, sa puce défectueuse l'empêche d'obéir, et il fuit l'Empire avec ses frères et Omega, la jeune clone qu'il protège comme une fille. Mercenaire malgré lui, il cherche à offrir à son escouade une vie loin de la guerre, tout en affrontant Crosshair, resté fidèle à l'Empire, et les chasseurs envoyés à leurs trousses. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-17, couteau vibro-lame, armure de commando Bad Batch",
        "citation": "On ne laisse personne derrière."
    },
    {
        "nom": "Wrecker",
        "acteur": "Dee Bradley Baker",
        "titre": "Spécialiste démolition de la Bad Batch",
        "affiliation": "République",
        "presentation": "Wrecker est un géant parmi les clones : carrure massive, muscles énormes, crâne rasé et cicatrice sur le côté du visage. Son armure renforcée gris sombre semble presque trop petite pour lui, et il porte son casque orné d'un crâne peint. Malgré sa force démesurée capable de soulever des débris de vaisseaux, il a le cœur d'un enfant : il adore les explosions, son peluche Lula, et déteste les hauteurs, ce qui amuse toute son escouade. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Spécialiste des démolitions de la Bad Batch, Wrecker enfonce les lignes ennemies à mains nues et pose les charges les plus dangereuses. Après l'Ordre 66, sa puce inhibitrice s'active brièvement et il manque de tuer ses frères avant que Rex ne la lui retire. Traumatisé par cet épisode, il reste le cœur joyeux de l'équipe pendant leur fuite face à l'Empire, protégeant Omega avec une tendresse qui contraste avec sa puissance brute sur le champ de bataille. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blaster lourd DC-17m, explosifs, armure renforcée Bad Batch",
        "citation": "J'adore les explosions !"
    },
    {
        "nom": "Tech",
        "acteur": "Dee Bradley Baker",
        "titre": "Spécialiste technique de la Bad Batch",
        "affiliation": "République",
        "presentation": "Tech est le cerveau de la Bad Batch : silhouette plus fine que ses frères, lunettes de visée relevées sur le front, armure gris sombre couverte d'outils, de capteurs et d'un datapad toujours à la main. Il parle vite, avec précision, corrigeant les autres sans méchanceté. Son intelligence génétiquement amplifiée fait de lui un pilote, un pirate informatique et un encyclopédiste vivant, capable d'analyser une situation en quelques secondes et de trouver une solution technique à presque tout. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Pendant la guerre des clones, Tech assure le soutien technique et le pilotage du Marauder pour la Bad Batch. Après la chute de la République, il aide l'escouade à survivre comme mercenaires, piratant les systèmes impériaux et fabriquant de fausses identités. Lors d'une mission de sauvetage sur Eriadu, il se sacrifie en se détachant du wagon suspendu pour sauver ses frères et Omega, tombant dans le vide. Sa mort laisse un vide immense dans l'équipe. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blasters DC-17 jumelés, datapad, outils de piratage",
        "citation": "J'ai calculé nos chances de survie."
    },
    {
        "nom": "Crosshair",
        "acteur": "Dee Bradley Baker",
        "titre": "Tireur d'élite de la Bad Batch",
        "affiliation": "République",
        "presentation": "Crosshair est le tireur d'élite de la Bad Batch, reconnaissable à sa silhouette fine, ses cheveux gris argentés, son tatouage en viseur autour de l'œil droit et le cure-dent qu'il mâche en permanence. Son armure gris sombre est adaptée au tir de précision, avec un casque à visière renforcée. Froid, sarcastique et solitaire, il parle peu mais vise juste, capable d'abattre une cible à des kilomètres. Sa loyauté va d'abord à sa mission, ce qui le séparera de ses frères. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Quand l'Ordre 66 tombe, la puce de Crosshair, renforcée par l'Empire, le pousse à obéir et à traquer sa propre escouade. Il sert l'Empire avec une efficacité glaçante, convaincu que les clones soldats ont encore leur place. Mais l'Empire le traite comme un outil jetable : abandonné, torturé sur le mont Tantiss, il finit par fuir et rejoindre ses frères. Brisé, la main tremblante, il doit réapprendre à vivre sans ordre à suivre. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Fusil de précision 773 Firepuncher, armure Bad Batch",
        "citation": "Bonne cible. Mauvaise décision."
    },
    {
        "nom": "Omega",
        "acteur": "Michelle Ang",
        "titre": "Jeune clone, membre de la Bad Batch",
        "affiliation": "République",
        "presentation": "Omega est une jeune fille blonde, clone féminin non modifié de Jango Fett, créée sur Kamino comme assistante de la scientifique Nala Se. Elle porte d'abord une tenue médicale blanche et bleue, puis une tenue d'aventurière adaptée à la vie avec la Bad Batch, avec un arc énergétique. Curieuse, empathique et étonnamment brave, elle découvre le monde extérieur avec émerveillement. Son importance génétique en fait une cible pour l'Empire, qui veut son sang pour ses expériences de clonage. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Quand la République tombe, Omega fuit Kamino avec la Bad Batch, qui devient sa famille. Elle apprend à tirer, à piloter et à survivre, tout en étant traquée par les chasseurs de primes et les scientifiques impériaux du mont Tantiss. Capturée un temps, elle s'échappe et aide à libérer les clones prisonniers. Devenue adulte, elle s'engage comme pilote dans la Rébellion, poursuivant le combat de ses frères pour la liberté des clones et de la galaxie. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Arc énergétique Zygerrien, tenue d'aventurière",
        "citation": "Je suis plus qu'une expérience."
    },
    {
        "nom": "Capitaine Gregor",
        "acteur": "Dee Bradley Baker",
        "titre": "Commando clone de la République",
        "affiliation": "République",
        "presentation": "Gregor est un commando clone à l'armure Katarn blanche et jaune, marquée par les combats, avec un casque à visière bleutée. Survivant d'une bataille désastreuse, il a perdu la mémoire et vit comme plongeur dans un restaurant d'Abaar, en tenue civile, avant de retrouver son identité. Son visage porte les traits de Jango Fett, mais son regard fatigué raconte un soldat brisé qui a tout perdu, puis tout retrouvé en reprenant les armes pour ses frères. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Seul survivant de son escouade après la bataille de Sarrish, Gregor échoue amnésique sur Abafar. Le droïde colonel Gascon et son escouade D le convainquent de redevenir soldat pour détruire une station d'écoute séparatiste ; il se sacrifie apparemment dans l'explosion. Il survit pourtant, rejoint Rex et Wolffe dans l'exil, puis aide la Bad Batch et participe à la libération de clones prisonniers sur Tantiss, où il tombe en héros aux côtés de ses frères. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blaster DC-17m, armure de commando Katarn jaune",
        "citation": "Je suis un soldat de la République."
    },
    {
        "nom": "Commandant Wolffe",
        "acteur": "Dee Bradley Baker",
        "titre": "Commandant du 104e bataillon Wolfpack",
        "affiliation": "République",
        "presentation": "Wolffe commande le 104e bataillon, le Wolfpack, et porte une armure blanche aux marquages gris, ornée d'une tête de loup sur le casque. Une cicatrice traverse son œil droit, remplacé par un œil cybernétique, souvenir d'un combat contre Asajj Ventress. Son allure est dure et intimidante, à l'image de son bataillon réputé pour sa férocité. Sous les ordres du général Plo Koon, il a développé un respect profond pour les Jedi, ce qui rendra l'Ordre 66 encore plus tragique. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Wolffe sert sous Plo Koon dès le début de la guerre, survivant à la destruction de sa flotte par l'arme ionique de Grievous. Il mène le Wolfpack sur de nombreux fronts et traque Ahsoka Tano lorsqu'elle est accusée à tort. Après l'Ordre 66, il sert l'Empire avant de déserter avec Rex et Gregor. Vieillissant, il vit en exil sur Seelos dans un vieux AT-TE, jusqu'à aider les rebelles et retrouver un sens à son combat. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-15A, armure Wolfpack grise à tête de loup",
        "citation": "Le Wolfpack ne recule jamais."
    },
    {
        "nom": "Commandant Bly",
        "acteur": "Dee Bradley Baker",
        "titre": "Commandant du 327e corps stellaire",
        "affiliation": "République",
        "presentation": "Bly commande le 327e corps stellaire sous la générale Aayla Secura, avec une armure blanche aux marquages jaunes vifs et un casque à visière relevable. Son visage est celui de Jango Fett, souvent rasé de près, et son attitude est celle d'un officier efficace et proche de ses hommes. Il entretient avec Aayla une relation de confiance et de respect mutuel, presque d'amitié, rare entre un clone et sa générale Jedi, ce qui rend son destin particulièrement cruel. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Bly mène ses troupes sur Quell, Maridun et Felucia, où il combat aux côtés d'Aayla Secura contre les Séparatistes. Au moment de la victoire, l'Ordre 66 est transmis : sa puce inhibitrice prend le contrôle et Bly ordonne à ses hommes de tirer sur Aayla, qu'il abat dans le dos sans hésitation. Il sert ensuite l'Empire comme commandant, hanté ou non par ce geste, symbole de la trahison forcée imposée à tous les clones. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blaster DC-15A, armure jaune du 327e corps",
        "citation": "Oui, général."
    },
    {
        "nom": "Commandant Gree",
        "acteur": "Dee Bradley Baker",
        "titre": "Commandant du 41e corps d'élite",
        "affiliation": "République",
        "presentation": "Gree commande le 41e corps d'élite sous le maître Yoda, avec une armure blanche aux marquages verts adaptés aux environnements forestiers et un casque à motifs de camouflage. Passionné par les cultures aliens, il a tatoué des symboles sur son armure et étudié les peuples qu'il rencontrait. Cette curiosité le distingue des autres clones et nourrit son respect pour Yoda, avec qui il partage de longues discussions pendant la campagne de Kashyyyk, aux côtés des Wookiees. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Gree sert sur Rodia, puis sur Kashyyyk où il défend la planète des Wookiees contre l'invasion séparatiste aux côtés de Yoda. Quand l'Ordre 66 tombe, il reçoit l'ordre d'exécuter le maître Jedi. Avec un autre clone, il s'approche de Yoda par derrière, blaster levé, mais le petit maître perçoit la trahison et les décapite tous les deux d'un geste de sabre. Gree meurt ainsi, victime de la puce qui a fait de lui un assassin malgré lui. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-15A, armure verte camouflée du 41e corps",
        "citation": "C'est un honneur de servir à vos côtés."
    },
    {
        "nom": "Commandant Fox",
        "acteur": "Dee Bradley Baker",
        "titre": "Commandant de la Garde de Coruscant",
        "affiliation": "République",
        "presentation": "Fox commande la Garde de Coruscant, la police militaire de la capitale, avec une armure blanche aux marquages rouges écarlates et un casque à visière en T. Son allure est stricte, autoritaire, celle d'un officier de sécurité qui ne plaisante jamais. Il patrouille les rues de Coruscant, protège le Sénat et traque les fugitifs, y compris les Jedi accusés. Cette fonction répressive le rend impopulaire auprès des autres clones, qui le voient comme le bras armé du pouvoir. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Fox traque Ahsoka Tano lorsqu'elle fuit la prison, puis arrête Fives, le clone qui a découvert le complot des puces inhibitrices. Dans un entrepôt, il abat Fives qui brandissait une arme, ignorant qu'il venait de tuer le seul témoin capable de sauver les Jedi. Après l'Ordre 66, il sert l'Empire et traque les Jedi survivants, avant d'être tué par Dark Vador lui-même pour avoir tiré sur un prisonnier que le Sith voulait vivant. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blasters DC-17 jumelés, armure rouge de la Garde de Coruscant",
        "citation": "Ne bougez plus !"
    },
    {
        "nom": "Clone 99",
        "acteur": "Dee Bradley Baker",
        "titre": "Clone défectueux, héros de Kamino",
        "affiliation": "République",
        "presentation": "99 est un clone défectueux, vieilli prématurément par une erreur de clonage : dos voûté, visage ridé et déformé, il porte une tenue d'entretien bleue au lieu d'une armure. Jugé inapte au combat, il travaille comme employé de maintenance sur Kamino, où il nettoie les casernes et encourage les jeunes clones. Son nom vient de son numéro, CT-99. Malgré son apparence, il possède le cœur le plus courageux de tous, et les cadets le respectent comme un grand frère. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Quand les Séparatistes attaquent Kamino, 99 refuse de se cacher. Il guide les cadets, distribue des munitions aux soldats et court sous le feu pour ravitailler les défenseurs de Tipoca City. Il est tué en portant des grenades vers Rex et Cody, mourant en soldat comme il en avait toujours rêvé. En son honneur, la Bad Batch prend le nom de Force Clone 99, et les clones ordinaires reconnaissent enfin que la valeur d'un soldat ne dépend pas de sa perfection génétique. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Aucune arme, tenue d'entretien de Kamino",
        "citation": "Je suis un soldat, comme vous tous."
    },
    {
        "nom": "Tup",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat clone de la 501e légion",
        "affiliation": "République",
        "presentation": "Tup est un jeune clone de la 501e légion, reconnaissable à sa queue de cheval et à son armure blanche aux marques bleues, ornée d'une larme peinte sur le casque. Doux et loyal, il forme avec Fives un duo fraternel au sein de l'escouade. Son visage juvénile et son air fatigué pendant la campagne de Ringo Vinda annoncent le drame à venir : sa puce inhibitrice, défectueuse, commence à s'activer avant l'heure, le plongeant dans des transes inquiétantes. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Sur Ringo Vinda, Tup entre en transe et abat la générale Jedi Tiplar en répétant que les bons soldats suivent les ordres. Arrêté, il est envoyé sur Kamino où Fives découvre la puce implantée dans son cerveau. Les Kaminoens veulent l'euthanasier pour étudier le défaut ; Tup meurt des suites de l'opération d'extraction, en murmurant qu'il est enfin libre. Sa mort déclenche l'enquête de Fives et révèle, trop tard, le complot qui détruira les Jedi. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blaster DC-15S, armure bleue de la 501e à larme peinte",
        "citation": "Les bons soldats suivent les ordres."
    },
    {
        "nom": "Dogma",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat clone de la 501e légion",
        "affiliation": "République",
        "presentation": "Dogma est un clone de la 501e légion à l'armure blanche et bleue, avec un tatouage en V sur le visage qui accentue son air sévère. Rigide et obéissant à l'extrême, il croit que les ordres ne se discutent jamais, même lorsqu'ils viennent d'un général cruel. Cette obéissance aveugle le met en conflit avec Rex et Fives, plus indépendants. Son nom dit tout : pour Dogma, la chaîne de commandement passe avant sa conscience, du moins au début. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Sur Umbara, Dogma obéit au général Krell qui envoie les clones à la mort et veut faire exécuter Fives et Jesse pour désobéissance. Quand Krell révèle sa trahison et fait tirer les clones les uns sur les autres, Dogma comprend enfin. C'est lui qui abat Krell d'un tir dans le dos, choisissant ses frères plutôt que les ordres. Arrêté pour ce geste, il disparaît des registres, symbole du clone qui a appris trop tard à penser par lui-même. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-15S, armure bleue de la 501e",
        "citation": "Les ordres sont les ordres."
    },
    {
        "nom": "Hardcase",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat clone de la 501e légion",
        "affiliation": "République",
        "presentation": "Hardcase est un clone de la 501e légion au crâne rasé tatoué de flèches bleues, portant une armure blanche et bleue et un canon rotatif Z-6 qu'il manie avec un enthousiasme débordant. Hyperactif, blagueur et accro à l'adrénaline, il est le premier à charger et le dernier à reculer. Son rire au milieu des explosions et son énergie communicative en font le moral de l'escouade, même dans les pires moments de la campagne d'Umbara, sombre et meurtrière. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Sur Umbara, Hardcase participe à la mission suicide de Fives et Jesse pour détruire un vaisseau de ravitaillement séparatiste. Quand le plan échoue et que ses frères doivent fuir, il reste seul dans le hangar, déclenche les missiles et fait exploser le vaisseau au prix de sa vie. Son sacrifice sauve la 501e et prouve que même le clone le plus casse-cou sait mourir en héros pour ses frères, sans hésiter une seconde. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Canon rotatif Z-6, armure bleue de la 501e",
        "citation": "Vivons dangereusement !"
    },
    {
        "nom": "Jesse",
        "acteur": "Dee Bradley Baker",
        "titre": "Lieutenant clone de la 501e légion",
        "affiliation": "République",
        "presentation": "Jesse est un clone de la 501e légion reconnaissable au tatouage de l'emblème de la République couvrant son crâne rasé et une partie de son visage. Son armure blanche aux marques bleues évolue avec ses promotions, jusqu'à l'équipement d'officier avec pauldron. Loyal, courageux et proche de Rex et d'Ahsoka, il représente le soldat modèle devenu lieutenant, respecté par ses hommes. Son tatouage symbolise sa fierté de servir la République et ses frères d'armes. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Jesse combat sur Umbara, où il échappe de peu à l'exécution ordonnée par Krell, puis participe au siège de Mandalore aux côtés d'Ahsoka Tano, qui vient de revenir. Quand l'Ordre 66 tombe, sa puce le force à traquer Ahsoka et Rex à bord du Venator. Il meurt dans le crash du vaisseau sur une lune déserte, casque planté sur une tombe par Rex et Ahsoka, parmi ceux de tous ses frères tombés ce jour-là. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blasters DC-17 jumelés, armure bleue de lieutenant 501e",
        "citation": "Pour la République !"
    },
    {
        "nom": "Kix",
        "acteur": "Dee Bradley Baker",
        "titre": "Médecin clone de la 501e légion",
        "affiliation": "République",
        "presentation": "Kix est le médecin de la 501e légion, reconnaissable à son crâne rasé tatoué de la phrase « Un bon droïde est un droïde mort » et à son armure blanche et bleue portant les symboles médicaux et un sac de secours. Calme sous le feu, il court d'un blessé à l'autre pendant les batailles, soignant ses frères avec dévouement. Son humour sec et sa compassion en font un pilier de l'escouade, celui que tous appellent quand ils tombent. Son armure porte les marques de ses campagnes et permet de le reconnaître immédiatement au milieu de ses frères clones, même dans la confusion d'un champ de bataille.",
        "histoire": "Kix soigne les blessés d'Umbara et de nombreuses campagnes, puis enquête avec Fives sur la mort de Tup et les puces inhibitrices. Il découvre la vérité, mais les Séparatistes le capturent avant qu'il puisse avertir la République. Maintenu en stase pendant des décennies, il se réveille à l'époque du Premier Ordre, dernier clone de la guerre, et rejoint des pirates pour continuer à aider les autres, portant la mémoire de ses frères disparus. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith.",
        "arme": "Blaster DC-15S, sac médical, armure bleue de la 501e",
        "citation": "Tenez bon, je m'en occupe."
    },
    {
        "nom": "Boil",
        "acteur": "Dee Bradley Baker",
        "titre": "Soldat clone du 212e bataillon",
        "affiliation": "République",
        "presentation": "Boil est un clone du 212e bataillon d'attaque, armure blanche aux marquages orange, casque à visière en T et moustache soignée qui le distingue de ses frères. Bourru et pragmatique, il forme avec Waxer un duo inséparable, toujours en première ligne sous les ordres de Cody et d'Obi-Wan. Sous son air grognon se cache un cœur tendre, révélé sur Ryloth lorsqu'il protège une petite Twi'lek orpheline, Numa, qui le suit partout en l'appelant son frère. Comme tous les clones, il partage le visage de Jango Fett, mais ses marques, son équipement et son attitude lui donnent une identité propre et inoubliable.",
        "histoire": "Boil combat sur Ryloth, où il sauve Numa et apprend à la connaître malgré la barrière de la langue, puis sur Umbara où il est trompé par Krell et tire sur ses propres frères de la 501e, un traumatisme partagé par tous les clones présents. Il survit à la guerre et sert ensuite l'Empire, avant de déserter et de retrouver Numa devenue résistante sur Ryloth, bouclant une histoire commencée quand elle n'était qu'une enfant. À travers lui, c'est tout le destin tragique des soldats clones qui se raconte, entre fraternité sincère et manipulation programmée par les Sith. Son parcours montre comment les clones, créés pour obéir, ont développé une identité, des loyautés profondes et parfois le courage de questionner les ordres reçus.",
        "arme": "Blaster DC-15A, armure orange du 212e bataillon",
        "citation": "On y va, Waxer."
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Blaster E-5, parfois lance-roquettes ou blaster de précision",
        "citation": "Roger, roger !",
        "histoire": "Conçu par Baktoid Combat Automata pour la Fédération du Commerce, le B1 apparaît d'abord lors du blocus et de l'invasion de Naboo, où des milliers d'unités marchent en rangs serrés contre les Gungans. Pendant la Guerre des Clones, il devient le visage de la Confédération des Systèmes Indépendants, présent sur presque tous les champs de bataille, de Géonosis à Christophsis. Peu intelligent individuellement et fragile face aux clones, il compense par des vagues interminables. Après l'Ordre 66, l'Empire ordonne l'arrêt de l'armée droïde et la plupart des B1 sont désactivés ou recyclés. Certains exemplaires survivants sont ensuite revendus au marché noir, où des pirates et des seigneurs du crime les réactivent comme gardes bon marché, malgré leur réputation de soldats médiocres et bavards.",
        "nom": "Droïde de combat B1",
        "acteur": "Matthew Wood",
        "presentation": "Le B1 est le soldat de base de l'armée droïde séparatiste, produit par milliards pour submerger l'ennemi par le nombre plutôt que par la qualité. Il est très mince, presque squelettique, avec un long cou, une tête allongée en forme de museau, deux photorécepteurs noirs et des membres fins en métal beige ou brun clair. Sa voix aiguë et nasillarde, ses remarques naïves et sa démarche raide le rendent facilement reconnaissable. Il se replie sur lui-même pour le transport et se déploie en quelques secondes au combat.",
        "titre": "Fantassin séparatiste de base"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Double blaster intégré au poignet droit, lance-roquettes sur certains modèles",
        "citation": "",
        "histoire": "Développé par Baktoid après les faiblesses du B1 révélées à Naboo, le B2 entre en service dès la bataille de Géonosis, où il écrase les clones sous un feu nourri. Il sert ensuite sur de nombreux mondes pendant la Guerre des Clones, souvent en première vague pour absorber les tirs pendant que les B1 avancent derrière lui. Son blindage résiste à plusieurs impacts de blaster et ses blasters de poignet intégrés ne peuvent pas lui être arrachés. Comme le reste de l'armée séparatiste, il est désactivé à la fin de la guerre. Les clones apprennent à le cibler en priorité, car une seule unité bien placée peut bloquer un couloir entier et couvrir l'avancée de dizaines de B1 derrière elle.",
        "nom": "Super droïde de combat B2",
        "acteur": "Matthew Wood",
        "presentation": "Le B2 est la version lourde et musclée du droïde de combat, créé pour encaisser le feu ennemi en première ligne. Son torse massif et bombé, ses épaules larges et ses bras épais en métal gris bleuté lui donnent une silhouette de gorille mécanique, bien plus imposante que le B1 filiforme. Sa petite tête est enfoncée entre les épaules, avec deux yeux rouges menaçants. Il avance lentement mais inexorablement, sans peur ni hésitation, et sa voix grave et métallique contraste avec les piaillements des B1.",
        "titre": "Infanterie lourde séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Deux blasters jumelés à tir rapide, bouclier déflecteur personnel",
        "citation": "",
        "histoire": "Fabriqué par les Colicoides, une espèce insectoïde de Colla IV, le droïdeka est adopté par la Fédération du Commerce puis par les Séparatistes. Dès Naboo, deux unités suffisent à faire reculer Qui-Gon Jinn et Obi-Wan Kenobi, pourtant maîtres Jedi. Pendant la Guerre des Clones, il sert d'arme de choc et de garde d'élite, déployé pour briser les lignes clones ou protéger les commandants. Seuls les explosifs, les tirs dans le dos ou les ruses permettent d'en venir à bout. Il disparaît avec la chute de la Confédération. Les Jedi eux-mêmes préfèrent souvent fuir ou contourner un droïdeka déployé plutôt que l'affronter de face, tant son bouclier et sa cadence de tir rendent l'assaut frontal suicidaire.",
        "nom": "Droïdeka",
        "acteur": "",
        "presentation": "Le droïdeka, surnommé destroyer, est l'une des machines de guerre les plus redoutées de la galaxie. En mode roulant, il se replie en une grande roue métallique bronze qui dévale les couloirs à grande vitesse. Déployé, il se dresse sur trois pattes articulées, le torse incliné, avec deux bras terminés par des blasters jumelés et une tête fine aux capteurs rouges. Sa particularité terrifiante est son bouclier déflecteur personnel, une bulle bleue translucide qui dévie les tirs de blaster et le rend presque invulnérable de face.",
        "titre": "Destroyer droïde à bouclier"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Électrobâton capable de parer un sabre laser, lance-bombes",
        "citation": "",
        "histoire": "Créé par Holowan Mechanicals sur la base de la série IG, le magnagarde est entraîné par Grievous lui-même, qui lui transmet ses techniques de combat au sabre. Pendant la Guerre des Clones, ces droïdes escortent le général cyborg et les dirigeants séparatistes, notamment lors de la bataille de Coruscant et sur Utapau, où Obi-Wan Kenobi doit en affronter plusieurs. Leur électrobâton peut parer un sabre laser, ce qui en fait des adversaires redoutables même pour un Jedi. Ils sont détruits ou désactivés avec la fin de la Confédération. Leur loyauté programmée envers Grievous est absolue, et ils obéissent à ses ordres même lorsque ceux-ci les envoient à une destruction certaine face à des maîtres Jedi expérimentés.",
        "nom": "Magnagarde IG-100",
        "acteur": "Matthew Wood",
        "presentation": "Le magnagarde IG-100 est le garde du corps personnel du Général Grievous, conçu pour affronter même les Jedi. Grand, élancé et entièrement métallique, il porte une cape déchirée sur les épaules et une tête allongée aux photorécepteurs rouges, sans visage. Son corps est couvert de plaques grises et son torse abrite ses circuits vitaux, protégés contre les coups. Il manie son électrobâton avec une précision de duelliste, enchaînant les parades et les frappes tournoyantes, et peut continuer à se battre même décapité grâce à des capteurs secondaires.",
        "titre": "Garde du corps du Général Grievous"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Blaster E-5, épée vibrante, grenades et détonateurs thermiques",
        "citation": "",
        "histoire": "Développé par Baktoid pour les missions que les B1 ne pouvaient pas accomplir, le BX mène des raids, des sabotages et des assassinats pendant la Guerre des Clones. On le voit notamment lors de l'attaque de la station d'écoute de la République, où un commando BX se fait passer pour un clone, et lors des opérations sur Kamino ou Coruscant. Capable de piloter, de pirater et de se battre à l'épée vibrante, il inquiète même les clones ARC. Il disparaît avec la désactivation de l'armée droïde séparatiste. Leur intelligence tactique supérieure oblige les clones à traiter chaque BX comme un soldat d'élite à part entière, et non comme une simple machine jetable de plus.",
        "nom": "Droïde commando BX",
        "acteur": "Matthew Wood",
        "presentation": "Le BX est le commando d'élite de l'armée droïde, bien plus intelligent et agile que les B1 ordinaires. Sa silhouette reste humanoïde et fine, mais son blindage sombre, presque noir, son torse renforcé et sa tête aux yeux blancs lumineux lui donnent un air de soldat des forces spéciales. Il court, saute, grimpe et se bat au corps à corps avec une souplesse surprenante pour une machine. Sa voix est grave et assurée, et il peut même imiter les voix pour tromper l'ennemi lors des missions d'infiltration.",
        "titre": "Commando d'élite séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Quatre canons laser, missiles à concussion et torpilles à protons",
        "citation": "",
        "histoire": "Conçu par Xi Charrian pour la Fédération du Commerce, le droïde vautour défend les vaisseaux de contrôle droïdes lors de la bataille de Naboo, où le jeune Anakin Skywalker détruit leur navire mère et les désactive tous d'un coup. Pendant la Guerre des Clones, les Séparatistes corrigent cette faiblesse en les rendant plus autonomes, et ils affrontent les chasseurs clones sur tous les fronts, de Coruscant à Ryloth. Peu coûteux et produits en masse, ils submergent l'ennemi par le nombre malgré des pilotes clones bien supérieurs individuellement. Leur production massive permet aux Séparatistes de perdre des centaines de chasseurs sans que cela affecte durablement leur capacité à contrôler l'espace autour des mondes qu'ils occupent.",
        "nom": "Droïde vautour",
        "acteur": "",
        "presentation": "Le droïde vautour est un chasseur stellaire sans pilote, entièrement autonome, qui forme l'essentiel de la flotte séparatiste. Sa silhouette évoque un oiseau de proie mécanique : un fuselage central allongé, deux grandes ailes articulées qui se replient et deux photorécepteurs rouges à l'avant, comme des yeux. Au sol, il peut se poser et marcher sur ses ailes repliées en pattes, ce qui lui permet de garder des installations. Dans l'espace, il vole en essaims de centaines d'unités, coordonnés par les vaisseaux de contrôle.",
        "titre": "Chasseur stellaire séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Canons laser sur les trois bras, missiles légers",
        "citation": "",
        "histoire": "Développé par Colla Designs pour la Confédération, le tri-chasseur apparaît surtout dans la seconde moitié de la Guerre des Clones, notamment lors de la grande bataille de Coruscant, où des essaims entiers harcèlent les chasseurs Jedi et clones. Sa vitesse et sa maniabilité en font un adversaire sérieux, capable de submerger même de bons pilotes. Il peut aussi se poser au sol sur ses trois bras pour garder des zones. Comme les autres droïdes de guerre séparatistes, il est désactivé à la fin du conflit sur ordre de l'Empire naissant. Les pilotes clones le surnomment parfois l'œil tournoyant, car sa rotation permanente rend sa trajectoire difficile à prévoir lors des dogfights rapprochés dans le vide spatial.",
        "nom": "Droïde tri-chasseur",
        "acteur": "",
        "presentation": "Le tri-chasseur est un chasseur droïde rapide et agressif, reconnaissable à sa forme unique : un œil central sphérique entouré de trois bras courbes terminés par des canons, qui tournent autour du corps pendant le vol. Cette rotation constante lui donne une agilité déconcertante et un aspect presque vivant, comme une araignée mécanique volante. Sa coque sombre et ses capteurs rouges renforcent son air menaçant. Il est conçu pour l'interception et les attaques éclair contre les chasseurs ennemis, en essaims coordonnés.",
        "titre": "Chasseur d'interception séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Canon laser lourd sous le ventre, parfois lance-flammes",
        "citation": "",
        "histoire": "Fabriqué par Baktoid pour les Séparatistes, le droïde araignée nain est déployé dès la bataille de Géonosis, où ses tirs d'artillerie pilonnent les positions clones. Pendant la Guerre des Clones, il sert de soutien feu mobile sur des mondes comme Kashyyyk, où il avance dans les marécages, ou Felucia et Umbara. Son canon peut détruire des véhicules légers et des fortifications, mais sa lenteur le rend vulnérable aux attaques rapides et aux Jedi. Il est retiré du service avec la chute de la Confédération des Systèmes Indépendants. Son œil capteur central reste son point faible le plus connu, et les tireurs d'élite clones cherchent à l'aveugler avant que son canon ne commence son pilonnage méthodique.",
        "nom": "Droïde araignée nain",
        "acteur": "",
        "presentation": "Le droïde araignée nain, ou DSD1, est une pièce d'artillerie mobile qui ressemble à une araignée mécanique géante. Son corps sphérique bronze, percé d'un œil capteur rouge central, est porté par quatre longues pattes articulées qui lui permettent de franchir presque tous les terrains, y compris les falaises et les marécages. Un canon laser puissant dépasse sous son ventre. Malgré son nom de nain, il dépasse largement un humain et avance avec une démarche lente et sinistre, en pivotant sur lui-même pour viser.",
        "titre": "Artillerie mobile séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Pinces déchireuses, blasters intégrés à la carapace",
        "citation": "",
        "histoire": "Conçu par Baktoid pour les Séparatistes, le droïde crabe est utilisé pour percer les lignes ennemies et détruire les fortifications pendant la Guerre des Clones. On le voit notamment sur Utapau, où Obi-Wan Kenobi en affronte un, et sur Kashyyyk ou Felucia. Ses pinces peuvent arracher les tourelles et ses blasters intégrés couvrent son avancée. Malgré son blindage, ses pattes et ses articulations restent des points faibles pour les soldats clones équipés de lance-roquettes. Il disparaît avec la désactivation générale de l'armée droïde à la fin de la guerre. Sa présence suffit souvent à faire évacuer une position défensive, car peu de soldats acceptent de rester face à une machine capable de déchirer leur couvert à pinces nues.",
        "nom": "Droïde crabe",
        "acteur": "",
        "presentation": "Le droïde crabe, ou LM-432, est un engin d'assaut blindé qui évoque un crabe mécanique géant. Son corps large et aplati, protégé par une carapace de métal gris brun, repose sur six pattes articulées terminées par des pinces capables de déchirer le métal. Deux yeux capteurs dépassent à l'avant, au-dessus d'une gueule mécanique. Il avance en crabe, latéralement, en écrasant tout sur son passage, et sa taille varie selon les modèles, certains atteignant la hauteur d'un petit bâtiment. Sa carapace porte souvent des marques de brûlures.",
        "titre": "Assaut blindé séparatiste"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Trois canons laser lourds rotatifs, lance-roquettes sur les grands modèles",
        "citation": "",
        "histoire": "Développé par les Techno Union pour les Séparatistes, l'octuptarra est déployé sur les grands fronts de la Guerre des Clones, notamment sur Mygeeto, Felucia et Kashyyyk, où il écrase les positions clones sous ses tirs. Sa hauteur lui permet de tirer par-dessus les fortifications, mais ses longues pattes sont vulnérables aux explosifs et aux tirs concentrés, comme le montrent les clones qui le font s'effondrer. Les plus grands modèles atteignent une quinzaine de mètres. Il est désactivé avec le reste de l'armée séparatiste après l'Ordre 66. Malgré sa puissance, sa lenteur de déplacement oblige les Séparatistes à le protéger avec de l'infanterie droïde, sans quoi les commandos clones le détruisent facilement par les pattes.",
        "nom": "Droïde octuptarra",
        "acteur": "",
        "presentation": "L'octuptarra, surnommé tri-droïde, est une immense machine d'artillerie qui domine le champ de bataille de toute sa hauteur. Son corps sphérique, percé d'un œil capteur, est perché au sommet de trois très longues pattes fines et articulées, comme un trépied géant de métal gris. Il avance lentement au-dessus des troupes, en enjambant les obstacles, et ses trois canons laser tournent pour tirer dans toutes les directions. Sa silhouette démesurée, visible de loin, sert autant à terroriser l'ennemi qu'à le pilonner.",
        "titre": "Tri-droïde d'artillerie séparatiste"
    },
    {
        "affiliation": "Empire",
        "arme": "Blaster léger de défense, système d'autodestruction",
        "citation": "Bip... bip... bip...",
        "histoire": "Fabriqué par Arakyd Industries, le droïde sonde est déployé par milliers par l'Empire pour traquer la Rébellion dans toute la galaxie. L'un des plus célèbres découvre la base rebelle sur Hoth et transmet sa position à Dark Vador, déclenchant la bataille de Hoth malgré les efforts de Han Solo et Chewbacca pour le détruire. Équipé d'un système d'autodestruction, il préfère exploser plutôt que d'être capturé. D'autres sondes surveillent les frontières, les mines et les mondes suspects, faisant de l'Empire un régime qui voit presque tout. Des milliers de ces sondes sont lancées depuis des destroyers stellaires vers des systèmes entiers, formant un réseau de surveillance qui a fait trembler les cellules rebelles pendant des années.",
        "nom": "Droïde sonde impérial",
        "acteur": "",
        "presentation": "Le droïde sonde impérial, modèle Viper, est l'œil de l'Empire sur les mondes lointains. Il flotte au-dessus du sol grâce à un répulseur, son corps sombre et bulbeux hérissé de capteurs, d'antennes et de longs bras manipulateurs qui pendent sous lui comme des tentacules. Son œil central rouge, unique et fixe, balaie l'horizon en émettant des bips électroniques inquiétants. Conçu pour survivre seul dans les environnements extrêmes, du désert de glace à la jungle, il transmet en continu ses observations à la flotte impériale.",
        "titre": "Éclaireur de reconnaissance de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Aucune, seulement sa vitesse et ses couinements",
        "citation": "Biiip ! Biiip !",
        "histoire": "Produit par Rebaxan Columni, le MSE-6 équipe les destroyers stellaires, l'Étoile de la Mort et les bases impériales pour les tâches simples : guider le personnel, transporter des données, aider à la maintenance. Chewbacca en effraie un célèbre dans les couloirs de l'Étoile de la Mort, qui s'enfuit en hurlant électroniquement. Malgré sa simplicité, on le retrouve partout dans la galaxie, chez les rebelles comme chez les contrebandiers, parfois modifié pour espionner ou transporter des explosifs. C'est l'un des droïdes les plus communs et les moins respectés. Certains techniciens les personnalisent avec des peintures et des noms, preuve que même la machine la plus humble peut devenir une mascotte attachante pour les équipages des grands vaisseaux.",
        "nom": "Droïde souris",
        "acteur": "",
        "presentation": "Le droïde souris, ou MSE-6, est un petit droïde de maintenance pas plus grand qu'une boîte à chaussures, très répandu sur les vaisseaux et stations de l'Empire. Son corps rectangulaire noir, monté sur de petites roues, est couvert de panneaux et de voyants, avec un capteur à l'avant. Il file dans les couloirs en émettant des bips aigus et nerveux, guidant les soldats vers leurs postes ou transportant de petits messages et outils. Peureux, il fuit en couinant dès qu'on le menace.",
        "titre": "Petit droïde de maintenance impérial"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune, il fournit l'énergie aux autres",
        "citation": "Gonk. Gonk.",
        "histoire": "Fabriqué par Industrial Automaton, le GNK sert depuis des générations sur les fermes d'humidité de Tatooine, dans les hangars, les cantinas et les bases militaires de toutes les factions. Les Jawas en vendent régulièrement, comme celui acheté par Owen Lars avec R2-D2 et C-3PO. Son réacteur interne fournit une énergie fiable mais le rend lent et vulnérable, et certains modèles sont modifiés par des criminels ou des rebelles pour cacher des armes ou des explosifs. C'est un symbole humble mais essentiel de la vie quotidienne galactique. Sa lenteur légendaire en fait une cible facile pour les plaisanteries des mécaniciens, mais aucun hangar de la galaxie ne peut vraiment se passer de ses services énergétiques.",
        "nom": "Droïde Gonk",
        "acteur": "",
        "presentation": "Le droïde Gonk, ou GNK, est un générateur d'énergie ambulant reconnaissable à sa forme de grande boîte métallique posée sur deux pieds plats. Son corps rectangulaire gris ou brun, couvert de panneaux, de voyants et de prises, avance lentement en se dandinant d'un pied sur l'autre, dans un bruit de pas lourds. Il émet un son grave et caractéristique, « gonk », qui lui a donné son surnom. Malgré son allure comique, c'est un outil indispensable qui recharge les vaisseaux, les outils et les autres droïdes partout dans la galaxie.",
        "titre": "Générateur d'énergie ambulant"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Instruments chirurgicaux, jamais utilisés comme armes",
        "citation": "Vous allez vous rétablir, soyez-en certain.",
        "histoire": "Produit par Industrial Automaton, le 2-1B équipe les hôpitaux, les vaisseaux de guerre et les bases de toutes les factions, de la République à la Rébellion. Le plus célèbre soigne Luke Skywalker après l'attaque du wampa sur Hoth, puis lui greffe sa main artificielle après le duel de Bespin contre Dark Vador. Pendant la Guerre des Clones, ces droïdes sauvent d'innombrables soldats clones sur le front. Leur programmation médicale stricte les empêche de nuire, ce qui en fait des soignants universellement respectés dans toute la galaxie. Sa voix apaisante et ses gestes précis rassurent même les soldats les plus grièvement blessés, qui lui confient leur vie sans hésiter sur les champs de bataille les plus violents.",
        "nom": "Droïde médical 2-1B",
        "acteur": "Denny Delk",
        "presentation": "Le 2-1B est un droïde chirurgien conçu pour opérer les blessés avec une précision impossible pour des mains humaines. Son corps humanoïde gris, au torse transparent qui laisse voir ses mécanismes internes, se termine par une tête allongée aux capteurs multiples et des bras terminés par des instruments médicaux interchangeables : scalpels laser, pinces, injecteurs. Sa voix est calme, douce et rassurante, programmée pour apaiser les patients. Il travaille aux côtés des cuves de bacta dans les infirmeries des vaisseaux et des bases.",
        "titre": "Chirurgien droïde"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Outils de réparation intégrés, aucune arme",
        "citation": "",
        "histoire": "Fabriqué par Serv-O-Droid, le DUM équipe les stands de podracing de Tatooine et de Malastare, où il entretient les engins surpuissants des pilotes. Lors de la course de la Boonta Eve, les droïdes pit d'Anakin Skywalker et de Sebulba s'affairent autour des podracers avant le départ. On les retrouve aussi dans les hangars, les ateliers et les bases, où leur petite taille leur permet de se glisser dans les recoins des vaisseaux. Travailleurs infatigables et bon marché, ils sont souvent maltraités mais indispensables aux mécaniciens de toute la galaxie. Leur enthousiasme mécanique et leurs piaillements constants font partie de l'ambiance des stands de course, au même titre que le rugissement des moteurs et l'odeur du carburant.",
        "nom": "Droïde pit",
        "acteur": "",
        "presentation": "Le droïde pit, série DUM, est un petit mécanicien trapu conçu pour réparer les podracers et les véhicules en pleine course. Son corps compact et rondouillard, souvent peint aux couleurs de son écurie, repose sur deux courtes jambes et se termine par une tête plate aux grands yeux capteurs. Ses longs bras fins se terminent par des pinces et des outils intégrés. Il court partout en piaillant, grimpe sur les moteurs et peut démonter une pièce en quelques secondes, au milieu du bruit et de la poussière des circuits.",
        "titre": "Mécanicien de course DUM"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Outils intégrés, décharge électrique défensive, parfois sabre laser caché",
        "citation": "Bip-bip-bip !",
        "histoire": "Produit par Industrial Automaton, le R2 sert d'abord la République de Naboo, où R2-D2 sauve le vaisseau de la reine Amidala, puis devient le droïde d'Anakin Skywalker pendant la Guerre des Clones. Il passe ensuite à Luke Skywalker, transporte les plans de l'Étoile de la Mort, aide à sa destruction et accompagne la Rébellion puis la Résistance. Les astromécanos calculent les sauts en hyperespace, réparent les chasseurs en plein combat et piratent les systèmes ennemis. R2-D2, jamais effacé, détient des décennies de secrets de la saga. Les pilotes développent souvent un attachement profond pour leur astromécano, qu'ils considèrent comme un véritable coéquipier plutôt qu'un simple outil de navigation et de réparation embarqué.",
        "nom": "Droïde astromécano R2",
        "acteur": "Kenny Baker",
        "presentation": "L'astromécano de série R2 est le compagnon indispensable des pilotes de chasseurs et des mécaniciens de vaisseaux. Son corps cylindrique blanc et bleu, surmonté d'un dôme rotatif argenté percé d'un œil capteur, repose sur deux jambes latérales et une troisième rétractable. Il communique en bips et sifflements expressifs, que seuls les habitués comprennent vraiment. Ses nombreux compartiments cachent des outils : bras soudeur, scie circulaire, interface informatique, extincteur, voire un sabre laser éjectable. Petit, courageux et d'une loyauté absolue, il répare les vaisseaux même sous le feu ennemi.",
        "titre": "Navigateur et mécanicien de vaisseau"
    },
    {
        "affiliation": "Indépendants",
        "arme": "Aucune, seulement ses millions de langues et son étiquette",
        "citation": "Je suis C-3PO, relations humano-cyborg.",
        "histoire": "Fabriqués par Cybot Galactica, les droïdes de protocole servent les sénateurs, les diplomates, les marchands et les criminels comme Jabba le Hutt. C-3PO, construit par le jeune Anakin Skywalker, accompagne Padmé, puis Luke et Leia, traduisant pour les Ewoks et servant la Rébellion malgré sa peur constante. D'autres modèles, comme les RA-7 impériaux au visage d'insecte, espionnent pour l'Empire. Malgré leur fragilité et leur bavardage, ces droïdes sont essentiels dans une galaxie où des milliers d'espèces doivent se comprendre pour commercer et négocier. Leur programmation les rend incapables de mentir facilement ou de se battre, ce qui les expose souvent aux dangers des missions auxquelles leurs maîtres les entraînent malgré eux.",
        "nom": "Droïde de protocole",
        "acteur": "Anthony Daniels",
        "presentation": "Le droïde de protocole est un interprète et majordome mécanique, conçu pour faciliter les relations entre espèces et cultures. De forme humanoïde élancée, souvent doré comme C-3PO ou argenté selon les modèles, il se déplace avec une démarche raide et distinguée, les bras légèrement levés. Sa tête aux grands yeux ronds exprime une inquiétude permanente. Il maîtrise des millions de formes de communication, connaît les étiquettes de toutes les cours de la galaxie et parle avec un accent précieux, en s'excusant sans cesse et en annonçant les probabilités de catastrophe.",
        "titre": "Traducteur et diplomate mécanique"
    },
    {
        "affiliation": "Chasseurs de primes",
        "arme": "Blasters lourds, armes intégrées aux bras, précision de tireur d'élite",
        "citation": "Je suis programmé pour protéger.",
        "histoire": "Créée par Holowan Mechanicals, la série IG devient célèbre avec IG-88, chasseur de primes redouté qui traque Han Solo pour Dark Vador aux côtés de Boba Fett et Bossk. Pendant la Guerre des Clones, les magnagardes IG-100 dérivent de cette lignée. Après la chute de l'Empire, IG-11 est engagé pour tuer Grogu, puis reprogrammé par Kuiil en nourrice et protecteur, se sacrifiant pour sauver l'enfant sur Nevarro. Ces droïdes illustrent le danger des machines conçues uniquement pour tuer, mais aussi leur capacité à changer de destin. Leur réputation est telle que la simple mention d'un IG sur la piste d'une cible suffit à faire fuir les criminels les plus endurcis vers les systèmes les plus reculés.",
        "nom": "Droïde assassin IG",
        "acteur": "Taika Waititi",
        "presentation": "Le droïde assassin de la série IG est une machine à tuer humanoïde, grande, fine et entièrement métallique, au crâne allongé percé de capteurs rouges disposés en cercle. Ses longs bras articulés et ses doigts fins manient les armes avec une précision glaciale, et sa voix monotone annonce calmement ses intentions meurtrières. Conçu pour traquer et éliminer des cibles sans pitié ni hésitation, il est l'un des droïdes les plus craints de la galaxie. Certains modèles, comme IG-11, peuvent être reprogrammés en protecteurs dévoués.",
        "titre": "Tueur mécanique de la série IG"
    },
    {
        "affiliation": "Empire",
        "arme": "Force brute démesurée, blaster impérial",
        "citation": "Les probabilités de réussite sont faibles.",
        "histoire": "Fabriqué par Arakyd Industries pour l'Empire, le KX garde les installations sensibles, les prisons et les convois de prisonniers, où sa simple présence dissuade toute révolte. Le plus célèbre, K-2SO, est capturé et reprogrammé par Cassian Andor, devenant un membre loyal et franc de la Rébellion. Il joue un rôle décisif lors du vol des plans de l'Étoile de la Mort sur Scarif, où il se sacrifie en tenant la porte du coffre de données face aux stormtroopers. Les autres KX restent des symboles de l'oppression impériale jusqu'à la chute du régime. Les prisonniers impériaux le redoutent particulièrement, car il ne connaît ni fatigue, ni pitié, ni corruption, contrairement aux gardes humains qu'il remplace dans les installations les plus sensibles.",
        "nom": "Droïde de sécurité KX",
        "acteur": "Alan Tudyk",
        "presentation": "Le KX est un droïde de sécurité impérial immense et intimidant, qui dépasse largement les humains de sa stature. Son corps noir mat, aux longs membres fins mais puissants et au torse étroit, est surmonté d'une tête plate aux yeux blancs lumineux, sans bouche visible. Il se déplace avec une démarche lente et inexorable, et sa force lui permet de soulever un soldat d'une main ou de défoncer une porte blindée. Sa voix grave et sarcastique, quand il est reprogrammé, contraste avec sa fonction de garde impitoyable.",
        "titre": "Garde de sécurité impérial"
    },
    {
        "affiliation": "Séparatistes",
        "arme": "Lance-roquettes intégré au bras, blaster de poignet",
        "citation": "",
        "histoire": "Développé par Baktoid pour la Confédération, le B2-HA est déployé pendant la Guerre des Clones lorsque les Séparatistes doivent briser des défenses clones retranchées ou détruire des véhicules blindés. Ses roquettes perforent les blindages légers et sèment la panique dans les rangs républicains, tandis que son armure encaisse le feu de retour. On le croise notamment lors des sièges de mondes contestés comme Christophsis ou Ryloth. Rare et coûteux par rapport au B2 classique, il reste une arme de choc réservée aux assauts décisifs, avant d'être désactivé avec l'armée droïde. Les clones qui survivent à son pilonnage racontent le bruit caractéristique de ses roquettes, devenu pour eux le signal d'un assaut séparatiste particulièrement violent et déterminé.",
        "nom": "Droïde de combat B2-HA",
        "acteur": "Matthew Wood",
        "presentation": "Le B2-HA est la variante d'artillerie lourde du super droïde de combat B2, encore plus massif et redoutable que le modèle standard. Son torse énorme et bombé, son blindage gris bleuté renforcé et ses épaules démesurées abritent un lance-roquettes intégré au bras, à la place d'un des blasters. Sa petite tête enfoncée et ses yeux rouges lui donnent le même air de gorille mécanique, mais en version siège. Il avance lentement au cœur des lignes ennemies pour pilonner les fortifications à bout portant.",
        "titre": "Super droïde à artillerie lourde"
    },
    {
        "nom": "Soldat clone",
        "acteur": "Temuera Morrison",
        "titre": "Infanterie de la Grande Armée de la République",
        "affiliation": "République",
        "presentation": "Créé sur Kamino à partir du modèle génétique de Jango Fett, le soldat clone est un humain au visage identique à celui de ses frères, mais chaque unité personnalise son armure blanche de plaques de plastoïde par des marques colorées selon sa légion. Son casque intégral, d'abord à visière en T puis plus anguleux, filtre l'air, affiche les données tactiques et masque toute émotion. Sous l'armure, un corps entraîné dès l'enfance, vieilli deux fois plus vite que la normale, taillé pour l'endurance, la discipline et l'obéissance absolue aux ordres.",
        "histoire": "Formés pendant dix ans sur Kamino par des instructeurs mandaloriens, les clones forment l'épine dorsale de la Grande Armée pendant la Guerre des Clones. Déployés dès la bataille de Géonosis, ils combattent sur des centaines de mondes, de Christophsis à Umbara, souvent menés par des généraux Jedi dont ils deviennent les compagnons d'armes les plus fidèles. Leur puce inhibitrice, implantée en secret, les force à exécuter l'Ordre 66 contre ces mêmes Jedi. Remplacés ensuite par des recrues impériales, les survivants vieillissent prématurément, témoins oubliés d'une guerre orchestrée. Leur fraternité, forgée au feu, reste le cœur battant de la Grande Armée, et leurs noms choisis eux-mêmes prouvent qu'ils étaient bien plus que des numéros.",
        "arme": "Fusil blaster DC-15, pistolets DC-17, armure de plastoïde blanche marquée aux couleurs de sa légion",
        "citation": "« Pour la République ! »"
    },
    {
        "nom": "Stormtrooper",
        "acteur": "",
        "titre": "Soldat de choc du Corps impérial",
        "affiliation": "Empire",
        "presentation": "Recruté parmi les citoyens de l'Empire galactique, le stormtrooper porte l'armure blanche la plus reconnaissable de la galaxie : plaques de plastoïde lisses, casque à lentilles noires et grille vocale qui déforme la voix en un timbre métallique anonyme. Le noir des joints et de la combinaison contraste avec le blanc éclatant, pensé pour inspirer la peur et effacer toute individualité. Grand, entraîné et interchangeable, il incarne la présence de l'Empire sur chaque monde occupé, du poste de contrôle de Mos Eisley aux couloirs de l'Étoile de la Mort.",
        "histoire": "Formés dans des académies impériales comme celle de Carida, les stormtroopers remplacent les clones après la proclamation de l'Empire. Ils servent de force d'occupation, de police militaire et d'infanterie de choc sur tous les fronts : abordage de la Tantive IV, bataille de Hoth, garnison d'Endor. Leur précision légendaire s'effondre souvent face aux héros de la Rébellion, mais leur nombre écrase toute résistance locale. Après la chute de l'Empire, beaucoup rejoignent les vestiges impériaux ou le Premier Ordre, perpétuant le symbole. Sur chaque monde, leur patrouille rappelle aux citoyens que l'Empereur regarde, et que la moindre révolte sera écrasée sans discussion ni pitié.",
        "arme": "Fusil blaster E-11, grenade thermique, armure blanche de plastoïde",
        "citation": "« Ces droïdes ne sont pas ceux que nous cherchons. »"
    },
    {
        "nom": "Scout trooper",
        "acteur": "",
        "titre": "Éclaireur impérial sur speeder",
        "affiliation": "Empire",
        "presentation": "Plus léger et plus mobile que le stormtrooper classique, le scout trooper porte une armure blanche allégée laissant de larges zones de combinaison noire aux articulations, et un casque à visière relevée au museau allongé, conçu pour le pilotage. Sa silhouette fine et son équipement réduit lui permettent de se déplacer vite en terrain difficile. Il est presque toujours associé à son speeder 74-Z, moto volante rapide et maniable, dont le rugissement annonce les patrouilles impériales dans les forêts d'Endor comme dans les rues des villes occupées.",
        "histoire": "Sélectionnés pour leurs réflexes et leur sens de l'orientation, les scout troopers sont formés à la reconnaissance, à la surveillance et aux frappes éclairs loin des lignes principales. Sur Endor, leurs patrouilles protègent le générateur de bouclier de la seconde Étoile de la Mort et affrontent les Ewoks et les commandos rebelles en poursuites vertigineuses entre les arbres. On les retrouve aussi sur Lothal, Nevarro et de nombreux mondes de la Bordure Extérieure, où leur vitesse compense leur armure plus fragile et leur armement léger. Leur rapidité en fait aussi des messagers et des éclaireurs avancés, premiers au contact et souvent premiers à tomber sous le feu ennemi.",
        "arme": "Pistolet blaster EC-17, speeder 74-Z, armure légère blanche et noire",
        "citation": "« Patrouille en approche, restez en formation. »"
    },
    {
        "nom": "Death trooper",
        "acteur": "",
        "titre": "Commando d'élite de la sécurité impériale",
        "affiliation": "Empire",
        "presentation": "Silhouette menaçante entièrement vêtue de noir, le death trooper est plus grand et plus massif qu'un stormtrooper ordinaire. Son armure noire mate, aux plaques renforcées et au casque à lentilles vertes, intègre des systèmes de visée avancés et un brouilleur vocal qui transforme sa parole en sons gutturaux incompréhensibles pour l'ennemi. Chaque détail, des épaulières aux chargeurs sur le torse, signale une unité d'élite rattachée au renseignement militaire impérial, déployée uniquement pour les missions les plus sensibles et les officiers les plus importants de l'Empire.",
        "histoire": "Recrutés parmi les meilleurs soldats et soumis à un entraînement extrême, voire à des améliorations, les death troopers servent de gardes du corps aux dignitaires comme le directeur Krennic et de forces spéciales pour les opérations clandestines. À Scarif, ils traquent les rebelles de Rogue One avec une efficacité terrifiante, puis on les voit aux côtés de Moff Gideon et du Grand Amiral Thrawn. Leur simple apparition signifie que l'Empire ne plaisante plus : la mission est prioritaire, et les témoins sont rarement épargnés. Peu nombreux et rarement vus, ils sont déployés comme un message : l'Empire a décidé que cette mission ne pouvait tout simplement pas échouer.",
        "arme": "Fusil blaster E-11D, pistolet SE-14r, grenades, armure noire renforcée",
        "citation": "(voix brouillée et incompréhensible)"
    },
    {
        "nom": "Purge trooper",
        "acteur": "",
        "titre": "Chasseur de Jedi de l'Inquisitorius",
        "affiliation": "Empire",
        "presentation": "Vêtu d'une armure noire et rouge sombre inspirée de celle des clones, le purge trooper porte un casque à visière étroite et des plaques marquées du symbole de l'Inquisitorius. Son équipement est pensé pour un seul type d'adversaire : les Jedi survivants. Électro-bâton capable de parer un sabre laser, blaster lourd, lance-flammes ou fusil à concussion selon la spécialité, tout est conçu pour neutraliser un utilisateur de la Force. Sa silhouette sombre, déployée en escouades, annonce la traque impitoyable menée par Dark Vador contre les derniers gardiens de la paix.",
        "histoire": "Créés après l'Ordre 66, les purge troopers sont d'abord des clones d'élite sélectionnés pour leur loyauté, puis des recrues formées spécialement à la chasse aux Jedi. Ils accompagnent les Inquisiteurs sur des mondes comme Bracca, Kashyyyk ou Nur, où se dresse la forteresse de l'Inquisitorius. Cal Kestis, Kanan Jarrus et bien d'autres survivants les affrontent au péril de leur vie. Leur existence même prouve la paranoïa de l'Empire : même après la chute de l'Ordre Jedi, la peur du retour des Jedi justifie une unité entière dédiée à leur extermination. Leur entraînement inclut l'étude des formes de combat Jedi, afin d'anticiper chaque parade et de transformer la défense du Jedi en piège mortel.",
        "arme": "Électro-bâton anti-sabre, blaster lourd ou lance-flammes, armure noire et rouge",
        "citation": "« Le Jedi ne s'échappera pas. »"
    },
    {
        "nom": "Snowtrooper",
        "acteur": "",
        "titre": "Soldat impérial des mondes glacés",
        "affiliation": "Empire",
        "presentation": "Adapté aux environnements polaires, le snowtrooper porte une armure blanche recouverte d'une jupe de tissu isolant et d'un casque à voile facial qui protège du vent glacial et des projections de neige. Son plastron rigide abrite les systèmes de chauffage et de communication, tandis que ses bottes crantées assurent l'adhérence sur la glace. La silhouette massive et fantomatique, presque entièrement blanche, se fond dans les tempêtes de neige de Hoth. Chaque élément de l'équipement vise la survie prolongée là où un stormtrooper ordinaire gèlerait en quelques heures.",
        "histoire": "Formés dans des bases arctiques et équipés pour les températures extrêmes, les snowtroopers mènent l'assaut terrestre le plus célèbre de l'Empire : la bataille de Hoth. Débarqués des TB-TT, ils investissent la base Echo après la chute du générateur de bouclier, traquant les rebelles dans les couloirs de glace. On les retrouve aussi sur d'autres mondes gelés et dans les rangs du Premier Ordre. Leur spécialisation illustre la doctrine impériale : pour chaque environnement, une variante de soldat, toujours blanche, toujours anonyme, toujours en nombre écrasant. Leur équipement comprend aussi des raquettes, des balises de survie et des rations concentrées, car les tempêtes peuvent isoler une unité pendant des jours entiers.",
        "arme": "Fusil blaster E-11, blaster lourd DLT-20A, armure blanche isolée à voile facial",
        "citation": "« La base rebelle est à nous. »"
    },
    {
        "nom": "Pilote TIE",
        "acteur": "",
        "titre": "As de la marine impériale",
        "affiliation": "Empire",
        "presentation": "En combinaison de vol noire hermétique, le pilote TIE porte un casque sphérique à lentilles fumées et tuyaux d'oxygène reliés au plastron de survie, car son chasseur n'a ni atmosphère ni bouclier. Les marques impériales sur le casque et les bandes de grade sur la poitrine sont ses seuls ornements. Silhouette sombre et fonctionnelle, il est formé pour piloter le chasseur TIE/ln, engin rapide et maniable mais fragile, conçu pour être produit en masse et sacrifié sans hésitation par la doctrine impériale du nombre.",
        "histoire": "Diplômés des académies de vol impériales après une sélection impitoyable, les pilotes TIE forment des escadrilles embarquées sur les destroyers stellaires et les stations de combat. Ils défendent l'Étoile de la Mort contre les X-wing rebelles, patrouillent les routes hyperspatiales et escortent les convois. Leur espérance de vie au combat est faible : sans boucliers ni siège éjectable, chaque erreur est fatale. Pourtant, les as comme le baron Soontir Fel ou Iden Versio prouvent que les meilleurs survivent et deviennent des légendes de la marine impériale. Malgré le mépris des officiers pour leur vie, leur fierté d'escadrille est immense, et leurs victoires sont peintes sur la coque de leurs chasseurs.",
        "arme": "Chasseur TIE/ln à panneaux solaires hexagonaux, pistolet blaster, combinaison pressurisée noire",
        "citation": "« Escadrille, en formation d'attaque. »"
    },
    {
        "nom": "Officier impérial",
        "acteur": "",
        "titre": "Commandement de l'Empire galactique",
        "affiliation": "Empire",
        "presentation": "En uniforme gris-vert impeccable, casquette assortie et bottes noires cirées, l'officier impérial se reconnaît à sa plaque de grade colorée sur la poitrine et à ses cylindres de code glissés dans les poches. Sa silhouette rigide, sans armure, incarne l'autorité administrative et militaire de l'Empire : il commande depuis les passerelles des destroyers ou les bureaux des gouvernorats. L'air hautain, la diction précise et le mépris affiché pour les rebelles et les non-humains font partie du personnage autant que l'uniforme lui-même.",
        "histoire": "Formés dans les académies de Carida, Prefsbelt ou Raithal, les officiers impériaux gravissent les échelons par compétence, ambition ou relations, sous la menace constante de la colère de Dark Vador, qui étrangle les incompétents à distance. Ils commandent flottes, garnisons et projets secrets, de l'Étoile de la Mort aux chantiers de Kuat. Après Endor, beaucoup refusent la défaite et fondent les vestiges impériaux puis le Premier Ordre, tandis que d'autres rejoignent la Nouvelle République. Leur loyauté va moins à un idéal qu'à l'ordre et au pouvoir. Leur formation insiste sur la discipline, l'apparat et la terreur comme instruments de gouvernement, hérités directement de la doctrine Tarkin du règne par la peur.",
        "arme": "Pistolet blaster d'officier, plaque de grade, cylindres de code, uniforme gris-vert",
        "citation": "« Vous pouvez informer l'Empereur que nous avons le contrôle total. »"
    },
    {
        "nom": "Soldat rebelle",
        "acteur": "",
        "titre": "Combattant de l'Alliance pour la restauration de la République",
        "affiliation": "Rébellion",
        "presentation": "Volontaire venu de tous les horizons, le soldat rebelle porte un uniforme improvisé : veste matelassée, casque à visière relevée, sac à dos et équipement récupéré, aux couleurs terreuses qui varient selon les cellules. Contrairement aux stormtroopers anonymes, chaque rebelle garde son visage, son espèce et son histoire, qu'il soit humain, Mon Calamari, Sullustéen ou Bothan. Son apparence modeste, presque civile, souligne le contraste entre une alliance de fortune et la machine de guerre impériale qu'elle affronte avec courage et ingéniosité.",
        "histoire": "Recrutés dans les mondes opprimés, formés dans des bases cachées comme Yavin 4, Hoth ou Atollon, les soldats rebelles mènent une guérilla contre un empire mille fois supérieur en nombre. Ils tiennent les tranchées de Hoth face aux TB-TT, forment le commando de Han Solo sur Endor et paient le prix fort à Scarif pour transmettre les plans de l'Étoile de la Mort. Leur force n'est pas le matériel mais la conviction : restaurer la République et la liberté, quel qu'en soit le coût personnel. Beaucoup ont tout perdu sous l'Empire, famille, foyer ou liberté, ce qui rend leur détermination impossible à acheter ou à intimider durablement.",
        "arme": "Fusil blaster A280, pistolet DH-17, casque et veste de combat improvisés",
        "citation": "« Pour l'Alliance ! »"
    },
    {
        "nom": "Pilote X-wing",
        "acteur": "",
        "titre": "As de l'Alliance rebelle",
        "affiliation": "Rébellion",
        "presentation": "En combinaison de vol orange vif, gilet de survie blanc et casque décoré de motifs personnels, le pilote de X-wing est l'image même de la Rébellion. Son droïde astromécano, logé derrière le cockpit, gère la navigation et les réparations en plein combat. Le chasseur T-65 X-wing, avec ses quatre ailes en X et ses canons laser, est robuste, doté de boucliers et d'hyperpropulsion, pensé pour frapper et disparaître. Chaque pilote personnalise son casque, affirmant son identité là où l'Empire impose l'anonymat à ses propres pilotes.",
        "histoire": "Formés au sein des escadrilles Rouge, Or ou Spectre, les pilotes de X-wing accomplissent les exploits les plus célèbres de la guerre civile galactique : la destruction de l'Étoile de la Mort par Luke Skywalker, la défense de Hoth, la bataille d'Endor où Wedge Antilles et Lando Calrissian détruisent la seconde station. Après la victoire, ils deviennent le fer de lance de la Nouvelle République, patrouillant la galaxie contre les vestiges impériaux. Poe Dameron, des décennies plus tard, hérite de leur esprit au sein de la Résistance. Leur entraînement combine simulateurs, vols réels et confiance absolue envers leur astromécano, compagnon indispensable dont dépend souvent leur survie en plein combat spatial.",
        "arme": "Chasseur T-65 X-wing à quatre canons laser et torpilles à protons, combinaison orange",
        "citation": "« Rouge Cinq, en position. »"
    },
    {
        "nom": "Ranger de la Nouvelle République",
        "acteur": "",
        "titre": "Gardien des routes de la Bordure Extérieure",
        "affiliation": "Nouvelle République",
        "presentation": "Le ranger de la Nouvelle République porte un uniforme bleu et blanc aux couleurs du nouveau régime, souvent sous une veste de pilote, avec l'insigne de la République sur l'épaule. Héritier des pilotes rebelles, il opère loin du Noyau, dans des avant-postes isolés de la Bordure Extérieure, avec un X-wing comme seul renfort. Son apparence mêle rigueur militaire et débrouillardise de frontière : équipement entretenu mais usé, visage marqué par les patrouilles solitaires. Des pilotes comme Carson Teva incarnent cette présence lointaine et sous-financée du gouvernement galactique.",
        "histoire": "Créés après la bataille de Jakku pour sécuriser les routes commerciales et traquer les vestiges impériaux, les rangers patrouillent des secteurs immenses avec des moyens dérisoires. Ils interceptent pirates, contrebandiers et seigneurs de guerre, secourent les convois et signalent les menaces que Coruscant préfère ignorer, comme le retour de Moff Gideon. Leur isolement nourrit frustration et autonomie : loin de la bureaucratie, ils décident seuls, parfois contre les ordres, quand la justice l'exige. Ils sont le visage concret de la Nouvelle République pour les mondes oubliés. Malgré le manque de moyens, leur présence suffit souvent à rassurer les colonies et à dissuader les pirates qui rôdent sur les routes isolées.",
        "arme": "X-wing de patrouille, pistolet blaster, uniforme bleu et blanc de la Nouvelle République",
        "citation": "« Ici la Nouvelle République, identifiez-vous. »"
    },
    {
        "nom": "Stormtrooper du Premier Ordre",
        "acteur": "",
        "titre": "Soldat endoctriné du Premier Ordre",
        "affiliation": "Premier Ordre",
        "presentation": "Version modernisée du stormtrooper impérial, celui du Premier Ordre porte une armure blanche plus lisse et arrondie, au casque à visière noire en forme de fente et à la grille vocale redessinée. L'armure, plus résistante aux blasters, intègre de meilleurs systèmes de visée et de communication. Formé dès l'enfance, arraché à sa famille et désigné par un matricule comme FN-2187, ce soldat est conditionné à l'obéissance absolue. Sa silhouette propre et intimidante incarne la renaissance de l'Empire sous une forme plus fanatique encore.",
        "histoire": "Élevés dans des centres d'entraînement dès le plus jeune âge, les stormtroopers du Premier Ordre subissent un endoctrinement total avant leur baptême du feu, comme le massacre du village de Tuanul sur Jakku qui provoque la désertion de Finn. Ils occupent les mondes conquis, gardent la base Starkiller et affrontent la Résistance sur Takodana, Crait et Exegol. Leur conditionnement n'est pourtant pas infaillible : certains, comme la compagnie de Jannah, refusent de tirer sur des civils et se rebellent, prouvant que l'humanité survit même au lavage de cerveau. Leur éducation efface tout souvenir d'avant, ne laissant que le numéro, l'unité et la certitude que le Premier Ordre est leur seule famille.",
        "arme": "Fusil blaster F-11D, matraque anti-émeute, armure blanche modernisée",
        "citation": "« FN-2187, rapportez-vous au reconditionnement. »"
    },
    {
        "nom": "Chevalier de Ren",
        "acteur": "",
        "titre": "Guerrier du côté obscur au service de Kylo Ren",
        "affiliation": "Premier Ordre",
        "presentation": "En armure noire composite, casque masqué aux formes agressives et cape sombre, le chevalier de Ren ressemble à un pillard médiéval projeté dans la galaxie. Chacun porte une arme archaïque personnalisée : vibro-hache, faux, masse ou canon, souvent renforcées par la Force. Leurs silhouettes massives et silencieuses, toujours en groupe, entourent Kylo Ren comme une garde prétorienne de cauchemar. Sensibles à la Force sans être de vrais Sith, ils vénèrent le côté obscur comme une religion de destruction et de liberté sauvage.",
        "histoire": "Héritiers d'un ordre de maraudeurs utilisateurs du côté obscur, les chevaliers de Ren accueillent Ben Solo après sa chute et deviennent sa garde personnelle au sein du Premier Ordre. Ils massacrent les élèves de Luke Skywalker, traquent les artefacts obscurs et servent Snoke puis Kylo Ren sans jamais parler. Sur Exegol, lorsque Ben Solo revient vers la lumière, ils se retournent contre lui et il les affronte seul, armé du sabre de Leia. Leur fin scelle celle d'un ordre né de la violence et mort par elle. Leur loyauté va à Ren et au côté obscur plutôt qu'à l'ordre militaire, ce qui les rend imprévisibles même pour leurs propres alliés impériaux.",
        "arme": "Armes archaïques renforcées par la Force : vibro-hache, faux, masse, canon lourd",
        "citation": "(silence menaçant)"
    },
    {
        "nom": "Guerrier mandalorien",
        "acteur": "",
        "titre": "Combattant en beskar des clans de Mandalore",
        "affiliation": "Mandaloriens",
        "presentation": "En armure de beskar, métal quasi indestructible capable de résister aux sabres laser, le guerrier mandalorien se reconnaît à son casque à visière en T, héritage millénaire de son peuple. Chaque armure, peinte aux couleurs du clan et ornée de symboles, raconte l'histoire de son porteur : jetpack, lance-flammes au poignet, missiles, grappin et lames rétractables complètent un arsenal intégré. La silhouette est celle d'un chevalier de l'espace, fier et autonome, pour qui l'armure n'est pas un équipement mais une identité et une religion.",
        "histoire": "Formés dès l'enfance au combat, les Mandaloriens servent comme mercenaires, chasseurs de primes et soldats d'élite à travers les âges, de la guerre contre les Jedi aux rangs séparatistes de la Death Watch. Leur planète Mandalore, ravagée par les guerres civiles puis vitrifiée par l'Empire lors de la Grande Purge, ne laisse que des clans dispersés et des Enfants de la Watch qui ne retirent jamais leur casque. Din Djarin et Bo-Katan Kryze incarnent leur renaissance et la reconquête de leur monde natal. Le code mandalorien, le Resol'nare, exige armure, langue, défense du clan et éducation des enfants, piliers d'une culture qui survit à toutes les défaites.",
        "arme": "Armure de beskar, jetpack, lance-flammes, missiles Whistling Birds, fusil Amban",
        "citation": "« Tel est le chemin. »"
    },
    {
        "nom": "Garde gamorréenne",
        "acteur": "",
        "titre": "Brute au service des Hutts",
        "affiliation": "Cartels",
        "presentation": "Alien porcin massif à la peau verte, au museau grognant et aux défenses recourbées, le garde gamorréen porte une armure de cuir et de plaques métalliques grossières, souvent ornée de fourrure. Sa silhouette trapue et musculeuse, hache vibro à la main, en fait le videur idéal des palais hutts. Peu intelligent mais d'une loyauté simple et d'une force brute considérable, il grogne plus qu'il ne parle, et son odeur comme son appétit sont légendaires dans les cours criminelles de Tatooine et de Nal Hutta.",
        "histoire": "Originaires de Gamorr, les Gamorréens vendent leurs services comme gardes du corps et soldats aux seigneurs du crime de toute la galaxie, au premier rang desquels Jabba le Hutt. Postés aux entrées de son palais, ils filtrent les visiteurs, nourrissent le rancor et servent parfois de repas à ce dernier quand ils déplaisent. À la mort de Jabba, beaucoup passent au service de Bib Fortuna ou d'autres cartels. Leur fidélité se monnaie en nourriture, en armes et en territoires, jamais en idéaux. Leur force est telle qu'un seul garde peut bloquer un couloir entier, raison pour laquelle les Hutts les placent toujours aux points de passage obligés.",
        "arme": "Hache vibro, lance, armure de cuir et plaques métalliques",
        "citation": "(grognements menaçants)"
    },
    {
        "nom": "Chasseur de primes",
        "acteur": "",
        "titre": "Mercenaire traquant les fugitifs pour la Guilde",
        "affiliation": "Chasseurs de primes",
        "presentation": "Aucun uniforme ne définit le chasseur de primes : armure mandalorienne pour Boba Fett, combinaison de vol pour Bossk, corps droïde pour IG-88, chaque silhouette est unique et fonctionnelle. Équipement de traque, armes variées, vaisseau personnel et réputation constituent son identité. Souvent masqué, casqué ou simplement au visage durci par les années de traque, il vit entre les mondes, sans allégeance, guidé par les primes affichées sur les camtonos de la Guilde. Sa présence dans une cantina suffit à faire baisser les voix.",
        "histoire": "Encadrés par la Guilde des chasseurs de primes et son code, ces mercenaires traquent fugitifs, débiteurs et cibles politiques pour l'Empire, les Hutts ou la Nouvelle République. Vador les convoque pour retrouver le Faucon Millenium, Jabba les paie pour capturer Han Solo, et Din Djarin devient l'un des plus réputés avant de protéger Grogu contre ses propres employeurs. Leur métier exige patience, pistage et sang-froid, mais aussi de savoir quand refuser un contrat : la réputation vaut plus qu'une prime, et la Guilde punit les traîtres. Le code de la Guilde interdit de voler la prime d'un confrère et de tuer sans nécessité, règles que les plus redoutés respectent scrupuleusement.",
        "arme": "Arsenal personnel varié, vaisseau de traque, traqueurs et carbonite",
        "citation": "« Il n'est pas bon pour moi mort. »"
    },
    {
        "nom": "Inquisiteur",
        "acteur": "",
        "titre": "Chasseur de Jedi de l'Empire",
        "affiliation": "Empire",
        "presentation": "En armure noire aux lignes impériales et cape sombre, l'Inquisiteur porte souvent un casque ou un masque qui renforce son allure spectrale. Son arme signature est le sabre laser à double lame rotative, dont l'anneau central fait tournoyer les lames rouges comme une scie, intimidant autant qu'efficace. Ancien Jedi tombé ou enfant de la Force enlevé, il affiche les yeux jaunes du côté obscur et une cruauté méthodique. Sa silhouette, déployée par l'Inquisitorius, est le cauchemar des survivants de l'Ordre 66 cachés dans la galaxie.",
        "histoire": "Recrutés et brisés par Dark Vador, les Inquisiteurs traquent les Jedi survivants et les enfants sensibles à la Force pour les éliminer ou les convertir. Le Grand Inquisiteur poursuit Kanan Jarrus et Ezra Bridger, la Troisième Sœur Reva traque Obi-Wan Kenobi, et tous servent la paranoïa de l'Empereur. Leur échec répété face aux héros de la Rébellion, et la rédemption de certains comme Reva, montrent les limites de la peur comme outil. L'Inquisitorius décline à mesure que les Jedi disparaissent, victime de son propre succès. Leur sabre rotatif peut aussi servir d'hélicoptère improvisé pour fuir, technique spectaculaire qui illustre leur ingéniosité autant que leur désespoir face aux Jedi expérimentés.",
        "arme": "Sabre laser rotatif à double lame rouge, armure noire, la Force obscure",
        "citation": "« Il y a des choses bien pires que la mort. »"
    },
    {
        "nom": "Garde du Temple Jedi",
        "acteur": "",
        "titre": "Sentinelle silencieuse du Temple de Coruscant",
        "affiliation": "Jedi",
        "presentation": "En bure claire et masque blanc et or aux traits impassibles, le garde du Temple Jedi est une silhouette solennelle et anonyme, choisie parmi les chevaliers pour son détachement total. Il porte un sabre-pique à double lame jaune, arme de cérémonie et de combat, et se tient immobile des heures durant aux portes du Temple de Coruscant. Le masque efface l'identité pour incarner l'Ordre lui-même : ni peur, ni orgueil, seulement la vigilance. Cette apparence rituelle, presque statuaire, impressionne visiteurs et padawans depuis des millénaires.",
        "histoire": "Sélectionnés pour leur discipline et leur anonymat, les gardes du Temple protègent le sanctuaire Jedi, escortent les prisonniers importants comme Barriss Offee et veillent sur les cérémonies. Lors de l'attaque du Temple pendant l'Ordre 66, ils tombent face à Anakin Skywalker et la 501e légion, fidèles jusqu'au bout. Le Grand Inquisiteur, ancien garde, illustre la chute possible même des plus dévoués. Après la destruction de l'Ordre, leur souvenir survit comme symbole de la dignité perdue des Jedi et de leur aveuglement final. Leur anonymat est total : même leurs frères Jedi ignorent souvent qui se cache derrière le masque, afin qu'aucune émotion ne trouble la vigilance.",
        "arme": "Sabre-pique à double lame jaune, masque blanc et or, bure de cérémonie",
        "citation": "(silence de garde)"
    },
    {
        "nom": "Padawan Jedi",
        "acteur": "",
        "titre": "Apprenti de l'Ordre Jedi",
        "affiliation": "Jedi",
        "presentation": "Jeune apprenti reconnaissable à sa bure simple, sa tresse de padawan pendant derrière l'oreille et son sabre laser fraîchement construit, le padawan suit son maître partout dans la galaxie. Son visage juvénile contraste avec les responsabilités qu'on lui confie : missions diplomatiques, batailles, négociations. Ahsoka Tano, Anakin Skywalker ou Ezra Bridger montrent des styles variés, mais tous portent les marques de l'apprentissage : impatience, courage, questions incessantes. La tresse coupée lors de l'adoubement symbolise le passage au rang de chevalier Jedi.",
        "histoire": "Repérés enfants par les Jedi, les padawans sont formés au Temple puis confiés à un maître qui les guide pendant des années, jusqu'aux épreuves de chevalerie. Pendant la Guerre des Clones, ils deviennent commandants aux côtés des clones, mûrissant trop vite dans la violence. L'Ordre 66 en massacre la plupart, mais des survivants comme Cal Kestis ou Kanan Jarrus perpétuent l'enseignement en secret. Luke Skywalker, padawan tardif d'Obi-Wan et Yoda, puis Rey, héritent de cette tradition d'apprentissage et de transmission. La relation maître-padawan est le cœur de l'Ordre, transmission vivante de sagesse, de technique et de valeurs qui traverse les générations depuis des millénaires.",
        "arme": "Sabre laser personnel, bure d'apprenti, tresse de padawan",
        "citation": "« Oui, maître. »"
    },
    {
        "nom": "Apprenti Sith",
        "acteur": "",
        "titre": "Disciple du côté obscur",
        "affiliation": "Sith",
        "presentation": "En bure noire, capuche rabattue et sabre à lame rouge, l'apprenti Sith affiche souvent les stigmates du côté obscur : yeux jaunes, tatouages rituels comme Dark Maul, ou pâleur maladive. Sa silhouette est celle d'un prédateur en formation, entraîné à haïr, à convoiter et à attendre son heure. Chaque apprenti sait que la Règle des Deux ne tolère qu'un maître et un disciple, et que sa survie exige de surpasser un jour celui qui l'a formé. L'ambition brûle dans chaque geste, contenue par la peur du maître.",
        "histoire": "Choisis pour leur puissance et leur colère, les apprentis Sith subissent un entraînement brutal destiné à briser toute compassion : Maul est élevé comme une arme, Dooku converti par ambition, Anakin séduit par la peur de perdre Padmé. Ils exécutent les basses œuvres de leur maître, assassinats, guerres et manipulations, tout en complotant leur ascension. La plupart meurent avant de régner, remplacés sans pitié, comme l'exige la philosophie sith : seuls les plus forts survivent, et la trahison est à la fois le crime et la voie du pouvoir. Cette logique de succession violente assure, selon Dark Bane, que chaque génération de Sith est plus forte et plus rusée que la précédente, jusqu'à la victoire finale.",
        "arme": "Sabre laser à lame rouge, éclairs de Force, bure noire à capuche",
        "citation": "« Enfin, nous nous révélerons aux Jedi. »"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, l'arme signature des Inquisiteurs.",
        "citation": "Je sais qui tu es, Obi-Wan.",
        "histoire": "Enfant padawan au Temple de Coruscant, Reva survit à l'Ordre 66 en se cachant parmi les corps de ses camarades, puis voit Anakin Skywalker massacrer les siens. Recueillie par l'Empire, elle devient la Troisième Sœur, mais son vrai but reste secret : approcher Dark Vador pour le tuer et venger les Jedi. Dix ans après la chute de la République, elle traque Obi-Wan Kenobi sur Daiyu et Mapuzo, capture la jeune Leia Organa et manque de peu de réussir. Transpercée par Vador sur Jabiim, elle survit, renonce à sa vengeance et épargne Luke sur Tatooine, choisissant enfin de ne pas devenir ce qu'elle haïssait.",
        "nom": "Reva Sevander",
        "acteur": "Moses Ingram",
        "presentation": "Reva Sevander est une jeune femme humaine à la peau brune, aux cheveux noirs tressés serrés et au regard brûlant de colère contenue. Ancienne padawan du Temple Jedi, elle porte l'armure noire des Inquisiteurs, aux plaques anguleuses marquées du symbole impérial, avec une cape sombre et des gants renforcés. Son visage fin et déterminé ne cache jamais son impatience : Reva avance toujours trop vite, parle trop fort et défie ses supérieurs. Tout en elle trahit une survivante qui a transformé sa peur d'enfant en rage permanente contre l'Empire.",
        "titre": "Troisième Sœur de l'Inquisitorius"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, utilisé aussi pour voler en hélice.",
        "citation": "Tu ne peux pas m'échapper, Jedi.",
        "histoire": "Ancien Jedi passé du côté de l'Empire, le Huitième Frère traque les survivants de l'Ordre 66 et les enfants sensibles à la Force. Sur Malachor, il affronte Kanan Jarrus, Ezra Bridger et Ahsoka Tano dans les ruines du temple Sith, aux côtés du Cinquième Frère et de la Septième Sœur. Le duel tourne mal : Kanan le blesse et endommage son sabre rotatif. En tentant de s'enfuir en faisant tournoyer sa lame comme une hélice, le mécanisme brisé lâche, et il chute dans le vide, victime de sa propre arme. Son agilité légendaire ne lui aura servi à rien face à un Jedi aveugle guidé par la Force.",
        "nom": "Huitième Frère",
        "acteur": "Sung Kang",
        "presentation": "Le Huitième Frère est un Terrelian Jango Jumper, humanoïde musclé à la peau gris-vert et aux traits reptiliens, capable de bonds prodigieux grâce à ses jambes puissantes. Il porte l'armure noire et rouge des Inquisiteurs, un casque intégral aux yeux lumineux et un masque respiratoire qui déforme sa voix. Agile comme un prédateur, il escalade, saute et fond sur ses proies sans un bruit. Son allure d'assassin acrobate contraste avec la lourdeur des autres Inquisiteurs : lui chasse en mouvement, toujours en hauteur, toujours prêt à bondir.",
        "titre": "Inquisiteur de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, manié avec une force brute écrasante.",
        "citation": "Je peux sentir ta peur, petit Jedi.",
        "histoire": "Ancienne Jedi devenue Inquisitrice, la Neuvième Sœur traque les fugitifs de la Force pour le compte de l'Empire. Sur Kashyyyk puis sur Bogano et Zeffo, elle affronte le jeune Cal Kestis, qu'elle sous-estime avant d'être vaincue et de perdre un œil dans leur duel. Humiliée, elle prépare sa revanche pendant des années. Sur Coruscant, elle piège de nouveau Cal et menace ses alliés, mais le Jedi, devenu plus fort, la terrasse définitivement. Sa chute montre que même la force brute et la lecture des esprits ne suffisent pas face à un Jedi qui a surmonté sa peur. Elle reste l'une des Inquisitrices les plus redoutées, et des plus haïes, de toute la galaxie impériale.",
        "nom": "Neuvième Sœur",
        "acteur": "Misty Lee",
        "presentation": "La Neuvième Sœur est une Dowutin massive, géante à la peau grise, au visage large barré d'une cicatrice et à un œil manquant remplacé par une prothèse. Haute de plus de deux mètres, elle écrase ses adversaires par sa seule présence, sanglée dans une armure noire d'Inquisitrice aux plaques épaisses. Sa voix grave et moqueuse contraste avec sa brutalité : elle lit les émotions et les pensées superficielles de ses proies, ce qui la rend redoutable en interrogatoire. Chaque pas fait trembler le sol, chaque sourire promet de la douleur.",
        "titre": "Inquisitrice de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, guidé par sa perception de la Force.",
        "citation": "La Force me montre tout ce que tu caches.",
        "histoire": "Maître Jedi pendant la Guerre des Clones, Prosset Dibs conteste les décisions du Conseil et finit emprisonné après un affrontement avec Mace Windu. Brisé par l'Ordre 66 et la chute des Jedi, il rejoint l'Empire et devient le Dixième Frère. Chargé de traquer les Jedi cachés, il suit la piste de Jocasta Nu, l'ancienne bibliothécaire du Temple, jusqu'à ses archives secrètes. La confrontation tourne à son désavantage, et sa traque s'achève dans la violence, laissant l'image d'un Jedi déchu consumé par le ressentiment envers l'Ordre qu'il servait autrefois. Son histoire rappelle que les Inquisiteurs étaient d'abord des Jedi brisés, retournés contre leurs anciens frères.",
        "nom": "Dixième Frère",
        "acteur": "",
        "presentation": "Le Dixième Frère, autrefois le maître Jedi Prosset Dibs, est un Miraluka sans yeux, dont le visage est couvert d'un masque d'Inquisiteur noir et rouge ne laissant voir que sa bouche. Grand et mince, il porte l'armure sombre de l'Inquisitorius et se déplace avec une précision troublante, guidé uniquement par la Force. Son absence de regard le rend plus inquiétant encore : il perçoit les émotions, les intentions et les mensonges. Calme, méthodique et rancunier, il parle doucement, comme un juge qui a déjà prononcé la sentence.",
        "titre": "Inquisiteur de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, manié avec agressivité.",
        "citation": "Les Jedi t'ont abandonné, comme ils m'ont abandonnée.",
        "histoire": "Padawan Jedi pendant la Guerre des Clones, Iskat Akaris survit à l'Ordre 66 mais est capturée et retournée par l'Empire, devenant la Treizième Sœur. Envoyée traquer les Jedi survivants, elle affronte notamment Cal Kestis et croise la route d'autres fugitifs de la Force. Sa cruauté et son impulsivité la rendent dangereuse, mais aussi imprévisible pour ses propres supérieurs. Derrière la chasseresse se cache une jeune femme qui n'a jamais digéré l'abandon de l'Ordre Jedi, et qui fait payer aux autres la douleur de sa propre chute dans le côté obscur. Pour l'Empire, elle n'était qu'un outil de chasse, remplaçable comme tous les autres Inquisiteurs de la galaxie.",
        "nom": "Treizième Sœur",
        "acteur": "",
        "presentation": "La Treizième Sœur, née Iskat Akaris, est une humaine à la peau pâle marquée de tatouages sombres, aux cheveux rasés sur les côtés et au regard dur d'ancienne padawan brisée. Elle porte l'armure noire des Inquisiteurs, ajustée et menaçante, avec le symbole impérial sur la poitrine. Agressive et instable, elle aime provoquer ses proies avant de frapper, savourant leur peur. Son visage garde les traces de ses années de guerre : cicatrices, fatigue et une colère qui ne s'éteint jamais, même au repos.",
        "titre": "Inquisitrice de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, l'arme standard des Inquisiteurs.",
        "citation": "L'Empire ne laisse aucun Jedi s'échapper.",
        "histoire": "Ancienne Jedi retournée par l'Empire, la Quatrième Sœur sert l'Inquisitorius dans la traque des survivants de l'Ordre 66. Dix ans après la chute de la République, elle participe à la chasse contre Obi-Wan Kenobi, aux côtés du Grand Inquisiteur, du Cinquième Frère et de la Troisième Sœur. Présente sur Daiyu et lors des opérations impériales contre le réseau de la Voie, elle exécute les ordres sans état d'âme apparent. Son destin exact reste dans l'ombre, comme celui de beaucoup d'Inquisiteurs disparus sans laisser de trace dans les archives impériales. Comme ses frères et sœurs d'armes, elle chassait sans relâche, de planète en planète, sans jamais montrer son visage.",
        "nom": "Quatrième Sœur",
        "acteur": "Rya Kihlstedt",
        "presentation": "La Quatrième Sœur est une humaine au visage caché sous un casque noir d'Inquisitrice aux lignes rouges, ne laissant apparaître que ses yeux perçants. Silhouette élancée dans son armure sombre aux plaques asymétriques, elle se déplace sans bruit, presque comme une ombre. Peu bavarde, elle observe, écoute et frappe au moment exact où sa proie baisse sa garde. Son anonymat fait partie de son arme : sans nom ni visage, elle incarne la peur que l'Empire veut inspirer à tous les Jedi encore cachés dans la galaxie.",
        "titre": "Inquisitrice de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, aux cristaux saignés.",
        "citation": "Montre-toi, Jedi, ou ce village paiera pour toi.",
        "histoire": "Ancien Jedi passé à l'Empire, le Sixième Frère traque les survivants de l'Ordre 66 dans les années qui suivent la chute de la République. Il croise notamment la route d'Ahsoka Tano, retirée sur la lune de Raada sous une fausse identité, et menace les habitants pour la forcer à se révéler. Ahsoka, sans sabre, le désarme grâce à la Force et récupère ses cristaux kyber, qu'elle purifiera pour forger ses lames blanches. Le Sixième Frère meurt dans l'affrontement, et ses cristaux saignés deviennent le symbole de la renaissance d'Ahsoka. C'est ainsi qu'un chasseur de Jedi a, malgré lui, permis la naissance des célèbres lames blanches d'Ahsoka.",
        "nom": "Sixième Frère",
        "acteur": "Clancy Brown",
        "presentation": "Le Sixième Frère est un humanoïde grand et voûté, au visage pâle et émacié, souvent dissimulé sous le capuchon et le masque sombre des Inquisiteurs. Son armure noire, usée et griffée, témoigne de nombreuses chasses. Il parle d'une voix sifflante et moqueuse, aimant tourmenter ses victimes avant de les achever. Moins imposant que la Neuvième Sœur, il compense par la ruse et la patience du prédateur qui attend des heures. Ses yeux jaunes, injectés de côté obscur, ne quittent jamais sa proie une fois repérée.",
        "titre": "Inquisiteur de l'Empire"
    },
    {
        "affiliation": "Empire",
        "arme": "Sabre laser double rotatif à lame rouge, manié en silence absolu.",
        "citation": "",
        "histoire": "Ancien Inquisiteur de l'Empire, Marrok survit à la chute de Palpatine et se met au service de Morgan Elsbeth, alliée du Grand Amiral Thrawn. Sur Corellia puis Seatos, il affronte Ahsoka Tano et Sabine Wren, traquant la carte vers Peridea. Lors de leur duel final, Ahsoka le transperce : au lieu de sang, une fumée verte de magie des Sœurs de la Nuit s'échappe de son armure, qui s'effondre vide. Marrok n'était plus qu'une coquille animée par la sorcellerie, un fantôme de l'Inquisitorius revenu hanter la Nouvelle République. Son identité d'origine, ancien Jedi ou simple soldat, reste inconnue, engloutie avec les secrets de l'Inquisitorius impérial.",
        "nom": "Marrok",
        "acteur": "Sam Witwer",
        "presentation": "Marrok est un Inquisiteur mystérieux entièrement cuirassé de noir, casque intégral aux visières étroites, cape sombre et armure marquée du symbole impérial. On ne voit jamais son visage : seule une respiration mécanique et une présence glaciale le signalent. Sa silhouette massive et silencieuse avance comme un exécuteur, sabre double rotatif à la main. Même après la chute de l'Empire, il continue de servir les héritiers de l'ombre, mercenaire de la Force au service de Morgan Elsbeth. Tout en lui évoque un mort-vivant que la magie des Sœurs de la Nuit aurait relevé.",
        "titre": "Inquisiteur de l'Empire"
    }
];
