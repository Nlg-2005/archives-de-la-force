// Les factions de la galaxie et leurs soldats.
const factionsGalaxie = [
  {
    "cote": "Lumineux",
    "histoire": "Les origines des Jedi remontent à des millénaires, notamment sur Tython, où les premiers utilisateurs de la Force cherchèrent l’équilibre entre lumière et obscurité. Au fil des siècles, l’Ordre devient le protecteur de la République et affronte les Sith lors de guerres dévastatrices. Après la chute apparente des Sith, les Jedi se concentrent sur Coruscant et deviennent plus institutionnels, parfois aveugles aux changements de la galaxie. Pendant la Guerre des Clones, ils commandent l’armée républicaine, ce qui les éloigne de leur rôle de gardiens de la paix. L’Ordre 66 les extermine presque entièrement, avant que Luke Skywalker, puis Rey, ne tentent de faire renaître leur héritage. Leur chute devient ainsi un avertissement contre l’aveuglement, la guerre et la compromission politique durable.",
    "nom": "Ordre Jedi",
    "organisation": "L’Ordre est dirigé par le Haut Conseil Jedi, composé de maîtres expérimentés qui siègent au Temple de Coruscant. Les enfants sensibles à la Force sont formés comme initiés, puis deviennent padawans auprès d’un chevalier ou d’un maître. Après leurs épreuves, ils accèdent au rang de chevalier, puis éventuellement de maître. Trois voies principales structurent leur service : Gardiens, Consulaires et Sentinelles. Des archives, des guérisseurs, des archivistes et des gardes du Temple complètent cette organisation à la fois monastique, scolaire et militaire en temps de guerre.",
    "presentation": "L’Ordre Jedi est une confrérie de gardiens de la paix sensibles à la Force, au service de la République galactique sans en être l’armée. Formés dès l’enfance au Temple de Coruscant, les Jedi apprennent à maîtriser leurs émotions, à défendre les innocents et à chercher une solution pacifique avant de dégainer leur sabre laser. Leur code valorise la connaissance, la sérénité et le détachement. Diplomates, enquêteurs, médiateurs et combattants, ils interviennent là où la loi républicaine ne suffit plus, tout en restant méfiants envers le pouvoir politique et l’attachement personnel.",
    "soldats": [
      {
        "description": "Apprenti Jedi lié à un maître ou à un chevalier, le padawan apprend le maniement du sabre laser, la méditation et la diplomatie sur le terrain. Il porte généralement une bure simple et une tresse distinctive. Malgré son inexpérience, il participe à de vraies missions : Ahsoka Tano et Obi-Wan Kenobi montrent qu’un padawan peut déjà influencer le sort d’une bataille.",
        "nom": "Padawan"
      },
      {
        "description": "Le chevalier est un Jedi accompli, capable d’agir seul au nom de l’Ordre. Son sabre laser, souvent bleu ou vert, sert autant d’outil de défense que de symbole d’autorité. Il négocie, enquête, protège des populations et combat si nécessaire. Anakin Skywalker, Obi-Wan Kenobi et Aayla Secura incarnent cette génération envoyée sur tous les fronts pendant la Guerre des Clones.",
        "nom": "Chevalier Jedi"
      },
      {
        "description": "Le maître possède une maîtrise profonde de la Force et l’expérience nécessaire pour former des padawans ou siéger au Conseil. Certains excellent au combat, comme Mace Windu, d’autres dans la sagesse et l’enseignement, comme Yoda. Leur autorité repose moins sur la puissance brute que sur le jugement, la patience et la capacité à percevoir les conséquences lointaines de leurs décisions.",
        "nom": "Maître Jedi"
      },
      {
        "description": "Les Gardiens privilégient le combat au sabre et la protection directe, les Consulaires la diplomatie, la guérison et l’étude de la Force, tandis que les Sentinelles combinent infiltration, investigation et compétences techniques. Ces voies ne sont pas des castes fermées, mais des spécialisations. Elles permettent à l’Ordre d’envoyer le Jedi adapté à une négociation, une enquête criminelle ou un champ de bataille.",
        "nom": "Gardien, Consulaire et Sentinelle"
      },
      {
        "description": "Les gardes du Temple protègent le sanctuaire de Coruscant, ses archives et ses occupants. Ils portent un masque et une armure cérémonielle qui effacent leur identité individuelle au profit de leur fonction. Armés de sabres laser à double lame jaune, ils incarnent la discipline silencieuse de l’Ordre. Le Grand Inquisiteur, ancien garde, montre aussi comment l’Empire a pu détourner certains survivants.",
        "nom": "Garde du Temple Jedi"
      }
    ]
  },
  {
    "cote": "Obscur",
    "histoire": "Les Sith naissent de Jedi déchus qui refusent les restrictions de l’Ordre et explorent le côté obscur. Leurs empires affrontent la République pendant des millénaires, jusqu’à leur quasi-destruction environ mille ans avant la bataille de Yavin. Dark Bane instaure alors la Règle des Deux : un maître pour incarner le pouvoir et un apprenti pour le convoiter. Cachés, les Sith préparent patiemment leur revanche. Dark Sidious provoque la Guerre des Clones, détruit les Jedi grâce à l’Ordre 66 et fonde l’Empire galactique. Sa chute à Endor ne met pas fin à l’influence du côté obscur, qui ressurgit avec Snoke, Kylo Ren et le retour de Palpatine. Leur héritage survit donc toujours dans les ambitions, les peurs et les rancunes des générations suivantes.",
    "nom": "Sith",
    "organisation": "Depuis Dark Bane, l’organisation Sith repose sur la Règle des Deux : un Seigneur Sith et son apprenti. Le maître transmet ses connaissances tout en se méfiant de l’élève destiné à le remplacer. Autour d’eux gravitent acolytes, assassins, inquisiteurs, cultistes et agents politiques. Cette structure secrète évite les guerres internes qui affaiblissaient les anciens empires Sith, mais entretient une sélection brutale : seuls les plus rusés, patients et impitoyables survivent assez longtemps pour hériter du titre de Dark.",
    "presentation": "Les Sith sont les adeptes du côté obscur de la Force, guidés par la passion, la colère, la peur et la volonté de domination. Contrairement aux Jedi, ils considèrent les émotions comme une source de puissance et cherchent à briser toutes les limites, y compris celle de la mort. Leur histoire est marquée par la conquête, la trahison et la rivalité permanente entre maître et apprenti. Peu nombreux mais extrêmement dangereux, ils manipulent souvent les gouvernements, les guerres et les institutions de l’intérieur plutôt que d’apparaître ouvertement. Leur simple retour suffit à menacer l’équilibre de toute la galaxie entière.",
    "soldats": [
      {
        "description": "L’acolyte est un serviteur ou un candidat attiré par le côté obscur, parfois sans formation complète. Il exécute des missions, garde des lieux secrets ou cherche à prouver sa valeur à un Seigneur Sith. Sa vie compte peu : l’échec, la faiblesse ou la trahison peuvent entraîner sa mort. Les acolytes montrent que le pouvoir Sith attire autant les ambitieux que les désespérés.",
        "nom": "Acolyte Sith"
      },
      {
        "description": "L’apprenti est l’héritier désigné du maître selon la Règle des Deux. Il reçoit un enseignement poussé du sabre laser, de la Force et de la manipulation politique, mais doit un jour surpasser ou tuer son maître. Dark Maul, le comte Dooku et Dark Vador occupent successivement cette place auprès de Sidious, chacun servant un objectif différent dans son plan.",
        "nom": "Apprenti Sith"
      },
      {
        "description": "Le Seigneur Sith, portant le titre de Dark, incarne l’autorité suprême de son époque. Il combine puissance dans la Force, maîtrise du sabre laser rouge et intelligence stratégique. Dark Sidious conquiert la galaxie par la politique avant de régner par la terreur, tandis que Dark Vador devient son exécuteur. Leur force vient autant de leur volonté que de leur capacité à exploiter les failles des autres.",
        "nom": "Seigneur Sith"
      },
      {
        "description": "Les Inquisiteurs sont des utilisateurs du côté obscur chargés par l’Empire de traquer les Jedi survivants et les enfants sensibles à la Force. Souvent d’anciens Jedi brisés ou retournés, ils portent une armure noire et un sabre laser rotatif à double lame rouge. Le Grand Inquisiteur et la Deuxième Sœur illustrent leur rôle de chasseurs, moins puissants que Vador mais redoutables pour des fugitifs isolés.",
        "nom": "Inquisiteur impérial"
      },
      {
        "description": "L’assassin Sith agit dans l’ombre pour éliminer rivaux, témoins et cibles politiques. Discrétion, vitesse, poison, sabre laser ou pouvoirs de la Force peuvent servir sa mission. Dark Maul, formé comme arme vivante, révèle la fonction d’exécuteur secret avant que les Sith ne sortent de l’ombre. Ces agents permettent au maître de frapper sans exposer son identité ni son plan général.",
        "nom": "Assassin Sith"
      }
    ]
  },
  {
    "cote": "Neutre",
    "histoire": "La République traverse des millénaires de guerres contre les Sith, de crises séparatistes et de réformes. Après une longue période de paix, elle ne possède plus d’armée permanente importante et compte sur les Jedi, les forces locales et la diplomatie. La crise de Naboo révèle l’influence des corporations et la faiblesse du Sénat. Dix ans plus tard, la découverte d’une armée clone et la menace séparatiste déclenchent la Guerre des Clones. Palpatine obtient des pouvoirs d’urgence, prolonge le conflit et discrédite les Jedi. En proclamant l’Empire, il met fin à la République avec l’applaudissement d’une grande partie du Sénat. Cette transformation montre comment une démocratie peut disparaître légalement, sous les applaudissements, lorsque la peur remplace durablement la vigilance des citoyens et de leurs représentants élus.",
    "nom": "République galactique",
    "organisation": "Le Sénat galactique réunit les représentants des mondes et secteurs membres, sous la présidence du chancelier suprême. Les commissions, les tribunaux et l’administration de Coruscant gèrent les lois, le commerce et la justice. Avant la Guerre des Clones, la défense repose surtout sur les Jedi, les forces de sécurité planétaires et une flotte limitée. Pendant le conflit, la Grande Armée de la République, composée de clones, est placée sous le commandement des Jedi et coordonnée par l’état-major républicain.",
    "presentation": "La République galactique est l’immense union politique qui gouverne une grande partie de la galaxie depuis Coruscant. Des milliers de mondes y sont représentés au Sénat, tandis qu’un chancelier suprême dirige l’exécutif. Fondée sur la démocratie, le droit et la coopération, elle protège les routes commerciales et arbitre les conflits entre systèmes. Mais sa taille, sa bureaucratie et la corruption de certains sénateurs la rendent lente et vulnérable. À la fin de son existence, la peur de la guerre permet à Palpatine de concentrer les pouvoirs et de la transformer en Empire.",
    "soldats": [
      {
        "description": "Soldat créé sur Kamino à partir du modèle de Jango Fett, le clone trooper forme l’essentiel de l’infanterie républicaine. Son armure blanche Phase I puis Phase II le protège partiellement et intègre communications, visière et filtration. Armé d’un blaster DC-15, il combat en unités disciplinées. Malgré leur origine commune, des clones comme Rex, Cody et Fives développent des personnalités distinctes.",
        "nom": "Clone trooper"
      },
      {
        "description": "Les ARC troopers sont des clones d’élite formés pour les missions de reconnaissance, d’infiltration et d’action indépendante. Leur armure renforcée, leur kama et leurs équipements spécialisés les distinguent de l’infanterie régulière. Ils utilisent fusils blaster, pistolets, explosifs et matériel de survie. Rex et Fives montrent leur capacité à prendre des initiatives, parfois au-delà des ordres reçus, lorsque la situation l’exige.",
        "nom": "ARC trooper"
      },
      {
        "description": "Les commandos clones opèrent en petites escouades pour le sabotage, l’extraction, l’assassinat ou la reconnaissance derrière les lignes ennemies. Leur armure Katarn, plus résistante, possède un bouclier personnel et des systèmes avancés. Leur fusil DC-17m peut changer de configuration selon la mission. L’escouade Delta et l’escouade Bad Batch illustrent des profils très spécialisés, entraînés à survivre sans soutien massif.",
        "nom": "Clone commando"
      },
      {
        "description": "Les pilotes clones conduisent chasseurs ARC-170, V-wings, canonnières LAAT et bombardiers républicains. Leur armure allégée et leur casque sont adaptés aux cockpits, aux communications et aux accélérations. Ils assurent la supériorité aérienne, les frappes contre les vaisseaux séparatistes et le transport des troupes au sol. Leur coordination avec les contrôleurs et les Jedi détermine souvent l’issue des batailles spatiales.",
        "nom": "Pilote clone"
      },
      {
        "description": "Les officiers clones commandent compagnies, bataillons et légions, transmettant les ordres des Jedi tout en gérant la logistique et la discipline. Au-dessus d’eux, les amiraux et généraux républicains coordonnent flottes et campagnes entières. Cody, Wolffe ou l’amiral Yularen montrent deux niveaux de commandement : l’expérience du terrain et la stratégie à l’échelle galactique, indispensables dans une guerre de cette ampleur.",
        "nom": "Officier clone et amiral républicain"
      }
    ]
  },
  {
    "cote": "Obscur",
    "histoire": "La crise séparatiste grandit lorsque de nombreux systèmes estiment que la République ne les protège plus et favorise les intérêts du Noyau. Dooku fédère ces mécontentements et signe des accords avec les grandes corporations, qui fournissent vaisseaux et armées droïdes. La bataille de Géonosis marque le début officiel de la Guerre des Clones. Pendant trois ans, la Confédération conquiert des mondes, assiège des routes commerciales et menace parfois Coruscant. Après la mort de Dooku et du général Grievous, ses dirigeants se réfugient sur Mustafar, où Dark Vador les massacre sur ordre de Sidious, mettant brutalement fin au mouvement. La Confédération disparaît alors sans avoir compris qu’elle n’avait été qu’un instrument dans le plan de Sidious depuis le tout début du conflit galactique.",
    "nom": "Confédération des Systèmes Indépendants (Séparatistes)",
    "organisation": "Le Conseil séparatiste réunit les dirigeants des grandes corporations et des factions alliées, tandis que Dooku assure la direction politique et militaire. Le général Grievous commande les forces droïdes sur le terrain. Contrairement à la République, la Confédération ne dépend pas d’une population mobilisée : ses usines produisent en continu soldats, chars, chasseurs et vaisseaux. Cette production industrielle lui donne un avantage numérique, mais ses troupes sont souvent moins adaptables que les clones et dépendent de réseaux de commandement vulnérables.",
    "presentation": "La Confédération des Systèmes Indépendants, surnommée les Séparatistes, rassemble des mondes et de puissantes corporations qui refusent l’autorité de la République. Dirigée publiquement par le comte Dooku, elle dénonce la corruption du Sénat et la domination des mondes du Noyau. Son armée repose principalement sur des droïdes de combat produits en masse par des entreprises comme la Fédération du Commerce et le Techno-Syndicat. Derrière son discours d’indépendance, la Confédération est secrètement manipulée par Dark Sidious, qui utilise la guerre pour détruire à la fois la République et les Jedi. Elle reste pourtant le visage officiel de la rébellion contre Coruscant.",
    "soldats": [
      {
        "description": "Le B1 est le soldat de base séparatiste, produit en quantités immenses pour submerger l’ennemi. Mince, fragile et peu intelligent individuellement, il utilise un blaster E-5 et avance en formations massives. Sa force vient du nombre et du faible coût de fabrication. Ses remarques maladroites sont célèbres, mais des milliers de B1 peuvent épuiser même des clones bien retranchés.",
        "nom": "Droïde de combat B1"
      },
      {
        "description": "Le B2 est une version beaucoup plus robuste et agressive du droïde de combat. Son blindage épais résiste mieux aux tirs, et ses bras intègrent des blasters puissants, parfois un lance-roquettes. Il avance lentement mais écrase les positions adverses par sa puissance de feu. Là où le B1 sert de chair à canon mécanique, le B2 fonctionne comme un soldat d’assaut blindé.",
        "nom": "Super droïde de combat B2"
      },
      {
        "description": "Le droïdeka, ou droïde destructeur, se déplace en roulant puis se déploie sur trois jambes pour tirer avec deux blasters jumelés. Son bouclier déflecteur le rend très difficile à détruire avec des armes légères. Rapide, précis et intimidant, il garde les couloirs, les hangars et les positions stratégiques. Même des Jedi préfèrent éviter un affrontement frontal prolongé contre plusieurs droïdekas.",
        "nom": "Droïdeka"
      },
      {
        "description": "Le commando BX est un droïde d’élite conçu pour l’infiltration, les embuscades et les opérations spéciales. Plus agile et intelligent qu’un B1, il manie blaster, vibrolame et explosifs, et peut se déguiser en clone grâce à une armure récupérée. Il excelle dans les abordages et les attaques surprises. Sa rareté relative est compensée par son efficacité contre des soldats expérimentés.",
        "nom": "Droïde commando BX"
      },
      {
        "description": "Les magnagardes protègent les dirigeants séparatistes, notamment le général Grievous et le comte Dooku. Leur corps blindé, leurs capteurs avancés et leur capacité à continuer de combattre après de lourds dégâts en font des gardes du corps redoutables. Ils manient des bâtons électromagnétiques capables de parer un sabre laser. Leur présence signale généralement qu’une cible de très haute valeur se trouve à proximité.",
        "nom": "Magnagarde IG-100"
      },
      {
        "description": "Le général Grievous est le commandant suprême des armées droïdes et l’exemple le plus terrifiant du soldat cyborg séparatiste. Son corps mécanique lui donne force, vitesse et quatre bras capables de manier autant de sabres laser pris à des Jedi tués. Stratège brutal et chasseur de Jedi, il compense son absence de sensibilité à la Force par la terreur, la technologie et l’imprévisibilité.",
        "nom": "Général cyborg"
      }
    ]
  },
  {
    "nom": "Empire galactique",
    "cote": "Côté obscur",
    "presentation": "L'Empire galactique est le régime autoritaire fondé par l'empereur Palpatine après la chute de la République et l'exécution de l'Ordre 66. Il remplace le Sénat par une hiérarchie militaire et des gouverneurs régionaux, promettant l'ordre par la peur. Sa capitale est Coruscant, rebaptisée Centre Impérial. Dirigé en secret par un Seigneur Sith, l'Empire contrôle presque toute la galaxie, traque les Jedi survivants, écrase les dissidences et construit des armes de terreur comme l'Étoile de la Mort pour rendre toute rébellion impossible. Ses uniformes, ses destroyers triangulaires et ses marcheurs géants deviennent les symboles visibles d'un pouvoir qui veut être vu partout pour ne jamais être contesté.",
    "histoire": "Né en 19 av. BY lorsque Palpatine proclame l'Empire devant le Sénat, il s'étend par l'occupation, la conscription et la répression. Dark Vador sert d'exécuteur et de chasseur de Jedi. Les soulèvements locaux deviennent peu à peu une rébellion organisée. La destruction d'Alderaan puis de la première Étoile de la Mort en 0 av. BY révèle sa brutalité et renforce ses ennemis. En 4 ap. BY, à Endor, Palpatine et Vador meurent, la seconde Étoile de la Mort explose et l'Empire commence à se disloquer, jusqu'aux accords de paix et aux restes impériaux cachés. Pendant plus de vingt ans, des mondes entiers vivent sous garnison, des sénateurs sont arrêtés et des espèces sont réduites en esclavage, nourrissant une haine durable qui survivra longtemps à sa chute.",
    "organisation": "L'Empereur concentre le pouvoir, secondé par le Grand Vizir, les Moffs et les Grands Moffs qui administrent les secteurs. L'armée impériale, la marine et le Bureau de la sécurité impériale maintiennent le contrôle, tandis que les Inquisiteurs traquent les utilisateurs de la Force. Les chantiers de Kuat, Fondor et Corellia produisent destroyers stellaires, chasseurs TIE et marcheurs. La doctrine Tarkin repose sur la peur des représailles plutôt que sur l'occupation de chaque monde, ce qui rend l'Empire puissant mais détesté et fragile lorsque son centre disparaît.",
    "soldats": [
      {
        "nom": "Stormtrooper",
        "description": "Soldat d'assaut emblématique en armure blanche, le stormtrooper est recruté ou enrôlé dans les académies impériales, non cloné comme les soldats de la République. Son armure protège des éclats et des environnements hostiles, son blaster E-11 est l'arme standard. Déployé en grandes formations, il incarne la présence quotidienne de l'Empire, des garnisons planétaires aux abordages de vaisseaux rebelles."
      },
      {
        "nom": "Scout trooper",
        "description": "Éclaireur léger en armure allégée, le scout trooper pilote surtout des motos speeder 74-Z pour la reconnaissance, les patrouilles et les poursuites en terrain difficile. Plus mobile qu'un stormtrooper classique, il sert sur des mondes forestiers, désertiques ou peu peuplés, comme la lune d'Endor. Son casque à visière relevée et son blaster de poing privilégient la vitesse et l'observation plutôt que l'assaut frontal."
      },
      {
        "nom": "Death trooper",
        "description": "Soldat d'élite en armure noire, le death trooper appartient aux forces spéciales de l'Empire et protège de hauts dignitaires comme le directeur Orson Krennic. Sa voix est brouillée par un vocodeur, ses capteurs et son armement sont supérieurs à ceux des stormtroopers. Entraîné pour les missions sensibles, les assassinats et la protection rapprochée, il apparaît notamment sur Scarif lors de la bataille pour les plans de l'Étoile de la Mort."
      },
      {
        "nom": "Purge trooper",
        "description": "Le purge trooper est spécialisé dans la traque et l'élimination des Jedi survivants, au service des Inquisiteurs et de Dark Vador. Il manie bâtons électromagnétiques, blasters lourds et équipements conçus pour résister aux sabres laser et contrer les pouvoirs de la Force. Peu nombreux mais redoutables, ces soldats incarnent la volonté de l'Empire d'effacer jusqu'au souvenir de l'Ordre Jedi dans toute la galaxie."
      },
      {
        "nom": "Officier impérial",
        "description": "L'officier impérial commande troupes, garnisons ou vaisseaux, reconnaissable à son uniforme gris ou vert et à sa plaque de grade colorée. Formé dans les académies, il transmet les ordres de l'Empereur et des Moffs, souvent avec arrogance et mépris pour les rebelles. Des officiers brillants comme Thrawn coexistent avec des carriéristes prudents, car l'échec face à Vador ou Palpatine peut être mortel."
      },
      {
        "nom": "Pilote TIE",
        "description": "Pilote de la marine impériale, il vole sur chasseur TIE, rapide et maniable mais sans boucliers ni hyperpropulseur, donc dépendant des destroyers stellaires. Son casque noir et son système de survie compensent l'absence d'atmosphère dans le cockpit. L'Empire considère ces pilotes comme remplaçables et mise sur le nombre pour submerger les chasseurs rebelles, malgré des pertes élevées au combat."
      }
    ]
  },
  {
    "nom": "Alliance rebelle",
    "cote": "Côté lumineux",
    "presentation": "L'Alliance pour la restauration de la République, dite Alliance rebelle, regroupe les mouvements qui refusent la dictature de l'Empire galactique. Fondée officiellement par Mon Mothma, Bail Organa et d'autres sénateurs, elle rassemble des peuples, des pilotes, des espions et d'anciens militaires venus de toute la galaxie. Sans territoire stable ni armée régulière, elle survit par des bases cachées, des réseaux clandestins et des frappes ciblées, avec pour but de restaurer la démocratie et les libertés perdues. Ses membres acceptent de tout perdre, famille, foyer et parfois la vie, pour une cause qui semble impossible face à la machine de guerre impériale.",
    "histoire": "Après des années de cellules isolées, la rébellion s'unit et remporte sa première grande victoire à Scarif, en volant les plans de l'Étoile de la Mort au prix de lourdes pertes. Peu après, Luke Skywalker détruit la station à Yavin 4. Traquée, l'Alliance se réfugie sur Hoth, subit une défaite, puis se regroupe autour de la flotte de l'amiral Ackbar. En 4 ap. BY, l'attaque d'Endor, aidée par les Ewoks, détruit la seconde Étoile de la Mort et tue l'Empereur, ouvrant la voie à la Nouvelle République. Chaque victoire coûte cher, mais chaque monde libéré ou chaque pilote rallié prouve que l'Empire n'est pas invincible et encourage d'autres peuples à prendre les armes.",
    "organisation": "L'Alliance est dirigée par un conseil civil et militaire où Mon Mothma incarne l'autorité politique et Ackbar le commandement de la flotte. Elle fonctionne en cellules, escadrons de chasseurs, réseaux d'espionnage et bases mobiles pour échapper aux représailles impériales. Ses ressources viennent de mondes sympathisants, de contrebandiers et de matériel récupéré. Cette organisation souple, fondée sur la confiance et le volontariat, contraste avec la hiérarchie rigide de l'Empire et lui permet de survivre malgré son infériorité matérielle.",
    "soldats": [
      {
        "nom": "Soldat rebelle",
        "description": "Volontaire venu d'un monde occupé ou d'une ancienne milice, le soldat rebelle combat avec un équipement hétéroclite : blaster, casque, gilet et vêtements adaptés au terrain. Il défend les bases cachées comme celle de Hoth et participe aux guérillas planétaires. Moins protégé qu'un stormtrooper, il compense par la motivation, la connaissance du terrain et la conviction de se battre pour la liberté de la galaxie."
      },
      {
        "nom": "Pilote de X-wing",
        "description": "Pilote d'élite de l'Alliance, il vole sur le chasseur T-65 X-wing, doté de boucliers, d'un hyperpropulseur et d'un droïde astromécano. Les escadrons Rouge, Or ou Spectre mènent les attaques contre les destroyers et les Étoiles de la Mort. Luke Skywalker, Wedge Antilles et Poe Dameron plus tard illustrent ce rôle décisif, où un seul pilote peut changer le cours d'une bataille entière."
      },
      {
        "nom": "Commando rebelle",
        "description": "Soldat des forces spéciales de l'Alliance, le commando mène sabotages, libérations de prisonniers et infiltrations derrière les lignes impériales. L'équipe de Han Solo sur Endor, chargée de détruire le générateur de bouclier, en est l'exemple célèbre. Équipé légèrement, entraîné au combat rapproché et à la survie, il opère en petits groupes autonomes, souvent sans possibilité d'extraction si la mission échoue."
      },
      {
        "nom": "Espion rebelle",
        "description": "Agent des renseignements de l'Alliance, l'espion infiltre administrations, garnisons et chantiers impériaux pour voler plans, codes et listes de prisonniers. Cassian Andor, Bothans morts pour les informations sur la seconde Étoile de la Mort, ou les réseaux de Luthen Rael montrent le prix de cette guerre de l'ombre. Sans ces agents, la rébellion ne connaîtrait ni les faiblesses ni les mouvements de l'Empire."
      },
      {
        "nom": "Pilote de Y-wing",
        "description": "Pilote de bombardier BTL Y-wing, plus lent et plus robuste que le X-wing, il attaque les vaisseaux capitaux et les installations au sol avec torpilles à protons et canons ioniques. Son droïde astromécano l'assiste en vol. Souvent relégué au second plan, le Y-wing reste essentiel dès Scarif et Yavin, où ses frappes précises ouvrent la voie aux chasseurs de l'Alliance."
      }
    ]
  },
  {
    "nom": "Nouvelle République",
    "cote": "Côté lumineux",
    "presentation": "La Nouvelle République est le gouvernement démocratique fondé par l'Alliance rebelle après la chute de l'Empire. Elle restaure un Sénat, déplace sa capitale entre plusieurs mondes membres comme Chandrila puis Hosnian Prime, et cherche à éviter les erreurs de l'ancienne République en limitant le pouvoir central. Démilitarisée par conviction après des décennies de guerre, elle peine cependant à surveiller les restes impériaux et les menaces lointaines, ce qui permettra l'ascension du Premier Ordre dans les Régions Inconnues. Elle incarne l'espoir d'une galaxie enfin en paix, mais aussi la difficulté de gouverner des milliers de mondes aux intérêts contradictoires sans recourir à la force.",
    "histoire": "Après Endor, la Nouvelle République libère Coruscant, signe des accords avec les restes impériaux et poursuit les seigneurs de guerre qui refusent la paix. La bataille de Jakku marque la fin militaire de l'Empire organisé. Mon Mothma puis ses successeurs reconstruisent les institutions, jugent certains criminels impériaux et réduisent fortement la flotte. Des décennies plus tard, aveuglée par la paix et divisée politiquement, la République ignore les avertissements de Leia Organa. En 34 ap. BY, la base Starkiller détruit Hosnian Prime et son gouvernement en un seul tir. Son histoire est donc celle d'une victoire fragile : la démocratie revient, mais ses ennemis, eux, n'ont jamais renoncé et préparent leur revanche dans l'ombre.",
    "organisation": "Le Sénat galactique représente les mondes membres, tandis que le Chancelier dirige l'exécutif avec des pouvoirs volontairement limités. La flotte de défense est réduite et dispersée, les mondes gardant leurs propres forces locales. Des rangers et des officiers de sécurité patrouillent les secteurs frontaliers, mais avec peu de moyens. Cette décentralisation protège la démocratie contre une nouvelle dictature, au prix d'une lenteur et d'une vulnérabilité face aux conspirations, à la corruption et aux armées secrètes.",
    "soldats": [
      {
        "nom": "Ranger de la Nouvelle République",
        "description": "Agent de patrouille des secteurs extérieurs, le ranger de la Nouvelle République traque pirates, contrebandiers et restes impériaux avec un chasseur X-wing et très peu de renforts. Carson Teva en est l'exemple : il enquête sur les activités suspectes autour de Nevarro et de Mandalore. Son rôle montre une République présente mais débordée, incapable de protéger seule la Bordure Extérieure."
      },
      {
        "nom": "Pilote de la Nouvelle République",
        "description": "Pilote de la flotte de défense réduite, il vole sur X-wing de nouvelle génération et patrouille les routes commerciales ou les zones frontalières. Formé après la guerre contre l'Empire, il manque souvent d'expérience du combat réel. Certains, comme Poe Dameron, quittent le service officiel pour rejoindre la Résistance de Leia, convaincus que la République sous-estime la menace du Premier Ordre."
      },
      {
        "nom": "Officier de la Nouvelle République",
        "description": "L'officier de la Nouvelle République administre flottes, bases et missions de maintien de la paix sous l'autorité du Sénat. Il doit concilier efficacité militaire et contrôle démocratique, loin des pleins pouvoirs des Moffs impériaux. Beaucoup sont d'anciens rebelles devenus gestionnaires, parfois plus soucieux des procédures et des budgets que des signaux d'alerte venus des frontières de la galaxie."
      },
      {
        "nom": "Soldat de la Nouvelle République",
        "description": "Fantassin des forces de défense planétaires et fédérales, il protège installations, convois et mondes membres avec un équipement standardisé hérité de l'Alliance. Son rôle est surtout défensif, la République ayant renoncé aux grandes armées d'invasion. Cette posture pacifique rassure les citoyens, mais laisse les garnisons isolées face aux pirates, aux seigneurs de guerre et, plus tard, au Premier Ordre."
      },
      {
        "nom": "Agent de sécurité",
        "description": "Enquêteur ou garde des institutions républicaines, l'agent de sécurité surveille les menaces internes, l'espionnage impérial et les réseaux criminels infiltrés dans l'administration. Après la chute de l'Empire, beaucoup d'anciens fonctionnaires impériaux restent en place, rendant ce travail délicat. Ces agents découvrent parfois des conspirations, mais leurs avertissements se perdent souvent dans les rivalités politiques du Sénat."
      }
    ]
  },
  {
    "nom": "Premier Ordre",
    "cote": "Côté obscur",
    "presentation": "Le Premier Ordre est le régime militaire né des restes de l'Empire réfugiés dans les Régions Inconnues. Dirigé par le Suprême Leader Snoke, puis par Kylo Ren, il rêve de restaurer la domination impériale et d'effacer la Nouvelle République et les Jedi. Plus fanatique et plus jeune que l'Empire, il enlève des enfants pour en faire des stormtroopers, construit la base Starkiller dans une planète glacée et s'appuie sur une flotte moderne de destroyers et de chasseurs TIE améliorés. Il se présente comme l'héritier légitime de l'Empire et considère la République comme une parenthèse faible et corrompue à effacer de l'histoire galactique.",
    "histoire": "Formé en secret après la défaite impériale, le Premier Ordre grandit loin des regards pendant que la Nouvelle République démilitarise. Il corrompt Ben Solo, devenu Kylo Ren, et détruit le nouvel Ordre Jedi de Luke Skywalker. En 34 ap. BY, il révèle sa puissance en détruisant Hosnian Prime avec la base Starkiller, puis traque la Résistance jusqu'à Crait. Après la mort de Snoke, Kylo Ren prend le pouvoir, avant que le retour de Palpatine et sa flotte Sith d'Exegol ne mènent à la bataille finale et à l'effondrement du régime. Sa montée montre que la chute d'un tyran ne suffit pas : sans vigilance, les idées de domination reviennent, portées par une nouvelle génération élevée dans le culte du passé impérial.",
    "organisation": "Le Suprême Leader commande seul, assisté d'officiers comme le général Hux et de Kylo Ren à la tête des Chevaliers de Ren. L'armée repose sur des stormtroopers enlevés enfants et conditionnés, une marine de destroyers de classe Resurgent et des programmes d'armes colossales. La propagande, la discipline et la peur de l'échec structurent l'ensemble. Malgré sa technologie, le Premier Ordre reste rongé par les rivalités entre militaires et utilisateurs du côté obscur, et par sa dépendance à des chefs charismatiques.",
    "soldats": [
      {
        "nom": "Stormtrooper du Premier Ordre",
        "description": "Soldat en armure blanche modernisée, le stormtrooper du Premier Ordre est enlevé enfant, privé de nom et conditionné dès le plus jeune âge, comme Finn, matricule FN-2187. Son armure, son blaster F-11D et son entraînement sont supérieurs à ceux de l'Empire. Cette origine tragique explique à la fois sa discipline fanatique et les rares défections de soldats qui refusent de tirer sur des civils."
      },
      {
        "nom": "Capitaine des stormtroopers",
        "description": "Officier d'élite en armure chromée, incarné par la capitaine Phasma, il commande et discipline les stormtroopers du Premier Ordre. Son armure résiste aux blasters et symbolise l'autorité absolue sur les troupes. Chargé de la formation et de la loyauté des soldats, ce capitaine punit toute faiblesse, tout en protégeant ses propres intérêts, comme le montre la trahison de Phasma sous la menace de Finn et Han Solo."
      },
      {
        "nom": "Chevalier de Ren",
        "description": "Guerrier du côté obscur au service de Kylo Ren, le Chevalier de Ren manie armes brutales, vibrolames et parfois la Force de manière rudimentaire. Vêtu de noir, masqué, il traque les Jedi, les artefacts Sith et les ennemis du Suprême Leader. Le groupe, ancien clan de maraudeurs rallié à Ben Solo, incarne la violence mystique du Premier Ordre, entre secte et unité d'assaut personnelle."
      },
      {
        "nom": "Pilote TIE/fo",
        "description": "Pilote du chasseur TIE/fo, version modernisée du TIE impérial dotée de boucliers, d'un hyperpropulseur et d'un artilleur pour certains modèles. Mieux protégé que son prédécesseur, il reste formé à la discipline et au sacrifice pour le Premier Ordre. Les pilotes d'élite en armure rouge, comme ceux de l'escadron de Major Vonreg, traquent les chasseurs de la Résistance dans toute la galaxie."
      },
      {
        "nom": "Officier du Premier Ordre",
        "description": "Jeune officier formé dans la propagande impériale, il commande destroyers, bases et troupes avec un fanatisme hérité des récits de l'Empire. Le général Hux, fils d'un commandant impérial, en est la figure extrême, prêt à détruire des systèmes entiers. Ces officiers méprisent la démocratie, rivalisent pour la faveur du Suprême Leader et considèrent toute hésitation comme une trahison."
      }
    ]
  },
  {
    "nom": "Résistance",
    "cote": "Côté lumineux",
    "presentation": "La Résistance est le mouvement militaire fondé par Leia Organa pour combattre le Premier Ordre alors que la Nouvelle République refuse de reconnaître la menace. Petite, mal financée et composée de volontaires, d'anciens rebelles et de jeunes pilotes, elle opère depuis des bases secrètes comme D'Qar puis Ajan Kloss. Elle cherche Luke Skywalker, protège les mondes attaqués et tente d'alerter la galaxie, reprenant l'esprit de l'Alliance rebelle une génération après la chute de l'Empire. Elle n'a ni sénat, ni capitale, ni grande flotte, seulement une cause, quelques vaisseaux et la certitude que le Premier Ordre doit être arrêté avant qu'il ne soit trop tard.",
    "histoire": "Créée quelques années avant la destruction de Hosnian Prime, la Résistance enquête sur le Premier Ordre et envoie Poe Dameron chercher la carte menant à Luke. Après l'attaque de la base Starkiller, elle détruit l'arme grâce à Finn, Rey et Han Solo, au prix de la vie de ce dernier. Traquée par la flotte de Snoke, elle survit à Crait avec l'aide de Luke et ne compte plus que quelques dizaines de survivants. Elle se reconstruit ensuite, rallie des alliés et mène la bataille d'Exegol contre Palpatine et sa flotte Sith. Son parcours, de la recherche de Luke à la bataille d'Exegol, prouve qu'une poignée de volontaires déterminés peut rallumer l'espoir de toute une galaxie au bord du désespoir.",
    "organisation": "Leia Organa dirige la Résistance comme générale, entourée d'officiers vétérans comme l'amiral Ackbar et de jeunes commandants comme Poe Dameron. L'organisation est minuscule : quelques escadrons de X-wing, des transports, des espions et des réseaux de sympathisants dans la République. Elle dépend de dons, de matériel récupéré et de la confiance entre ses membres. Cette fragilité la rend mobile et déterminée, mais chaque perte de pilote ou de vaisseau peut menacer son existence entière.",
    "soldats": [
      {
        "nom": "Pilote de la Résistance",
        "description": "Pilote de X-wing T-70, le pilote de la Résistance affronte seul des escadrons entiers du Premier Ordre. Poe Dameron, Jessika Pava ou Snap Wexley mènent les attaques contre la base Starkiller et la flotte de Snoke. Leur droïde astromécano, leurs boucliers et leur hyperpropulseur compensent le nombre, mais chaque mission se fait sans renforts et avec des appareils souvent réparés à la hâte."
      },
      {
        "nom": "Soldat de la Résistance",
        "description": "Fantassin volontaire, souvent ancien membre des forces républicaines ou simple citoyen d'un monde menacé, le soldat de la Résistance défend les bases secrètes et évacue les civils sous le feu du Premier Ordre. Équipé de blasters et de tenues de terrain, il combat à Crait derrière de vieilles défenses rebelles. Sa force vient de sa conviction : il sait que personne d'autre ne viendra se battre à sa place."
      },
      {
        "nom": "Espion de la Résistance",
        "description": "Agent infiltré dans les mondes occupés ou les réseaux criminels, l'espion de la Résistance transmet plans, positions de flottes et rumeurs sur le Premier Ordre. Des informateurs comme ceux de Maz Kanata ou les contacts de Leia dans la République permettent d'anticiper les attaques. Capturé, il risque l'interrogatoire mental de Kylo Ren, ce qui rend chaque mission d'espionnage aussi dangereuse qu'une bataille."
      },
      {
        "nom": "Technicien et mécanicien",
        "description": "Indispensable mais rarement célébré, le technicien de la Résistance maintient en vol des X-wing usés, répare les transports et bricole des solutions avec des pièces de récupération. Rose Tico, mécanicienne devenue héroïne à Crait, incarne ces volontaires de l'ombre. Sans eux, la Résistance, privée d'usines et de chantiers navals, ne pourrait ni décoller ni évacuer ses bases menacées."
      },
      {
        "nom": "Officier de la Résistance",
        "description": "Commandant d'escadron, de base ou de vaisseau capital, l'officier de la Résistance prend des décisions impossibles avec très peu de moyens. Leia, Ackbar, Holdo ou Poe Dameron doivent choisir entre sauver leurs troupes et frapper le Premier Ordre. Leur autorité repose sur l'expérience et la confiance plus que sur les grades, et leurs erreurs coûtent immédiatement des vies irremplaçables."
      }
    ]
  },
  {
    "nom": "Mandaloriens",
    "cote": "Neutre",
    "presentation": "Les Mandaloriens forment un peuple guerrier originaire de Mandalore, dans la Bordure Extérieure, uni moins par le sang que par un code d'honneur, une langue et des traditions transmises depuis des millénaires. Leur identité repose sur le beskar, métal presque indestructible forgé en armures personnalisées, sur le clan et sur la capacité à se défendre sans dépendre des grandes puissances galactiques. Tour à tour conquérants, mercenaires, chasseurs de primes ou défenseurs de leur monde, ils inspirent respect et méfiance. Pour beaucoup, être mandalorien est une voie de vie exigeante, pas seulement une origine.",
    "histoire": "L'histoire mandalorienne est marquée par des croisades anciennes, des guerres contre les Jedi et des périodes de fragmentation entre clans rivaux. Sous la République, Mandalore tente une voie pacifiste avec la duchesse Satine Kryze, mais la Death Watch de Pre Vizsla rejette cette faiblesse supposée et cherche à restaurer l'ancienne gloire guerrière. Pendant la Guerre des Clones, Maul s'empare du pouvoir avant d'être chassé par Ahsoka Tano et les forces républicaines. L'Empire occupe ensuite la planète, pille le beskar et provoque la Grande Purge, qui disperse les survivants. Bo-Katan Kryze finit par rallier les clans, reprendre Mandalore et relancer la reconquête de leur foyer. Leur survie tient autant à leur mémoire collective qu'à leurs armes et à leur capacité d'adaptation.",
    "organisation": "La société mandalorienne s'organise autour de clans, eux-mêmes regroupés en maisons, chacun dirigé par des chefs reconnus pour leur valeur et leur loyauté. L'armurier tient une place centrale, car il forge le beskar, transmet les rites et juge du respect de la Voie. Les enfants trouvés peuvent être adoptés et devenir pleinement mandaloriens. L'autorité suprême repose traditionnellement sur le Mand'alor, parfois désigné par la possession du Sabre Noir, symbole disputé du commandement et de l'unité.",
    "soldats": [
      {
        "nom": "Guerrier en beskar",
        "description": "Combattant complet, le guerrier mandalorien porte une armure de beskar capable de résister aux tirs de blaster et même, brièvement, à une lame de sabre laser. Jetpack, lance-flammes, roquettes, vibrolame et grappin font de lui un soldat mobile et imprévisible. Son entraînement commence tôt et privilégie l'endurance, la précision et la loyauté envers le clan."
      },
      {
        "nom": "Death Watch",
        "description": "Membre d'un mouvement radical, le soldat de la Death Watch veut restaurer Mandalore comme puissance conquérante et méprise les dirigeants pacifistes. Il combat en escouades disciplinées, utilise volontiers la terreur et les alliances opportunistes, comme avec Maul. Son armure bleue et grise signale une fidélité absolue à Pre Vizsla puis à ses successeurs."
      },
      {
        "nom": "Enfant de la Watch",
        "description": "Disciple d'une tradition stricte, l'Enfant de la Watch ne retire jamais son casque devant autrui et suit la Voie sans compromis. Caché dans des enclaves secrètes après la Purge, il protège les enfants trouvés et transmet les rites anciens. Din Djarin incarne cette discipline austère, faite de silence, d'honneur et de devoirs."
      },
      {
        "nom": "Chasseur de primes mandalorien",
        "description": "Mercenaire recherché dans toute la galaxie, il traque fugitifs, débiteurs et cibles politiques pour des clients parfois peu recommandables. Son armure, ses armes intégrées et sa réputation suffisent souvent à faire plier une proie. Contrairement à beaucoup de chasseurs, il reste lié par un code personnel et par ses obligations envers son clan."
      },
      {
        "nom": "Armurier de clan",
        "description": "Gardien du beskar et de la mémoire mandalorienne, l'armurier forge casques, cuirasses et armes adaptées à chaque guerrier. Il connaît les alliages, les rites d'adoption et les formules qui scellent l'appartenance au clan. Respecté même en temps de guerre, il peut conseiller les chefs et rappeler à tous ce qu'exige la Voie."
      }
    ]
  },
  {
    "nom": "Cartel des Hutts",
    "cote": "Crime",
    "presentation": "Le Cartel des Hutts est l'une des plus anciennes puissances criminelles de la galaxie, dirigée par de gigantesques limaces intelligentes, patientes et impitoyables. Depuis Nal Hutta et des mondes comme Tatooine, les Hutts contrôlent contrebande, jeux d'argent, esclavage, protection et trafic d'épice. Ils ne gouvernent pas toujours directement : ils achètent fonctionnaires, intimident marchands et laissent leurs vassaux gérer les affaires quotidiennes. Leur longévité, parfois de plusieurs siècles, leur donne une mémoire redoutable des dettes, des trahisons et des faiblesses de chacun. Leur devise officieuse pourrait être simple : tout s'achète, surtout le silence et la loyauté.",
    "histoire": "Bien avant la République galactique moderne, les Hutts bâtissent un empire commercial et criminel dans l'Espace Hutt, profitant de leur position sur les routes de la Bordure Extérieure. Jabba le Hutt devient l'un des seigneurs du crime les plus célèbres, régnant depuis son palais de Tatooine jusqu'à sa mort aux mains de Leia Organa. L'Empire tolère souvent les Hutts lorsqu'ils servent ses intérêts, tout en cherchant à limiter leur autonomie. Après la chute de Jabba, les luttes de succession affaiblissent certains territoires, mais le Cartel survit grâce à ses familles, ses richesses et son réseau d'influence. Même les gouvernements prudents préfèrent parfois négocier avec eux plutôt que provoquer une guerre coûteuse dans les territoires frontaliers.",
    "organisation": "Le Cartel repose sur de grandes familles hutts, les kajidics, qui se partagent territoires, routes et activités illégales sous l'arbitrage de conseils anciens. Chaque Hutt important entretient une cour de majordomes, gardes, chasseurs de primes, danseurs, mécaniciens et informateurs. Les décisions se prennent lentement, après calcul des profits et des risques. La violence est déléguée à des mercenaires, tandis que la corruption assure la protection des autorités locales et la discrétion des douanes.",
    "soldats": [
      {
        "nom": "Garde gamorréen",
        "description": "Massif, loyal et peu subtil, le garde gamorréen protège palais, entrepôts et convois hutts avec haches, vibrolames et armes lourdes. Sa force physique et sa réputation de brutalité dissuadent beaucoup d'intrus. Peu payé mais nourri et logé, il obéit surtout à celui qui le commande directement, souvent sans comprendre les intrigues de la cour."
      },
      {
        "nom": "Chasseur de primes du Cartel",
        "description": "Engagé pour récupérer un débiteur, éliminer un rival ou retrouver une cargaison volée, ce chasseur travaille pour un Hutt précis plutôt que pour une cause. Il connaît les planques de la Bordure Extérieure et n'hésite pas à employer pièges, droïdes sondes et intimidation. Sa prime dépend de la discrétion autant que du résultat."
      },
      {
        "nom": "Majordome",
        "description": "Intendant, traducteur et filtre du maître hutt, le majordome reçoit visiteurs, négocie les audiences et surveille les comptes de la cour. Souvent twi'lek ou humain, il survit grâce à sa mémoire, sa flatterie et sa connaissance des secrets. Un mot de travers peut lui coûter la vie, mais un bon majordome devient presque indispensable."
      },
      {
        "nom": "Contrebandier hutt",
        "description": "Pilote de cargos modifiés, il transporte épice, armes, esclaves ou marchandises volées en évitant patrouilles et douanes. Il connaît les routes secondaires, les ports corrompus et les signaux de reconnaissance du Cartel. S'il perd une cargaison, sa dette envers le Hutt peut le poursuivre pendant des années, parfois jusqu'à sa famille."
      },
      {
        "nom": "Garde de cour nikto ou weequay",
        "description": "Ces mercenaires assurent la sécurité rapprochée des Hutts et patrouillent leurs domaines en groupes armés. Ils servent aussi d'escorte lors de déplacements risqués ou de démonstrations de force. Leur loyauté est achetée, mais la peur des représailles hutts les rend généralement fiables, du moins tant que le maître paraît puissant."
      }
    ]
  },
  {
    "nom": "Syndicat Pyke",
    "cote": "Crime",
    "presentation": "Le Syndicat Pyke est une organisation criminelle spécialisée dans l'épice, notamment celle extraite des mines de Kessel puis raffinée et distribuée dans toute la galaxie. Dirigé par les Pykes, humanoïdes au long visage originaires d'Oba Diah, il fonctionne comme une entreprise froide, hiérarchisée et obsédée par le contrôle des routes. Moins flamboyant que les Hutts, le Syndicat préfère les contrats, les menaces calculées et les alliances temporaires. Son influence s'étend des mines aux ports, des gangs locaux aux fonctionnaires corrompus qui ferment les yeux. Cette réputation d'efficacité les rend aussi craints que les Hutts, malgré une image plus corporative.",
    "histoire": "Le Syndicat Pyke prospère grâce au commerce de l'épice, ressource précieuse pour les industries, les voyageurs et les consommateurs dépendants. Pendant la Guerre des Clones, il négocie avec les séparatistes, les Hutts et divers seigneurs du crime pour protéger ses cargaisons. Sous l'Empire, il collabore parfois avec les autorités tout en continuant ses trafics, notamment sur Kessel et dans les territoires frontaliers. Après la chute de l'Empire, les Pykes cherchent à étendre leur emprise sur Tatooine et ses routes, affrontant Boba Fett, Fennec Shand et les défenseurs de Mos Espa lors d'une guerre ouverte pour le contrôle du désert. Leur force vient de cette patience commerciale, capable d'attendre le bon moment pour frapper ou négocier.",
    "organisation": "Le Syndicat est dirigé par des chefs pykes qui supervisent familles, territoires et réseaux de distribution. Des lieutenants gèrent mines, raffineries, entrepôts et paiements, tandis que des gangs affiliés assurent la vente locale et la protection des convois. La discipline est stricte : les pertes, vols ou retards sont punis. Les Pykes préfèrent acheter la neutralité des puissants plutôt que livrer des guerres inutiles, mais ils savent mobiliser de nombreux soldats lorsque leurs profits sont menacés.",
    "soldats": [
      {
        "nom": "Soldat pyke",
        "description": "Reconnaissable à son masque et à son uniforme sombre, le soldat pyke protège mines, entrepôts et convois d'épice. Il combat en groupe, avec blasters et véhicules légers, et obéit à une chaîne de commandement stricte. Son rôle n'est pas de briller individuellement, mais de tenir un territoire et d'empêcher tout vol de cargaison."
      },
      {
        "nom": "Trafiquant d'épice",
        "description": "Intermédiaire entre les mines de Kessel et les acheteurs galactiques, le trafiquant organise transport, raffinage et revente de l'épice. Il négocie avec contrebandiers, gangs et fonctionnaires corrompus, tout en surveillant les prix et les risques. Une cargaison saisie peut ruiner sa réputation et provoquer une punition exemplaire du Syndicat."
      },
      {
        "nom": "Garde de convoi",
        "description": "Chargé d'escorter les transports d'épice, ce garde surveille routes, spatioports et points de transfert vulnérables. Il voyage avec des droïdes, des éclaireurs et parfois des véhicules blindés. En cas d'embuscade, sa priorité est de sauver la cargaison ou de la détruire plutôt que de la laisser aux rivaux du Syndicat."
      },
      {
        "nom": "Capo pyke",
        "description": "Chef local d'un territoire ou d'une route commerciale, le capo répartit les profits, recrute les gangs affiliés et rend des comptes aux dirigeants pykes. Il négocie avec maires, shérifs et autres syndicats, en alternant pots-de-vin et menaces. Sa réussite se mesure à la régularité des livraisons et à l'absence de scandale."
      }
    ]
  },
  {
    "nom": "Crimson Dawn (Aube écarlate)",
    "cote": "Crime",
    "presentation": "Crimson Dawn, ou Aube écarlate, est un syndicat criminel redouté, né dans l'ombre de la Guerre des Clones et devenu l'une des grandes puissances du crime sous l'Empire. Officiellement dirigé par Dryden Vos, il est en réalité contrôlé par Maul, ancien Seigneur Sith qui utilise l'organisation pour reconstruire son influence. Racket, trafic, assassinats, chantage et contrebande financent ses ambitions. Son emblème écarlate, ses agents infiltrés et sa brutalité calculée en font un ennemi difficile à localiser, car ses chefs changent souvent de visage public. Beaucoup de victimes découvrent trop tard que leurs partenaires travaillaient déjà pour l'Aube écarlate.",
    "histoire": "Crimson Dawn émerge parmi les syndicats qui profitent du chaos de la Guerre des Clones, aux côtés des Hutts, des Pykes et du Soleil Noir. Maul, après sa chute sur Mandalore, prend le contrôle de l'organisation et place Dryden Vos comme figure visible. Sous l'Empire, le syndicat exploite des mines, vole des cargaisons de coaxium et manipule contrebandiers comme Han Solo, Tobias Beckett et Qi'ra. Après la mort de Dryden Vos, Qi'ra prend la tête de Crimson Dawn et poursuit les plans de Maul, tout en préparant sa propre stratégie contre les Sith et l'Empire. Cette double direction explique sa survie : les chefs visibles tombent, mais le réseau profond demeure actif.",
    "organisation": "L'organisation fonctionne en cellules compartimentées, afin qu'un agent capturé ne puisse pas révéler l'ensemble du réseau. Dryden Vos, puis Qi'ra, supervisent lieutenants, assassins, pilotes et informateurs depuis des yachts ou des bases mobiles. Les membres portent parfois des marques ou des uniformes discrets, mais l'infiltration reste essentielle. Crimson Dawn achète des fonctionnaires, corrompt des officiers et utilise des sociétés écrans pour déplacer argent, armes et cargaisons sans attirer l'attention impériale.",
    "soldats": [
      {
        "nom": "Soldat de Crimson Dawn",
        "description": "Combattant masqué et discipliné, le soldat de Crimson Dawn protège dirigeants, entrepôts et cargaisons précieuses comme le coaxium. Il utilise blasters, vibrolames et tactiques d'embuscade, souvent en petits groupes coordonnés. Sa loyauté va au syndicat et à la peur qu'inspire Maul, dont beaucoup ignorent pourtant l'existence réelle derrière Dryden Vos."
      },
      {
        "nom": "Lieutenant de Crimson Dawn",
        "description": "Bras droit d'un chef régional, le lieutenant supervise opérations, paiements et punitions au sein d'une cellule. Il recrute contrebandiers et assassins, choisit les cibles et transmet les ordres sans révéler leur origine. Ambitieux mais prudent, il sait qu'un échec peut attirer l'attention de Qi'ra ou, pire, de Maul lui-même."
      },
      {
        "nom": "Agent infiltré",
        "description": "Placé dans une administration, une compagnie de transport ou une cour criminelle rivale, l'agent infiltré transmet informations, itinéraires et secrets compromettants. Il peut aussi saboter une cargaison ou orienter une enquête loin de Crimson Dawn. Sa couverture exige patience et double vie, car une seule erreur suffit à le faire exécuter."
      },
      {
        "nom": "Pilote contrebandier",
        "description": "Aux commandes de cargos rapides ou de vaisseaux volés, ce pilote déplace coaxium, armes et passagers recherchés entre les mondes contrôlés par le syndicat. Il connaît les routes dangereuses, comme le Corridor de Kessel, et les ports où poser sans questions. Sa valeur tient à sa discrétion autant qu'à son talent de vol."
      }
    ]
  },
  {
    "nom": "Soleil Noir",
    "cote": "Crime",
    "presentation": "Le Soleil Noir est un syndicat criminel ancien et influent, reconnaissable à son emblème sombre et à sa réputation d'organisation presque aristocratique du crime. Dans le canon actuel, il apparaît parmi les grandes puissances criminelles de la Guerre des Clones, aux côtés des Hutts, des Pykes et de Crimson Dawn. Dans Legends, son histoire est beaucoup plus développée : dirigé par le prince falleen Xizor sous l'Empire, il rivalise avec Jabba, manipule la cour impériale et cherche à détruire Luke Skywalker pour affaiblir Dark Vador. Cette aura de mystère nourrit sa légende dans les cours criminelles comme dans les services de sécurité.",
    "histoire": "Les origines du Soleil Noir remontent à plusieurs siècles avant la bataille de Yavin, avec des chefs successifs et une influence fluctuante selon les époques. Pendant la Guerre des Clones, le syndicat participe aux alliances criminelles manipulées par Maul et défend ses intérêts face aux autres cartels. Dans Legends, le prince Xizor transforme le Soleil Noir en empire quasi officiel, infiltré dans le commerce, la politique et les services impériaux. Sa rivalité avec Dark Vador culmine pendant la traque de Luke, avant sa mort et le déclin relatif de l'organisation. Le canon conserve surtout l'image d'un syndicat durable, discret et dangereux. Cette longévité explique pourquoi son nom reste prononcé avec prudence, même lorsque son pouvoir réel semble diminuer.",
    "organisation": "Le Soleil Noir est dirigé par un chef suprême, parfois appelé prince ou princesse, entouré de vigos qui contrôlent chacun un secteur, une activité ou un réseau de clients. Cette structure ressemble à une cour criminelle : loyautés personnelles, faveurs, assassinats et promotions calculées y comptent autant que les profits. Les vigos disposent de gardes, d'assassins et d'informateurs, mais doivent reverser une part de leurs gains et obéir aux décisions du sommet, sous peine d'élimination.",
    "soldats": [
      {
        "nom": "Vigo",
        "description": "Lieutenant majeur du Soleil Noir, le vigo contrôle un territoire, une route commerciale ou une activité illégale précise. Il négocie avec gouverneurs, Hutts et autres syndicats, tout en surveillant ses subordonnés. Dans Legends, les vigos forment le conseil rapproché de Xizor et se disputent son influence, parfois jusqu'à l'assassinat politique."
      },
      {
        "nom": "Assassin du Soleil Noir",
        "description": "Tueur discret employé pour éliminer témoins, rivaux ou fonctionnaires devenus gênants, l'assassin privilégie poison, pièges et attaques rapides. Il peut aussi servir de garde du corps pour un vigo menacé. Sa valeur réside dans l'absence de traces : le Soleil Noir préfère que ses meurtres ressemblent à des accidents ou à des règlements de comptes."
      },
      {
        "nom": "Garde falleen",
        "description": "Dans Legends, les gardes falleens entourent le prince Xizor et protègent ses résidences, yachts et entrepôts. Élégants, disciplinés et parfois dotés de phéromones influençant les émotions, ils incarnent le raffinement inquiétant du Soleil Noir. Leur loyauté va au prince avant l'organisation, ce qui peut créer des tensions avec les vigos ambitieux."
      },
      {
        "nom": "Exécuteur de syndicat",
        "description": "Chargé des punitions internes et des démonstrations de force, l'exécuteur rappelle aux membres que la trahison coûte plus cher que l'obéissance. Il escorte les collecteurs de dettes, détruit les biens des récalcitrants et élimine les informateurs. Sa présence suffit souvent à faire payer un client, car chacun connaît les méthodes du Soleil Noir."
      }
    ]
  },
  {
    "nom": "Guilde des chasseurs de primes",
    "cote": "Neutre",
    "presentation": "La Guilde des chasseurs de primes regroupe des traqueurs professionnels qui capturent ou éliminent des cibles contre paiement, dans un cadre plus ou moins réglementé selon les époques. Elle fournit contrats, informations, codes d'identification et parfois protection contre les clients malhonnêtes. Ses membres vont du Mandalorien honorable au tueur sans scrupules, unis surtout par la prime et par quelques règles communes. Sous l'Empire puis la Nouvelle République, la Guilde reste indispensable aux autorités comme aux criminels qui préfèrent déléguer les poursuites dangereuses. Pour une cible, voir un membre de la Guilde signifie souvent que la fuite vient de prendre fin.",
    "histoire": "Les chasseurs de primes existent depuis des siècles, mais leur organisation se structure autour de guildes locales, de maîtres de contrats et de réseaux d'informateurs. Pendant la Guerre des Clones, des figures comme Cad Bane, Aurra Sing ou Embo travaillent pour séparatistes, Hutts et particuliers fortunés. Sous l'Empire, Dark Vador emploie notamment Boba Fett, Bossk et IG-88 pour retrouver le Faucon Millenium. Après la chute impériale, Greef Karga dirige une antenne de la Guilde sur Nevarro et confie à Din Djarin la mission de récupérer l'Enfant, déclenchant une crise qui oppose chasseurs, impériaux rescapés et Mandaloriens. Cette continuité fait de la Guilde un acteur durable, capable de survivre aux régimes comme aux guerres civiles.",
    "organisation": "La Guilde fonctionne par antennes régionales dirigées par un maître ou un agent qui distribue les contrats selon la réputation des chasseurs. Les primes sont enregistrées, les cibles identifiées par des codes et les paiements garantis lorsque le travail est accompli selon les termes prévus. Des règles internes interdisent certaines trahisons entre membres, mais leur application varie selon les mondes. Les meilleurs chasseurs entretiennent leurs propres réseaux d'informateurs, de mécaniciens et de receleurs.",
    "soldats": [
      {
        "nom": "Chasseur de primes",
        "description": "Professionnel de la traque, il étudie sa cible, prépare pièges et itinéraires, puis choisit capture ou élimination selon le contrat. Blasters, lance-flammes, droïdes sondes, filets et vaisseaux modifiés font partie de son arsenal. Sa réputation détermine les missions proposées : les clients paient cher ceux qui reviennent toujours avec la prime demandée."
      },
      {
        "nom": "Traqueur",
        "description": "Spécialiste des pistes, le traqueur lit empreintes, images de surveillance, registres de spatioports et rumeurs de cantina pour retrouver un fugitif. Il peut travailler seul ou guider une équipe de chasseurs vers la cachette. Patient et observateur, il sait attendre des jours, puis frapper au moment où la cible se croit enfin en sécurité."
      },
      {
        "nom": "Agent de guilde",
        "description": "Intermédiaire entre clients et chasseurs, l'agent attribue les contrats, vérifie les identités et conserve les fonds jusqu'à l'accomplissement de la mission. Il connaît les réputations, les dettes et les rivalités de chaque membre. Un agent corrompu peut vendre une cible deux fois, mais il risque alors la colère de toute la Guilde."
      },
      {
        "nom": "Chasseur en armure lourde",
        "description": "Équipé pour affronter gardes, droïdes de combat ou créatures dangereuses, ce chasseur privilégie puissance de feu et protection. Il sert souvent lors d'assauts contre des repaires fortifiés ou pour escorter un prisonnier valuable. Moins discret qu'un traqueur, il compense par sa capacité à survivre aux embuscades et à terminer un contrat devenu violent."
      }
    ]
  }
];
