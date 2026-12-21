// ==================================================
// GUIDE DE LECTURE — archives-sw.js
// 1) D'abord les données : archivesSW, la liste des 21 archives.
// 2) Ensuite la logique : accueil (recherche/filtres/tri/cartes) et fiche.
//
// const crée une variable qu'on ne réassigne pas : la liste reste la même,
// on lit/filtre ses archives sans jamais remplacer le tableau entier.
// Chaque archive est un objet { champ: valeur, ... } avec ces champs :
// - id : identifiant court utilisé dans l'adresse (fiche.html?id=kotor)
// - num : numéro affiché ("01", "02"...) ; categorie : films/series/jeux (filtres)
// - titre ; anneeSortie : année réelle de sortie (sert au tri par sortie)
// - chronologieGalactique : place dans l'histoire Star Wars (affichée sur la carte)
// - heros : camp des héros (souvent Jedi/Résistance...) affiché sur la carte
// - factionEnnemie : antagonistes (souvent Sith/Empire...) affichés sur la carte
//   Autrement dit, pas de champs "jedi"/"sith" séparés : ce sont ces deux champs qui
//      portent les deux camps, et la carte d'accueil les montre face à face.
// - relique : artefact/enjeu central ; citation : phrase mise en avant
// - epoque : cadre + planètes clés, en texte libre (pas le filtre période)
// - image : chemin d'image éventuel (vide pour les 21 archives)
// - couleurPrincipale/Secondaire/Glow : couleurs d'accent de la carte/fiche
// - contexte : paragraphes de contexte ; histoirePasse : récit complet
// - enjeuxForceEtLore : paragraphes Force/lore (sections de la fiche)
// - personnagesEtLieux : liste de { nom, role } -> petites cartes de la fiche
// Les textes entre "..." sont des chaînes ; [ ... ] est une liste (paragraphes).
// Pas de commentaire par fiche : elles suivent toutes ce même modèle.
// ==================================================
const archivesSW = [
    {
        id: "kotor",
        num: "01",
        categorie: "jeux",
        titre: "Star Wars: Knights of the Old Republic (Jeu)",
        anneeSortie: "2003",
        chronologieGalactique: "3956 av. BY (Ancienne République)",
        heros: "Revan, Bastila Shan, Carth Onasi, Mission Vao, Jolee Bindo & HK-47",
        factionEnnemie: "Darth Malak & L'Empire Sith",
        relique: "La Forge Stellaire (Star Forge)",
        citation: "« L'apathie, c'est la mort. »",
        epoque: "Quatre mille ans avant les films — Taris, Dantooine, Korriban & Lehon",
        image: "",
        couleurPrincipale: "#ef4444",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(239, 68, 68, 0.25)",
        contexte: [
            "Quatre mille ans avant la bataille de Yavin, la République galactique sort à peine des dévastatrices Guerres Mandaloriennes. Pendant ce conflit, deux brillants chevaliers Jedi, Revan et Malak, ont désobéi au Conseil Jedi pour mener la contre-attaque contre les envahisseurs mandaloriens, entraînant avec eux de nombreux jeunes Jedi séduits par l'action directe.",
            "À l'issue de la guerre, Revan et Malak se sont aventurés dans les Régions Inconnues et sont revenus transformés en Seigneurs Sith, à la tête d'un nouvel Empire Sith décidé à écraser la République. Malgré une embuscade montée par le Conseil Jedi et la jeune Bastila Shan qui a permis de capturer Revan, son ancien apprenti Darth Malak a pris le commandement de la flotte Sith et pourchasse désormais la République sans merci."
        ],
        histoirePasse: [
            "L'aventure débute à bord de l'Endar Spire, un croiseur républicain pris en embuscade par les forces de Darth Malak au-dessus de la planète urbaine de Taris. Un soldat amnésique parvient à s'échapper dans une capsule de sauvetage avec Carth Onasi, un officier républicain méfiant et marqué par la trahison passée d'un ancien collègue.",
            "Sur Taris — une planète divisée entre l'élite arrogante des niveaux supérieurs, les gangs des bas-fonds et les mutés des égouts —, le duo retrouve la jeune Jedi Bastila Shan, dont le rare pouvoir de Méditation de Combat est vital pour galvaniser les troupes républicaines. Pour quitter la planète placée en quarantaine par Malak, ils infiltrent le repaire du gang des Vulkar, remportent une course de swoops, volent l'Ebon Hawk et fuient tandis que Malak ordonne le bombardement orbital qui ravage Taris.",
            "Conduits sur la planète paisible de Dantooine, le protagoniste et Bastila sont accueillis à l'enclave Jedi. Le Conseil perçoit une puissance extraordinaire dans la Force chez le soldat amnésique et décide de le former comme Jedi, tout en le chargeant de retrouver les Cartes Stellaires laissées par l'antique civilisation Rakata.",
            "Ces cartes conduisent l'équipage de l'Ebon Hawk à travers plusieurs mondes emblématiques : les dunes de Tatooine et le peuple des Hommes des Sables, les forêts gigantesques de Kashyyyk où ils rencontrent le vieux Jedi gris Jolee Bindo et le Wookiee Zaalbar, la planète océanique de Manaan où la justice selkath est mise à l'épreuve, et la vallée des tombeaux Sith sur Korriban, berceau symbolique de la haine et de la trahison Sith.",
            "En chemin, l'équipe fait l'acquisition du droïde assassin sarcastique HK-47 et découvre que Malak utilise une ancienne station spatiale rakata, la Forge Stellaire, capable de fabriquer à la chaîne des vaisseaux, des armes et des droïdes en puisant dans l'énergie d'une étoile et la souffrance du Côté Obscur.",
            "Lorsque le croiseur républicain Léviathan capture l'Ebon Hawk, le groupe est confronté à Darth Malak. C'est là que tombe le masque de l'amnésie : le héros est en réalité Darth Revan lui-même. Après la capture de Revan par Bastila, le Conseil Jedi avait choisi d'effacer sa mémoire et de lui implanter une nouvelle identité afin d'en faire un outil au service de la lumière et de retrouver la Forge Stellaire.",
            "Bouleversé par cette révélation tandis que Bastila est capturée par Malak et bascule vers le Côté Obscur sous l'influence du Seigneur Sith, Revan rejoint la planète inconnue de Lehon. Selon la voie choisie — rédemption lumineuse ou reconquête du trône Sith —, Revan affronte une Bastila corrompue puis Darth Malak au cœur de la Forge Stellaire pour décider du sort de la République.",
            "Au fil du voyage, l'équipage de l'Ebon Hawk se soude aussi par des épreuves personnelles que la quête des Cartes Stellaires ne suffit pas à résumer. Sur Dantooine, Revan peut ramener vers la lumière Juhani, une jeune Cathar persuadée d'avoir tué son maître et réfugiée dans un bosquet corrompu. Sur Kashyyyk, Zaalbar affronte son frère Chuundar, qui a vendu les Wookiees à la corporation Czerka, et retrouve son père Freyyr dans les Terres d'Ombre. Mission cherche son frère Griff, escroc endetté auprès des Tuskens, tandis que Canderous Ordo, mercenaire mandalorien, mesure sa loyauté à l'honneur retrouvé au combat. Carth, lui, découvre sur Korriban que son fils Dustil a rejoint l'académie Sith, avant de venger sa famille en affrontant l'amiral Saul Karath à bord du Léviathan.",
            "Sur Lehon, les Rakata survivants gardent encore les ruines de leur Empire infini : les Anciens acceptent d'abaisser le champ perturbateur qui protège le temple, tandis que la tribu de l'Unique tente de s'emparer de Revan pour reprendre la Forge Stellaire. Au sommet du temple, Bastila, brisée par la torture de Malak, tente une dernière fois de convertir Revan au Côté Obscur ; dans la voie lumineuse retenue par la continuité, il la ramène à elle-même, et sa Méditation de Combat retourne la bataille spatiale en faveur de la flotte républicaine de l'amirale Dodonna. Malak meurt en reconnaissant que Revan était le plus fort des deux, la Forge est détruite et l'Empire Sith se fragmente. Héros célébrés sur Lehon, Revan et Bastila savent pourtant que ses souvenirs restent incomplets, prélude à son départ vers les Régions Inconnues."
        ],
        enjeuxForceEtLore: [
            "Knights of the Old Republic a posé les fondations de l'Ancienne République dans l'imaginaire Star Wars : les ruines de Korriban, la sagesse non dogmatique de Jolee Bindo qui refuse de voir la Force en noir et blanc, et l'esthétique des sabres et tenues d'époque.",
            "Le parcours de Revan pose une question centrale de la saga : sommes-nous définis par nos fautes passées ou par les choix que nous faisons lorsque nous reprenons le contrôle de notre esprit ?",
            "Le jeu fait du joueur le véritable arbitre de la Force : chaque dialogue, chaque aide accordée ou refusée déplace Revan vers la lumière ou l'obscurité, et ses compagnons réagissent à ces choix. Cette mécanique transforme la philosophie Jedi et Sith en expérience vécue plutôt qu'en discours, et elle a durablement influencé les jeux de rôle Star Wars, où l'alignement moral façonne pouvoirs, relations et dénouement. Le lien de Force entre Revan et Bastila, né lors de sa capture, symbolise cette interdépendance : ils se sauvent, se corrompent et se relèvent mutuellement, loin des héros solitaires.",
            "En arrière-plan, la chute de Revan et Malak pendant les Guerres Mandaloriennes pose une question que la saga reprendra souvent : jusqu'où des Jedi peuvent-ils aller pour sauver la République sans devenir ce qu'ils combattent ? Le Conseil, resté passif face à l'invasion mandalorienne, porte aussi sa part de responsabilité, annonçant les aveuglements de l'Ordre que les prélogues montreront quatre mille ans plus tard. Cette ambiguïté nourrit encore les débats des fans sur la vraie nature de Revan, héros, tyran ou stratège prêt à sacrifier la galaxie pour la préparer à une menace plus grande."
        ],
        personnagesEtLieux: [
            { nom: "Revan", role: "Ancien stratège Jedi devenu Seigneur Sith redoutable puis amnésique qui choisit son propre destin." },
            { nom: "Bastila Shan", role: "Jeune Jedi fière et puissante dont la Méditation de Combat renverse le cours des batailles." },
            { nom: "Darth Malak", role: "Ancien second de Revan, impulsif et brutal, qui convoite la puissance infinie de la Forge Stellaire." },
            { nom: "Carth Onasi, Jolee Bindo & HK-47", role: "Officier républicain loyal, ermite Jedi clairvoyant et droïde assassin cynique." },
            { nom: "Taris, Dantooine, Korriban & Lehon", role: "La cité-monde dévastée, les plaines de l'enclave Jedi, le monde des tombeaux Sith et la planète de la Forge Stellaire." },
            { nom: "Mission Vao & Zaalbar", role: "Jeune Twi'lek débrouillarde des bas-fonds de Taris et Wookiee exilé lié par une dette de vie, ils incarnent la loyauté des compagnons rencontrés au fil de l'aventure." },
            { nom: "Canderous Ordo", role: "Mercenaire mandalorien vétéran des Guerres Mandaloriennes, il raconte de l'intérieur la chute de son peuple et le respect que les Mandaloriens vouaient à Revan, leur vainqueur." },
            { nom: "Manaan, Kashyyyk & Tatooine", role: "La planète océan des Selkath et de son kolto convoité, le monde forestier des Wookiees asservis par Czerka et le désert des Cartes stellaires gardées par un dragon krayt." }
        ]
    },
    {
        id: "the-acolyte",
        num: "02",
        categorie: "series",
        titre: "Star Wars: The Acolyte (Série)",
        anneeSortie: "2024",
        chronologieGalactique: "132 av. BY (Fin de la Haute République)",
        heros: "Osha Aniseya, Maître Sol & Jecki Lon",
        factionEnnemie: "L'Étranger (Qimir) & Mae Aniseya",
        relique: "La Convergence de Brendok & Les Cristaux Kyber Saignés",
        citation: "« Ce n'est pas une question de bien ou de mal. C'est une question de pouvoir, et de qui est autorisé à l'utiliser. »",
        epoque: "L'âge d'or de la Haute République — Coruscant, Olega, Khofar & Brendok",
        image: "",
        couleurPrincipale: "#eab308",
        couleurSecondaire: "#ef4444",
        couleurGlow: "rgba(234, 179, 8, 0.24)",
        contexte: [
            "Plus d'un siècle avant les événements de La Menace fantôme, la galaxie vit l'ère de la Haute République : les frontières sont explorées avec optimisme, les institutions sont stables et l'Ordre Jedi jouit d'une immense confiance publique.",
            "Pourtant, sous cette surface sereine, les tensions politiques s'accumulent et l'Ordre Jedi commence à se montrer plus rigide et soucieux de préserver son autorité morale, tandis qu'une menace issue du Côté Obscur agit dans l'ombre sans que le Conseil ne soupçonne qu'un véritable utilisateur du Côté Obscur est à l'œuvre."
        ],
        histoirePasse: [
            "Sur la planète Olega, la célèbre Maître Jedi Indara est assassinée par une redoutable combattante experte dans la Force mais n'utilisant pas de sabre laser. Rapidement, les soupçons se portent sur Osha Aniseya, une ancienne Padawan qui avait quitté l'Ordre Jedi six ans plus tôt et travaille désormais comme mécanicienne sur des vaisseaux.",
            "Lorsque le vaisseau transportant Osha vers Coruscant s'écrase, Maître Sol — l'ancien maître d'Osha, respecté de tous — mène l'enquête et découvre que la véritable meurtrière est Mae, la sœur jumelle d'Osha, que chacun croyait avoir péri seize ans plus tôt dans l'incendie de leur foyer sur la planète Brendok.",
            "Mae agit sous l'influence d'un mystérieux maître du Côté Obscur qui la pousse à éliminer les quatre Jedi qui étaient présents sur Brendok cette nuit-là : Indara, Torbin, Kelnacca et Sol. Tandis que Torbin se donne la mort par culpabilité et que Kelnacca est retrouvé mort dans les bois de Khofar, Sol et les Jedi tentent de comprendre pourquoi Mae les traque avec tant de haine.",
            "Les flashbacks lèvent progressivement le voile sur Brendok : Osha et Mae avaient été conçues et élevées par un coven de sorcières indépendantes qui percevait la Force autrement que les Jedi, à travers une « fil » liée à la convergence de la planète. Lorsque les Jedi avaient voulu tester les enfants pour les emmener sur Coruscant, les tensions avaient dégénéré ; Sol, convaincu qu'Osha était en danger et agissant hors du contrôle du Conseil, avait tué Mère Aniseya au sabre laser, provoqué l'effondrement et l'incendie de la forteresse, sauvé Osha in extremis et laissé croire que Mae était morte.",
            "Sur Khofar, les Jedi affrontent le mystérieux maître de Mae : Qimir, connu sous le nom de l'Étranger. Maniant le sabre laser avec une brutalité implacable et protégé par un casque en cortosis capable de court-circuiter les lames Jedi, Qimir massacre la majorité de l'équipe, dont la jeune Padawan Jecki Lon et le Maître Yord Fandar.",
            "Acculé, Maître Sol finit par avouer la vérité sur la mort de leur mère devant Osha. Brisée par ce mensonge qui a ruiné sa vie et celle de sa sœur, Osha laisse sa colère exploser, étrangle Sol avec la Force jusqu'à ce qu'il perde la vie et transfère sa haine dans son cristal kyber jusqu'à ce qu'il saigne et vire au rouge.",
            "Dans le dénouement sur Brendok, pour éviter qu'Osha ne soit traquée par les Jedi, Mae accepte que Qimir efface ses souvenirs ; Osha choisit alors de suivre Qimir comme son acolyte, tandis que dans l'ombre d'une grotte lointaine, Darth Plagueis observe l'évolution de la situation.",
            "L'enquête officielle, elle, devient vite un exercice de dissimulation. Maître Vernestra Rwoh, ancienne maître de Qimir et marquée par la cicatrice que son fouet laser a laissée dans son dos, retrouve le corps de Sol sur Brendok et comprend qu'un utilisateur du Côté Obscur a agi. Plutôt que d'exposer les fautes des Jedi devant le Sénat, où le sénateur Rayencourt réclame déjà un audit externe de l'Ordre, elle présente Mae, amnésique, comme la seule coupable et enterre le rôle de Qimir comme celui d'Osha. Cette version protège l'image des Jedi, mais elle repose sur un mensonge de plus, dans une institution qui préfère contrôler le récit plutôt que regarder ses propres erreurs en face.",
            "Pendant ce temps, Osha commence son entraînement auprès de Qimir sur sa planète-île, attirée par une liberté que l'Ordre ne lui a jamais offerte : ne plus refouler sa colère, mais apprendre à s'en servir. Le lien entre les jumelles, nées d'une même conscience divisée par la convergence de Brendok, reste pourtant une menace, car la mémoire effacée de Mae peut revenir et la conduire jusqu'à eux. Dans l'ombre, Darth Plagueis observe son apprenti potentiel et l'acolyte qu'il s'est choisie, un siècle avant que les Sith ne se révèlent ouvertement. La série se referme sur Vernestra entrant dans les appartements de Maître Yoda pour lui confesser la vérité, signe que le secret commence déjà à fissurer l'Ordre de l'intérieur."
        ],
        enjeuxForceEtLore: [
            "The Acolyte montre que les fissures de l'Ordre Jedi — secret, ingérence au nom de ce qu'un Jedi croit juste et aveuglement face au Côté Obscur — existaient déjà bien avant l'ascension de Palpatine.",
            "La série enrichit le lore de la Force avec le cortosis, la création particulière des jumelles par le coven, la corruption d'un cristal kyber et l'apparition discrète de Darth Plagueis.",
            "La série déplace le regard : les Jedi de la Haute République ne sont plus seulement des gardiens de paix, mais une institution puissante qui surveille les autres utilisateurs de la Force et couvre ses propres fautes. Quand Vernestra Rwoh choisit le mensonge officiel plutôt que la vérité sur Brendok et Khofar, elle protège la réputation de l'Ordre au prix de sa mission, un mécanisme qui mènera, un siècle plus tard, à l'aveuglement face à Palpatine. Le Sénat, qui commence à vouloir contrôler les Jedi, annonce aussi le basculement politique à venir : une République qui se méfie de ses gardiens prépare le terrain à ceux qui promettront l'ordre par la peur.",
            "Le parcours croisé des jumelles interroge aussi la liberté : Osha, formée par les Jedi puis rejetée par leurs règles, choisit elle-même le Côté Obscur et saigne son cristal jusqu'au rouge, tandis que Mae renonce à la vengeance. Qimir, lui, promet une Force sans permission ni doctrine. Cette tension entre institution, héritage et choix personnel relie directement la Haute République aux Sith cachés de Darth Plagueis. La série laisse ainsi une question ouverte au cœur de la saga : le Côté Obscur séduit-il par le mal, ou par la liberté qu'il promet à ceux que les institutions ont rejetés ou enfermés ?"
        ],
        personnagesEtLieux: [
            { nom: "Osha & Mae Aniseya", role: "Jumelles séparées par la tragédie de Brendok dont l'une quitte l'Ordre Jedi et l'autre suit la voie de la vengeance." },
            { nom: "Maître Sol", role: "Jedi dévoué et attachant dont la faute cachée sur Brendok déclenche le drame." },
            { nom: "Qimir / L'Étranger", role: "Maître du Côté Obscur redoutable, armé de cortosis, qui rejette les règles des Jedi et du Sénat." },
            { nom: "Jecki Lon & Maître Indara", role: "Jeune Padawan brillante et Maître Jedi chevronnée tombées face à la menace." },
            { nom: "Brendok, Khofar & Coruscant", role: "La planète du coven, la forêt aux grands arbres et le siège du Conseil Jedi." },
            { nom: "Vernestra Rwoh", role: "Maître Jedi respectée de la Haute République, ancienne mentor de Qimir, elle supervise l'enquête puis étouffe la vérité pour protéger l'image de l'Ordre devant le Sénat." },
            { nom: "Torbin & Kelnacca", role: "Jeune Jedi rongé par la culpabilité de Brendok, retrouvé en méditation de Force, et Wookiee Jedi ermite de Khofar, tous deux cibles de la vengeance de Mae." },
            { nom: "Mère Aniseya & le coven", role: "Cheffe des sorcières de Brendok qui a créé Osha et Mae par la Force, elle défend une autre manière d'utiliser son pouvoir, loin des dogmes Jedi et Sith." }
        ]
    },
    {
        id: "episode-1",
        num: "03",
        categorie: "films",
        titre: "Épisode I : La Menace fantôme",
        anneeSortie: "1999",
        chronologieGalactique: "32 av. BY (Chute de la République)",
        heros: "Qui-Gon Jinn, Obi-Wan Kenobi, Padmé Amidala & Anakin Skywalker",
        factionEnnemie: "Fédération du Commerce & Seigneur Sith Darth Maul",
        relique: "Les Midichloriens & L'Élu de la Prophétie",
        citation: "« Il y aura toujours un plus grand poisson. »",
        epoque: "Fin de la République Galactique — Naboo, Tatooine & Coruscant",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#facc15",
        couleurGlow: "rgba(56, 189, 248, 0.24)",
        contexte: [
            "Trente-deux ans avant la bataille de Yavin, la République galactique s'étend sur des milliers de systèmes, mais son gouvernement central est lent, bureaucratique et miné par les intérêts économiques et politiques.",
            "À l'insu de l'Ordre Jedi, l'Ordre Sith a survécu dans l'ombre grâce à la Règle des Deux. Le sénateur Palpatine de Naboo, sous son identité secrète de Darth Sidious, manipule la Fédération du Commerce pour imposer un blocus illégal à la planète Naboo afin de provoquer une paralysie politique et d'accéder au poste de Chancelier Suprême."
        ],
        histoirePasse: [
            "Lorsque la Fédération du Commerce bloque Naboo, le Chancelier Finis Valorum envoie secrètement deux ambassadeurs Jedi, Qui-Gon Jinn et son Padawan Obi-Wan Kenobi. Dès leur arrivée à bord du vaisseau amiral de la Fédération, ils sont victimes d'une tentative d'empoisonnement et d'une attaque de droïdes, avant de s'échapper vers Naboo.",
            "Sur Naboo, Qui-Gon et Obi-Wan sauvent la jeune reine Padmé Amidala et l'emmènent avec l'aide du Gungan maladroit mais attachant Jar Jar Binks pour tenter de rejoindre Coruscant. Touché lors de la traversée du blocus, le vaisseau royal doit se poser en urgence sur la planète désertique de Tatooine, hors du contrôle de la République et de la Fédération.",
            "À Mos Espa, Qui-Gon, Padmé (déguisée en servante) et Jar Jar rencontrent Anakin Skywalker, un jeune garçon esclave chez le ferrailleur Watto, doté de réflexes surhumains et d'un taux de midichloriens supérieur même à celui de Maître Yoda. Convaincu qu'Anakin est l'Élu prophétisé pour ramener l'équilibre dans la Force, Qui-Gon parie sur sa victoire lors d'une course de modules (podrace) à haute vitesse pour obtenir sa liberté et l'emmener avec eux, tandis que sa mère Shmi demeure sur Tatooine.",
            "Arrivés sur Coruscant, Qui-Gon demande au Conseil Jedi d'entraîner Anakin, mais Yoda et Mace Windu refusent, percevant la peur et l'attachement profond du garçon pour sa mère. Pendant ce temps, face à l'inaction du Sénat, Padmé suit les conseils du sénateur Palpatine et provoque le vote d'une motion de défiance contre Valorum, permettant l'élection de Palpatine comme nouveau Chancelier Suprême.",
            "De retour sur Naboo, Padmé révèle sa véritable identité aux Gungans et scelle une alliance avec leur chef Boss Nass pour faire diversion pendant que le palais est repris. Au cœur de la centrale électrique, Qui-Gon et Obi-Wan affrontent Darth Maul, l'apprenti Sith de Darth Sidious, dans un duel spectaculaire au sabre laser à double lame.",
            "Qui-Gon est mortellement transpercé par Darth Maul ; avant de mourir dans les bras d'Obi-Wan, il lui fait promettre d'entraîner Anakin. Déchaîné par la mort de son maître, Obi-Wan parvient à couper Darth Maul en deux et à le précipiter dans un puits. Après la libération de Naboo et les funérailles de Qui-Gon, le Conseil Jedi accepte qu'Obi-Wan prenne Anakin comme Padawan, sans soupçonner que le nouveau Chancelier Palpatine est le véritable maître des Sith.",
            "La bataille de Naboo se joue en réalité sur trois fronts simultanés. Dans l'espace, les pilotes naboo attaquent le vaisseau de contrôle des droïdes pendant qu'Anakin, monté par accident dans un chasseur N-1 et accompagné de R2-D2, se retrouve au cœur du hangar ennemi et détruit le réacteur principal, coupant l'alimentation de toute l'armée droïde. Au sol, les Gungans de Boss Nass, menés malgré lui par le général Jar Jar Binks, retiennent les forces de la Fédération dans les plaines au prix de lourdes pertes. Dans le palais, Padmé utilise sa doublure Sabé pour attirer l'attention du vice-roi Nute Gunray, puis le capture avec ses suivantes, forçant la Fédération à ordonner le retrait de ses troupes.",
            "La victoire a pourtant un goût amer. Lors des funérailles de Qui-Gon, Yoda et Mace Windu s'interrogent : l'apprenti Sith tué sur Naboo était-il le maître ou l'élève, et qui tire encore les ficelles dans l'ombre ? Palpatine, devenu Chancelier grâce à la crise qu'il a lui-même orchestrée, promet à Anakin de suivre sa carrière de très près, posant déjà les jalons de leur relation. Le comte Dooku, ancien maître de Qui-Gon, quitte l'Ordre Jedi, dégoûté par la corruption du Sénat et la mort de son Padawan. Quant à Maul, coupé en deux et laissé pour mort, il survit grâce à sa haine, échouant sur Lotho Minor où son esprit sombrera dans la folie avant son retour, des années plus tard, pendant la Guerre des Clones."
        ],
        enjeuxForceEtLore: [
            "Le film introduit la prophétie de l'Élu et la notion des midichloriens, tout en mettant en lumière la division entre une approche dogmatique de la Force au sein du Conseil et la vision plus intuitive de Qui-Gon Jinn.",
            "La disparition de Qui-Gon prive Anakin d'un guide paternel doux et patient, ce qui pèsera lourdement sur son avenir.",
            "Derrière l'aventure, le film montre une République déjà malade : le Sénat, paralysé par la bureaucratie et les intérêts des corporations, laisse la Fédération du Commerce affamer Naboo, pendant que l'esclavage prospère sur Tatooine hors de sa juridiction. Les Jedi eux-mêmes ne peuvent ni libérer Shmi ni agir sans mandat. C'est ce déclin politique, exploité par Palpatine, qui rendra possible l'Empire. Padmé, elle, apprend que la diplomatie seule ne suffit pas et doit reprendre sa planète par les armes, première étape d'une trajectoire qui la mènera du trône au Sénat puis à la résistance contre l'Empire naissant.",
            "Le duel final contre Darth Maul, premier affrontement Jedi contre Sith depuis un millénaire, confirme le retour de l'ennemi ancestral et la Règle des Deux. La victoire a un goût amer : Qui-Gon meurt, Obi-Wan hérite d'Anakin par promesse plutôt que par choix, et le Conseil accepte la formation de l'enfant à contrecœur. Toutes les graines de la tragédie des Skywalker sont plantées dès ce premier épisode. Anakin, séparé de sa mère et déjà trop âgé selon le Conseil, entre dans l'Ordre avec une peur de la perte que personne ne saura apaiser, exactement la faille que Sidious creusera pendant treize ans."
        ],
        personnagesEtLieux: [
            { nom: "Qui-Gon Jinn", role: "Maître Jedi clairvoyant et indépendant qui découvre Anakin et pressent le retour des Sith." },
            { nom: "Obi-Wan Kenobi", role: "Jeune chevalier Jedi qui perd son maître et assume la lourde charge de former Anakin." },
            { nom: "Anakin Skywalker", role: "Jeune pilote prodige de Tatooine dont le destin est au cœur de la prophétie de l'Élu." },
            { nom: "Padmé Amidala & Palpatine", role: "Reine courageuse de Naboo et manipulateur politique qui accède au pouvoir suprême." },
            { nom: "Darth Maul & Jar Jar Binks", role: "Assassin Sith silencieux au sabre à double lame et Gungan exilé qui facilite l'alliance avec son peuple." },
            { nom: "Naboo, Tatooine & Coruscant", role: "Les cités et marais de Naboo, le désert de Mos Espa et la capitale du Sénat et du Temple Jedi." },
            { nom: "Shmi Skywalker", role: "Mère esclave d'Anakin à Mos Espa, elle laisse partir son fils vers un destin qu'elle pressent immense ; son abandon forcé nourrira durablement la peur de perdre ceux qu'il aime." },
            { nom: "R2-D2", role: "Droïde astromécano de Naboo qui sauve le vaisseau royal pendant la fuite du blocus, il commence ici une carrière de héros discret traversant toute la saga Skywalker." },
            { nom: "Boss Nass & les Gungans", role: "Chef des Gungans des cités sous-marines de Naboo, il accepte l'alliance proposée par Padmé et envoie son armée affronter les droïdes, permettant la reconquête du palais de Theed." }
        ]
    },
    {
        id: "episode-2",
        num: "04",
        categorie: "films",
        titre: "Épisode II : L'Attaque des clones",
        anneeSortie: "2002",
        chronologieGalactique: "22 av. BY (Début de la Guerre des Clones)",
        heros: "Anakin Skywalker, Obi-Wan Kenobi & Padmé Amidala",
        factionEnnemie: "Confédération des Systèmes Indépendants (Séparatistes) & Comte Dooku",
        relique: "L'Armée des Clones de Kamino & Les Premiers Plans de l'Étoile de la Mort",
        citation: "« L'attachement est interdit. La possession est interdite. La compassion, qui est amour inconditionnel, est au cœur de la vie d'un Jedi. »",
        epoque: "Aube de la Guerre des Clones — Coruscant, Kamino, Tatooine & Géonosis",
        image: "",
        couleurPrincipale: "#60a5fa",
        couleurSecondaire: "#f59e0b",
        couleurGlow: "rgba(96, 165, 250, 0.24)",
        contexte: [
            "Dix ans après la crise de Naboo, la République est au bord de l'implosion : des milliers de systèmes stellaires et de grandes corporations estiment que le Sénat est corrompu et inefficace, et rejoignent le mouvement séparatiste mené par l'ancien Jedi Comte Dooku.",
            "Au Sénat, un débat houleux s'ouvre sur la création d'une armée de la République pour contrer la menace séparatiste, tandis que les Jedi constatent que leur capacité à percevoir la Force est obscurcie."
        ],
        histoirePasse: [
            "Dès son arrivée sur Coruscant pour voter contre la création d'une armée, la sénatrice Padmé Amidala échappe à un attentat meurtrier. Obi-Wan Kenobi et Anakin Skywalker sont chargés de la protéger : après une poursuite dans les niveaux inférieurs et l'élimination de la chasseuse de primes Zam Wesell, il est décidé qu'Anakin escortera secrètement Padmé sur Naboo tandis qu'Obi-Wan enquêtera sur l'origine du poison utilisé.",
            "Sur Naboo, protégés dans les paysages paisibles des lacs, Anakin et Padmé se rapprochent dangereusement et finissent par s'avouer leur amour, bien que le Code Jedi interdise l'attachement amoureux.",
            "L'enquête d'Obi-Wan le conduit sur la planète océanique de Kamino, un monde absent des archives du Temple Jedi. Il y découvre que des cloneurs kaminoans fabriquent depuis dix ans une gigantesque armée de soldats clones à partir de l'ADN du chasseur de primes Jango Fett, sur commande d'un certain Maître Sifo-Dyas, à l'insu total du Conseil Jedi.",
            "Après avoir affronté Jango Fett sur Kamino et suivi sa balise jusqu'à la planète aride de Géonosis, Obi-Wan découvre que les dirigeants séparatistes — dont le Comte Dooku et les chefs des guildes industrielles — préparent une immense armée de droïdes et possèdent les plans d'une super-arme sphérique. Capturé, Obi-Wan est interrogé par Dooku, qui lui révèle que le Sénat est contrôlé par un Seigneur Sith nommé Darth Sidious.",
            "Pendant ce temps, tourmenté par des cauchemars où sa mère souffre, Anakin se rend sur Tatooine avec Padmé et apprend à la ferme des Lars que Shmi a été enlevée par des pillards Tuskens. Il la retrouve dans un campement tusken où elle meurt dans ses bras ; aveuglé par la colère et le chagrin, Anakin massacre l'ensemble du village tusken, avouant ensuite à Padmé qu'il les a tous tués, y compris les femmes et les enfants.",
            "Recevant le message de détresse d'Obi-Wan, Anakin et Padmé rejoignent Géonosis pour le secourir mais sont capturés et jetés dans l'arène d'exécution. Maître Yoda arrive alors à la tête de l'armée des clones de Kamino pour déclencher la première bataille de la Guerre des Clones. Dans un hangar, Anakin et Obi-Wan affrontent le Comte Dooku : Dooku blesse grièvement les deux Jedi, tranche l'avant-bras droit d'Anakin et n'est arrêté que par l'arrivée de Yoda. Le film s'achève sur le mariage secret d'Anakin et Padmé sur Naboo, alors que la guerre totale commence.",
            "L'enquête d'Obi-Wan avance grâce à des pistes que les Jedi officiels auraient négligées : c'est Dexter Jettster, un ancien prospecteur devenu restaurateur dans les bas-fonds de Coruscant, qui identifie la fléchette kaminoane, et c'est un jeune novice du Temple qui suggère simplement que Kamino a été effacée des archives par un Jedi. Pendant ce temps, la politique bascule : Jar Jar Binks, représentant Naboo en l'absence de Padmé, propose au Sénat d'accorder les pleins pouvoirs d'urgence à Palpatine, qui s'empresse d'autoriser la création d'une armée de la République. En quelques votes, la démocratie galactique remet son destin entre les mains d'un seul homme, exactement comme Sidious l'avait prévu, étape par étape, depuis des années.",
            "Dans l'arène de Géonosis, les trois prisonniers affrontent d'abord les bêtes d'exécution — un reek, un acklay et un nexu — avant que Mace Windu et plus de deux cents Jedi ne révèlent leur présence dans les tribunes. Le sauvetage tourne au carnage : la plupart des Jedi périssent sous le feu des droïdes, Jango Fett est décapité par Windu devant son fils Boba, et seuls les clones de Yoda renversent la bataille. Dooku s'échappe néanmoins avec les plans de la super-arme séparatiste et les remet à Darth Sidious dans un hangar secret de Coruscant, révélant qu'il est son apprenti, Darth Tyranus. La République a gagné sa première bataille, mais elle a aussi accepté une armée née dans le secret, et la guerre s'étend désormais à toute la galaxie."
        ],
        enjeuxForceEtLore: [
            "La découverte de l'armée de clones montre comment les Sith ont retourné les propres instruments de la République contre elle en préparant une guerre sur mesure pour concentrer les pouvoirs entre les mains de Palpatine.",
            "Le massacre des Tuskens et le mariage secret d'Anakin marquent des points de rupture décisifs dans son cheminement vers le Côté Obscur.",
            "L'armée de clones pose une question morale que les Jedi esquivent : peut-on défendre la République avec des soldats créés, achetés et programmés pour obéir, sans vie propre ? En acceptant de devenir généraux, les Jedi transforment leur ordre de gardiens de paix en machine de guerre, exactement le piège tendu par Sidious, qui commande en secret les deux camps du conflit. La bataille de Géonosis, première grande bataille de la guerre, montre des Jedi dépassés, décimés dans l'arène puis sauvés par l'armée qu'ils n'ont pas commandée : la République vient de signer, sans le savoir, son arrêt de mort.",
            "Le film approfondit aussi la chute d'Anakin par l'amour interdit : le Code Jedi lui impose de renoncer à Padmé, alors qu'elle est son seul ancrage affectif après la mort de sa mère. Son mariage secret, célébré en cachette sur Naboo, l'oblige à vivre dans le mensonge permanent, une fracture que Palpatine exploitera jusqu'à la promesse de sauver Padmé de la mort. Dooku, ancien Jedi idéaliste devenu apprenti Sith, incarne cette corruption des intentions : parti dénoncer la décadence du Sénat, il finit instrument du maître qui orchestre la guerre des deux côtés."
        ],
        personnagesEtLieux: [
            { nom: "Comte Dooku / Darth Tyranus", role: "Ancien Jedi charismatique passé du côté des Sith et figure de proue des Séparatistes." },
            { nom: "Jango Fett & Boba Fett", role: "Chasseur de primes modèle génétique des clones et son fils non modifié élevé par lui." },
            { nom: "Yoda & Mace Windu", role: "Piliers du Conseil Jedi confrontés à l'entrée en guerre de l'Ordre." },
            { nom: "Kamino, Géonosis & Naboo", role: "Les cités de clonage sous l'orage, l'arène séparatiste et le refuge secret du mariage." },
            { nom: "Anakin Skywalker", role: "Padawan de dix-neuf ans, pilote et duelliste prodige mais impatient et rebelle, il oscille entre son devoir de Jedi, son amour pour Padmé et sa colère après la mort de sa mère." },
            { nom: "Padmé Amidala", role: "Ancienne reine devenue sénatrice de Naboo, opposante à la création d'une armée républicaine, elle survit aux tentatives d'assassinat et épouse secrètement Anakin malgré leurs deux vocations incompatibles." },
            { nom: "Lama Su & Taun We", role: "Premier ministre et administratrice kaminoiens des installations de clonage de Tipoca City, ils présentent à Obi-Wan l'armée commandée au nom du Jedi Sifo-Dyas, sans en révéler le véritable commanditaire." }
        ]
    },
    {
        id: "the-clone-wars",
        num: "05",
        categorie: "series",
        titre: "Star Wars: The Clone Wars (Série)",
        anneeSortie: "2008–2020",
        chronologieGalactique: "22–19 av. BY (Guerre des Clones)",
        heros: "Anakin Skywalker, Ahsoka Tano, Obi-Wan Kenobi & Capitaine Rex",
        factionEnnemie: "Les Séparatistes, Général Grievous, Asajj Ventress & Maul",
        relique: "Les Mondes de Mortis, Mandalore & Les Sabres d'Ahsoka",
        citation: "« En tant que Jedi, nous étions formés pour être des gardiens de la paix, pas des soldats. »",
        epoque: "Guerre des Clones — De Christophsis au Siège de Mandalore",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#f97316",
        couleurGlow: "rgba(56, 189, 248, 0.25)",
        contexte: [
            "Entre L'Attaque des clones et La Revanche des Sith, la Guerre des Clones embrase des centaines de systèmes stellaires. La République déploie des millions de soldats clones commandés par des Chevaliers Jedi contre les armées de droïdes de combat des Séparatistes et le redoutable général cyborg Grievous.",
            "Tandis que les Jedi s'épuisent sur tous les fronts, le Chancelier Palpatine tire les ficelles des deux camps pour allonger le conflit, affaiblir l'Ordre Jedi et éroder les libertés républicaines."
        ],
        histoirePasse: [
            "Au début de la guerre, Ahsoka Tano est assignée comme Padawan à Anakin Skywalker. Ensemble, entourés du Capitaine Rex et de la 501e légion, ils enchaînent les campagnes périlleuses, de Christophsis à Ryloth, développant une complicité audacieuse et une tactique souvent éloignée des conventions Jedi.",
            "La série déploie de vastes arcs narratifs : les intrigues politiques et financières sur Scipio, les luttes de pouvoir sur Mandalore entre la duchesse Satine Kryze (proche d'Obi-Wan) et le mouvement Death Watch, ainsi que les aventures de chasseurs de primes, de contrebandiers et de soldats clones comme Fives, Echo et Domino Squad.",
            "Sur le plan mystique, un voyage vers la planète Mortis confronte Anakin, Obi-Wan et Ahsoka aux incarnations de la Force — le Père, la Fille et le Fils —, offrant à Anakin une vision fugace de son propre avenir sombre que le Père efface de sa mémoire.",
            "La série suit également la survie et la résurgence de Maul, qui rebondit après avoir été retrouvé fou sur Lotho Minor, s'allie à son frère Savage Opress et fonde le syndicat criminel du Collectif de l'Ombre pour prendre le contrôle de Mandalore.",
            "L'un des moments les plus marquants survient lorsqu'un attentat vise le hangar du Temple Jedi sur Coruscant : Ahsoka est accusée à tort du meurtre de la coupable et trahie par le Conseil Jedi qui l'expulse sans la soutenir pleinement. Même après qu'Anakin démasque la véritable coupable Barriss Offee, Ahsoka refuse de revenir dans un Ordre qu'elle ne reconnaît plus et quitte les Jedi.",
            "Peu après, le soldat clone Fives découvre que chaque clone porte une puce inhibitrice programmée pour s'activer sur ordre, mais ses avertissements sont étouffés. Au terme de la série, lors du Siège de Mandalore, Ahsoka et Rex affrontent les forces de Maul et Bo-Katan Kryze juste au moment où Palpatine déclenche l'Ordre 66 : Ahsoka retire la puce de Rex, et tous deux survivent au crash de leur croiseur stellaire, laissant derrière eux les tombes de leurs anciens frères clones.",
            "La série donne aussi un visage aux soldats clones, simples numéros aux yeux du Sénat. Sur Umbara, le général Jedi Pong Krell, secrètement passé au Côté Obscur, envoie la 501e au massacre et pousse deux unités de clones à s'entretuer en les persuadant que l'autre est composée d'ennemis déguisés ; Rex et Fives doivent désobéir à un Jedi pour sauver leurs frères. Plus tard, la Force Clone 99, surnommée le Bad Batch, aide Rex à retrouver Echo, cru mort à la Citadelle et transformé en ordinateur vivant par les Séparatistes sur Skako Minor. Ces arcs montrent des clones qui développent noms, tatouages, humour et loyautés propres, rendant d'autant plus tragique le programme qui les attend.",
            "Le siège de Mandalore referme la série en reliant directement ses fils à l'Épisode III. Ahsoka, revenue avec des sabres aux lames bleues offerts par Anakin, capture Maul dans la salle du trône de Sundari après un duel au-dessus des dômes de la cité, mais l'Ordre 66 éclate pendant le transfert du prisonnier. À bord du croiseur Tribunal, les clones de la 332e, casques peints à ses couleurs, se retournent contre elle ; Ahsoka libère Maul comme diversion, retire la puce de Rex dans le hangar médical et s'échappe avec lui pendant que le vaisseau s'écrase sur une lune déserte. Elle y enterre ses anciens camarades et abandonne un de ses sabres, que Dark Vador retrouvera plus tard dans la neige, pendant que Rex, déserteur, et Ahsoka, devenue Fulcrum, survivent dans l'ombre de l'Empire naissant."
        ],
        enjeuxForceEtLore: [
            "The Clone Wars transforme des soldats anonymes en personnages bouleversants dotés d'une conscience, d'amitiés et de doutes, rendant la trahison de l'Ordre 66 infiniment plus cruelle.",
            "Le départ d'Ahsoka et les erreurs politiques du Conseil Jedi montrent comment l'Ordre s'est éloigné de sa mission spirituelle en devenant un instrument militaire.",
            "La série explore la Force sous des angles inédits : sur Mortis, le Père, la Fille et le Fils incarnent l'équilibre entre lumière et obscurité, et Anakin y entrevoit son avenir de Dark Vador. Les Sœurs de la Nuit de Dathomir, le temple Jedi bâti sur un sanctuaire Sith ou les visions de Yoda élargissent la mythologie bien au-delà du duel classique entre Jedi et Sith. Ces arcs donnent aussi une profondeur nouvelle aux films : l'amitié d'Anakin et Obi-Wan, l'enseignement d'Ahsoka ou le respect entre Rex et ses généraux expliquent pourquoi l'Ordre 66 brise autant de destins d'un seul coup.",
            "Elle suit aussi les destins brisés par la guerre : Ventress cherche une rédemption, Maul reconstruit un empire criminel par pure haine, Satine meurt pour ses idéaux pacifistes et les clones découvrent les puces inhibitrices sans pouvoir empêcher l'Ordre 66. En humanisant tous les camps, la série fait de la chute de la République une tragédie collective plutôt qu'un simple complot de Palpatine. La neutralité de Mandalore et la chute de Satine montrent enfin comment la guerre écrase même ceux qui refusent de choisir un camp, thème que la saga reprendra jusqu'à la Résistance."
        ],
        personnagesEtLieux: [
            { nom: "Ahsoka Tano", role: "Padawan fougueuse devenue une guerrière lucide et libre après son départ de l'Ordre Jedi." },
            { nom: "Capitaine Rex & Fives", role: "Commandant emblématique de la 501e et soldat clone qui a percé le secret des puces inhibitrices." },
            { nom: "Maul, Asajj Ventress & Bo-Katan Kryze", role: "Ancien apprenti Sith bâtisseur d'empire criminel, ancienne acolyte de Dooku et héritière mandalorienne." },
            { nom: "Général Grievous & Duchesse Satine", role: "Général cyborg chasseur de Jedi et dirigeante pacifiste de Mandalore." },
            { nom: "Mandalore, Mortis, Umbara & Coruscant", role: "Les mondes clés des batailles, visions et intrigues de la guerre." },
            { nom: "Anakin Skywalker & Obi-Wan Kenobi", role: "Le duo de généraux le plus célèbre de la République, frères d'armes inséparables pendant la guerre, dont la complicité rendra leur affrontement de Mustafar encore plus déchirant quelques années plus tard." },
            { nom: "Padmé Amidala & Bail Organa", role: "Sénateurs de Naboo et d'Alderaan, ils défendent la diplomatie et les libertés au Sénat pendant que la guerre concentre les pouvoirs, préparant en secret les fondations de la future Rébellion." },
            { nom: "Mère Talzin & Savage Opress", role: "Matriarche des Sœurs de la Nuit de Dathomir et frère de Maul transformé en guerrier monstrueux, ils incarnent une magie de la Force ancienne, vengeresse et étrangère aux Jedi comme aux Sith." }
        ]
    },
    {
        id: "episode-3",
        num: "06",
        categorie: "films",
        titre: "Épisode III : La Revanche des Sith",
        anneeSortie: "2005",
        chronologieGalactique: "19 av. BY (Fin de la Guerre des Clones & Naissance de l'Empire)",
        heros: "Obi-Wan Kenobi, Anakin Skywalker (Dark Vador), Padmé Amidala & Yoda",
        factionEnnemie: "Darth Sidious / Palpatine, Dark Vador & L'Empire Galactique naissant",
        relique: "Les Sabres d'Anakin et d'Obi-Wan & Les Jumeaux Skywalker",
        citation: "« C'est ainsi que meurt la liberté... sous un tonnerre d'applaudissements. »",
        epoque: "Chute de la République et des Jedi — Coruscant, Utapau, Kashyyyk & Mustafar",
        image: "",
        couleurPrincipale: "#ef4444",
        couleurSecondaire: "#f97316",
        couleurGlow: "rgba(239, 68, 68, 0.26)",
        contexte: [
            "Après trois années d'une Guerre des Clones épuisante qui a ravagé des centaines de mondes, la République touche à la victoire finale mais sort exsangue du conflit. Le Chancelier Suprême Palpatine a accumulé des pouvoirs d'urgence quasi absolus et refuse de les restituer.",
            "Au sein du Conseil Jedi, la méfiance envers les intentions de Palpatine atteint son paroxysme, tandis que la relation entre le Conseil et Anakin Skywalker se tend dangereusement à mesure que Palpatine flatte l'orgueil du jeune Jedi."
        ],
        histoirePasse: [
            "Au-dessus de Coruscant, le général droïde Grievous a capturé le Chancelier Palpatine à bord de son vaisseau amiral. Anakin Skywalker et Obi-Wan Kenobi mènent une mission de sauvetage périlleuse : ils affrontent à nouveau le Comte Dooku et, sur l'incitation glaçante de Palpatine, Anakin exécute froidement Dooku désarmé, franchissant un nouveau palier vers l'obscurité.",
            "De retour sur Coruscant, Padmé annonce à Anakin qu'elle est enceinte. Mais très vite, Anakin est assailli de visions nocturnes dans lesquelles Padmé meurt en couches — exactement comme il avait vu mourir sa mère trois ans plus tôt. Obsédé par l'idée de vaincre la mort, Anakin cherche des réponses dans les archives restreintes des Jedi, d'autant plus frustré que le Conseil l'admet en son sein à la demande de Palpatine tout en lui refusant le rang de Maître.",
            "Profitant de ce désespoir, Palpatine lui raconte la légende de Darth Plagueis le Sage, un Seigneur Sith capable d'empêcher ceux qu'il aimait de mourir, puis finit par révéler sa véritable identité : il est Darth Sidious, le Seigneur Noir des Sith. Anakin dénonce d'abord Palpatine à Mace Windu, mais lorsque Mace Windu et trois maîtres Jedi tentent d'arrêter le Chancelier et que Windu s'apprête à lui porter le coup fatal, Anakin choisit de sauver le seul être qui prétend pouvoir sauver Padmé : il tranche la main de Windu, laissant Sidious le foudroyer à mort.",
            "Anakin prête alors serment d'allégeance à Darth Sidious et reçoit son nom Sith : Dark Vador. Immédiatement, Palpatine déclenche l'Ordre 66 : partout dans la galaxie, les soldats clones exécutent leurs généraux Jedi sans hésitation, tandis que Vador mène la 501e légion à l'assaut du Temple Jedi sur Coruscant et massacre jusqu'aux jeunes novices.",
            "Devant un Sénat manipulé et terrorisé par le prétendu complot Jedi, Palpatine proclame la transformation de la République en premier Empire galactique. Yoda échoue de justesse à vaincre Sidious dans l'hémicycle du Sénat et part en exil, tandis qu'Obi-Wan découvre avec horreur les enregistrements de la trahison d'Anakin et rejoint Padmé sur la planète volcanique de Mustafar.",
            "Sur Mustafar, persuadé qu'Obi-Wan et Padmé l'ont trahi, Vador étrangle Padmé par la Force avant d'affronter Obi-Wan dans un duel titanesque au-dessus des fleuves de lave. Obi-Wan finit par trancher les jambes et le bras gauche de Vador, qui est gravement brûlé par la lave avant d'être secouru par Palpatine et enfermé dans son armure noire respiratoire. Sur Polis Massa, Padmé met au monde des jumeaux, Luke et Leïa, avant de s'éteindre ; Obi-Wan et Yoda séparent alors les enfants pour les cacher — Leïa chez Bail Organa sur Alderaan et Luke chez Owen et Beru Lars sur Tatooine.",
            "Pendant ce temps, la guerre des clones touche à sa fin sur plusieurs fronts : sur Utapau, Obi-Wan traque le général Grievous jusque dans les cités-puits et finit par l'abattre au blaster après un combat acharné, tandis que sur Kashyyyk, Yoda défend les Wookiees aux côtés de Tarfful et Chewbacca. Mais la victoire n'a aucun goût : lorsque l'Ordre 66 tombe, le commandant Cody, qui servait Obi-Wan depuis des années, ordonne sans hésiter de tirer sur son propre général, et les Jedi disséminés dans la galaxie sont abattus par les soldats qu'ils menaient au combat. Seuls quelques-uns, comme Yoda et Obi-Wan, échappent au piège grâce à leur vigilance ou à la loyauté de rares clones.",
            "Les conséquences de cette chute se mettent en place en silence. Sur Naboo, Padmé est enterrée avec les honneurs, un pendentif de japor entre les mains, pendant que l'Empereur supervise déjà la construction d'une station de combat gigantesque aux côtés de Tarkin et du nouveau Dark Vador. Bail Organa fait effacer la mémoire de C-3PO pour protéger le secret des jumeaux, mais conserve R2-D2 intact, et Obi-Wan emporte le sabre laser d'Anakin sur Tatooine en attendant le jour où Luke pourra le recevoir. Dans son exil, Yoda lui enseigne aussi à communier avec l'esprit de Qui-Gon Jinn : la voie des Jedi n'est pas éteinte, elle attend simplement son heure, cachée dans deux enfants séparés."
        ],
        enjeuxForceEtLore: [
            "La Revanche des Sith montre comment une démocratie peut basculer dans la dictature avec le consentement d'une population effrayée, et comment le désir possessif de sauver un être aimé peut conduire un héros à détruire tout ce qu'il défendait.",
            "L'ironie tragique d'Anakin réside dans le fait que c'est sa propre chute dans le Côté Obscur qui précipite la mort de Padmé qu'il cherchait désespérément à éviter.",
            "L'épisode expose aussi l'aveuglement de l'Ordre Jedi, devenu une institution militaire trop proche du pouvoir pour percevoir le piège qui se referme sur elle. En envoyant ses chevaliers commander des clones, le Conseil trahit peu à peu sa vocation de gardien de la paix et nourrit la méfiance du public. Sidious n'a pas seulement vaincu les Jedi par la force : il les a poussés à compromettre leurs principes, jusqu'à ce que leur chute paraisse légitime aux yeux de la galaxie. Le procès de Palpatine n'aura jamais lieu, car les Jedi, en tentant de l'arrêter sans mandat, offrent à Sidious le prétexte parfait pour les présenter comme des traîtres.",
            "Pourtant, la naissance de Luke et Leïa transforme la défaite en promesse. La prophétie de l'Élu reste inachevée, mais l'espoir survit hors des institutions, porté par des familles discrètes et par Yoda et Obi-Wan en exil. Le film relie ainsi directement la prélogie à la trilogie originale : l'Empire naît dans les applaudissements, tandis que les graines de la Rébellion et du retour des Jedi sont semées en secret. Les enfants Skywalker incarnent les deux versants de cet espoir : la diplomatie et la révolte politique pour Leïa, la voie Jedi pour Luke."
        ],
        personnagesEtLieux: [
            { nom: "Darth Sidious / Palpatine", role: "Architecte patient de la chute de la République et fondateur de l'Empire galactique." },
            { nom: "Dark Vador (Anakin)", role: "Ancien héros de la République brisé par ses peurs et enfermé dans son armure iconique." },
            { nom: "Obi-Wan Kenobi & Yoda", role: "Derniers grands piliers de l'Ordre Jedi qui organisent la survie des jumeaux Skywalker." },
            { nom: "Mace Windu & Général Grievous", role: "Maître Jedi tombé face à la trahison d'Anakin et chef militaire cyborg vaincu par Obi-Wan sur Utapau." },
            { nom: "Coruscant, Utapau & Mustafar", role: "Le Temple Jedi en flammes, la planète des gouffres et l'enfer volcanique du duel final." },
            { nom: "Padmé Amidala", role: "Sénatrice de Naboo et épouse secrète d'Anakin, elle voit la République mourir sous les applaudissements et donne naissance aux jumeaux avant de s'éteindre, brisée par la chute de son mari." },
            { nom: "Bail Organa", role: "Sénateur d'Alderaan loyal à la démocratie, il sauve Yoda et Obi-Wan, assiste impuissant à la naissance de l'Empire, puis adopte Leïa et prépare en secret les fondations de la Rébellion." },
            { nom: "Kashyyyk & Polis Massa", role: "La planète forestière des Wookiees, où Yoda échappe à l'Ordre 66 grâce à Chewbacca et Tarfful, et l'astéroïde médical isolé où naissent Luke et Leïa, loin des yeux de l'Empire." }
        ]
    },
    {
        id: "jedi-fallen-order-survivor",
        num: "07",
        categorie: "jeux",
        titre: "Star Wars Jedi: Fallen Order & Survivor (Jeux)",
        anneeSortie: "2019 & 2023",
        chronologieGalactique: "14–9 av. BY (La traque de l'Inquisitorius)",
        heros: "Cal Kestis, BD-1, Cere Junda, Greez Dritus & Merrin",
        factionEnnemie: "L'Inquisitorius (Seconde Sœur), Dagan Gera & Bode Akuna",
        relique: "L'Holocron de Bogano & La Planète Cachée Tanalorr",
        citation: "« L'échec n'est pas la fin. C'est une étape nécessaire du chemin. »",
        epoque: "Survie des Jedi sous l'Empire — Bracca, Bogano, Dathomir, Koboh & Tanalorr",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#22c55e",
        couleurGlow: "rgba(56, 189, 248, 0.25)",
        contexte: [
            "Cinq ans après l'Ordre 66, l'Empire galactique consolide sa domination tandis que les Inquisiteurs — d'anciens Jedi corrompus et torturés par Dark Vador — traquent sans relâche les survivants de la purge.",
            "Caché parmi les ferrailleurs de la planète Bracca, le jeune Cal Kestis survit en dissimulant son passé de Padawan et en portant le traumatisme du sacrifice de son maître Jaro Tapal."
        ],
        histoirePasse: [
            "Dans Jedi: Fallen Order (14 av. BY), Cal Kestis est contraint d'utiliser la Force pour sauver son ami Prauf d'une chute mortelle sur Bracca. Repéré par les sondes impériales, il est aussitôt traqué par la Seconde Sœur (Trilla Suduri) et la Neuvième Sœur. Secouru par l'ancienne Jedi Cere Junda et le pilote lateron Greez Dritus à bord du Stinger Mantis, accompagné de l'adorable droïde BD-1, Cal découvre les enregistrements du maître Jedi Eno Cordova concernant un Holocron contenant la liste de tous les enfants sensibles à la Force de la galaxie.",
            "Pour ouvrir le sanctuaire de Bogano, Cal explore les tombeaux de l'antique civilisation Zeffo, retourne sur Kashyyyk pour aider la résistance wookiee de Saw Gerrera, et affronte ses propres démons sur Dathomir où il forge une alliance précieuse avec la Sœur de la Nuit Merrin. Après avoir reconstruit son sabre laser brisé sur Ilum et vaincu Trilla dans la forteresse sous-marine de Nur, Cal échappe de justesse à Dark Vador et choisit finalement de détruire l'Holocron afin de laisser ces enfants grandir en paix plutôt que d'en faire des cibles pour l'Empire.",
            "Cinq ans plus tard, dans Jedi: Survivor (9 av. BY), Cal mène des opérations de sabotage contre l'Empire au prix d'un épuisement moral croissant. Sur la planète frontière de Koboh, il découvre un ancien droïde de la Haute République nommé Zee et le Jedi Dagan Gera, libéré d'une cuve de bacta mais consumé par son obsession pour Tanalorr — une planète cachée au-delà d'une nébuleuse mortelle qu'il voulait transformer en bastion Jedi.",
            "Alors que Cal, Merrin, Cere et Greez envisagent de faire de Tanalorr un sanctuaire sûr pour le réseau clandestin « Le Passage », un coup de théâtre brise l'équipe : Bode Akuna, un nouveau compagnon d'armes devenu proche de Cal, se révèle être un ancien Jedi caché travaillant secrètement comme espion pour le Bureau de la Sécurité Impériale afin de protéger sa jeune fille Kata.",
            "La trahison de Bode attire l'Empire sur Jedha, entraînant un assaut dévastateur au cours duquel Cere Junda trouve la mort après un duel héroïque contre Dark Vador. Dévasté par le chagrin et luttant contre l'appel du Côté Obscur, Cal poursuit Bode jusqu'à Tanalorr, le vainc dans un duel déchirant, et choisit aux côtés de Merrin d'adopter et de protéger la petite Kata sur Tanalorr.",
            "Le parcours de Cal est d'abord celui d'un deuil. Sur Bracca, il revit sans cesse la mort de son maître Jaro Tapal, tué par ses propres clones pendant l'Ordre 66 après lui avoir confié son sabre et une dernière consigne : survivre. Sa psychométrie, ce don qui lui fait revivre les souvenirs attachés aux objets, rend chaque champ de bataille insupportable. En face de lui, Trilla Suduri n'est pas née monstre : ancienne Padawan de Cere, torturée par l'Inquisitorius jusqu'à briser son esprit, elle est le miroir de ce que Cal aurait pu devenir. Merrin porte une blessure comparable, ses sœurs de la nuit ayant été massacrées par Grievous pendant la guerre des clones, et c'est cette douleur partagée qui soude l'équipage du Mantis.",
            "Dans Survivor, le miroir se déplace : Dagan Gera, Jedi de la Haute République consumé par son obsession de Tanalorr, montre à Cal ce que devient un chevalier qui refuse de lâcher prise, tandis que Bode, qui a caché sa fille Kata et sa propre sensibilité à la Force, trahit par peur de la perdre. Lors de leur affrontement final, Cal laisse même le Côté Obscur l'envahir un instant, et c'est Merrin qui le ramène. En recueillant Kata et en ouvrant Tanalorr aux réfugiés du Passage, l'équipage transforme le rêve égoïste de Dagan en sanctuaire partagé, pendant que les archives sauvées par Cere sur Jedha préservent la mémoire des Jedi pour l'avenir."
        ],
        enjeuxForceEtLore: [
            "Le parcours de Cal Kestis illustre avec finesse la reconstruction après un traumatisme de guerre et la tentation du Côté Obscur lorsqu'on lutte seul contre un empire tout-puissant.",
            "La saga relie directement l'ère de la Haute République (Dagan Gera, Santari Khri, Tanalorr) à la résistance sous l'Empire et au réseau du Passage vu dans Obi-Wan Kenobi.",
            "La quête de l'holocron pose une question essentielle : faut-il reconstruire l'Ordre Jedi à tout prix, même en exposant des enfants sensibles à la Force à la traque impériale ? En détruisant l'holocron, Cal choisit de protéger des vies plutôt que de restaurer une institution, une leçon d'humilité que l'ancien Conseil n'avait pas su tirer. Survivre ne signifie plus seulement résister, mais savoir renoncer au passé pour laisser l'avenir libre. Ce choix oppose Cal à Cere, d'abord obsédée par la restauration de l'Ordre, avant qu'elle ne comprenne elle aussi que les survivants comptent davantage que les symboles.",
            "Survivor prolonge cette réflexion à travers la famille choisie de Cal et le miroir que lui tend Bode, prêt à trahir pour protéger sa fille. Tanalorr n'est pas une fuite hors de la galaxie, mais la recherche d'un foyer où les survivants pourraient vivre sans se cacher. Les jeux montrent ainsi que l'attachement, condamné par l'ancien Ordre, peut devenir une force lorsqu'il protège sans posséder. Le jeu interroge ainsi ce que signifie être Jedi sans Temple, sans Conseil et sans règles imposées, lorsque seule la conscience guide encore les choix."
        ],
        personnagesEtLieux: [
            { nom: "Cal Kestis & BD-1", role: "Survivant de l'Ordre 66 devenu Chevalier Jedi résilient et son fidèle droïde explorateur." },
            { nom: "Cere Junda, Merrin & Greez", role: "Ancienne Maître Jedi, Sœur de la Nuit et pilote bourru formant l'équipage du Mantis." },
            { nom: "Trilla Suduri (Seconde Sœur)", role: "Ancienne Padawan de Cere brisée par la torture impériale." },
            { nom: "Dagan Gera & Bode Akuna", role: "Jedi déchu de la Haute République et père prêt à tout pour sauver sa fille." },
            { nom: "Bogano, Dathomir, Koboh & Tanalorr", role: "Les mondes mystérieux des Zeffo, des Sœurs de la Nuit et du refuge caché." },
            { nom: "Eno Cordova", role: "Maître Jedi archéologue disparu pendant la Purge, il a caché l'holocron des enfants sensibles à la Force et laissé derrière lui les indices qui guident Cal à travers les ruines zeffo." },
            { nom: "Kata Akuna", role: "Fille de Bode, sensible à la Force et raison de sa trahison, elle devient l'héritière innocente du drame et la promesse d'un avenir que Cal et Merrin veulent protéger." },
            { nom: "Zeffo & Nur", role: "La planète des tombes des sages zeffo, où Cal découvre les secrets de Cordova, et la lune océanique de la forteresse des Inquisiteurs, cœur de la traque impériale contre les Jedi." }
        ]
    },
    {
        id: "solo",
        num: "08",
        categorie: "films",
        titre: "Solo: A Star Wars Story",
        anneeSortie: "2018",
        chronologieGalactique: "13–10 av. BY (Règne de l'Empire)",
        heros: "Han Solo, Qi'ra, Chewbacca & Lando Calrissian",
        factionEnnemie: "L'Empire Galactique & Le Syndicat de l'Aube Écarlate",
        relique: "Le Faucon Millenium & Le Coaxium Brut",
        citation: "« Je vais te dire un truc : ne fais confiance à personne. »",
        epoque: "Pègre et contrebande sous l'Empire — Corellia, Mimban, Vandor & Kessel",
        image: "",
        couleurPrincipale: "#f59e0b",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(245, 158, 11, 0.24)",
        contexte: [
            "Sous la férule de l'Empire galactique, les chantiers navals tournent à plein régime pour alimenter la flotte impériale, tandis que les mondes pauvres et les bas-fonds sont contrôlés par de puissants syndicats criminels comme les Pykes, les Hutts ou l'Aube Écarlate.",
            "Dans cette galaxie impitoyable, la liberté s'achète à coups de crédits, de ruse et de prises de risques permanentes."
        ],
        histoirePasse: [
            "Sur les chantiers industriels de Corellia, deux jeunes orphelins des rues, Han et Qi'ra, tentent de fuir la misère en soudoyant un douanier impérial avec du coaxium volé. Au moment de franchir le barrage, Qi'ra est rattrapée tandis que Han parvient à passer seul ; n'ayant pas de nom de famille, un recruteur impérial l'enregistre sous le nom de « Han Solo ». Han s'engage dans l'académie impériale avec la promesse de devenir pilote et de revenir libérer Qi'ra.",
            "Trois ans plus tard, renvoyé de l'école de pilotage pour indiscipline et versé dans l'infanterie sur la planète boueuse de Mimban, Han déserte pour rejoindre une bande de voleurs menée par Tobias Beckett. Jeté dans une fosse pour être dévoré par une « bête », Han découvre qu'il s'agit d'un Wookiee prisonnier nommé Chewbacca, parvient à lui parler dans sa langue et organise leur évasion commune, scellant une amitié indéfectible.",
            "Après le fiasco d'un braquage de train impérial sur la planète enneigée Vandor au cours duquel l'équipage de Beckett est décimé, ils doivent rendre des comptes à Dryden Vos, le lieutenant impitoyable du syndicat criminel de l'Aube Écarlate. À bord du yacht de Vos, Han retrouve Qi'ra, devenue une lieutenante raffinée mais marquée par les épreuves.",
            "Pour éponger leur dette, Beckett, Han, Chewbacca et Qi'ra recrutent le contrebandier et joueur flamboyant Lando Calrissian et son droïde activiste L3-37 afin d'utiliser le Faucon Millenium pour voler du coaxium brut dans les mines esclavagistes de Kessel. Au cours d'une fuite mémorable à travers le maelström d'Akkadese — le légendaire raid de Kessel accompli en moins de douze parsecs grâce à la carte de navigation téléchargée depuis L3-37 —, ils parviennent à raffiner le carburant sur Savareen.",
            "Sur Savareen, une cascade de trahisons éclate entre Beckett, Dryden Vos et Qi'ra : Qi'ra tue Vos pour sauver Han mais choisit de rester dans l'ombre de l'Aube Écarlate, contactant secrètement le véritable chef suprême du syndicat — Maul — tandis que Han abat Beckett avant que celui-ci ne tire. Après avoir remporté le Faucon Millenium face à Lando lors d'une partie de sabacc honnête, Han et Chewbacca mettent le cap vers Tatooine.",
            "Le casse de Kessel révèle aussi l'autre visage de la galaxie : les mines sont tenues par des esclaves, et c'est la révolte déclenchée par L3-37, droïde militante des droits des droïdes, qui permet l'évasion, au prix de sa destruction. Lando intègre alors sa mémoire au Faucon Millenium, ce qui explique l'ordinateur de navigation si particulier du vaisseau. Quant aux redoutables Cloud-Riders d'Enfys Nest, qui poursuivaient l'équipage depuis Vandor, ils ne sont pas des pirates ordinaires : ce sont des rebelles en formation, qui veulent le coaxium pour alimenter la résistance naissante contre l'Empire et les syndicats. La mort de Val sur Vandor et celle de Rio Durham aux commandes de leur vaisseau avaient déjà montré à Han le prix de cette vie de hors-la-loi.",
            "C'est ce qui donne son sens au choix final de Han : plutôt que de livrer le carburant raffiné à l'Aube Écarlate, il le remet à Enfys Nest, refusant de rejoindre sa rébellion mais accomplissant déjà, sans l'admettre, un acte de héros. Beckett, qui lui avait appris à ne faire confiance à personne, meurt en reconnaissant que Han a tiré le premier. Qi'ra, elle, s'enfonce dans l'organisation de Maul, dont le règne criminel depuis Dathomir pèsera sur la galaxie des années. Han et Chewbacca, désormais propriétaires du Faucon, mettent le cap sur Tatooine où un certain Jabba le Hutt recrute des contrebandiers : la dette qui le rattrapera un jour vient de naître."
        ],
        enjeuxForceEtLore: [
            "Solo montre la face quotidienne et rugueuse de l'occupation impériale loin des Jedi : enrôlement forcé, esclavage sur Kessel et règne des cartels.",
            "La révélation de Maul à la tête de l'Aube Écarlate relie directement la pègre galactique aux événements de The Clone Wars et Rebels.",
            "Le film raconte la naissance du cynisme de Han Solo : chaque trahison, de Beckett à Qi'ra, lui apprend à ne plus faire confiance, mais son amitié avec Chewbacca et son geste envers Enfys Nest montrent que son cœur n'a jamais complètement durci. Cette tension entre le contrebandier qui prétend ne penser qu'à lui et l'homme qui finit toujours par aider les autres deviendra le moteur de son parcours dans la trilogie originale. Sa rencontre avec Lando et le gain du Faucon Millenium au sabacc complètent ce portrait : Han devient le capitaine que la galaxie connaîtra, déjà endetté et déjà libre.",
            "Solo éclaire aussi l'économie criminelle de l'Empire, où le coaxium vaut plus que des vies et où les syndicats prospèrent sous le regard complaisant des autorités. Face à eux, les Cloud-Riders d'Enfys Nest annoncent déjà la Rébellion : des pillards apparents qui financent en réalité la résistance. Le film relie ainsi la pègre galactique à la naissance du soulèvement contre l'Empire. Qi'ra, elle, choisit l'ascension dans les syndicats plutôt que la fuite avec Han, montrant que l'Empire corrompt aussi par les promesses de pouvoir et de sécurité. Personne n'en sort vraiment innocent."
        ],
        personnagesEtLieux: [
            { nom: "Han Solo & Chewbacca", role: "Jeune contrebandier fougueux et guerrier Wookiee devenant partenaires à vie." },
            { nom: "Qi'ra & Tobias Beckett", role: "Femme forgée par la survie dans les syndicats et mentor cynique de Han." },
            { nom: "Lando Calrissian & L3-37", role: "Joueur élégant propriétaire initial du Faucon et droïde rebelle intégré à l'ordinateur du vaisseau." },
            { nom: "Dryden Vos & Maul", role: "Bras droit élégant et cruel de l'Aube Écarlate et maître secret du syndicat." },
            { nom: "Corellia, Vandor, Kessel & Savareen", role: "Les chantiers navals, les montagnes glacées, les mines et la planète de raffinage." },
            { nom: "Enfys Nest & les Cloud-Riders", role: "Jeune cheffe masquée des Cloud-Riders, elle passe pour une pirate redoutée alors qu'elle détourne les richesses des syndicats pour financer les débuts de la rébellion contre l'Empire." },
            { nom: "Val & Rio Durant", role: "Compagne de Beckett et pilote ardennien de l'équipe, ils meurent pendant le vol du train sur Vandor, première leçon brutale pour Han sur le prix des plans trop ambitieux." },
            { nom: "Mimban", role: "Planète boueuse ravagée par la guerre impériale, où Han, soldat malgré lui, rencontre Chewbacca dans une fosse et gagne sa liberté grâce à son courage et à sa débrouillardise." }
        ]
    },
    {
        id: "obi-wan-kenobi",
        num: "09",
        categorie: "series",
        titre: "Star Wars: Obi-Wan Kenobi (Série)",
        anneeSortie: "2022",
        chronologieGalactique: "9 av. BY (Dix ans après l'Ordre 66)",
        heros: "Obi-Wan Kenobi & La jeune Leïa Organa",
        factionEnnemie: "Dark Vador & Les Inquisiteurs Impériaux (Reva)",
        relique: "Le Sabre d'Obi-Wan & Le Réseau du Passage",
        citation: "« Tu n'as pas tué Anakin Skywalker. C'est moi qui l'ai fait. »",
        epoque: "L'exil et le deuil — Tatooine, Daiyu, Mapuzo & Jabiim",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#ef4444",
        couleurGlow: "rgba(56, 189, 248, 0.25)",
        contexte: [
            "Dix ans après la chute de la République, l'Empire règne par la terreur et l'Inquisitorius parcourt les mondes pour exterminer les derniers Jedi cachés.",
            "Sur Tatooine, Obi-Wan Kenobi mène une existence solitaire et austère sous le nom de Ben, veillant à distance sur le jeune Luke Skywalker tout en s'étant volontairement coupé de la Force pour éviter d'être détecté et par culpabilité face à la chute d'Anakin."
        ],
        histoirePasse: [
            "À l'insu du Grand Inquisiteur, la Troisième Sœur (Reva) — en réalité une ancienne novice du Temple Jedi ayant survécu au massacre de l'Ordre 66 et cherchant à approcher Dark Vador pour se venger — fait enlever la jeune princesse Leïa Organa, âgée de dix ans, sur Alderaan afin d'attirer Obi-Wan hors de sa cachette.",
            "Sollicité secrètement par le sénateur Bail Organa, Obi-Wan quitte à contrecœur Tatooine, retrouve Leïa dans les bas-fonds néon de la planète Daiyu et apprend avec stupeur de la bouche de Reva qu'Anakin Skywalker a survécu à Mustafar et commande désormais les armées impériales sous le nom de Dark Vador.",
            "Traqués par les Inquisiteurs, Obi-Wan et Leïa reçoivent l'aide de Tala Durith, une officière impériale repentie appartenant au « Passage », un réseau clandestin qui exfiltre les êtres sensibles à la Force. Sur la planète minière de Mapuzo, Obi-Wan affronte brièvement Dark Vador pour la première fois depuis dix ans : rouillé et brisé intérieurement, Obi-Wan est sévèrement brûlé et sauvé in extremis par Tala.",
            "Après une infiltration audacieuse dans la forteresse sous-marine de l'Inquisitorius sur Nur pour libérer Leïa à nouveau capturée, les réfugiés du Passage sont assiégés sur Jabiim par l'armada de Dark Vador. Tala se sacrifie héroïquement pour ralentir les stormtroopers, permettant aux réfugiés de fuir.",
            "Pour détourner le destroyer de Vador du vaisseau des réfugiés, Obi-Wan s'attire le Seigneur Sith sur une lune désertique voisine. Ayant retrouvé sa sérénité et sa pleine connexion avec la Force grâce au souvenir de Luke et Leïa, Obi-Wan livre un duel d'une intensité rare, brise la moitié du masque de Vador et voit le visage défiguré d'Anakin lui affirmer que c'est lui qui a tué Anakin Skywalker. En paix avec son passé, Obi-Wan regagne Tatooine, rencontre enfin le jeune Luke et voit apparaître l'esprit de son ancien maître Qui-Gon Jinn.",
            "Le duel sur la lune n'est pourtant pas la dernière épreuve : pendant qu'Obi-Wan affrontait Vador, Reva a découvert, dans un message de Bail Organa, l'existence d'un garçon caché sur Tatooine. Blessée et abandonnée par Vador, qui s'était servi d'elle, elle part achever sa vengeance sur le fils d'Anakin. Owen et Beru Lars défendent Luke avec un courage désespéré, et au moment de frapper l'enfant inconscient, Reva se voit elle-même, petite novice traquée dans le Temple, et renonce. Obi-Wan, arrivé trop tard pour le combat mais à temps pour la consoler, lui dit qu'elle a choisi la miséricorde et qu'elle est libre : pour la première fois depuis l'Ordre 66, quelqu'un échappe au cycle de la vengeance.",
            "Les conséquences de ces quelques jours traversent toute la suite de la saga. Vador, humilié une seconde fois par son ancien maître, voit son obsession bridée par l'Empereur, qui lui ordonne de cesser cette chasse personnelle. Leïa rentre sur Alderaan avec le souvenir d'un vieil homme bienveillant, ce qui expliquera, des années plus tard, sa confiance immédiate envers le « Ben Kenobi » du message de R2-D2. Obi-Wan, lui, cesse de se punir : il veille désormais sur Luke à distance, échange quelques mots avec Owen, et commence l'entraînement que Yoda lui avait confié, apprendre de Qui-Gon Jinn comment devenir un avec la Force tout en gardant sa conscience. Il garde ainsi, sans jamais s'éloigner vraiment, un œil sur la ferme des Lars."
        ],
        enjeuxForceEtLore: [
            "La série explique la profondeur du lien entre Obi-Wan et Leïa (qui nommera plus tard son propre fils Ben) et montre comment Obi-Wan passe d'un homme hanté par l'échec à un maître apaisé.",
            "La scène du masque brisé révèle la fracture intérieure irréversible entre Anakin Skywalker et Dark Vador.",
            "La série montre comment l'Empire traque les Jedi survivants grâce à l'Inquisitorius, en transformant d'anciens Padawans brisés en chasseurs de leurs semblables. Face à cette machine de terreur, le réseau du Passage incarne une résistance humble et clandestine, faite de passeurs, de planques et de sacrifices anonymes. Bien avant l'Alliance rebelle, ce sont ces gens ordinaires qui maintiennent l'espoir en vie, au péril de leur propre existence. Reva incarne le revers de cette traque : une survivante du Temple retournée contre les siens par la peur et la soif de vengeance, jusqu'à renoncer à tuer Luke.",
            "L'enfance de Luke et Leïa, élevés loin l'un de l'autre, donne aussi un poids nouveau à leur rencontre future. Obi-Wan comprend que son rôle n'est plus de combattre, mais de veiller, d'attendre et de transmettre. Son exil sur Tatooine devient un apprentissage de la patience, jusqu'à entendre enfin la voix de Qui-Gon, preuve que la Force répond à ceux qui cessent de se punir. La série prépare ainsi le vieil ermite de l'Épisode IV, apaisé et capable de guider Luke sans lui imposer le poids de son propre passé, ni ses regrets."
        ],
        personnagesEtLieux: [
            { nom: "Obi-Wan Kenobi", role: "Maître Jedi en exil qui surmonte son traumatisme pour protéger les enfants d'Anakin." },
            { nom: "Dark Vador & Reva", role: "Le Seigneur Sith impitoyable et l'Inquisitrice animée par une vengeance secrète." },
            { nom: "Jeune Leïa Organa", role: "Princesse d'Alderaan pleine d'esprit dont le courage réveille la flamme d'Obi-Wan." },
            { nom: "Tala Durith", role: "Agent infiltrée du Passage qui donne sa vie pour sauver les fugitifs." },
            { nom: "Tatooine, Daiyu, Nur & Jabiim", role: "Le désert de l'exil, la cité interlope, la forteresse des Inquisiteurs et la base du Passage." },
            { nom: "Owen & Beru Lars", role: "Oncle et tante de Luke sur Tatooine, ils le protègent des Inquisiteurs et tiennent Obi-Wan à distance, convaincus que l'enfant mérite une vie normale loin des Jedi et de la guerre." },
            { nom: "Bail & Breha Organa", role: "Parents adoptifs de Leïa sur Alderaan, ils l'élèvent comme une princesse tout en soutenant secrètement la résistance, et c'est Bail qui arrache Obi-Wan à son exil pour la secourir." },
            { nom: "Haja Estree & Roken", role: "Faux Jedi escroc de Daiyu devenu passeur courageux, et chef du réseau du Passage sur Jabiim, ils montrent que la résistance naît aussi chez les gens ordinaires et imparfaits." }
        ]
    },
    {
        id: "rebels",
        num: "10",
        categorie: "series",
        titre: "Star Wars Rebels (Série)",
        anneeSortie: "2014–2018",
        chronologieGalactique: "5–0 av. BY (L'équipage du Ghost)",
        heros: "Ezra Bridger, Kanan Jarrus, Hera Syndulla, Sabine Wren, Zeb & Chopper",
        factionEnnemie: "Grand Amiral Thrawn, Grand Inquisiteur & Dark Vador",
        relique: "Le Temple Jedi de Lothal & Le Monde entre les Mondes",
        citation: "« Si tu ne te bats que pour ta propre vie, alors ta vie ne vaut rien. »",
        epoque: "Éveil de l'Alliance Rebelle — Lothal, Atollon & Malachor",
        image: "",
        couleurPrincipale: "#22c55e",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(34, 197, 94, 0.24)",
        contexte: [
            "Cinq ans avant la bataille de Yavin, l'Empire galactique occupe et pille des mondes agricoles et industriels de la Bordure Extérieure comme Lothal pour alimenter ses usines d'armement.",
            "À bord du cargo modifié le Ghost, une petite équipe de résistants mène des coups de main contre les forces impériales et devient peu à peu l'une des étincelles fondatrices de l'Alliance rebelle."
        ],
        histoirePasse: [
            "Sur Lothal, le jeune orphelin débrouillard Ezra Bridger croise la route de l'équipage du Ghost : la pilote d'élite twi'lek Hera Syndulla, l'ancien Padawan survivant de l'Ordre 66 Kanan Jarrus, la guerrière et artiste mandalorienne Sabine Wren, le guerrier lasat Garazeb « Zeb » Orrelios et le droïde astromech espiègle Chopper. Perçevant la sensibilité d'Ezra à la Force, Kanan accepte de devenir son maître.",
            "En affrontant le Grand Inquisiteur, les sœurs inquisitrices, puis Dark Vador lui-même, l'équipage rejoint un réseau rebelle plus vaste coordonné par Ahsoka Tano (sous le nom de code Fulcrum). Sur l'ancien monde Sith de Malachor, Ezra, Kanan et Ahsoka affrontent Maul et Dark Vador : Kanan est rendu aveugle par Maul mais développe une perception spirituelle encore plus aiguë de la Force, tandis qu'Ahsoka affronte son ancien maître Vador dans les ruines du temple.",
            "Face à la montée de la Rébellion, l'Empire fait appel au Grand Amiral Thrawn, un brillant stratège chiss qui étudie la culture et l'art de ses adversaires pour anticiper leurs mouvements et inflige une lourde défaite aux rebelles sur la planète Atollon.",
            "Alors que l'équipage prépare la libération de Lothal, Hera est capturée par les forces impériales. Lors de l'opération de sauvetage, Kanan Jarrus retrouve brièvement la vue dans la Force et se sacrifie héroïquement en retenant l'explosion d'un dépôt de carburant pour permettre au vaisseau de ses amis de s'échapper.",
            "Guidé par les mystérieux loups de Lothal jusqu'au temple Jedi de la planète, Ezra pénètre dans le « Monde entre les Mondes » — un carrefour mystique reliant tous les temps et espaces de la Force —, d'où il sauve Ahsoka de son duel passé contre Vador tout en résistant à la tentation offerte par Palpatine.",
            "Dans la bataille finale de Lothal, Ezra attire le Grand Amiral Thrawn à bord de son destroyer stellaire Chimaera et appelle les purrgils — d'immenses baleines spatiales capables de voyager en hyperespace — qui emportent le vaisseau de Thrawn et Ezra loin dans une autre galaxie, libérant ainsi Lothal jusqu'après la chute de l'Empire.",
            "Autour de la famille du Ghost, la Rébellion prend forme par petites touches. Le capitaine Rex, clone vieillissant qui avait retiré sa puce inhibitrice, rejoint l'équipage et renoue avec Ahsoka, tandis que l'agent Kallus, après avoir survécu sur une lune glacée grâce à Zeb, devient secrètement un informateur sous le nom de code Fulcrum. Sabine Wren, elle, récupère le Sabre Noir, l'arme ancestrale des Mandaloriens, affronte sa propre famille sur Krownest et finit par confier la lame à Bo-Katan Kryze pour réunifier Mandalore. À l'échelle galactique, Mon Mothma fédère les cellules rebelles pendant que Saw Gerrera incarne une voie plus radicale, annonçant les tensions qui traverseront l'Alliance. Même Chopper, droïde vétéran de la guerre des clones récupéré par Hera, devient une pièce maîtresse de leurs opérations les plus risquées.",
            "L'épilogue, raconté par Sabine, montre ce que ce sacrifice a semé. Lothal, libérée, ne sera plus jamais reprise par l'Empire. Hera devient générale dans l'Alliance et élève Jacen, le fils qu'elle a eu avec Kanan, tandis que Zeb emmène Kallus découvrir Lira San, le monde caché des Lasats, achevant sa rédemption. Sabine veille sur Lothal en gardienne du foyer d'Ezra, jusqu'au jour où Ahsoka revient la chercher : il est temps de retrouver Ezra. Leur quête les mènera, des années plus tard, jusqu'à Peridea, l'autre galaxie où les purrgils ont exilé Ezra et Thrawn, reliant directement Rebels à la série Ahsoka. Car si Ezra a disparu, Thrawn aussi, et son retour éventuel reste une menace que la Nouvelle République ne peut pas ignorer."
        ],
        enjeuxForceEtLore: [
            "Rebels développe le versant mystique et écologique de la Force : les liens profonds avec les animaux (loups de Lothal, Bendu, purrgils) et le Monde entre les Mondes.",
            "La relation entre Kanan et Ezra incarne l'un des duos maître-élève les plus aboutis de Star Wars, fondé sur l'humilité et le don de soi.",
            "Rebels raconte la naissance concrète de l'Alliance rebelle : des cellules isolées qui apprennent à coopérer, à partager leurs ressources et à penser au-delà de leur propre planète. La libération de Lothal devient le modèle de ce soulèvement, prouvant qu'un monde peut se libérer lui-même lorsque ses habitants cessent d'attendre un sauveur. Cette victoire locale annonce la guerre galactique ouverte qui mènera à Yavin et à Endor. Thrawn, en face, incarne un Empire plus intelligent et patient, qui étudie l'art et la culture de ses ennemis pour mieux les détruire de l'intérieur.",
            "La série fait aussi le pont entre les générations de Jedi : Ahsoka affronte son ancien maître devenu Dark Vador, Rex transmet la mémoire des clones, et Sabine brandit le sabre noir pour rallier Mandalore. L'héritage ne se transmet plus par un Ordre disparu, mais par des survivants qui choisissent de guider sans imposer. C'est cette transmission libre qui prépare directement les événements d'Ahsoka. Le sacrifice de Kanan et le départ d'Ezra avec les purrgils laissent une victoire inachevée, dont la résolution attendra des années, jusqu'à la série Ahsoka, bien plus tard."
        ],
        personnagesEtLieux: [
            { nom: "Ezra Bridger & Kanan Jarrus", role: "Apprenti de Lothal au grand cœur et Jedi survivant devenu un maître sage et aveugle." },
            { nom: "Hera Syndulla, Sabine Wren, Zeb & Chopper", role: "La famille choisie du Ghost qui bâtit l'Alliance rebelle." },
            { nom: "Grand Amiral Thrawn", role: "Génie tactique de la Marine impériale à la peau bleue et aux yeux rouges." },
            { nom: "Le Bendu & Maul", role: "Entité ancienne située au centre de la Force sur Atollon et rival obsessionnel d'Obi-Wan." },
            { nom: "Lothal, Atollon & Malachor", role: "La planète natale d'Ezra, la base rebelle secrète et le sanctuaire Sith." },
            { nom: "Agent Kallus", role: "Officier du BSI chargé de traquer les Spectres, il découvre l'honneur des rebelles sur la lune de Bahryn, devient l'informateur Fulcrum, puis rejoint la Rébellion qu'il pourchassait autrefois." },
            { nom: "Ahsoka Tano", role: "Ancienne Padawan d'Anakin devenue agente de la rébellion sous le nom de Fulcrum, elle affronte Dark Vador sur Malachor et disparaît, avant de revenir guider Sabine des années plus tard." },
            { nom: "Mandalore & Dathomir", role: "Le monde natal des Mandaloriens, que Sabine tente de libérer avec le sabre noir, et la planète rouge des Sœurs de la Nuit, où Maul et les esprits anciens hantent encore les voyageurs." }
        ]
    },
    {
        id: "andor",
        num: "11",
        categorie: "series",
        titre: "Star Wars: Andor (Série)",
        anneeSortie: "2022–2025",
        chronologieGalactique: "5–0 av. BY (Naissance de l'Alliance Rebelle)",
        heros: "Cassian Andor, Luthen Rael, Mon Mothma & Bix Caleen",
        factionEnnemie: "Le Bureau de la Sécurité Impériale (BSI) & Dedra Meero",
        relique: "Le Manifeste de Nemik & Le Réseau Clandestin de Luthen",
        citation: "« L'oppression est le masque de la peur. Souvenez-vous-en. »",
        epoque: "Les rouages sombres de l'Empire — Ferrix, Aldhani, Narkina 5 & Coruscant",
        image: "",
        couleurPrincipale: "#f97316",
        couleurSecondaire: "#94a3b8",
        couleurGlow: "rgba(249, 115, 22, 0.24)",
        contexte: [
            "Cinq ans avant la bataille de Yavin, l'Empire galactique étend sa bureaucratie, ses chantiers militaires et sa surveillance policière sur toute la galaxie par l'intermédiaire du Bureau de la Sécurité Impériale (BSI).",
            "Il n'existe encore aucune Alliance rebelle structurée : seulement des réseaux d'espionnage clandestins, des financiers cachés au Sénat et des communautés ouvrières écrasées par les taxes et la répression."
        ],
        histoirePasse: [
            "Sur la planète industrielle de Ferrix, Cassian Andor est un homme désabusé qui survit de petits larcins tout en cherchant sa sœur disparue depuis son enfance sur Kenari. Après avoir abattu deux agents de sécurité corporatifs corrompus sur Morlana One, Cassian est traqué et recruté par Luthen Rael, un mystérieux collectionneur d'antiquités de Coruscant qui dirige dans l'ombre un réseau de sabotage rebelle.",
            "Luthen intègre Cassian à une cellule clandestine préparant le braquage de la garnison impériale d'Aldhani pendant le phénomène céleste de l'Œil. Aux côtés de Vel Sartha, Cinta Kaz et du jeune idéaliste Karis Nemik — auteur d'un manifeste lucidement écrit sur la mécanique de l'oppression —, Cassian réussit le casse de la paie trimestrielle d'un secteur entier, bien que Nemik succombe à ses blessures en lui léguant son manifeste.",
            "Humilié par ce vol, l'Empire durcit drastiquement les peines judiciaires dans toute la galaxie. Arrêté arbitrairement sur la planète touristique de Niamos sous une fausse identité, Cassian est condamné à six ans de travaux forcés dans la prison industrielle maritime de Narkina 5, où les détenus fabriquent sans le savoir des pièces destinées à l'Étoile de la Mort. Comprendant que personne ne sort jamais vivant de Narkina 5, Cassian convainc le contremaître Kino Loy de déclencher une révolte générale : des centaines de prisonniers s'évadent à la nage.",
            "Pendant ce temps, sur Coruscant, la sénatrice Mon Mothma risque sa fortune, sa réputation et sa famille pour transférer secrètement des fonds vers la rébellion naissante, tandis que l'inspectrice ambitieuse du BSI Dedra Meero assemble méthodiquement les indices reliant les attaques rebelles à un mystérieux chef nommé « Axis » (Luthen).",
            "Lorsque Maarva Andor, la mère adoptive de Cassian, meurt sur Ferrix, l'Empire transforme ses funérailles en piège pour capturer Cassian. Mais le discours holographique posthume de Maarva appelle les habitants de Ferrix à se dresser contre l'Empire, déclenchant une insurrection populaire. Cassian sauve son amie Bix Caleen des tortures du BSI et rejoint définitivement Luthen Rael en lui demandant de le tuer ou de l'engager pleinement dans la guerre contre l'Empire.",
            "Les années suivantes transforment Cassian en agent de terrain de Luthen, envoyé de Mina-Rau à Coruscant pendant que Mon Mothma finance la rébellion sous le nez de sa propre famille et que Dedra Meero resserre l'étau du BSI autour du réseau Axis. Sur Ghorman, l'Empire provoque délibérément un massacre de manifestants pour justifier l'extraction du kalkite nécessaire à l'Étoile de la Mort : Syril Karn, manipulé depuis des années, comprend enfin qu'il a servi de pion et meurt dans la confusion, tandis que Cassian exfiltre Mon Mothma après son discours au Sénat dénonçant Palpatine. La sénatrice rejoint publiquement la Rébellion, et le massacre de Ghorman devient le symbole qui pousse de nombreux mondes à résister.",
            "À Coruscant, l'agent double Lonni Jung révèle à Luthen l'existence d'une super-arme impériale avant d'être éliminé par celui-ci, puis Dedra arrête Luthen, qui se poignarde pour ne pas parler. Kleya Marki s'infiltre à l'hôpital pour achever son mentor et empêcher l'Empire de l'interroger, avant d'être exfiltrée par Cassian, Melshi et K-2SO, le droïde de sécurité impérial reprogrammé. Dedra, discréditée pour avoir agi sans autorisation, finit prisonnière sur Narkina 5, tandis que Bix quitte Cassian pour qu'il continue le combat et élève seule leur enfant. Cassian rejoint alors la base de Yavin 4, d'où il partira bientôt vers l'anneau de Kafrene, première étape de la mission qui deviendra Rogue One, sans savoir qu'il n'en reviendra pas."
        ],
        enjeuxForceEtLore: [
            "Andor offre un regard adulte, politique et réaliste sur la genèse de la Rébellion : sans sabre laser, la liberté se gagne par le renseignement, le financement secret, les compromis moraux et le courage collectif.",
            "Le monologue de Luthen Rael sur le prix personnel de la clandestinité compte parmi les pages les plus marquantes de tout l'univers Star Wars.",
            "La série montre aussi comment un régime autoritaire fabrique lui-même ses opposants : surveillance généralisée, peines disproportionnées, travail forcé et propagande transforment des gens ordinaires en rebelles. Ferrix, Narkina 5 ou Ghorman ne sont pas de simples décors, mais des démonstrations concrètes de la violence quotidienne de l'Empire. Face à elle, la résistance n'a rien de romantique : elle exige de mentir, de voler, de tuer parfois, et d'accepter que certains combats ne seront jamais reconnus. Andor redonne ainsi un poids politique et moral à la Rébellion que les films, centrés sur les héros, laissaient souvent en arrière-plan.",
            "Son impact sur la saga est considérable, car elle rend Rogue One et Un nouvel espoir plus poignants : derrière les plans de l'Étoile de la Mort, il y a des années de sacrifices anonymes, de réseaux clandestins et de vies brisées. Le discours de Mon Mothma, le massacre de Ghorman et la mort de Luthen montrent que la liberté ne naît pas d'un seul acte héroïque, mais d'une accumulation de refus. Sans Jedi ni prophétie, Andor prouve que la Force de Star Wars peut aussi résider dans la solidarité, la mémoire des morts et le courage de dire non."
        ],
        personnagesEtLieux: [
            { nom: "Cassian Andor", role: "Survivant solitaire de Ferrix qui devient un révolutionnaire lucide et déterminé." },
            { nom: "Luthen Rael", role: "Stratège de l'ombre qui sacrifie sa paix intérieure pour allumer l'incendie rebelle." },
            { nom: "Mon Mothma", role: "Sénatrice de Chandrila menant un double jeu périlleux au cœur même de Coruscant." },
            { nom: "Dedra Meero & Syril Karn", role: "Enquêtrice impériale redoutable et ancien inspecteur obsessionnel." },
            { nom: "Maarva Andor, Bix Caleen & Kino Loy", role: "Figures humaines bouleversantes de Ferrix et de la prison de Narkina 5." },
            { nom: "Kleya Marki", role: "Assistante de Luthen et opératrice clandestine d'une efficacité redoutable, elle protège le réseau Axis, transmet les ordres les plus dangereux et assume les décisions que personne d'autre ne veut prendre." },
            { nom: "Lonni Jung", role: "Officier du BSI devenu taupe de Luthen au cœur de l'appareil impérial, il risque sa vie et sa famille pour transmettre les secrets qui permettront de découvrir l'Étoile de la Mort." },
            { nom: "Ghorman", role: "Monde riche et fier de tisserands, écrasé par l'Empire qui provoque un massacre pour exploiter son kalkite ; son martyre devient un symbole majeur du réveil galactique contre Palpatine." }
        ]
    },
    {
        id: "rogue-one",
        num: "12",
        categorie: "films",
        titre: "Rogue One: A Star Wars Story",
        anneeSortie: "2016",
        chronologieGalactique: "0 av. BY (Juste avant la Bataille de Yavin)",
        heros: "Jyn Erso, Cassian Andor, K-2SO, Chirrut Îmwe & Baze Malbus",
        factionEnnemie: "L'Empire Galactique, Orson Krennic & Dark Vador",
        relique: "Les Plans de l'Étoile de la Mort",
        citation: "« Les rébellions sont construites sur l'espoir. »",
        epoque: "Juste avant Un nouvel espoir — Lah'mu, Wobani, Jedha, Eadu & Scarif",
        image: "",
        couleurPrincipale: "#10b981",
        couleurSecondaire: "#f43f5e",
        couleurGlow: "rgba(16, 185, 129, 0.24)",
        contexte: [
            "Alors que la Guerre Civile Galactique s'apprête à éclater au grand jour, l'Empire galactique finalise son projet le plus secret : l'Étoile de la Mort, une station de combat gigantesque alimentée par des cristaux kyber et capable d'anéantir une planète entière.",
            "Du côté de la Rébellion naissante sur Yavin 4, les dirigeants restent divisés entre ceux qui craignent une défaite totale et les combattants de l'ombre prêts à tout pour percer les secrets de l'Empire."
        ],
        histoirePasse: [
            "Des années après que son père Galen Erso, brillant ingénieur, a été arraché de force à sa famille sur Lah'mu par le directeur impérial Orson Krennic pour achever l'Étoile de la Mort, la jeune Jyn Erso survit en marginale avant d'être libérée d'un convoi pénitentiaire par l'Alliance rebelle.",
            "Le commandement rebelle confie à Jyn et à l'officier de renseignement Cassian Andor — accompagné du droïde impérial reprogrammé K-2SO — la mission de retrouver le pilote déserteur Bodhi Rook sur la lune sacrée de Jedha, détenu par le chef rebelle radical Saw Gerrera.",
            "Sur Jedha, où l'Empire pille les cristaux kyber d'un ancien temple Jedi, Jyn rencontre les gardiens Chirrut Îmwe et Baze Malbus et découvre un message holographique de son père : Galen révèle qu'il a volontairement dissimulé une faille critique dans le réacteur de l'Étoile de la Mort et que les plans complets se trouvent dans les archives impériales de Scarif.",
            "Après un tir d'essai dévastateur de l'Étoile de la Mort qui détruit la cité sainte de Jedha et la mort tragique de Galen lors d'un raid aérien sur la base scientifique d'Eadu, le Conseil rebelle refuse de lancer une offensive sur Scarif. Jyn, Cassian et une poignée de volontaires décident alors de désobéir et partent mener une opération suicide sous l'indicatif « Rogue One ».",
            "Grâce à une diversion audacieuse au sol et à l'arrivée inattendue de la flotte rebelle de l'amiral Raddus en orbite, Jyn et Cassian parviennent à s'infiltrer dans la tour de données de Scarif, à extraire les plans et à les transmettre par antenne vers la flotte avant d'être submergés par le tir orbital ordonné par Tarkin. À bord du croiseur amiral, les soldats rebelles se sacrifient dans un couloir sombre face à la fureur de Dark Vador pour permettre à la corvette Tantive IV de s'échapper avec les plans confiés à la princesse Leïa.",
            "Sur Scarif, chaque membre de l'équipe paie le prix de la transmission : K-2SO se verrouille dans la chambre forte pour retenir les stormtroopers et permettre à Jyn d'atteindre les archives, Chirrut traverse un champ de tir en récitant son mantra pour actionner l'interrupteur de communication, Baze venge son ami avant de tomber à son tour, et Bodhi meurt en envoyant le message qui guide la flotte rebelle. En orbite, l'amiral Raddus fait percuter un destroyer impérial désemparé contre le bouclier planétaire pour ouvrir la brèche, tandis que Krennic, venu arrêter Jyn au sommet de la tour, est finalement tué par le tir même de l'Étoile de la Mort ordonné par Tarkin.",
            "Jyn et Cassian, blessés, se retrouvent sur la plage de Scarif et s'enlacent face à l'onde de choc qui ravage la base, sachant que les plans sont déjà entre les mains de la Rébellion. Leur sacrifice, comme celui de tout l'escadron Rogue One, reste presque anonyme : l'Alliance ne connaîtra jamais vraiment leurs noms, mais elle tient enfin la preuve qu'une faille existe dans l'arme impériale. En quelques heures, ces plans passeront de la frégate Profundity au Tantive IV, puis à R2-D2 sur Tatooine, reliant directement leur mission suicide à l'espoir incarné par Luke Skywalker et à la destruction de l'Étoile de la Mort quelques jours plus tard au-dessus de Yavin 4."
        ],
        enjeuxForceEtLore: [
            "Rogue One met en lumière le courage des combattants ordinaires de la Rébellion qui agissent dans l'ombre sans jamais voir la victoire finale.",
            "Le personnage de Chirrut Îmwe rappelle que la foi et l'écoute de la Force dépassent le seul cadre des Chevaliers Jedi.",
            "Le film interroge aussi la frontière entre rébellion légitime et extrémisme : Saw Gerrera, les ordres d'assassinat donnés à Cassian et les compromis de l'Alliance montrent que combattre un empire peut pousser à lui ressembler. Jyn, elle, passe du refus de s'engager à un choix libre et total, non par destinée ou par sang, mais parce qu'elle décide que l'espoir vaut le sacrifice. Cette trajectoire donne à Rogue One une gravité rare : ici, l'héroïsme n'est ni récompensé ni même connu, il consiste à transmettre une chance à des inconnus.",
            "Son impact sur la saga est de transformer un simple texte d'ouverture en tragédie fondatrice. La faille de l'Étoile de la Mort n'est plus un hasard d'ingénierie, mais l'acte de résistance d'un père, Galen Erso, prolongé par sa fille et par une équipe vouée à disparaître. L'apparition finale de Dark Vador, terrifiante, rappelle le prix de cette transmission, tandis que Leïa recevant les plans incarne l'espoir né du sacrifice. Rogue One relie ainsi les préquelles à la trilogie originale en donnant un visage humain à la Rébellion, durablement et profondément."
        ],
        personnagesEtLieux: [
            { nom: "Jyn Erso & Cassian Andor", role: "Fille de l'ingénieur Galen Erso et agent rebelle unis dans un sacrifice décisif." },
            { nom: "K-2SO & Bodhi Rook", role: "Droïde ex-impérial d'une franchise redoutable et pilote déserteur porteur du message de Galen." },
            { nom: "Chirrut Îmwe & Baze Malbus", role: "Guerrier aveugle dévoué à la Force et son compagnon pragmatique sur Jedha." },
            { nom: "Orson Krennic & Galen Erso", role: "Directeur ambitieux de l'armement impérial et scientifique contraint sabotant l'arme de l'intérieur." },
            { nom: "Jedha, Eadu & Scarif", role: "La lune des cristaux kyber, la planète pluvieuse des laboratoires et l'archipel des archives impériales." },
            { nom: "Saw Gerrera", role: "Vétéran des guerres clones devenu chef des Partisans sur Jedha, extrémiste paranoïaque mais lucide sur l'Empire, il a élevé Jyn avant de l'abandonner pour la protéger à sa manière brutale." },
            { nom: "Mon Mothma & Bail Organa", role: "Leaders politiques de l'Alliance rebelle sur Yavin 4, ils tentent de contenir les factions les plus radicales tout en préparant, dans l'ombre, le retour des Jedi et l'avenir de Leïa." },
            { nom: "Yavin 4", role: "Lune jungle abritant le Grand Temple massassi devenu base secrète de l'Alliance, d'où partiront les chasseurs qui détruiront l'Étoile de la Mort grâce aux plans volés sur Scarif." }
        ]
    },
    {
        id: "episode-4",
        num: "13",
        categorie: "films",
        titre: "Épisode IV : Un nouvel espoir",
        anneeSortie: "1977",
        chronologieGalactique: "0 BY (Bataille de Yavin)",
        heros: "Luke Skywalker, Princesse Leïa Organa, Han Solo, Obi-Wan Kenobi & Droïdes",
        factionEnnemie: "L'Empire Galactique, Grand Moff Tarkin & Dark Vador",
        relique: "Les Plans de l'Étoile de la Mort & R2-D2 / C-3PO",
        citation: "« Utilise la Force, Luke. Laisse tomber, fie-toi à ton instinct. »",
        epoque: "Guerre Civile Galactique — Tatooine, L'Étoile de la Mort & Yavin 4",
        image: "",
        couleurPrincipale: "#facc15",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(250, 204, 21, 0.25)",
        contexte: [
            "La galaxie vit sous le joug de l'Empire galactique, qui vient de dissoudre le Sénat impérial et compte sur sa nouvelle station de combat, l'Étoile de la Mort, pour imposer la soumission par la terreur.",
            "Porteuse des plans dérobés à Scarif, la princesse Leïa Organa d'Alderaan tente de rejoindre la base secrète de l'Alliance rebelle mais est interceptée au-dessus de Tatooine par le destroyer stellaire de Dark Vador."
        ],
        histoirePasse: [
            "Avant d'être capturée par les troupes de Dark Vador à bord du Tantive IV, Leïa confie les plans secrets de l'Étoile de la Mort et un message d'urgence au droïde astromech R2-D2, qui s'éjecte vers Tatooine avec son compagnon protocolaire C-3PO.",
            "Capturés par des Jawas puis revendus au fermier Owen Lars et à son neveu Luke Skywalker, les droïdes déclenchent l'intervention de Luke lorsqu'un fragment du message holographique de Leïa appelle au secours un certain Obi-Wan Kenobi. En partant à la recherche de R2-D2 dans le désert, Luke est sauvé des Tuskens par le vieil ermite Ben Kenobi, qui lui révèle avoir combattu aux côtés de son père Anakin pendant la Guerre des Clones, lui enseigne les principes de la Force et lui remet l'ancien sabre laser d'Anakin.",
            "Après que des stormtroopers impériaux à la recherche des plans ont massacré son oncle et sa tante, Luke décide d'accompagner Obi-Wan jusqu'à Alderaan pour remettre les plans à la Rébellion. Dans la cantina de Mos Eisley, ils engagent le contrebandier cynique Han Solo et son copilote wookiee Chewbacca à bord du Faucon Millenium.",
            "Arrivés dans le système d'Alderaan, ils découvrent que la planète a été entièrement pulvérisée par le superlaser de l'Étoile de la Mort sur ordre du Grand Moff Tarkin pour contraindre Leïa à parler. Happé par le rayon tracteur de la station, l'équipage s'infiltre dans la forteresse impériale, libère Leïa des blocs de détention et s'échappe de justesse après qu'Obi-Wan s'est sacrifié lors d'un duel au sabre laser contre son ancien disciple Dark Vador afin de permettre leur fuite.",
            "Grâce au traceur dissimulé par l'Empire sur le Faucon Millenium, l'Étoile de la Mort retrouve la base rebelle de Yavin 4 et s'apprête à la détruire. Les escadrons de chasseurs X-wing et Y-wing lancent une attaque désespérée contre l'étroit conduit d'évacuation thermique révélé par les plans : guidé par la voix spirituelle d'Obi-Wan et sauvé in extremis du chasseur de Vador par le retour surprise de Han Solo, Luke coupe son ordinateur de visée, fait confiance à la Force et détruit l'Étoile de la Mort.",
            "La victoire de Yavin a aussi un prix que la cérémonie de remise des médailles ne montre pas : Biggs Darklighter, l'ami d'enfance de Luke, et la plupart des pilotes rebelles sont morts dans les tranchées de l'Étoile de la Mort, et l'Alliance doit évacuer Yavin 4 avant que l'Empire ne revienne en force. Han Solo, récompensé, choisit de rester aux côtés de la Rébellion plutôt que de payer immédiatement sa dette à Jabba le Hutt, décision qui fera de lui un héros mais aussi une cible pour les chasseurs de primes. Luke, lui, a fait ses premiers pas de Jedi en écoutant la voix d'Obi-Wan, sans encore savoir que le pilote qu'il a affronté dans la tranchée est son propre père.",
            "Pour l'Empire, la destruction de sa super-arme est un revers humiliant : Dark Vador, projeté hors de la bataille par son chasseur endommagé, survit et devient obsédé par l'identité du pilote rebelle qui a utilisé la Force. Le Sénat impérial ayant été dissous par Palpatine, les gouverneurs régionaux et la peur de l'Étoile de la Mort devaient maintenir l'ordre, mais la victoire rebelle prouve à la galaxie que l'Empire n'est pas invincible. La guerre civile entre dans une nouvelle phase, plus dure : traquée de base en base, la Rébellion devra survivre jusqu'à ce que Luke, Leïa et Han deviennent les symboles de l'espoir retrouvé pour tous les mondes encore libres de la galaxie."
        ],
        enjeuxForceEtLore: [
            "Un nouvel espoir pose les fondations mythologiques de Star Wars : l'initiation du héros, la transmission entre générations et le triomphe de l'intuition spirituelle sur la machine de guerre.",
            "La disparition physique d'Obi-Wan révèle pour la première fois la capacité d'un Jedi à ne faire qu'un avec la Force.",
            "Le film oppose deux visions du pouvoir : d'un côté la doctrine Tarkin, qui croit gouverner par la peur d'une arme absolue ; de l'autre une Alliance fragile, diverse et presque désespérée, qui mise sur la confiance et le courage. La destruction d'Alderaan montre que la terreur impériale finit par retourner la galaxie contre elle, exactement comme Leïa l'avait prédit. Luke, en coupant son ordinateur de visée pour écouter la Force, choisit l'intuition et la foi contre la seule technologie, geste fondateur qui définit l'esprit même de Star Wars tout entier.",
            "Son impact dépasse largement la saga : Un nouvel espoir a révolutionné le cinéma de divertissement, les effets spéciaux, le merchandising et la culture populaire mondiale. Dans l'univers, il marque le basculement de la guerre civile galactique : l'Empire perd son arme ultime, la Rébellion devient un espoir crédible et Luke commence le chemin qui le mènera à affronter son père. Le film pose aussi les thèmes qui traverseront toutes les générations suivantes : transmission, rédemption, famille choisie et lutte d'individus ordinaires contre une machine de domination immense et écrasante."
        ],
        personnagesEtLieux: [
            { nom: "Luke Skywalker & Obi-Wan Kenobi", role: "Jeune idéaliste de Tatooine et vieux maître Jedi qui ouvre la voie de la Force." },
            { nom: "Princesse Leïa Organa", role: "Figure de proue courageuse et déterminée de l'Alliance rebelle." },
            { nom: "Han Solo, Chewbacca, R2-D2 & C-3PO", role: "L'équipage improvisé qui devient le cœur humain de la Rébellion." },
            { nom: "Dark Vador & Grand Moff Tarkin", role: "Le bras armé mystique de l'Empereur et le gouverneur impérial froid et impitoyable." },
            { nom: "Tatooine, L'Étoile de la Mort & Yavin 4", role: "Le point de départ désertique, la station-forteresse impériale et le temple jungle rebelle." },
            { nom: "Owen & Beru Lars", role: "Oncle et tante de Luke sur Tatooine, fermiers d'humidité qui l'ont élevé en le protégeant de son héritage, jusqu'à leur assassinat par les stormtroopers qui pousse Luke à quitter la planète." },
            { nom: "Biggs Darklighter & Wedge Antilles", role: "Pilotes rebelles de l'escadron Rouge pendant la bataille de Yavin : l'ami d'enfance de Luke y perd la vie, tandis que Wedge survivra et deviendra l'un des as de l'Alliance." },
            { nom: "Alderaan", role: "Monde pacifique et cultivé de Leïa et Bail Organa, sans armes, détruit d'un seul tir par l'Étoile de la Mort pour démontrer la puissance impériale et briser la résistance de la princesse." }
        ]
    },
    {
        id: "episode-5",
        num: "14",
        categorie: "films",
        titre: "Épisode V : L'Empire contre-attaque",
        anneeSortie: "1980",
        chronologieGalactique: "3 ap. BY (Bataille de Hoth)",
        heros: "Luke Skywalker, Han Solo, Princesse Leïa, Yoda & Lando Calrissian",
        factionEnnemie: "L'Empire Galactique, Dark Vador & Boba Fett",
        relique: "La Cité des Nuages & La Révélation sur Dark Vador",
        citation: "« Fais-le ou ne le fais pas. Il n'y a pas d'essai. »",
        epoque: "L'Empire reprend l'avantage — Hoth, Dagobah & Bespin",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#e2e8f0",
        couleurGlow: "rgba(56, 189, 248, 0.25)",
        contexte: [
            "Trois ans après la destruction de l'Étoile de la Mort, l'Empire galactique a lancé une contre-offensive massive qui a contraint l'Alliance rebelle à se réfugier dans une base souterraine sur la planète glacée de Hoth.",
            "Obsédé par la traque de Luke Skywalker — dont il a découvert l'identité —, Dark Vador déploie des milliers de droïdes sondes à travers la galaxie pour localiser les rebelles et attirer le jeune Jedi vers le Côté Obscur."
        ],
        histoirePasse: [
            "Lorsqu'un droïde sonde impérial repère la base Écho sur Hoth, l'Empire déclenche un assaut terrestre mené par les blindés quadripodes AT-AT. Tandis que Luke et l'escadron Rogue ralentissent l'avancée impériale, Han Solo, Leïa, Chewbacca et C-3PO fuient à bord du Faucon Millenium dont l'hyperpropulseur tombe en panne, les obligeant à se cacher dans un champ d'astéroïdes.",
            "De son côté, guidé par une apparition spectrale d'Obi-Wan Kenobi sur Hoth, Luke met le cap avec R2-D2 vers la planète marécageuse de Dagobah pour recevoir l'enseignement de Yoda, l'ancien Grand Maître de l'Ordre Jedi. D'abord déconcerté par l'apparence modeste de Yoda, Luke suit un entraînement rigoureux sur la maîtrise des émotions, la patience et la perception de la Force, mais échoue dans la grotte du Côté Obscur où il affronte une vision de Vador portant son propre visage.",
            "Pendant ce temps, pourchassés par la flotte impériale et par les chasseurs de primes engagés par Vador — dont Boba Fett —, Han et Leïa se rapprochent et s'avouent leur amour avant de chercher refuge dans la Cité des Nuages sur Bespin, administrée par Lando Calrissian, un vieil ami de Han. Mais Vador et Boba Fett y sont arrivés avant eux et contraignent Lando à livrer ses invités pour tendre un piège à Luke.",
            "Han Solo est torturé puis congelé dans un bloc de carbonite afin de tester le procédé destiné à Luke, avant d'être remis à Boba Fett pour être livré à Jabba le Hutt. Percevant la souffrance de ses amis à travers la Force, Luke interrompt prématurément sa formation malgré les avertissements de Yoda et d'Obi-Wan et s'envole vers Bespin.",
            "Alors que Lando change de camp et aide Leïa, Chewbacca et les droïdes à fuir vers le Faucon Millenium, Luke affronte Dark Vador dans les entrailles industrielles de la Cité des Nuages. Surclassé par la puissance et la maîtrise du Seigneur Sith, Luke perd sa main droite et son sabre laser, puis encaisse le choc absolu lorsque Vador lui révèle être son propre père et lui propose de renverser l'Empereur ensemble. Refusant de céder au Côté Obscur, Luke se laisse tomber dans le vide, est recueilli sous la cité par le Faucon Millenium et rejoint la flotte rebelle avec une prothèse cybernétique.",
            "L'évasion de Bespin ne règle rien : Han Solo, toujours prisonnier de la carbonite, est emporté par Boba Fett vers le palais de Jabba le Hutt sur Tatooine, où une prime colossale l'attend. Lando Calrissian, rongé par la culpabilité d'avoir livré ses amis, rejoint la Rébellion et promet à Leïa et Chewbacca de les aider à le retrouver. Luke, soigné à bord d'une frégate médicale rebelle, reçoit une main cybernétique qui lui rappelle à chaque instant son duel perdu et la révélation de Vador, tandis que R2-D2 réactive au dernier moment l'hyperpropulseur du Faucon Millenium, saboté par l'Empire, permettant au groupe d'échapper au destroyer de Vador au moment même où celui-ci croyait les tenir enfin.",
            "La défaite de Hoth et la perte de Han laissent la Rébellion dispersée et affaiblie, mais pas brisée : la flotte se regroupe loin des routes impériales pour préparer la contre-attaque. Luke sait qu'il doit achever sa formation auprès de Yoda sur Dagobah et affronter à nouveau Vador, cette fois en sachant qui il est vraiment, tandis qu'Obi-Wan et Yoda s'inquiètent de l'existence d'un « autre » espoir si Luke venait à succomber au Côté Obscur. Vador, de son côté, ne cherche plus seulement un pilote rebelle : il veut son fils à ses côtés pour renverser l'Empereur, et cette obsession familiale va désormais guider toute la guerre jusqu'à leur confrontation finale devant l'Empereur lui-même, sur la seconde Étoile de la Mort."
        ],
        enjeuxForceEtLore: [
            "L'Empire contre-attaque élève la philosophie de la Force à un niveau spirituel exigeant, montrant que la véritable force d'un Jedi réside dans le calme intérieur et non dans l'agressivité.",
            "La révélation de la filiation de Luke transforme le combat manichéen en tragédie intime où l'amour filial devient l'enjeu central de la saga.",
            "Le film approfondit aussi la question de l'échec : Luke part avant la fin de son entraînement, Han est capturé, la Rébellion fuit de base en base et les héros terminent blessés, séparés, sans victoire. Dagobah enseigne que la Force n'est pas un pouvoir à accumuler, mais une discipline de patience, de lâcher-prise et de connaissance de soi, symbolisée par la grotte où Luke affronte son propre visage sous le masque de Vador. C'est cette noirceur assumée, rare dans un film d'aventure, qui donne à L'Empire contre-attaque sa profondeur durable.",
            "Son impact sur la saga est immense : la révélation « Je suis ton père » transforme rétroactivement Un nouvel espoir et prépare la rédemption d'Anakin dans Le Retour du Jedi. Le film installe aussi les éléments devenus centraux : Yoda et sa philosophie, Boba Fett, les chasseurs de primes, la carbonite, Lando et la Cité des Nuages. En refusant une fin heureuse, il prouve qu'un épisode du milieu peut assombrir les héros pour mieux faire grandir le récit, modèle repris par d'innombrables suites depuis, partout dans le monde entier."
        ],
        personnagesEtLieux: [
            { nom: "Yoda", role: "Grand Maître Jedi exilé sur Dagobah qui enseigne la sagesse de la Force à Luke." },
            { nom: "Boba Fett", role: "Chasseur de primes silencieux et méthodique qui traque le Faucon Millenium jusqu'à Bespin." },
            { nom: "Lando Calrissian", role: "Administrateur de la Cité des Nuages pris au piège par l'Empire qui finit par rejoindre les rebelles." },
            { nom: "Hoth, Dagobah & Bespin", role: "Les plaines glacées de la bataille, les marais de l'entraînement et la cité flottante de la révélation." },
            { nom: "Luke Skywalker", role: "Jeune pilote rebelle devenu apprenti Jedi auprès de Yoda sur Dagobah, il affronte Vador à Bespin, perd une main et découvre la vérité sur son père, épreuve qui le fait mûrir brutalement." },
            { nom: "Dark Vador", role: "Seigneur Sith obsédé par la capture de Luke, il déploie la flotte impériale, torture Han pour attirer son fils et lui révèle leur lien en lui proposant de renverser l'Empereur ensemble." },
            { nom: "Han Solo & Princesse Leïa", role: "Contrebandier devenu héros rebelle et princesse en fuite, leur relation naît au cœur de la traque impériale avant que Han, livré à Boba Fett, ne soit congelé dans la carbonite à Bespin." }
        ]
    },
    {
        id: "star-wars-outlaws",
        num: "15",
        categorie: "jeux",
        titre: "Star Wars Outlaws (Jeu)",
        anneeSortie: "2024",
        chronologieGalactique: "3 ap. BY (Entre L'Empire contre-attaque et Le Retour du Jedi)",
        heros: "Kay Vess, Nix & ND-5",
        factionEnnemie: "Le Syndicat Zerek Besh, Sliro & L'Empire Galactique",
        relique: "Le Coffre-Fort de Canto Bight",
        citation: "« La galaxie appartient à ceux qui savent saisir leur chance. »",
        epoque: "L'âge d'or des syndicats criminels — Canto Bight, Toshara, Kijimi, Akiva & Tatooine",
        image: "",
        couleurPrincipale: "#f59e0b",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(245, 158, 11, 0.24)",
        contexte: [
            "Entre L'Empire contre-attaque et Le Retour du Jedi, l'Empire concentre l'essentiel de sa flotte militaire dans sa traque de l'Alliance rebelle, laissant un vide relatif dans la Bordure Extérieure dont profitent les grands syndicats du crime.",
            "Les Pykes, l'Aube Écarlate, le Cartel des Hutts et le clan Ashiga se disputent les routes de contrebande et les territoires tandis qu'une nouvelle organisation impitoyable, Zerek Besh, bouscule l'équilibre de la pègre."
        ],
        histoirePasse: [
            "Dans les quartiers pauvres de la cité casino de Canto Bight, la jeune voleuse débrouillarde Kay Vess et son fidèle petit compagnon alien Nix tentent d'obtenir leur indépendance en acceptant un cambriolage qui tourne au désastre dans le manoir de Sliro, le chef glacial de Zerek Besh.",
            "Traquée par la chasseuse de primes Vail Tormin et mise à prix à travers toute la galaxie, Kay vole le vaisseau Trailblazer et s'écrase sur la lune venteuse de Toshara, où elle doit naviguer entre les faveurs et les trahisons des différents cartels pour survivre.",
            "Approchée par le mystérieux Jaylen Vrax et secondée par le droïde commando ND-5 — un ancien droïde séparatiste reprogrammé et doté d'un long manteau emblématique —, Kay parcourt les ruelles glacées de Kijimi, la jungle humide d'Akiva et les déserts de Tatooine pour recruter une équipe de spécialistes du casse.",
            "En préparant le braquage de l'immense chambre forte de Sliro sur Canto Bight, Kay découvre que Sliro collabore étroitement avec le Bureau de la Sécurité Impériale et que Jaylen entretient un lien personnel direct avec le chef de Zerek Besh. Au terme d'un casse spectaculaire mêlant infiltration, piratage et fusillades, Kay choisit de sauver ND-5 de son protocole de soumission plutôt que de s'encombrer d'un trésor maudit, gagnant sa véritable liberté avec son équipage.",
            "Pour mener le casse, Kay recrute un par un les spécialistes dont Jaylen a besoin : Ank Parako, experte en coffres-forts retenue par le clan Ashiga sur Kijimi, Gedeek Obaz, mécanicien droïde contraint de concevoir des droïdes Vipères pour l'Empire sur Akiva, et Asara Deyn, chef rebelle qui accepte de jouer les gros bras. Le recrutement du tireur Hoss sur Tatooine tourne mal face à Jabba le Hutt et à Vail Tormin, qui finit par respecter Kay après leur évasion commune. Entre chaque mission, Kay doit aussi gérer sa réputation auprès des syndicats — Pykes, Aube Écarlate, Hutts et clan Ashiga — car un contrat honoré pour l'un peut fermer les portes des autres.",
            "Le dernier membre de l'équipe est aussi le plus douloureux pour Kay : Riko Vess, sa propre mère, hackeuse de génie qui l'avait abandonnée à douze ans avec un blaster et un jeton de casino. Ensemble, elles infiltrent une station du BSI pour voler les codes d'accès de Sliro et découvrent la vérité : Sliro Barsha est un directeur du Bureau de la Sécurité Impériale, et Zerek Besh n'est qu'une façade destinée à infiltrer puis absorber les syndicats criminels au profit de l'Empire. Kay y croise même Dark Vador, venu rappeler à Sliro que l'Empire exige des résultats après l'évasion des rebelles sur Hoth, ce qui rend le casse bien plus dangereux qu'un simple vol entre criminels.",
            "Le butin du coffre n'est finalement pas une fortune en beskar, mais un codex contenant les secrets et les moyens de pression de Sliro sur de hauts responsables impériaux. Jaylen révèle alors son vrai plan : il est le frère aîné de Sliro, veut usurper Zerek Besh et livrer Asara à l'Empire pour sceller son pouvoir, en forçant ND-5 à obéir grâce à son plot de contention. Kay parvient à retirer ce plot, ND-5 tue Jaylen pour la protéger, et l'équipage s'échappe du destroyer Révélateur avec l'aide des rebelles et du syndicat le plus fidèle à Kay. Asara repart avec des données du codex pour l'Alliance, Vail reçoit sa part, et Kay repart libre avec Nix et ND-5."
        ],
        enjeuxForceEtLore: [
            "Outlaws plonge au cœur de l'économie souterraine de Star Wars et montre comment les contrebandiers manœuvrent entre les syndicats criminels et la corruption impériale.",
            "L'aventure croise des figures emblématiques de cette période comme Jabba le Hutt, Qi'ra et Lando Calrissian.",
            "Le jeu montre une galaxie où la guerre civile entre Empire et Rébellion n'est qu'un arrière-plan lointain : pour les habitants de la Bordure Extérieure, le vrai pouvoir appartient aux syndicats, aux gouverneurs corrompus et à ceux qui contrôlent les routes de contrebande. Kay ne cherche ni à sauver la galaxie ni à maîtriser la Force, mais à survivre, payer ses dettes et protéger Nix. Cette échelle intime, presque quotidienne, renouvelle Star Wars en racontant la vie de ceux que les grandes batailles écrasent ou ignorent complètement, jour après jour.",
            "Son impact sur la saga est d'étoffer la période entre L'Empire contre-attaque et Le Retour du Jedi, un moment où l'Empire, malgré ses victoires, laisse les marges de la galaxie aux criminels. Zerek Besh, les Pykes, les Hutts, l'Aube Écarlate et le clan Ashiga dessinent une carte politique souterraine cohérente avec Solo et les séries. Le codex et la trahison de Jaylen rappellent enfin que, dans ce monde, l'information et la réputation valent autant que les crédits, et que la liberté se négocie toujours au prix fort, pour Kay comme pour les siens."
        ],
        personnagesEtLieux: [
            { nom: "Kay Vess & Nix", role: "Jeune hors-la-loi rusée et sa petite créature agile qui forment un duo inséparable." },
            { nom: "ND-5", role: "Droïde commando BX reconverti en partenaire fidèle de Kay." },
            { nom: "Sliro & Jaylen Vrax", role: "Dirigeant impitoyable de Zerek Besh et commanditaire énigmatique du grand casse." },
            { nom: "Canto Bight, Toshara, Kijimi, Akiva & Tatooine", role: "Les terrains de jeu de la contrebande à travers la Bordure Extérieure." },
            { nom: "Riko Vess", role: "Mère de Kay et voleuse expérimentée dont l'abandon a marqué sa fille ; ses leçons de survie et son retour inattendu éclairent les choix de Kay et son besoin de famille choisie." },
            { nom: "Ank Parako", role: "Experte en explosifs de l'équipage du casse, ancienne connaissance de Kay à la langue bien pendue, elle apporte humour, imprudence et un savoir-faire indispensable pour ouvrir les coffres les mieux gardés." },
            { nom: "Asara Deyn", role: "Pilote rebelle infiltrée dans l'équipage, elle cache ses liens avec l'Alliance et rappelle à Kay que même les hors-la-loi finissent par choisir un camp dans la guerre galactique." }
        ]
    },
    {
        id: "episode-6",
        num: "16",
        categorie: "films",
        titre: "Épisode VI : Le Retour du Jedi",
        anneeSortie: "1983",
        chronologieGalactique: "4 ap. BY (Bataille d'Endor)",
        heros: "Luke Skywalker, Princesse Leïa, Han Solo, Anakin Skywalker (Rédemption)",
        factionEnnemie: "L'Empereur Palpatine / Darth Sidious, Dark Vador & Le Second Empire",
        relique: "La Seconde Étoile de la Mort & Le Sabre Vert de Luke",
        citation: "« Je suis un Jedi, comme mon père l'était avant moi. »",
        epoque: "Chute de l'Empire — Tatooine, Endor & L'Orbite d'Endor",
        image: "",
        couleurPrincipale: "#22c55e",
        couleurSecondaire: "#ef4444",
        couleurGlow: "rgba(34, 197, 94, 0.24)",
        contexte: [
            "Un an après la bataille de Bespin, l'Empire galactique construit une seconde Étoile de la Mort, plus vaste et protégée par un bouclier énergétique projeté depuis la lune forestière voisine d'Endor.",
            "L'Empereur Palpatine se rend personnellement à bord de la station inachevée afin de tendre un piège mortel à la flotte de l'Alliance rebelle et de superviser la conversion de Luke Skywalker au Côté Obscur."
        ],
        histoirePasse: [
            "Le récit débute sur Tatooine, où Lando Calrissian, Leïa, Chewbacca, R2-D2, C-3PO et Luke Skywalker — désormais vêtu de noir et maniant un nouveau sabre laser à lame verte — exécutent un plan élaboré pour infiltrer le palais de Jabba le Hutt et libérer Han Solo de la carbonite. Capturés et conduits au-dessus de la fosse du Sarlacc dans la mer de Dunes, les héros renversent la situation : Leïa étrangle Jabba avec ses propres chaînes, Boba Fett chute dans le Sarlacc et la barge à voiles explose.",
            "De retour sur Dagobah, Luke retrouve Yoda très affaibli : avant de s'éteindre paisiblement et de rejoindre la Force, le vieux maître confirme que Vador est bien son père et lui révèle qu'il existe un autre Skywalker. L'esprit d'Obi-Wan confirme alors à Luke que Leïa est sa sœur jumelle.",
            "À bord d'une navette impériale volée, Han Solo, Leïa, Luke, Chewbacca et les droïdes atterrissent sur la lune d'Endor pour neutraliser le générateur du bouclier de l'Étoile de la Mort. Séparés dans la forêt, ils gagnent l'alliance des Ewoks, le peuple indigène d'Endor, qui accepte de les aider contre la garnison impériale.",
            "Sentant que sa présence met en danger la mission et convaincu qu'il reste encore du bon en son père, Luke se rend aux troupes impériales sur Endor et est conduit par Dark Vador devant l'Empereur Palpatine à bord de la seconde Étoile de la Mort. Là, Sidious révèle que la station est pleinement opérationnelle et que la flotte rebelle d'Ackbar et Lando vient de tomber dans une embuscade.",
            "Poussé à bout lorsque Vador menace de convertir Leïa au Côté Obscur si Luke refuse, Luke cède brièvement à la colère, terrasse Vador et lui tranche la main mécanique — avant de regarder sa propre main cybernétique, de réaliser qu'il s'apprête à devenir comme lui, et de jeter son sabre laser en proclamant qu'il est un Jedi. Furieux, Palpatine torture Luke avec des éclairs de Force mortels ; déchiré par les appels de son fils, Anakin Skywalker se réveille en Vador, saisit l'Empereur et le précipite dans le puits du réacteur au prix de sa propre vie. Après avoir retiré son masque pour voir son fils de ses propres yeux, Anakin meurt en paix, tandis que le commando d'Endor détruit le bouclier, que Lando et Wedge Antilles anéantissent le réacteur de l'Étoile de la Mort et que la galaxie célèbre la chute de l'Empire.",
            "La bataille d'Endor se joue en réalité sur trois fronts simultanés. Dans l'espace, l'amiral Ackbar refuse de battre en retraite malgré le piège et ordonne d'engager les destroyers à bout portant afin d'échapper au superlaser ; un chasseur A-wing en perdition s'écrase sur la passerelle de l'Executor, le vaisseau amiral de Vador, qui plonge vers la station. Au sol, les Ewoks transforment la forêt en champ de bataille : troncs suspendus, catapultes et cordes abattent les marcheurs, tandis que Chewbacca s'empare d'un AT-ST pour retourner ses canons contre les Impériaux. Han finit par ouvrir le bunker par ruse, au prix de R2-D2 gravement endommagé, et le bouclier tombe enfin. La seconde Étoile de la Mort, privée de protection, devient alors une cible ouverte pour les chasseurs rebelles.",
            "Après la victoire, Luke brûle seul le corps de son père sur un bûcher funéraire, loin de la fête qui embrase la galaxie de Tatooine à Coruscant. Il y aperçoit les esprits d'Obi-Wan, de Yoda et d'Anakin réconcilié avec la lumière. Pourtant, la chute de l'Empereur ne met pas fin à la guerre : les restes de l'Empire se replient, se déchirent entre seigneurs de guerre et préparent leur revanche dans les Régions Inconnues, jusqu'à la bataille de Jakku un an plus tard. La Nouvelle République naît sur ces ruines, tandis que Luke entreprend de reconstruire l'Ordre Jedi et que Han et Leïa fondent une famille dont l'avenir portera, sans le savoir, les germes du prochain conflit."
        ],
        enjeuxForceEtLore: [
            "Le Retour du Jedi accomplit la prophétie de l'Élu : Anakin détruit les Sith non par la haine, mais par le sacrifice paternel déclenché par le refus de violence de Luke.",
            "La célébration finale sur Endor réunit les esprits d'Obi-Wan, Yoda et Anakin Skywalker apaisé.",
            "Le film oppose deux visions de la victoire : l'Empereur croit que la colère de Luke scellera sa chute, tandis que Luke comprend que jeter son sabre est un acte de puissance, pas de faiblesse. Cette inversion du duel classique fait du refus de tuer le cœur de l'éthique Jedi : on ne vainc pas le Côté Obscur en devenant son miroir. La rédemption d'Anakin naît alors d'un amour désintéressé, celui d'un père qui choisit son fils plutôt que son maître, et brise la logique de domination des Sith de l'intérieur.",
            "La bataille d'Endor donne aussi une portée politique à cette victoire spirituelle : ce ne sont pas seulement les héros qui renversent l'Empire, mais une alliance de peuples méprisés, Ewoks, pilotes rebelles et anciens contrebandiers. La chute de la seconde Étoile de la Mort annonce pourtant une paix fragile, car détruire un tyran ne reconstruit ni une République ni un Ordre Jedi. Le Retour du Jedi clôt la trilogie originale sur une promesse, tout en laissant ouvertes les questions qui nourriront la suite : que transmettre, et comment éviter de répéter les erreurs du passé ?"
        ],
        personnagesEtLieux: [
            { nom: "Luke Skywalker & Anakin Skywalker", role: "Le fils qui refuse la haine et le père qui retrouve la lumière dans un ultime sacrifice." },
            { nom: "L'Empereur Palpatine", role: "Seigneur Sith convaincu de son invincibilité qui périt par son propre orgueil." },
            { nom: "Han Solo, Leïa Organa & Lando Calrissian", role: "Les héros qui mènent l'assaut terrestre sur Endor et l'attaque spatiale contre le réacteur." },
            { nom: "Wicket & Les Ewoks", role: "Guerriers forestiers d'Endor dont la ruse renverse les légions impériales." },
            { nom: "Palais de Jabba, Endor & Seconde Étoile de la Mort", role: "Le repaire criminel de Tatooine, la lune boisée et la salle du trône impériale." },
            { nom: "Chewbacca & les droïdes", role: "Copilote wookiee loyal de Han Solo, C-3PO et R2-D2 traversent le palais de Jabba et la bataille d'Endor, rappelant que la fidélité et l'humour tiennent l'équipe des héros ensemble." },
            { nom: "Amiral Ackbar & Mon Mothma", role: "Commandant mon calamari de la flotte rebelle et cheffe politique de l'Alliance, ils incarnent la stratégie et la légitimité républicaine derrière l'assaut désespéré contre la seconde Étoile de la Mort." },
            { nom: "Dagobah & la salle du trône", role: "Le marais où Yoda transmet ses derniers enseignements à Luke contraste avec la salle du trône impériale, lieu d'épreuve où le jeune Jedi affronte la tentation de la colère." }
        ]
    },
    {
        id: "the-mandalorian",
        num: "17",
        categorie: "series",
        titre: "The Mandalorian (Série)",
        anneeSortie: "2019–2023",
        chronologieGalactique: "9 ap. BY (Ère de la Nouvelle République)",
        heros: "Din Djarin (Mando) & Grogu",
        factionEnnemie: "Vestiges de l'Empire & Moff Gideon",
        relique: "Le Sabre Noir (Darksaber) & L'Armure en Beskar",
        citation: "« Telle est la Voie. »",
        epoque: "La Bordure Extérieure après l'Empire — Nevarro, Tatooine, Tython & Mandalore",
        image: "",
        couleurPrincipale: "#94a3b8",
        couleurSecondaire: "#22c55e",
        couleurGlow: "rgba(148, 163, 184, 0.25)",
        contexte: [
            "Cinq ans après la bataille d'Endor, la Nouvelle République tente d'instaurer un ordre démocratique, mais son autorité reste lointaine dans la Bordure Extérieure où agissent mercenaires, syndicats et seigneurs de guerre impériaux.",
            "Ravagés par la Grande Purge menée par l'Empire sur leur planète natale, les Mandaloriens survivent dispersés en enclaves secrètes, attachés à leur armure en beskar et à leurs traditions."
        ],
        histoirePasse: [
            "Din Djarin, un chasseur de primes mandalorien solitaire élevé dès l'enfance par les Enfants de la Garde — un clan orthodoxe interdisant de retirer son casque devant autrui —, accepte sur Nevarro un contrat mystérieux confié par un client impérial. Sur la planète désertique d'Arvala-7, aidé par l'Ugnaught Kuiil et le droïde IG-11, il découvre que la cible est Grogu, un minuscule enfant de cinquante ans de la même espèce que Yoda et doué d'une puissante sensibilité à la Force.",
            "Pris d'affection pour l'enfant et refusant de le livrer aux expériences génétiques du sinistre Moff Gideon, Din Djarin trahit sa guilde, sauve Grogu et entreprend une odyssée à travers la galaxie pour le protéger et retrouver les siens : les Jedi.",
            "Leur périple les amène à croiser Greef Karga, Cara Dune, le légendaire Boba Fett sur Tatooine, l'héritière mandalorienne Bo-Katan Kryze et l'ancienne Jedi Ahsoka Tano sur Corvus, qui révèle le nom de Grogu et invite Din à conduire l'enfant sur l'ancien temple de Tython afin qu'il choisisse sa voie dans la Force.",
            "Capturé sur Tython par les Dark Troopers de Moff Gideon, Grogu est sauvé au terme d'une opération menée par Din Djarin, Boba Fett, Fennec Shand et Bo-Katan : Din vainc Gideon en duel singulier et remporte malgré lui le Sabre Noir — l'arme symbolique conférant le droit de régner sur Mandalore — avant que Luke Skywalker n'intervienne pour éliminer les Dark Troopers et emmener Grogu en formation.",
            "Mais le lien entre le guerrier et l'enfant est trop fort : Grogu choisit de renoncer à l'entraînement Jedi pour retrouver Din Djarin. Après s'être purifié dans les Eaux Vivantes sous les ruines de Mandalore pour racheter sa faute d'avoir retiré son casque, Din cède légitimement le Sabre Noir à Bo-Katan Kryze, adopte officiellement Grogu comme son apprenti et fils, et aide à libérer Mandalore de la base secrète de Moff Gideon.",
            "Derrière la traque de Grogu se cache un projet bien plus sombre : Moff Gideon fait prélever le sang de l'enfant, riche en midi-chloriens, pour alimenter ses expériences de clonage et créer des soldats sensibles à la Force. Pour le protéger, Din Djarin enfreint peu à peu les règles des Enfants de la Garde : il retire son casque devant Migs Mayfeld afin d'obtenir les coordonnées de Gideon, puis devant Grogu lui-même avant leur séparation, acceptant de devenir un apostat aux yeux de son clan. L'Armurière lui laisse pourtant une voie de rédemption, et son voyage vers Mandalore devient autant une quête d'identité qu'une mission de sauvetage. Grogu, lui, apprend à canaliser ses pouvoirs sans céder à la peur.",
            "La reconquête de Mandalore coûte cher : Paz Vizsla se sacrifie pour couvrir la retraite de ses frères face aux gardes prétoriens de Gideon, et le Moff, retranché dans sa base souterraine, révèle ses clones avant de périr dans l'explosion de son croiseur. Bo-Katan rallume la Grande Forge et rassemble les clans rivaux autour d'un même serment, tandis que Din, redevenu mandalorien aux yeux de tous, adopte Grogu comme apprenti. Installés dans une cabane sur Nevarro, le père et le fils acceptent désormais des missions pour le capitaine Teva de la Nouvelle République, alors que l'ombre du Grand Amiral Thrawn grandit dans les confins de la galaxie. Leur prochain ennemi pourrait bien dépasser tous ceux déjà affrontés ensemble jusqu'ici."
        ],
        enjeuxForceEtLore: [
            "The Mandalorian explore la reconstruction d'une culture brisée (Mandalore) et pose les jalons de l'ombre impériale (le Conseil de l'Ombre, le projet Nécromancien) menant au Premier Ordre.",
            "La relation entre Din Djarin et Grogu réinvente le duo père-enfant au cœur de la mythologie Star Wars.",
            "La série déplace le centre de gravité de la saga : loin des Skywalker, elle montre une galaxie où la Force n'est plus qu'un mythe raconté par quelques survivants. Din Djarin ignore presque tout des Jedi, et Grogu devient un enjeu convoité pour son sang plutôt que pour son âme. Ce regard extérieur rend la Force à nouveau mystérieuse et dangereuse, tout en questionnant ce que les institutions en font : les vestiges impériaux veulent l'industrialiser, les Jedi la protéger, et un père adoptif apprendre à la laisser partir librement, loin de lui.",
            "Le credo mandalorien « Tel est le chemin » structure l'autre enjeu philosophique de la série : une identité peut-elle survivre quand son monde a été vitrifié et ses clans dispersés ? Din passe d'une obéissance rigide aux règles, ne jamais retirer son casque, à une compréhension plus vivante de la tradition, jusqu'à la reconquête de Mandalore avec Bo-Katan. La série oppose ainsi la fidélité aveugle à la transmission incarnée, thème central de Star Wars, et prépare en arrière-plan la naissance du Premier Ordre. C'est une renaissance lente, fragile, mais profondément collective et porteuse d'espoir."
        ],
        personnagesEtLieux: [
            { nom: "Din Djarin & Grogu", role: "Chasseur de primes mandalorien taciturne et enfant sensible à la Force liés par une affection profonde." },
            { nom: "Moff Gideon", role: "Chef d'un vestige impérial obsessionnel cherchant à exploiter le sang de Grogu et le beskar." },
            { nom: "Bo-Katan Kryze & L'Armurière", role: "Cheffe de guerre mandalorienne et gardienne des traditions qui unissent les clans." },
            { nom: "Greef Karga, Boba Fett & Fennec Shand", role: "Alliés précieux de Din Djarin à travers la Bordure Extérieure." },
            { nom: "Nevarro, Tython & Mandalore", role: "Le comptoir de chasseurs de primes, l'ancien sanctuaire Jedi et le monde natal vitrifié des Mandaloriens." },
            { nom: "Cara Dune & IG-11", role: "Ancienne soldate de choc de la Rébellion devenue marshall de Nevarro, et droïde assassin reprogrammé en nourrice protectrice, ils montrent que même les instruments de guerre peuvent choisir de protéger." },
            { nom: "Kuiil & Peli Motto", role: "Fermier ugnaught philosophe qui rééduque IG-11 et mécanicienne de Mos Eisley au franc-parler, ils offrent à Din des refuges et une sagesse simple loin des champs de bataille." },
            { nom: "Sorgan, Trask & Morak", role: "Village de pêcheurs défendu par Din, port de contrebandiers où les Mandaloriens se révèlent, et base impériale de raffinage : trois mondes où son identité de père et de guerrier est éprouvée." }
        ]
    },
    {
        id: "ahsoka",
        num: "18",
        categorie: "series",
        titre: "Star Wars: Ahsoka (Série)",
        anneeSortie: "2023",
        chronologieGalactique: "9–11 ap. BY (Menace du retour de Thrawn)",
        heros: "Ahsoka Tano, Sabine Wren, Hera Syndulla & Ezra Bridger",
        factionEnnemie: "Grand Amiral Thrawn, Baylan Skoll, Shin Hati & Morgan Elsbeth",
        relique: "La Carte Stellaire d'Arcana & Les Dieux de Mortis",
        citation: "« Je n'ai pas besoin de te combattre. Je dois juste te retenir. »",
        epoque: "Au-delà de la galaxie connue — Lothal, Seatos & Peridea",
        image: "",
        couleurPrincipale: "#f8fafc",
        couleurSecondaire: "#f97316",
        couleurGlow: "rgba(248, 250, 252, 0.22)",
        contexte: [
            "Quelques années après la chute de l'Empire, la Nouvelle République demeure divisée et prudente face aux rumeurs d'un retour des vestiges impériaux.",
            "Dans l'ombre, la Sorcière de Dathomir Morgan Elsbeth et ses alliés préparent le retour du Grand Amiral Thrawn, disparu dans une autre galaxie à la fin de Rebels, tandis qu'Ahsoka Tano mène l'enquête sur cette menace."
        ],
        histoirePasse: [
            "Ahsoka Tano met la main sur une carte stellaire ancienne dissimulée dans les ruines de la planète Arcana, révélant la route vers Peridea, un monde situé dans une autre galaxie où Ezra Bridger et le Grand Amiral Thrawn avaient été emportés.",
            "Mais Morgan Elsbeth — épaulée par Baylan Skoll, un ancien Jedi mercenaire désabusé, et sa jeune apprentie Shin Hati — parvient à s'emparer de la carte et à lancer la construction d'un immense anneau hyperspatial en orbite de la planète Seatos.",
            "Lors d'un duel sur les falaises de Seatos, Baylan Skoll précipite Ahsoka dans l'océan. Plongée entre la vie et la mort, Ahsoka se retrouve dans le Monde entre les Mondes face à l'esprit de son ancien maître Anakin Skywalker : à travers plusieurs scènes de la Guerre des Clones, Anakin l'aide à dépasser sa peur de reproduire sa propre violence et lui transmet une dernière leçon (« Vivre ou mourir ») pour qu'elle choisisse pleinement d'aider les vivants.",
            "Pendant ce temps, Sabine Wren — animée par le désir de retrouver son ami Ezra Bridger — cède la carte à Baylan et embarque vers Peridea à bord du vaisseau de Morgan Elsbeth. Rejointe par Ahsoka grâce aux purrgils, l'équipe retrouve finalement Ezra Bridger parmi les nomades noti sur Peridea.",
            "Sur Peridea, Thrawn scelle une alliance avec les Grandes Mères des Sœurs de la Nuit et charge son destroyer Chimaera de conteneurs mystérieux avant de parvenir à regagner la galaxie principale avec l'aide des sorcières, malgré les efforts d'Ahsoka, Sabine et Ezra. Tandis qu'Ezra rejoint la Nouvelle République pour avertir Hera Syndulla et le commandement, Ahsoka et Sabine demeurent bloquées sur Peridea, où Baylan Skoll poursuit une quête énigmatique autour des statues des Dieux de Mortis.",
            "À l'arrière-plan, Hera Syndulla se heurte à l'aveuglement de la Nouvelle République : devant le Sénat, le sénateur Xiono balaie la menace Thrawn comme un fantôme du passé et refuse d'envoyer la flotte, laissant Ahsoka et Sabine agir presque seules, avec le seul soutien du droïde Huyang, gardien millénaire des traditions Jedi. Sabine, elle, reprend l'entraînement au sabre laser malgré sa faible sensibilité à la Force ; Ahsoka comprend que sa padawan n'a pas besoin de devenir une Jedi parfaite, mais d'apprendre à se battre avec ce qu'elle est, entre héritage mandalorien et enseignement de son maître. Cette confiance retrouvée entre maître et apprentie pèsera lourd dans les épreuves à venir, loin de toute aide extérieure et sans possibilité de retour immédiat.",
            "Le retour de Thrawn n'est qu'une première étape de son plan : le Chimaera met le cap sur Dathomir, monde ancestral des Sœurs de la Nuit, chargé des cercueils de ses soldats tombés que la magie des Grandes Mères pourrait relever en armée de morts-vivants. Ezra, rentré seul, doit convaincre une République incrédule pendant qu'Ahsoka et Sabine, bloquées sur Peridea, choisissent de protéger les Noti plutôt que de désespérer. Shin Hati, abandonnée par Baylan, prend la tête des pillards, et Baylan lui-même s'enfonce vers un pouvoir ancien, lié aux statues des Dieux de Mortis, qui pourrait menacer les deux galaxies. Pendant ce temps, les purgils rôdent toujours autour de Peridea, rappelant que la route entre les deux galaxies reste fragile, dangereuse et presque impossible à emprunter sans leur aide mystérieuse."
        ],
        enjeuxForceEtLore: [
            "Ahsoka élargit la carte de l'univers Star Wars à une autre galaxie et relie les mystères des Sœurs de la Nuit et des Dieux de Mortis au retour stratégique de Thrawn.",
            "La rencontre spirituelle avec Anakin permet à Ahsoka de guérir ses doutes intérieurs et de reprendre son rôle de guide auprès de Sabine, qui commence enfin à percevoir la Force.",
            "La série prolonge la question de l'héritage Jedi sans Temple ni Conseil : Ahsoka, qui a quitté l'Ordre, transmet à Sabine un enseignement dépouillé des dogmes, centré sur l'écoute et la persévérance. Sabine, peu sensible à la Force, prouve que la voie Jedi peut aussi être un apprentissage de la patience plutôt qu'un don de naissance. Ce déplacement, déjà esquissé avec Luke, redéfinit ce que signifie être Jedi après la chute : moins une caste d'élus qu'une discipline ouverte à ceux qui s'y engagent sincèrement, pour les générations qui viendront après elles, dans la galaxie entière.",
            "Le voyage vers Peridea rouvre aussi la mythologie profonde de la saga : les Sœurs de la Nuit, les purrgils et les statues des Dieux de Mortis suggèrent une Force plus ancienne que Jedi et Sith, indifférente à leurs querelles. Baylan Skoll incarne cette tentation de dépasser le cycle lumière-obscurité en cherchant un pouvoir primordial. En reliant ce mystère au retour de Thrawn, la série fait de la philosophie un enjeu stratégique : qui contrôlera les savoirs anciens décidera de l'avenir de la galaxie pour les années de guerre qui s'annoncent déjà à l'horizon galactique."
        ],
        personnagesEtLieux: [
            { nom: "Ahsoka Tano & Sabine Wren", role: "Ancienne Jedi aux sabres blancs et guerrière mandalorienne unies dans une quête au-delà de la galaxie." },
            { nom: "Baylan Skoll & Shin Hati", role: "Ancien Jedi solitaire en quête d'un pouvoir ancien et son apprentie redoutable." },
            { nom: "Ezra Bridger & Grand Amiral Thrawn", role: "Jedi retrouvé sur Peridea et stratège impérial de retour dans la galaxie connue." },
            { nom: "Morgan Elsbeth & Les Grandes Mères", role: "Alliées des Sœurs de la Nuit œuvrant au retour de Thrawn." },
            { nom: "Lothal, Seatos & Peridea", role: "Le point de départ, l'anneau hyperspatial et la planète des anciens purrgils." },
            { nom: "Hera Syndulla & Chopper", role: "Générale twi'lek de la Nouvelle République et droïde astromécano au caractère impossible, ils relient la quête d'Ahsoka aux batailles politiques et militaires qui se préparent contre les vestiges impériaux." },
            { nom: "Huyang", role: "Droïde architecte millénaire qui a aidé des générations de jeunes Jedi à construire leur sabre laser, il devient le témoin vivant d'une tradition qu'Ahsoka et Sabine tentent de faire renaître." },
            { nom: "Corellia & les anneaux de Peridea", role: "Chantiers navals où l'ombre impériale sabote la République de l'intérieur, et cimetière de purrgils autour de Peridea, seuil entre la galaxie connue et un inconnu chargé de menaces anciennes." }
        ]
    },
    {
        id: "episode-7",
        num: "19",
        categorie: "films",
        titre: "Épisode VII : Le Réveil de la Force",
        anneeSortie: "2015",
        chronologieGalactique: "34 ap. BY (Émergence du Premier Ordre)",
        heros: "Rey, Finn, Poe Dameron, Han Solo & Leïa Organa",
        factionEnnemie: "Le Premier Ordre, Kylo Ren & Général Hux",
        relique: "Le Sabre Laser de Luke & La Carte menant à Luke Skywalker",
        citation: "« Il y a eu un réveil. L'as-tu senti ? »",
        epoque: "Nouvelle ère de conflit — Jakku, Takodana, D'Qar & Base Starkiller",
        image: "",
        couleurPrincipale: "#38bdf8",
        couleurSecondaire: "#f97316",
        couleurGlow: "rgba(56, 189, 248, 0.24)",
        contexte: [
            "Trente ans après la victoire de la Rébellion sur Endor, la Nouvelle République a été établie, mais elle s'avère fragile et divisée face à l'ascension du Premier Ordre, un régime militaire né des restes de l'Empire et manipulé dans l'ombre par le Leader Suprême Snoke.",
            "À la tête d'une force armée indépendante, la Résistance, la générale Leïa Organa tente d'alerter la République et cherche à retrouver son frère Luke Skywalker, qui a disparu après que son jeune élève Ben Solo a basculé vers le Côté Obscur sous le nom de Kylo Ren et détruit son nouveau temple Jedi."
        ],
        histoirePasse: [
            "Sur la planète désertique de Jakku, la jeune ferrailleuse Rey vit solitaire en espérant le retour de sa famille lorsqu'elle croise le droïde BB-8, confié par le pilote de la Résistance Poe Dameron et contenant une part essentielle de la carte menant à Luke Skywalker.",
            "Peu après, Rey fait la rencontre de Finn, un stormtrooper du Premier Ordre qui a refusé de massacrer des villageois innocents lors de sa première mission et a aidé Poe Dameron à s'évader d'un destroyer stellaire.",
            "Poursuivis par les troupes du Premier Ordre, Rey et Finn s'échappent de Jakku à bord d'un vieux cargo abandonné qui n'est autre que le Faucon Millenium. Ils tombent presque aussitôt sur Han Solo et Chewbacca, qui les emmènent sur la planète Takodana consulter Maz Kanata. Dans le sous-sol de la taverne de Maz, Rey est appelée par l'ancien sabre laser d'Anakin et de Luke et ressent des visions fulgurantes à travers la Force.",
            "Le Premier Ordre attaque Takodana et capture Rey, tandis que la Base Starkiller — une planète entière transformée en super-arme capable de détruire plusieurs systèmes stellaires simultanément — anéantit la capitale de la Nouvelle République, Hosnian Prime, et décime le Sénat.",
            "Lors de l'assaut de la Résistance sur la Base Starkiller pour désactiver le bouclier de la super-arme, Han Solo retrouve son fils Kylo Ren (Ben Solo) sur une passerelle suspendue et tente de le ramener à la lumière en lui demandant de retirer son masque ; Kylo Ren active son sabre laser et tue son père. Après la destruction de la Base Starkiller, Rey affronte un Kylo Ren blessé dans la forêt enneigée, puise dans la Force et le domine, puis prend le Faucon Millenium avec Chewbacca et R2-D2 (qui se réveille avec le reste de la carte) pour retrouver Luke Skywalker sur l'île isolée d'Ahch-To.",
            "Le Premier Ordre n'est pas né de nulle part : bâti dans les Régions Inconnues par les officiers impériaux en fuite, il a enlevé des enfants dès leur plus jeune âge pour en faire des stormtroopers conditionnés, comme Finn, désigné FN-2187. Sa défection, après le massacre du village de Tuanul où Lor San Tekka gardait le fragment de carte, est un événement sans précédent qui ébranle le capitaine Phasma et le général Hux. De son côté, la Nouvelle République, démilitarisée et soucieuse d'éviter une nouvelle guerre, refuse de voir la menace : Leïa finance donc seule la Résistance, une poignée de pilotes et de vétérans déterminés à frapper avant qu'il ne soit trop tard.",
            "L'éveil de Rey se fait par étapes : elle résiste à l'interrogatoire mental de Kylo Ren et retourne même son pouvoir contre lui, découvrant ses peurs, puis réussit seule le truc mental Jedi sur un stormtrooper pour s'évader. Dans la neige, c'est elle que le sabre des Skywalker choisit, volant jusqu'à sa main plutôt que vers celle de Kylo. Mais la victoire a un goût amer : Han est mort, Finn est dans le coma, et Kylo, le visage balafré, est rappelé par Snoke pour achever sa formation. Rey part donc seule vers Ahch-To, tendre le sabre à un Luke exilé dont nul ne connaît encore les raisons. Le destin de la galaxie repose désormais sur cette rencontre tant attendue."
        ],
        enjeuxForceEtLore: [
            "Le « réveil » dans la Force manifeste l'émergence d'une sensibilité puissante et instinctive chez Rey, faisant écho à l'équilibre recherché face à la dérive sombre de Kylo Ren.",
            "Le parricide commis par Kylo Ren sur Han Solo marque un point de non-retour tragique dans la famille Skywalker-Solo.",
            "Le Réveil de la Force raconte une galaxie qui a oublié ses propres leçons : la Nouvelle République laisse le Premier Ordre grandir, Luke s'est exilé, et la Force devient un conte que Rey croit inventé. Le film oppose deux héritages du passé, Kylo Ren qui vénère le masque de Vador comme une relique, et Rey qui découvre le sabre de Luke comme un appel. La question centrale n'est pas seulement qui possède la Force, mais comment chaque génération choisit de raconter, ou de déformer, l'histoire des précédentes et de leurs fautes passées, souvent douloureuses.",
            "La destruction du système Hosnian par la base Starkiller montre aussi le retour du cycle de la super-arme, preuve que vaincre l'Empire n'a pas suffi à guérir la galaxie. Face à cette répétition, le film mise sur des personnages sans pedigree : une pilleuse d'épaves, un stormtrooper déserteur, un pilote rebelle. Leur émergence annonce le thème de la trilogie sequel : l'avenir ne viendra pas seulement des grandes lignées, mais de ceux que l'Histoire n'attendait pas et qui décident pourtant de se lever sans attendre un sauveur venu des anciennes légendes de la galaxie."
        ],
        personnagesEtLieux: [
            { nom: "Rey", role: "Jeune pilleuse d'épaves de Jakku dotée d'une affinité soudaine et profonde avec la Force." },
            { nom: "Kylo Ren (Ben Solo)", role: "Fils de Han et Leïa, ancien élève de Luke et guerrier tourmenté cherchant à imiter Dark Vador." },
            { nom: "Finn & Poe Dameron", role: "Ancien stormtrooper en quête de justice et pilote d'élite de la Résistance." },
            { nom: "Han Solo & Leïa Organa", role: "Héros de la Rébellion confrontés au drame de leur fils et à la menace du Premier Ordre." },
            { nom: "Jakku, Base Starkiller & Ahch-To", role: "Le désert d'épaves, la super-arme glacée et le sanctuaire océanique de Luke." },
            { nom: "BB-8 & Maz Kanata", role: "Droïde astromécano porteur de la carte de Luke et pirate millénaire gardienne du sabre des Skywalker, ils relient la quête de la Résistance aux mystères anciens de la Force." },
            { nom: "Général Hux & Capitaine Phasma", role: "Officier fanatique du Premier Ordre obsédé par l'ordre et commandante chromée des stormtroopers, ils incarnent la machine militaire et idéologique qui a remplacé l'Empire sans rien apprendre de sa chute." },
            { nom: "Takodana & le système Hosnian", role: "Monde verdoyant du château de Maz, carrefour de contrebandiers et de voyageurs, et capitale de la Nouvelle République anéantie par Starkiller, symbole d'une paix détruite en un instant." }
        ]
    },
    {
        id: "episode-8",
        num: "20",
        categorie: "films",
        titre: "Épisode VIII : Les Derniers Jedi",
        anneeSortie: "2017",
        chronologieGalactique: "34 ap. BY (Poursuite du Premier Ordre)",
        heros: "Rey, Luke Skywalker, Leïa Organa, Poe Dameron & Finn",
        factionEnnemie: "Le Premier Ordre, Kylo Ren & Snoke",
        relique: "Les Anciens Textes Jedi & Le Sabre de Luke",
        citation: "« Le plus grand maître, c'est l'échec. »",
        epoque: "Épreuve de la Résistance — Ahch-To, Canto Bight & Crait",
        image: "",
        couleurPrincipale: "#e11d48",
        couleurSecondaire: "#e2e8f0",
        couleurGlow: "rgba(225, 29, 72, 0.25)",
        contexte: [
            "À la suite de la destruction de la Base Starkiller, le Premier Ordre contre-attaque durement et localise la base de la Résistance sur D'Qar, forçant Leïa et ses troupes à évacuer dans l'urgence et à s'engager dans une course-poursuite spatiale à travers l'espace.",
            "Pendant ce temps, sur l'île d'Ahch-To, Luke Skywalker refuse de reprendre le combat et s'est coupé de la Force, convaincu que l'orgueil et les erreurs de l'ancien Ordre Jedi ont pavé la voie à Dark Vador puis à Kylo Ren."
        ],
        histoirePasse: [
            "Sur Ahch-To, Rey supplie Luke de revenir aider la Résistance. D'abord réticent, Luke finit par lui révéler la vérité sur la nuit où tout a basculé : en ressentant la noirceur et la destruction grandissantes dans l'esprit de son neveu Ben Solo, Luke a eu un bref instant d'hésitation et allumé son sabre laser — un geste qu'il a aussitôt regretté mais qui a suffi à convaincre Ben de sa trahison et à déclencher la ruine du temple.",
            "Parallèlement, un lien mystérieux dans la Force se forme entre Rey et Kylo Ren à travers la galaxie, permettant des conversations directes entre eux et poussant Rey à croire qu'elle peut ramener Kylo Ren vers la lumière.",
            "Dans l'espace, la flotte de la Résistance est traquée par le Premier Ordre qui dispose d'un dispositif de suivi à travers l'hyperespace. Après la mort de nombreux pilotes et la mise hors combat temporaire de Leïa, la vice-amirale Holdo prend le commandement et prépare une évacuation secrète sur des navettes de transport tandis que Finn et Rose Tico tentent sans succès de désactiver le traceur à bord du cuirassé de Snoke après un passage dans la cité casino de Canto Bight. Lorsque Finn et Rose sont trahis et que les navettes sont repérées, Holdo retourne son croiseur vers la flotte ennemie et le lance à vitesse lumière à travers les vaisseaux du Premier Ordre dans une manœuvre sacrificielle saisissante.",
            "À bord du vaisseau amiral de Snoke, Rey est capturée et amenée devant le Leader Suprême, mais Kylo Ren — manipulant la confiance de son maître — tue Snoke par surprise avec le sabre de Rey. Ensemble, Rey et Kylo Ren affrontent la garde prétorienne, mais leurs visions de l'avenir divergent radicalement : Kylo Ren refuse de renoncer au pouvoir et propose à Rey de régner avec lui sur les ruines de l'ancien ordre, tandis qu'elle refuse et s'enfuit.",
            "Les derniers survivants de la Résistance — menés par Leïa, qui a survécu grâce à la Force — se réfugient dans une ancienne base rebelle sur la planète désertique couverte de sel rouge Crait, où ils sont assiégés par les forces du Premier Ordre. Alors que tout semble perdu, Luke Skywalker apparaît face à l'armée ennemie : grâce à une projection de Force à très longue distance depuis Ahch-To, il affronte Kylo Ren dans un duel sur le sel rouge, gagne un temps précieux pour que Rey et les survivants fuient à bord du Faucon Millenium, puis s'éteint paisiblement sur Ahch-To en rejoignant la Force.",
            "La fuite de la Résistance est aussi une leçon de commandement : Poe Dameron, brillant pilote mais tête brûlée, désobéit à Leïa, perd toute l'escadrille de bombardiers et celle de sa sœur d'armes Paige Tico, puis fomente une mutinerie contre Holdo faute de comprendre son plan. Leïa, qui survit à l'espace grâce à la Force, le remet à sa place d'un tir paralysant. Pendant ce temps, Finn et Rose découvrent à Canto Bight l'autre visage de la guerre : des marchands d'armes qui vendent aux deux camps, des enfants esclaves dans les écuries, et DJ, le pirate qui les trahit pour de l'argent, rappelant que la cause ne suffit pas à rendre les gens bons.",
            "Rey repart d'Ahch-To avec les textes sacrés Jedi, dérobés à l'arbre bibliothèque avant que Yoda ne le foudroie en riant de la solennité de Luke. Kylo, devenu Leader Suprême après avoir tué Snoke, règne désormais par la colère, humiliant Hux qui commence à le haïr en secret. La Résistance, réduite à une poignée de survivants embarqués dans le Faucon, n'est plus qu'une étincelle, mais l'exploit de Luke se répand déjà de bouche à oreille : sur Canto Bight, un enfant esclave, sensible à la Force, regarde les étoiles en tenant son balai comme un sabre laser. La légende des Jedi renaît là où l'Ordre avait échoué. L'espoir, fragile, survit donc surtout dans les cœurs des plus humbles."
        ],
        enjeuxForceEtLore: [
            "Les Derniers Jedi bouscule les codes établis en montrant les failles des légendes, la valeur de l'apprentissage par l'échec et l'idée que l'étincelle de la résistance peut surgir chez n'importe qui.",
            "La mort pacifique de Luke après un acte de pure protection symbolise le retour du véritable esprit Jedi.",
            "Le film s'attaque frontalement au mythe Jedi : Luke révèle que l'Ordre, au sommet de sa gloire, a laissé naître Dark Sidious et formé Dark Vador. Sa tentation de laisser les Jedi s'éteindre pose une vraie question philosophique : faut-il transmettre une tradition qui a échoué, ou la réinventer ? La réponse de Yoda, qui brûle l'arbre sacré en riant, est claire : les textes comptent moins que les leçons, et l'échec est le plus grand des maîtres pour qui accepte de l'écouter, pour les générations de Jedi qui viendront après lui, un jour.",
            "En parallèle, le lien entre Rey et Kylo Ren brouille la frontière entre lumière et obscurité : chacun cherche chez l'autre une réponse à sa solitude, et le trône de Snoke devient le lieu où Kylo choisit le pouvoir plutôt que la rédemption. Le film multiplie aussi les héros ordinaires, de Rose à l'enfant de Canto Bight qui attire son balai par la Force. Son impact sur la saga est durable : il déplace l'espérance des lignées illustres vers une étincelle que n'importe qui peut porter, dans les coins les plus reculés de la galaxie entière."
        ],
        personnagesEtLieux: [
            { nom: "Luke Skywalker", role: "Jedi confronté à ses propres erreurs qui retrouve sa grandeur en sauvant la Résistance sans verser le sang." },
            { nom: "Rey & Kylo Ren", role: "Deux jeunes êtres liés par la Force dont la rencontre bouscule leurs certitudes et leurs loyautés." },
            { nom: "Vice-Amirale Holdo & Rose Tico", role: "Officière au sacrifice décisif et combattante courageuse de la Résistance." },
            { nom: "Snoke", role: "Leader Suprême du Premier Ordre dont la chute redistribue le pouvoir." },
            { nom: "Ahch-To, Canto Bight & Crait", role: "Le sanctuaire isolé, le monde du luxe et des inégalités et les plaines de sel rouge." },
            { nom: "Finn, Poe Dameron & Leia Organa", role: "Ancien stormtrooper apprenant le sacrifice, pilote tête brûlée apprenant le commandement, et générale qui tient la Résistance à bout de bras : trois visages d'une rébellion qui apprend en survivant." },
            { nom: "DJ & les gardes prétoriens", role: "Pirate informatique cynique qui vend la Résistance au plus offrant, et gardes d'élite rouges de Snoke au combat chorégraphié, ils montrent la corruption et la violence au cœur du Premier Ordre." },
            { nom: "D'Qar & le Supremacy", role: "Base évacuée de la Résistance sous le feu impérial et vaisseau amiral colossal de Snoke, théâtre du sacrifice d'Holdo, ces lieux mesurent le déséquilibre des forces entre les deux camps." }
        ]
    },
    {
        id: "episode-9",
        num: "21",
        categorie: "films",
        titre: "Épisode IX : L'Ascension de Skywalker",
        anneeSortie: "2019",
        chronologieGalactique: "35 ap. BY (Bataille d'Exegol)",
        heros: "Rey, Finn, Poe Dameron, Ben Solo & La Flotte Galactique",
        factionEnnemie: "L'Empereur Palpatine / L'Ordre Final & Le Premier Ordre",
        relique: "L'Orientateur Sith & La Flotte de l'Ordre Final",
        citation: "« Je suis toutes les Jedi. — Et moi, je suis tous les Sith. »",
        epoque: "Conclusion de la Saga Skywalker — Pasaana, Kijimi, Kef Bir & Exegol",
        image: "",
        couleurPrincipale: "#a855f7",
        couleurSecondaire: "#38bdf8",
        couleurGlow: "rgba(168, 85, 247, 0.25)",
        contexte: [
            "Un an après la bataille de Crait, la Résistance s'est reconstruite lentement autour de la générale Leïa Organa, mais une nouvelle menace surgit des Régions Inconnues : l'Empereur Palpatine a survécu sous une forme fragile et prépare sur la planète cachée d'Exegol l'Ordre Final, une flotte immense de destroyers équipés de canons capables de détruire des mondes entiers.",
            "Pour atteindre Exegol, il faut trouver un orientateur Sith, dispositif rare permettant de traverser les routes instables menant au monde caché des Sith."
        ],
        histoirePasse: [
            "Après avoir reçu une information cruciale d'un espion au sein du Premier Ordre, Rey, Finn, Poe Dameron, Chewbacca, C-3PO et BB-8 partent sur les traces d'un orientateur Sith. Leur quête les conduit sur le monde désertique de Pasaana, où ils retrouvent Lando Calrissian et découvrent la dague Sith gravée d'une inscription, puis sur la planète enneigée de Kijimi où ils croisent la contrebandière Zorii Bliss et font traduire l'inscription par C-3PO au prix de sa mémoire.",
            "En suivant les coordonnées jusqu'aux débris de la seconde Étoile de la Mort sur la planète océanique de Kef Bir, Rey affronte Kylo Ren dans les ruines submergées. L'intervention de Leïa — qui utilise ses dernières forces dans la Force pour appeler son fils Ben — déstabilise Kylo Ren ; Rey le blesse gravement mais le soigne aussitôt grâce à la Force avant de s'enfuir vers Ahch-To à bord du chasseur TIE de Kylo Ren.",
            "Sur Kef Bir, Kylo Ren a une vision de son père Han Solo qui l'aide à se libérer de l'emprise du Côté Obscur et de Snoke : il renonce à son identité de Kylo Ren, redevient Ben Solo, jette son sabre laser rouge dans l'océan et part rejoindre Rey sur Exegol.",
            "Pendant ce temps, sur Ahch-To, Rey apprend qu'elle est en réalité la petite-fille de Palpatine : ses parents avaient choisi de la laisser sur Jakku pour la soustraire à l'Empereur, qui voulait faire d'elle son héritière. Encouragée par l'esprit de Luke Skywalker et armée du sabre laser de Leïa (qui vient de s'éteindre en rejoignant la Force), Rey accepte son chemin et rejoint Exegol avec l'aide de la flotte de la Résistance dirigée par Poe Dameron et Finn.",
            "Sur Exegol, face à Palpatine qui tente de drainer l'énergie vitale de la dyade de Force unissant Rey et Ben pour retrouver toute sa puissance, Ben Solo triomphe des chevaliers de Ren et se dresse aux côtés de Rey. Submergé par les éclairs de Palpatine, Rey reçoit le soutien spirituel de tous les Jedi du passé et renvoie les éclairs sur l'Empereur, le détruisant définitivement, tandis que Ben lui transmet sa propre force vitale pour la ramener à la vie avant de s'éteindre en paix. Soutenue par une flotte immense rassemblée par Lando Calrissian à travers la galaxie, la Résistance anéantit l'Ordre Final, et Rey se rend sur Tatooine pour enterrer les sabres des Skywalker et adopter le nom de Rey Skywalker.",
            "La quête de l'orientateur révèle aussi les failles du Premier Ordre : l'espion qui transmet les plans de Palpatine n'est autre que le général Hux, prêt à trahir son propre camp par pure haine de Kylo Ren, et il le paie de sa vie face au général Pryde. Sur Kef Bir, Finn découvre avec Jannah que d'autres stormtroopers se sont mutinés comme lui, refusant de tirer sur des innocents : l'armée d'enfants volés peut donc se retourner contre ses maîtres. Finn, qui ressent la Force sans oser l'avouer à Rey, devient avec Poe le co-général d'une Résistance qui doit apprendre à mener les autres plutôt qu'à foncer seul. Leur courage prouve que même les soldats du Premier Ordre peuvent choisir librement leur camp.",
            "La bataille d'Exegol se joue à toutes les échelles : Finn et Jannah mènent un assaut au sol sur la coque d'un destroyer pour détruire son antenne de navigation, pendant que Lando, parti rallier la galaxie libre, revient avec la plus grande flotte de l'histoire, des milliers de vaisseaux civils venus de tous les mondes. Palpatine, régénéré par la dyade, foudroie cette flotte entière avant que Rey ne le détruise, et Ben Solo donne sa vie pour la ramener, disparaissant dans la Force comme sa mère. La galaxie enfin libérée, Rey enterre les sabres de Luke et Leïa sur Tatooine, allume le sien, à lame jaune, et choisit de porter le nom de Skywalker."
        ],
        enjeuxForceEtLore: [
            "L'Ascension de Skywalker conclut l'histoire des neuf épisodes en affirmant que les liens choisis, le pardon et la transmission comptent autant que le sang.",
            "La dyade de Force entre Rey et Ben unit deux trajectoires opposées jusqu'à la rédemption de Ben et la victoire collective de la galaxie.",
            "Le retour de Palpatine transforme la conclusion de la saga en affrontement entre deux héritages de sang : Rey, petite-fille de l'Empereur, sommée de prendre le trône Sith, et Ben Solo, héritier des Skywalker tombé dans l'obscurité. Le film répond que le sang ne décide de rien : Rey refuse le rituel, Ben revient par le souvenir de son père, et la dyade de Force devient un lien de vie plutôt que de domination. La rédemption n'efface pas les fautes, mais elle rend un dernier acte juste possible au moment le plus décisif de sa vie entière.",
            "La bataille d'Exegol élargit enfin la victoire à toute la galaxie : ce ne sont ni les Jedi seuls ni une armée qui brisent l'Ordre Final, mais des milliers de citoyens venus répondre à l'appel de Lando. Rey, soutenue par les voix des Jedi du passé, incarne alors une transmission choisie, jusqu'au nom Skywalker qu'elle adopte librement sur Tatooine. Le film referme neuf épisodes sur cette idée : l'identité est un engagement, pas une naissance, et la lumière se transmet comme une promesse pour tous ceux qui, demain, chercheront leur place dans la galaxie."
        ],
        personnagesEtLieux: [
            { nom: "Rey & Ben Solo", role: "Héritière convoitée par les Sith et fils des Skywalker revenu vers la lumière." },
            { nom: "Palpatine & L'Ordre Final", role: "Dernière tentative de domination absolue des Sith face à une galaxie unie." },
            { nom: "Poe Dameron, Finn & Lando Calrissian", role: "Chefs opérationnels de la Résistance et rassembleur de la flotte libre." },
            { nom: "Jannah & Zorii Bliss", role: "Alliés précieux rencontrés au cours de la quête de l'orientateur." },
            { nom: "Pasaana, Kijimi, Kef Bir & Exegol", role: "Les étapes de la piste Sith menant jusqu'à la bataille finale." },
            { nom: "Leia Organa & Luke Skywalker", role: "Générale épuisée qui forme Rey et donne sa vie pour rappeler son fils, et esprit de Luke qui rend à Rey le sabre et le courage de retourner affronter Palpatine." },
            { nom: "Chewbacca, C-3PO & R2-D2", role: "Compagnons de toujours des héros, capturés, effacés puis restaurés au fil de la quête de l'orientateur, ils portent la mémoire vivante de toute la saga Skywalker jusqu'à sa conclusion." },
            { nom: "Tatooine & Ajan Kloss", role: "Planète désertique des origines, où Rey enterre les sabres de Luke et Leia, et jungle secrète de la Résistance, point de départ et de ralliement avant la bataille d'Exegol." }
        ]
    }
];

// ==================================================
// LOGIQUE DU SITE
// Les données des 21 archives sont au-dessus, inchangées.
// Ici : recherche, filtres, tri, grille et page fiche.
// ==================================================

// function crée un bloc réutilisable ; return renvoie son résultat.
// Ici on reçoit un texte et on renvoie sa version sans accents/minuscules.
// Enlève les accents et passe en minuscules :
// "Épisode" devient "episode", donc la recherche trouve tout.
function nettoyerTexte(texte) {
    // La chaîne des transformations, dans l'ordre : normalize sépare les
    // accents des lettres, replace les efface, toLowerCase met en
    // minuscules, trim enlève les espaces aux extrémités.
    return texte
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Petit dictionnaire : clé technique -> nom affiché (films devient Film).
// On le lit avec nomsFormats[item.categorie] quand on fabrique une carte.
const nomsFormats = {
    films: "Film",
    series: "Série",
    jeux: "Jeu vidéo"
};

// map transforme chaque personnage en texte "nom rôle", join les colle.
// => est une fonction fléchée (function en court) ; ${...} insère une valeur
// dans un texte entre accents graves (template literal).
// Tous les textes d'une archive, pour chercher partout :
// titre, héros, époque, faction, relique, citation,
// personnages et planètes clés.
function texteRecherchable(item) {
    const personnages = item.personnagesEtLieux
        .map((p) => `${p.nom} ${p.role}`)
        .join(" ");
    // On colle tous les textes cherchables de l'archive en un seul, puis
    // on le nettoie comme la recherche pour pouvoir comparer les deux.
    return nettoyerTexte(
        `${item.titre} ${item.heros} ${item.epoque} ${item.chronologieGalactique} ` +
        `${item.factionEnnemie} ${item.relique} ${item.citation} ${item.anneeSortie} ${personnages}`
    );
}

// Math regroupe les calculs : Math.ceil arrondit au-dessus, Math.max
// impose un minimum (au moins 1 minute), à raison de ~200 mots/minute.
// Temps de lecture estimé de la fiche, à partir des textes.
function tempsLecture(item) {
    // Tous les paragraphes des trois sections réunis (... = on verse les
    // listes dans une seule), collés, découpés en mots, puis comptés.
    const mots = [...item.contexte, ...item.histoirePasse, ...item.enjeuxForceEtLore]
        .join(" ")
        .split(/\s+/)
        .length;
    return Math.max(1, Math.ceil(mots / 200));
}

// Dictionnaire id -> période, pour le filtre époque de l'accueil,
// réutilisé aussi par la carte galactique (carte.js).
// L'époque de chaque archive, pour le filtre par période.
const epoquesArchives = {
    "kotor": "ancienne-republique",
    "the-acolyte": "haute-republique",
    "episode-1": "republique-separatistes",
    "episode-2": "republique-separatistes",
    "the-clone-wars": "republique-separatistes",
    "episode-3": "republique-separatistes",
    "jedi-fallen-order-survivor": "empire",
    "solo": "empire",
    "obi-wan-kenobi": "empire",
    "rebels": "empire",
    "andor": "empire",
    "rogue-one": "empire",
    "episode-4": "rebellion",
    "episode-5": "rebellion",
    "star-wars-outlaws": "rebellion",
    "episode-6": "rebellion",
    "the-mandalorian": "nouvelle-republique",
    "ahsoka": "nouvelle-republique",
    "episode-7": "premier-ordre",
    "episode-8": "premier-ordre",
    "episode-9": "premier-ordre"
};

// Dictionnaire période -> nom affiché en français sur cartes et fiche.
const nomsEpoques = {
    "ancienne-republique": "Ancienne République",
    "haute-republique": "Haute République",
    "republique-separatistes": "République contre Séparatistes",
    "empire": "Empire galactique",
    "rebellion": "Rébellion contre l'Empire",
    "nouvelle-republique": "Nouvelle République",
    "premier-ordre": "Premier Ordre & Résistance"
};

// let crée une variable modifiable : « choix » peut être retirage si
// c'est la même archive que la précédente (if = « si », while = « tant que »).
// Math.random() donne un nombre au hasard entre 0 et 1, converti en index.
// Choisit une archive au hasard, sans retomber sur la précédente.
function archiveAuHasard(pool) {
    const derniere = sessionStorage.getItem("derniere-archive-aleatoire");
    let choix = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1) {
        // while = tant que : on retire au hasard tant qu'on retombe sur la
        // même archive que la fois précédente.
        while (choix.id === derniere) {
            choix = pool[Math.floor(Math.random() * pool.length)];
        }
    }
    // On mémorise ce tirage pour éviter de retomber dessus la prochaine
    // fois, puis return renvoie l'archive choisie à l'appelant.
    sessionStorage.setItem("derniere-archive-aleatoire", choix.id);
    return choix;
}

// ==================================================
// 1. PAGE D'ACCUEIL : grille, recherche, filtres, tri
// ==================================================
// document.getElementById cherche l'élément HTML avec cet id.
// Si la grille n'existe pas (autre page), tout le bloc accueil est sauté (if).
const grille = document.getElementById("grille");

// if = si : tout le bloc accueil ne tourne que si la grille existe
// dans la page ; sur la page fiche, on saute directement plus bas.
if (grille) {
    // On récupère les contrôles de l'accueil : recherche, tri, époque, compteur.
    // querySelectorAll(".filtre") retrouve tous les boutons filtre d'un coup.
    const champRecherche = document.getElementById("recherche");
    const boutonEffacer = document.getElementById("effacer-recherche");
    const champTri = document.getElementById("tri");
    const champEpoque = document.getElementById("epoque");
    const compteur = document.getElementById("compteur");
    const boutonsFiltres = document.querySelectorAll(".filtre");
    const boutonAleatoire = document.getElementById("archive-aleatoire");

    // let car filtre/tri/époque actifs changent quand l'utilisateur clique.
    // Les if suivants corrigent une adresse invalide vers les valeurs par défaut.
    // L'état de départ peut venir de l'adresse :
    // index.html?q=anakin&filtre=films&tri=titre
    const parametres = new URLSearchParams(window.location.search);
    let filtreActif = parametres.get("filtre") || "tous";
    if (!["tous", "films", "series", "jeux"].includes(filtreActif)) filtreActif = "tous";
    let triActif = parametres.get("tri") || "chronologie";
    if (!["chronologie", "sortie-ancienne", "sortie-recente", "titre"].includes(triActif)) triActif = "chronologie";
    let epoqueActive = parametres.get("epoque") || "toutes";
    if (!["toutes", ...Object.keys(nomsEpoques)].includes(epoqueActive)) epoqueActive = "toutes";
    // On applique l'état lu dans l'adresse aux champs visibles : recherche
    // tapée, menu de tri et menu d'époque montrent les bons choix.
    champRecherche.value = parametres.get("q") || "";
    champTri.value = triActif;
    champEpoque.value = epoqueActive;

    // forEach passe sur chaque option du menu ; filter garde les archives
    // de cette époque, et .length compte combien il en reste.
    // Le nombre d'archives dans chaque époque du menu.
    // textContent = le texte simple affiché dans un élément : on ajoute
    // ici le nombre d'archives à la fin du nom de chaque époque du menu.
    champEpoque.querySelectorAll("option").forEach((option) => {
        const nombre = option.value === "toutes"
            ? archivesSW.length
            : archivesSW.filter((a) => epoquesArchives[a.id] === option.value).length;
        option.textContent = `${option.textContent} (${nombre})`;
    });

    // Liste actuellement affichée (copie de toutes les archives au départ).
    // Le bouton "au hasard" piochera dedans, pas dans les archives masquées.
    let listeVisible = [...archivesSW];

    // Compteurs du haut de page, recalculés depuis les vraies données.
    // Les chiffres du hero, comptés depuis les vraies données.
    // textContent écrit chaque chiffre dans la page ; filter compte les
    // archives de chaque format (films, séries, jeux) pour les afficher.
    document.getElementById("chiffre-total").textContent = archivesSW.length;
    document.getElementById("chiffre-films").textContent = archivesSW.filter((a) => a.categorie === "films").length;
    document.getElementById("chiffre-series").textContent = archivesSW.filter((a) => a.categorie === "series").length;
    document.getElementById("chiffre-jeux").textContent = archivesSW.filter((a) => a.categorie === "jeux").length;

    // Même idée sur chaque bouton filtre : Films (n), Séries (n)...
    // Le nombre d'archives dans chaque bouton filtre.
    boutonsFiltres.forEach((btn) => {
        const format = btn.dataset.filtre;
        const nombre = format === "tous"
            ? archivesSW.length
            : archivesSW.filter((a) => a.categorie === format).length;
        btn.textContent = `${btn.textContent} (${nombre})`;
    });

    // sort trie la liste ; la fonction (a, b) dit qui passe avant qui.
    // else if / else = « sinon si / sinon » : un seul tri est appliqué.
    // On trie une copie [...liste] pour ne pas déranger l'ordre d'origine.
    function trierListe(liste) {
        const copie = [...liste];
        if (triActif === "sortie-ancienne") {
            copie.sort((a, b) => parseInt(a.anneeSortie) - parseInt(b.anneeSortie));
        } else if (triActif === "sortie-recente") {
            copie.sort((a, b) => parseInt(b.anneeSortie) - parseInt(a.anneeSortie));
        } else if (triActif === "titre") {
            copie.sort((a, b) => a.titre.localeCompare(b.titre, "fr"));
        }
        // "chronologie" : l'ordre du tableau est déjà l'ordre galactique.
        return copie;
    }

    // Réécrit l'adresse sans recharger la page (replaceState), pour
    // qu'un lien copié rouvre la même recherche/filtres/tri.
    // L'adresse suit la recherche, pour pouvoir la partager.
    function mettreAJourAdresse() {
        const params = new URLSearchParams();
        if (champRecherche.value.trim()) params.set("q", champRecherche.value.trim());
        if (filtreActif !== "tous") params.set("filtre", filtreActif);
        // On n'écrit dans l'adresse que les choix différents des valeurs par
        // défaut (tri, époque), pour garder une adresse courte et lisible.
        if (triActif !== "chronologie") params.set("tri", triActif);
        if (epoqueActive !== "toutes") params.set("epoque", epoqueActive);
        // Adresse finale : les paramètres s'il y en a, sinon le chemin seul ;
        // replaceState la remplace dans le navigateur sans recharger la page.
        const adresse = params.toString() ? `?${params.toString()}` : window.location.pathname;
        window.history.replaceState(null, "", adresse);
    }

    // Cœur de l'accueil : filter garde les archives qui passent recherche +
    // format + époque, map transforme chacune en carte HTML, join les colle.
    // addEventListener branche ici le bouton "Tout réafficher" si résultat vide.
    function afficherGrille() {
        // Recherche nettoyée pour comparer ; la croix d'effacement n'est
        // visible que si le champ contient au moins une lettre.
        const recherche = nettoyerTexte(champRecherche.value);
        boutonEffacer.hidden = champRecherche.value.length === 0;

        // filter garde une archive seulement si les trois conditions sont
        // vraies : bon format, bonne époque et recherche retrouvée dedans.
        // La liste gardée est ensuite triée selon le tri choisi.
        listeVisible = trierListe(archivesSW.filter((item) => {
            const bonFormat = filtreActif === "tous" || item.categorie === filtreActif;
            const bonneEpoque = epoqueActive === "toutes" || epoquesArchives[item.id] === epoqueActive;
            const bonneRecherche = !recherche || texteRecherchable(item).includes(recherche);
            return bonFormat && bonneEpoque && bonneRecherche;
        }));

        // Compteur « x / 21 archives affichées », et adresse mise à jour.
        compteur.textContent = `${listeVisible.length} / ${archivesSW.length} archives affichées`;
        mettreAJourAdresse();

        // if = si aucune archive ne passe les filtres : message vide avec un
        // bouton pour tout réafficher. innerHTML = remplit le HTML à
        // l'intérieur d'un élément, ici le message dans la grille.
        if (listeVisible.length === 0) {
            grille.innerHTML = `
                <div class="message-vide">
                    <p>Aucune archive ne correspond à cette recherche.</p>
                    <button type="button" id="reinitialiser" class="bouton-aleatoire">Tout réafficher</button>
                </div>`;
            // addEventListener = écoute un clic : ce bouton vide la recherche,
            // remet époque et filtre à zéro, redessine et replace le curseur.
            document.getElementById("reinitialiser").addEventListener("click", () => {
                champRecherche.value = "";
                epoqueActive = "toutes";
                champEpoque.value = "toutes";
                choisirFiltre("tous");
                afficherGrille();
                champRecherche.focus();
            });
            return;
        }

        // Cas normal : map transforme chaque archive visible en carte-lien
        // vers sa fiche (numéro, format, titre, époque, héros, citation...),
        // join colle toutes les cartes et innerHTML les met dans la grille.
        grille.innerHTML = listeVisible.map((item) => `
            <a class="carte-archive" href="fiche.html?id=${item.id}" style="--carte-accent: ${item.couleurPrincipale}">
                <span class="carte-haut">
                    <span class="carte-numero">ARCHIVE ${item.num}</span>
                    <span class="carte-format">${nomsFormats[item.categorie]}</span>
                </span>
                <span class="carte-titre">${item.titre}</span>
                <span class="carte-chrono">${item.chronologieGalactique}</span>
                <span class="carte-epoque">${item.epoque}</span>
                <span class="carte-periode">${nomsEpoques[epoquesArchives[item.id]]}</span>
                <span class="carte-heros"><strong>Héros :</strong> ${item.heros}</span>
                <span class="carte-citation">${item.citation}</span>
                <span class="carte-details">
                    <span><strong>Antagonistes :</strong> ${item.factionEnnemie}</span>
                    <span><strong>Enjeu central :</strong> ${item.relique}</span>
                </span>
                <span class="carte-bas">
                    <span class="carte-annee">${item.anneeSortie} · ${tempsLecture(item)} min de lecture</span>
                    <span class="carte-ouvrir">Ouvrir la fiche →</span>
                </span>
            </a>
        `).join("");
    }

    // Marque le bouton filtre actif : classList.toggle ajoute/enlève la
    // classe CSS actif (le style fait le reste), aria-pressed pour l'accessibilité.
    function choisirFiltre(format) {
        filtreActif = format;
        boutonsFiltres.forEach((btn) => {
            const actif = btn.dataset.filtre === format;
            btn.classList.toggle("actif", actif);
            btn.setAttribute("aria-pressed", actif ? "true" : "false");
        });
    }

    // Clic sur un filtre : on le marque actif puis on redessine la grille.
    // Pour chaque bouton filtre, on branche son clic.
    boutonsFiltres.forEach((btn) => {
        // Au clic : ce format devient le filtre actif, grille redessinée.
        btn.addEventListener("click", () => {
            choisirFiltre(btn.dataset.filtre);
            afficherGrille();
        });
    });

    // "input" = à chaque lettre tapée : la grille se met à jour en direct.
    champRecherche.addEventListener("input", afficherGrille);

    // Croix d'effacement : vide la recherche, redessine, remet le curseur dedans.
    boutonEffacer.addEventListener("click", () => {
        champRecherche.value = "";
        afficherGrille();
        champRecherche.focus();
    });

    // Changement du menu de tri : on retient le choix et on redessine.
    champTri.addEventListener("change", () => {
        triActif = champTri.value;
        afficherGrille();
    });

    // Changement du menu époque : on retient le choix et on redessine.
    champEpoque.addEventListener("change", () => {
        epoqueActive = champEpoque.value;
        afficherGrille();
    });

    // Bouton hasard : pioche dans la liste visible (ou toutes si vide)
    // et ouvre directement la fiche tirée.
    boutonAleatoire.addEventListener("click", () => {
        const pool = listeVisible.length > 0 ? listeVisible : archivesSW;
        window.location.href = `fiche.html?id=${archiveAuHasard(pool).id}`;
    });

    // Raccourci clavier : "/" met le curseur dans la recherche,
    // sauf si on est déjà en train d'écrire quelque part.
    // La touche / place le curseur dans la recherche.
    document.addEventListener("keydown", (evenement) => {
        const enTrainDEcrire = ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName);
        if (evenement.key === "/" && !enTrainDEcrire) {
            evenement.preventDefault();
            champRecherche.focus();
        }
    });

    // Au chargement : appliquer le filtre de départ et dessiner la grille.
    choisirFiltre(filtreActif);
    afficherGrille();
}

// ==================================================
// 2. PAGE FICHE : une archive en détail
// ==================================================
// Même principe que la grille : présent seulement sur la page fiche,
// sinon tout le bloc fiche est sauté.
const zoneFiche = document.getElementById("fiche");

// if = si : tout le bloc fiche ne tourne que sur la page fiche, où
// cette zone existe ; sur l'accueil, il est entièrement sauté.
if (zoneFiche) {
    // On lit l'id dans l'adresse (fiche.html?id=...), puis findIndex
    // retrouve sa place dans la liste (-1 si introuvable).
    const idDemande = new URLSearchParams(window.location.search).get("id");
    const index = archivesSW.findIndex((archive) => archive.id === idDemande);
    const item = archivesSW[index];

    // if/else : id inconnu -> message d'erreur ; sinon -> vraie fiche.
    if (!item) {
        document.title = "Archive introuvable — Archives de la Force";
        // On fabrique tout le HTML de la fiche d'un coup : en-tête, infos,
        // citation, sommaire, sections (map = un <p> par paragraphe),
        // cartes personnages et archives liées, puis on l'injecte dans la page.
        zoneFiche.innerHTML = `
            <div class="message-vide">
                <h1>Archive introuvable</h1>
                <p>Cette archive n'existe pas dans la base de données galactique.</p>
                <p><a class="bouton-principal" href="index.html#archives">Retour aux archives</a></p>
            </div>`;
    } else {
        // Les couleurs de l'archive deviennent les couleurs d'accent de la page,
        // et le titre de l'onglet prend le titre de l'archive.
        // Les couleurs de la fiche suivent celles de l'archive.
        document.documentElement.style.setProperty("--accent", item.couleurPrincipale);
        document.documentElement.style.setProperty("--accent-secondaire", item.couleurSecondaire);
        document.documentElement.style.setProperty("--accent-lueur", item.couleurGlow);
        document.title = `${item.titre} — Archives de la Force`;

        // Archive précédente/suivante dans la chronologie (null aux extrémités),
        // pour les boutons de navigation en bas de fiche.
        const precedent = index > 0 ? archivesSW[index - 1] : null;
        const suivant = index < archivesSW.length - 1 ? archivesSW[index + 1] : null;

        // "À explorer ensuite" : même format, triées par proximité dans la
        // chronologie (sort + Math.abs = distance sans signe), on en garde 3.
        // Trois archives du même format, les plus proches dans la chronologie.
        const liees = archivesSW
            .filter((archive) => archive.categorie === item.categorie && archive.id !== item.id)
            .sort((a, b) => Math.abs(archivesSW.indexOf(a) - index) - Math.abs(archivesSW.indexOf(b) - index))
            .slice(0, 3);

        // On fabrique tout le HTML de la fiche d'un coup et on l'injecte :
        // en-tête, infos, citation, sommaire, puis chaque section où map
        // transforme chaque paragraphe en <p> (join les colle), les cartes
        // personnages/planètes, les archives liées et la navigation.
        // Pas de commentaire dans le modèle HTML lui-même : il s'afficherait.
        zoneFiche.innerHTML = `
            <header class="fiche-entete">
                <p class="fiche-etiquette">Archive ${item.num} // ${nomsFormats[item.categorie]} // ${item.chronologieGalactique}</p>
                <h1>${item.titre}</h1>
                <div class="fiche-badges">
                    <span><strong>Héros :</strong> ${item.heros}</span>
                    <span><strong>Cadre :</strong> ${item.epoque}</span>
                    <span><strong>Position :</strong> archive ${index + 1} sur ${archivesSW.length}</span>
                    <span><strong>Lecture :</strong> environ ${tempsLecture(item)} min</span>
                    <span><strong>Personnages &amp; mondes :</strong> ${item.personnagesEtLieux.length} fiches</span>
                </div>
            </header>

            <div class="grille-infos">
                <div class="boite-info">
                    <small>Sortie / Diffusion</small>
                    <strong>${item.anneeSortie}</strong>
                </div>
                <div class="boite-info">
                    <small>Faction / Antagonistes</small>
                    <strong>${item.factionEnnemie}</strong>
                </div>
                <div class="boite-info">
                    <small>Artefact / Enjeu central</small>
                    <strong>${item.relique}</strong>
                </div>
                <div class="boite-info">
                    <small>Chronologie galactique</small>
                    <strong>${item.chronologieGalactique}</strong>
                </div>
            </div>

            <blockquote class="citation">${item.citation}</blockquote>

            <nav class="barre-ancres" aria-label="Sommaire de la fiche">
                <a href="#contexte">1. Contexte galactique</a>
                <a href="#histoire">2. Histoire complète</a>
                <a href="#force">3. La Force &amp; enjeux</a>
                <a href="#personnages">4. Personnages &amp; planètes</a>
            </nav>

            <section id="contexte" class="bloc-chapitre">
                <h2>1. Contexte géopolitique &amp; situation de la galaxie</h2>
                ${item.contexte.map((paragraphe) => `<p>${paragraphe}</p>`).join("")}
            </section>

            <section id="histoire" class="bloc-chapitre">
                <h2>2. Histoire complète (récit détaillé)</h2>
                ${item.histoirePasse.map((paragraphe) => `<p>${paragraphe}</p>`).join("")}
            </section>

            <section id="force" class="bloc-chapitre">
                <h2>3. Enjeux de la Force, philosophie &amp; impact sur la saga</h2>
                ${item.enjeuxForceEtLore.map((paragraphe) => `<p>${paragraphe}</p>`).join("")}
            </section>

            <section id="personnages" class="bloc-chapitre">
                <h2>4. Personnages clés &amp; mondes emblématiques</h2>
                <div class="grille-persos">
                    ${item.personnagesEtLieux.map((perso) => `
                        <div class="carte-perso">
                            <strong>${perso.nom}</strong>
                            <span>${perso.role}</span>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="archives-liees">
                <h2>À explorer ensuite</h2>
                <div class="grille-liees">
                    ${liees.map((archive) => `
                        <a class="carte-liee" href="fiche.html?id=${archive.id}" style="--carte-accent: ${archive.couleurPrincipale}">
                            <span class="carte-numero">ARCHIVE ${archive.num} · ${archive.anneeSortie}</span>
                            <strong>${archive.titre}</strong>
                            <span>${archive.chronologieGalactique}</span>
                        </a>
                    `).join("")}
                </div>
            </section>

            <nav class="navigation-fiche" aria-label="Archives précédente et suivante">
                ${precedent
                    ? `<a class="bouton-nav" href="fiche.html?id=${precedent.id}"><small>← Archive précédente</small>${precedent.titre}</a>`
                    : `<span></span>`}
                <button type="button" id="fiche-aleatoire" class="bouton-nav centre">🎲 Une autre au hasard</button>
                ${suivant
                    ? `<a class="bouton-nav suivant" href="fiche.html?id=${suivant.id}"><small>Archive suivante →</small>${suivant.titre}</a>`
                    : `<span></span>`}
            </nav>
        `;

        // Bouton hasard de la fiche : pioche une autre archive et l'ouvre.
        document.getElementById("fiche-aleatoire").addEventListener("click", () => {
            const autres = archivesSW.filter((archive) => archive.id !== item.id);
            window.location.href = `fiche.html?id=${archiveAuHasard(autres).id}`;
        });
    }

    // Pendant le défilement (scroll) : barre de progression en haut et
    // bouton retour-en-haut visible seulement après 600 px.
    // Barre de progression de lecture + bouton retour en haut.
    const barreProgression = document.getElementById("barre-progression");
    const boutonRetourHaut = document.getElementById("retour-haut");

    // À chaque défilement : largeur de la barre de progression selon la
    // part de page déjà lue, et bouton retour-en-haut caché avant 600 px.
    window.addEventListener("scroll", () => {
        const hauteurLisible = document.documentElement.scrollHeight - window.innerHeight;
        const progression = hauteurLisible > 0 ? (window.scrollY / hauteurLisible) * 100 : 0;
        barreProgression.style.width = `${progression}%`;
        boutonRetourHaut.hidden = window.scrollY < 600;
    }, { passive: true });

    // Clic retour-en-haut : défilement doux jusqu'au sommet de la page.
    boutonRetourHaut.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
