/*
   ============================================================
   ESPECES-DATA.JS — les données de la page Espèces et créatures
   ============================================================

   À quoi sert ce fichier ?
   C'est le « classeur » des espèces et créatures du site : il
   contient les 240 fiches (Humains, Wookiees, rancors...). Il
   n'affiche rien tout seul. C'est le fichier especes.js qui le
   lit pour fabriquer la grille de cartes, les boutons de filtre
   par catégorie, la recherche, et la fiche complète quand on
   clique sur une carte. Pour corriger un texte ou ajouter une
   espèce, c'est ici qu'on modifie ; pour changer l'affichage,
   c'est especes.js.

   Le vocabulaire de base, valable pour tout le fichier :
   - const : crée une « boîte » avec un nom (ici especesGalaxie) et y range
     une valeur. « const » veut dire que la boîte elle-même ne sera
     jamais remplacée par une autre : le programme lit son contenu,
     il ne le remplace pas.
   - [ ] (crochets) : un tableau, c'est-à-dire une liste. Ici, la
     liste contient une fiche par espèce ou créature.
   - { } (accolades) : un objet, c'est-à-dire une fiche. Une fiche
     contient des informations rangées sous des étiquettes, par
     exemple "nom" : "Luke Skywalker". À gauche des deux-points,
     l'étiquette ; à droite, la valeur rangée sous cette étiquette.
   - "texte entre guillemets" : une chaîne de texte. Tout ce qui est
     entre guillemets est du texte à afficher, pas des ordres pour
     l'ordinateur. Les virgules séparent les éléments de la liste
     et les étiquettes d'une fiche.

   Comment une fiche est structurée ?
   Chaque espèce ou créature est une fiche { } avec toujours les
   7 mêmes étiquettes. Leur ordre dans le fichier (par ordre
   alphabétique) n'a aucune importance pour le programme : il
   retrouve chaque information grâce à son étiquette, comme dans
   un classeur.

   Rôle de chaque étiquette (chaque valeur est du texte) :
   - "nom" : le nom de l'espèce ou de la créature, affiché en gros
     titre de la fiche et sur sa carte. Il sert aussi
     d'identifiant : quand on clique une carte, le programme
     cherche la fiche qui porte exactement ce nom. Deux fiches ne
     doivent donc pas avoir le même nom.
   - "categorie" : "Espèce" pour un peuple (Wookiees, Twi'leks...)
     ou "Créature" pour un animal (rancor, tauntaun...). Elle sert
     aux boutons de filtre de la page et décide de la couleur de
     la carte.
   - "affiliation" : le camp auquel l'espèce est le plus liée
     (Rébellion, Empire, Indépendants...). Affichée à côté de la
     catégorie, sur la carte et en haut de la fiche ; la recherche
     la lit aussi.
   - "citation" : une phrase ou un cri emblématique, affichée en
     citation en haut de la fiche. Si la valeur est "" (des
     guillemets vides), il n'y a pas de citation et rien ne
     s'affiche à cet endroit.
   - "presentation" : le paragraphe « Présentation » de la fiche :
     planète d'origine, apparence, taille, culture.
   - "histoire" : le paragraphe « Histoire » : le passé de
     l'espèce et son rôle dans les événements de la saga.
   - "arme" : attention, malgré son nom, ce n'est pas une arme
     ici. C'est le paragraphe « Planète, traits et capacités » :
     d'où vient l'espèce et ce qui la rend spéciale (force,
     longévité, sensibilité à la Force...). Ce résumé est aussi
     affiché en petit sur la carte, sous le nom.
   Précisions pour bien relire le fichier :
   - Page qui l'utilise : html/especes.html charge ce fichier,
     puis js/especes.js lit especesGalaxie.
   - Séparateurs de catégories : il n'y en a aucun dans le fichier.
     Les fiches ne sont pas rangées en sections Espèce / Créature :
     c'est le champ "categorie" de chaque fiche qui permet au
     programme de filtrer. Le seul commentaire après cet en-tête
     est la ligne juste avant le const.
   - Ordre : les fiches ne sont pas triées par ordre alphabétique
     (Humains est la première) et l'ordre des 7 étiquettes peut
     varier d'une fiche à l'autre. Ça ne change rien : le programme
     retrouve chaque information par son étiquette.
   - Valeurs vides : "citation" vaut "" (texte vide) sur 152 fiches ;
     dans ce cas, aucune citation ne s'affiche. Les 6 autres
     étiquettes sont toujours remplies, sur les 240 fiches.
   - Petit piège de lecture : dans l'exemple du vocabulaire plus
     haut, "nom" : "Luke Skywalker" illustre seulement la forme
     étiquette : valeur ; ici, "nom" contient un nom d'espèce ou
     de créature.
*/

// Les espèces et créatures de la galaxie.
const especesGalaxie = [
  {
    "affiliation": "Indépendants",
    "arme": "Origine : Coruscant et tout le Noyau ; très adaptables, sensibles à la Force pour certains, excellents pilotes, soldats et politiciens.",
    "categorie": "Espèce",
    "citation": "Que la Force soit avec toi.",
    "histoire": "Les Humains ont essaimé très tôt depuis le Noyau, fondant colonies, royaumes et républiques sur des milliers de mondes. Ils sont au cœur de la République galactique, de l'Ordre Jedi comme des Sith, puis de l'Empire de Palpatine et de la Rébellion qui le renverse. Luke, Leia, Han, Anakin, Padmé, Rey : presque tous les héros et tyrans majeurs de la saga sont humains. Leur nombre et leur adaptabilité en font l'espèce la plus influente, mais aussi la plus divisée, capable du meilleur comme des pires guerres civiles. Leur histoire est celle de la galaxie elle-même : explorations, empires, rébellions, chutes et renaissances, toujours portées par des individus ordinaires devenus légendes malgré eux, de Tatooine à Coruscant.",
    "nom": "Humains",
    "presentation": "Planète d'origine : Coruscant est souvent citée comme berceau, mais on trouve les Humains partout dans la galaxie, des mondes du Noyau aux bordures lointaines. Bipèdes sans fourrure, peau de teintes variées, cheveux de toutes couleurs, ils mesurent en moyenne 1,70 mètre. Leur apparence très diverse reflète des milliers de cultures : uniformes impériaux gris, bure Jedi brune, combinaisons de pilotes orange ou tenues de contrebandiers usées. Adaptables, curieux et ambitieux, ils dominent la politique, l'armée et le commerce galactiques depuis des millénaires. On les retrouve donc sur presque chaque planète habitée, du centre galactique aux confins sauvages."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Origine : Kashyyyk ; force immense, griffes, arbalète laser, longévité de plusieurs siècles et loyauté absolue.",
    "categorie": "Espèce",
    "citation": "Rrrgh ! (Chewbacca approuve.)",
    "histoire": "Peuple ancien et honorable, les Wookiees défendent Kashyyyk pendant la Guerre des Clones aux côtés de Yoda, avant que l'Empire n'occupe leur planète et ne réduise beaucoup d'entre eux en esclavage. Chewbacca, copilote du Faucon Millenium et ami de Han Solo, devient un héros de la Rébellion. Leur culture valorise la dette de vie, la famille et l'honneur : un Wookiee sauvé reste lié à son sauveur. Après la chute de l'Empire, Kashyyyk se libère et rejoint la Nouvelle République. Leur fidélité légendaire fait d'eux des alliés précieux : qui gagne l'amitié d'un Wookiee gagne un protecteur pour la vie, prêt à traverser la galaxie et à affronter l'Empire sans jamais reculer.",
    "nom": "Wookiees",
    "presentation": "Planète d'origine : Kashyyyk, monde forestier aux arbres wroshyr géants, où ils vivent dans des cités suspendues au-dessus des ombres dangereuses du sol. Grands de plus de deux mètres, couverts d'une épaisse fourrure brune, noire ou grise, les Wookiees ont de longs bras musclés, des griffes rétractiles et un museau de chien. Ils parlent le shyriiwook, fait de grognements et de rugissements, et portent souvent une bandoulière et une arbalète laser. Loyaux et forts, ils vivent plusieurs siècles. Leur planète Kashyyyk reste leur foyer sacré, protégé par leurs clans et leurs traditions anciennes."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Origine : Ryloth ; lekku expressifs, agilité, charme, excellents pilotes et négociateurs.",
    "categorie": "Espèce",
    "citation": "Ryloth ne se rendra jamais.",
    "histoire": "Ryloth, riche en épice ryll, attire depuis toujours esclavagistes, Hutts et syndicats du crime, qui capturent des Twi'leks pour les vendre dans toute la galaxie. Malgré cela, leur culture clanique résiste, menée par des chefs comme Cham Syndulla pendant l'occupation séparatiste puis impériale. Sa fille Hera devient pilote de la Rébellion et générale de la Nouvelle République. Entre esclavage, résistance et diaspora, les Twi'leks incarnent un peuple fier qui refuse de disparaître malgré les convoitises des puissants. Des danseuses de cantina aux sénateurs et aux pilotes rebelles, leur diaspora a porté leur culture partout, sans jamais effacer le souvenir de Ryloth, de ses tempêtes et de ses clans résistants.",
    "nom": "Twi'leks",
    "presentation": "Planète d'origine : Ryloth, monde aride aux tempêtes violentes, où ils vivent dans des cités souterraines et des villages accrochés aux falaises. Humanoïdes élancés à la peau bleue, verte, rouge, orange ou violette, les Twi'leks portent deux longs appendices crâniens appelés lekku, qui servent à communiquer et stocker de la graisse. Leurs grands yeux et leurs traits fins les rendent très reconnaissables. On les croise partout : danseuses, pilotes, sénateurs, contrebandiers ou Jedi comme Aayla Secura et Hera Syndulla. Malgré la diaspora, Ryloth demeure le cœur culturel et familial de tout leur peuple dispersé."
  },
  {
    "affiliation": "Jedi",
    "arme": "Origine : Shili ; montrals percevant les ultrasons, sens collectif, agilité et forte affinité avec la Force.",
    "categorie": "Espèce",
    "citation": "Je ne suis pas un Jedi. (Ahsoka Tano)",
    "histoire": "Les Togrutas vivent en groupes où l'individu compte moins que la communauté, héritage de leurs ancêtres chasseurs face aux prédateurs de Shili. Beaucoup rejoignent l'Ordre Jedi, car leur sens collectif et leur perception aiguë les rendent sensibles à la Force. Shaak Ti siège au Conseil Jedi, tandis qu'Ahsoka Tano quitte l'Ordre, survit à l'Ordre 66 et devient un symbole de résistance contre l'Empire. Leur diaspora reste discrète, mais leur présence marque durablement l'histoire des Jedi. Leur histoire reste liée aux Jedi et à la survie : après la purge, Ahsoka devient une légende vivante, prouvant qu'on peut quitter l'Ordre sans abandonner la lumière ni ses convictions.",
    "nom": "Togrutas",
    "presentation": "Planète d'origine : Shili, monde de prairies rouges et de forêts, où ils vivent en communautés soudées de chasseurs. Humanoïdes à la peau orange, rouge ou brune marquée de motifs blancs, les Togrutas portent de grandes cornes creuses, les montrals, et trois appendices rayés bleu et blanc, les lekku. Leurs montrals perçoivent les ultrasons et les mouvements autour d'eux. On les reconnaît à leurs marques faciales uniques, comme Ahsoka Tano, padawan d'Anakin Skywalker, ou la maître Jedi Shaak Ti. Shili, leur planète d'origine, reste le lieu de leurs rites, de leurs chasses et de leurs familles."
  },
  {
    "affiliation": "Sith",
    "arme": "Origine : Iridonia et Dathomir ; deux cœurs, endurance extrême, cornes, tatouages rituels et talent au combat.",
    "categorie": "Espèce",
    "citation": "Enfin, nous nous dévoilerons aux Jedi.",
    "histoire": "Les Zabrak d'Iridonia sont réputés indépendants, fiers et endurants, colonisant des mondes difficiles sans jamais demander d'aide. Sur Dathomir, les mâles Zabrak, les Frères de la Nuit, servent les sorcières Sœurs de la Nuit, qui livrent Maul puis Savage Opress aux Sith. D'autres Zabrak deviennent Jedi, comme Eeth Koth et Agen Kolar, membres du Conseil. Entre Jedi respectés et assassins Sith, cette espèce illustre la dualité de la Force et la dureté de ses mondes d'origine. Leur endurance légendaire explique pourquoi Sith et Jedi les recherchent : un Zabrak blessé continue de se battre, porté par sa fierté, ses deux cœurs et une volonté presque impossible à briser.",
    "nom": "Zabrak",
    "presentation": "Planète d'origine : Iridonia, monde dur de la Bordure Médiane, et ses colonies comme Dathomir où vivent les Zabrak à peau rouge. Humanoïdes musclés à la peau beige, brune ou rouge, ils portent une couronne de petites cornes sur le crâne et des tatouages rituels noirs sur le visage et le corps. Leurs deux cœurs et leur endurance exceptionnelle en font des combattants redoutables. Dark Maul, assassin Sith au visage tatoué de rouge et noir, est le plus célèbre d'entre eux. Iridonia et Dathomir, leurs mondes d'origine, ont forgé leur réputation de combattants infatigables et fiers."
  },
  {
    "affiliation": "Mandaloriens",
    "arme": "Origine : Mandalore et Concordia ; armure en beskar, jetpack, armes intégrées et code d'honneur guerrier.",
    "categorie": "Espèce",
    "citation": "Telle est la Voie.",
    "histoire": "Descendants des Taung puis des croisés mandaloriens, ils ont failli conquérir la galaxie avant d'être brisés par les Jedi et la République. Leur planète Mandalore, ravagée par les guerres, devient un désert vitrifié, puis l'Empire la purge pendant la Nuit des Mille Larmes. Les clans survivants se dispersent, chasseurs de primes et mercenaires, jusqu'à ce que Bo-Katan et Din Djarin tentent de réunifier leur peuple autour du sabre noir et des eaux vivantes de Mandalore. Leur histoire est un cycle de gloire, de chute et de retour : chaque génération croit les Mandaloriens éteints, et chaque génération voit leurs armures réapparaître, plus déterminées que jamais.",
    "nom": "Mandaloriens (peuple)",
    "presentation": "Planète d'origine : Mandalore, monde désertique aux cités sous dômes comme Sundari, et ses lunes Concordia et Kalevala où vivent les clans. Ce n'est pas une espèce mais un peuple de guerriers de toutes origines, unis par une culture et une armure en beskar au casque en T. Leur armure peinte aux couleurs du clan, leur jetpack et leurs armes intégrées les rendent reconnaissables partout. Din Djarin, Bo-Katan Kryze et Boba Fett portent cet héritage de chasseurs et de soldats. Mandalore, leur planète d'origine dévastée, reste le symbole qu'ils rêvent de reconquérir et de reconstruire."
  },
  {
    "affiliation": "Empire",
    "arme": "Origine : Csilla, Régions Inconnues ; intelligence stratégique, vision infrarouge, discipline et technologie avancée.",
    "categorie": "Espèce",
    "citation": "Pour vaincre un ennemi, il faut le connaître.",
    "histoire": "Isolés dans les Régions Inconnues, les Chiss ont bâti l'Ascendance, une civilisation militaire et scientifique qui observe la galaxie sans s'y mêler, sauf pour prévenir les menaces. Thrawn, exilé, rejoint l'Empire et devient son plus brillant amiral, étudiant l'art des peuples pour deviner leurs faiblesses. Après sa disparition avec Ezra Bridger, puis son retour, les Chiss restent un mystère pour la République. Leur culture valorise la logique, la patience et la défense de leur peuple avant tout. Leur histoire secrète intrigue la galaxie entière : personne ne sait vraiment ce que l'Ascendance prépare dans les Régions Inconnues, ni quelles menaces anciennes Thrawn cherchait à prévenir en servant l'Empire.",
    "nom": "Chiss",
    "presentation": "Planète d'origine : Csilla, monde glacé des Régions Inconnues, au cœur de l'Ascendance Chiss, empire discret et très organisé. Humanoïdes à la peau bleue, aux cheveux noirs et aux yeux rouges luminescents sans pupille visible, les Chiss sont grands, minces et d'une élégance froide. Leur uniforme blanc ou noir impeccable reflète leur discipline. Le Grand Amiral Thrawn, stratège génial de l'Empire, est le Chiss le plus connu, reconnaissable à sa peau bleue et son regard rouge. Csilla, leur planète glacée d'origine, demeure interdite et mystérieuse pour presque tous les étrangers."
  },
  {
    "affiliation": "Chasseurs de primes",
    "arme": "Origine : Rodia ; yeux à facettes, odorat fin, doigts ventousés et instinct de chasseur-né.",
    "categorie": "Espèce",
    "citation": "Oonta goota, Solo ?",
    "histoire": "La culture rodienne tourne autour de la chasse : sur Rodia, les clans se livrent des guerres rituelles et les jeunes prouvent leur valeur en traquant des proies dangereuses. Beaucoup quittent leur planète pour devenir chasseurs de primes, gardes du corps ou mercenaires, au service des Hutts et des syndicats. Leur réputation de traqueurs patients et d'excellents tireurs les rend recherchés, mais aussi méprisés. Rodia reste un monde violent, où l'honneur se gagne par la chasse et se perd par la fuite. Leur histoire de chasseurs les a dispersés dans les bas-fonds galactiques, où leur patience et leur précision font d'eux des traqueurs que même les Hutts respectent et paient très cher.",
    "nom": "Rodiens",
    "presentation": "Planète d'origine : Rodia, monde de jungles et de marécages de la Bordure Extérieure, où leurs cités s'élèvent au-dessus des eaux. Humanoïdes à la peau verte, bleue ou turquoise, les Rodiens ont de grands yeux noirs à facettes, un museau allongé, des oreilles pointues et des antennes sur le crâne. Leurs doigts longs et ventousés leur donnent une prise précise. Greedo, chasseur de primes tué par Han Solo à Mos Eisley, est le Rodien le plus célèbre de la saga. Rodia, leur planète marécageuse d'origine, reste dominée par les clans et les rites de chasse."
  },
  {
    "affiliation": "Cartels",
    "arme": "Origine : Nal Hutta ; longévité de siècles, peau résistante aux blasters, mémoire des dettes et empire criminel.",
    "categorie": "Espèce",
    "citation": "Ho ho ho... (rire de Jabba)",
    "histoire": "Les Hutts dominent depuis des millénaires un empire criminel fondé sur l'esclavage, l'épice, les paris et la contrebande, gouverné par les grandes familles du Cartel des Hutts. Ni la République ni l'Empire n'ont osé les affronter directement, préférant traiter avec eux. Jabba contrôle Tatooine jusqu'à sa mort aux mains de Leia, mais le Cartel survit, reprenant ses territoires. Leur philosophie est simple : tout s'achète, tout se négocie, et celui qui doit de l'argent à un Hutt lui appartient. Leur histoire est celle du crime organisé galactique : avant les syndicats modernes, les Hutts régnaient déjà sur les routes de l'épice, et ils comptent bien régner encore des siècles.",
    "nom": "Hutts",
    "presentation": "Planète d'origine : Nal Hutta, monde marécageux de l'Espace Hutt, et sa lune Nar Shaddaa, capitale du crime galactique. Énormes limaces de trois à quatre mètres, peau épaisse verte, brune ou grise, les Hutts se déplacent lentement en rampant, avec de petits bras et une immense bouche. Leur longévité de plusieurs siècles et leur mémoire des dettes en font des seigneurs du crime redoutés. Jabba le Hutt, allongé sur son estrade à Tatooine, incarne leur puissance et leur décadence. Nal Hutta, leur planète d'origine, reste la capitale respectée de leurs familles et de leurs affaires."
  },
  {
    "affiliation": "République",
    "arme": "Origine : Naboo, cités sous-marines ; nageurs excellents, boucliers d'énergie, boomas plasma et grande armée.",
    "categorie": "Espèce",
    "citation": "Missa Jar Jar Binks !",
    "histoire": "Longtemps méprisés par les Humains de Naboo, les Gungans vivent à l'écart sous l'eau, gouvernés par des chefs comme Boss Nass. Lors de l'invasion de la Fédération du Commerce, leur grande armée affronte les droïdes séparatistes sur les plaines et sauve la planète aux côtés de la reine Amidala. Cette alliance scelle la paix entre les deux peuples de Naboo. Jar Jar devient sénateur, avec des conséquences tragiques pour la République, mais les Gungans restent un peuple fier et courageux. Leur histoire prouve qu'un peuple sous-estimé peut sauver sa planète : sans l'armée gungan, Naboo tombait, et sans leur alliance, la République perdait bien plus qu'une bataille lointaine.",
    "nom": "Gungans",
    "presentation": "Planète d'origine : Naboo, où ils vivent dans des cités sous-marines de bulles d'énergie comme Otoh Gunga, au fond des lacs et des océans. Amphibiens grands et minces, peau orange, brune ou verte, les Gungans ont de longues oreilles tombantes, un museau plat, des yeux sur des pédoncules et de longues pattes palmées. Jar Jar Binks, maladroit et bavard, est le plus connu, mais leurs soldats portent des boucliers d'énergie et des boomas, boules plasma bleues, contre les droïdes. Naboo, leur planète d'origine partagée, abrite leurs cités sous-marines et leurs grandes armées traditionnelles."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Origine : lune d'Endor ; camouflage forestier, pièges de troncs, lances, frondes et connaissance totale de la forêt.",
    "categorie": "Espèce",
    "citation": "Yub nub !",
    "histoire": "Peuple primitif et curieux, les Ewoks vivent en tribus, racontent des histoires autour du feu et vénèrent les esprits de la forêt. Quand l'Empire construit son générateur de bouclier sur Endor, ils d'abord capturent les héros rebelles, prennent C-3PO pour un dieu doré, puis rejoignent la bataille. Leurs pièges de troncs et de pierres détruisent des marcheurs AT-ST impériaux et aident à faire tomber l'Étoile de la Mort. Leur victoire prouve que même les plus petits peuvent renverser un empire. Leur histoire est devenue une légende rebelle : des chasseurs en bois et en pierre ont humilié la machine de guerre impériale, rappelant que la technologie ne remplace ni le courage ni l'ingéniosité.",
    "nom": "Ewoks",
    "presentation": "Planète d'origine : la lune forestière d'Endor, couverte de forêts géantes où ils vivent dans des villages suspendus dans les arbres. Petits ours bipèdes d'environ un mètre, fourrure brune, grise ou rousse, grands yeux noirs et museau court, les Ewoks portent des capuches et des lances en bois. Wicket, le jeune Ewok qui rencontre Leia, est le plus célèbre. Malgré leur air adorable, ce sont des chasseurs organisés qui posent des pièges redoutables dans leur forêt. Endor, leur lune forestière d'origine, reste un monde sauvage qu'ils connaissent arbre par arbre."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Origine : Tatooine ; sandcrawlers géants, talent de ferrailleurs, pistolets ioniques et connaissance du désert.",
    "categorie": "Espèce",
    "citation": "Utinni !",
    "histoire": "Les Jawas parcourent Tatooine depuis des générations, récupérant épaves, droïdes et technologie abandonnée pour les revendre aux fermiers d'humidité comme Owen Lars, qui leur achète R2-D2 et C-3PO. Organisés en clans autour de leur sandcrawler, ils négocient dur et connaissent chaque recoin du désert. L'Empire massacre un clan entier pour retrouver les droïdes rebelles, déguisant le crime en attaque de Tuskens. Malgré leur réputation de voleurs, ils sont essentiels à l'économie des mondes désertiques. Leur histoire se confond avec celle des déserts galactiques : partout où une machine tombe en panne, un Jawa finit par passer, négocier, réparer et repartir avec ce qui l'intéresse.",
    "nom": "Jawas",
    "presentation": "Planète d'origine : Tatooine, désert de sable où leurs immenses sandcrawlers parcourent les dunes à la recherche de ferraille et de droïdes. Petits êtres d'environ un mètre, entièrement cachés sous des robes brunes à capuche, on ne voit d'eux que deux yeux jaunes brillants dans l'ombre. Ils parlent un langage rapide et aigu, le jawaese, et sentent fort selon les fermiers. Ferrailleurs et marchands, ils revendent droïdes réparés et pièces détachées aux colons du désert. Tatooine, leur désert d'origine, reste le territoire de leurs clans et de leurs sandcrawlers géants."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Origine : Tatooine ; banthas, gaderffii, fusils cycler, pistage dans le désert et culture nomade du tabou.",
    "categorie": "Espèce",
    "citation": "Le désert appartient à ceux qui le respectent.",
    "histoire": "Peuple indigène de Tatooine, les Tuskens voient les colons humains comme des envahisseurs qui volent l'eau rare de leur désert. Ils attaquent fermes et convois, enlèvent Shmi Skywalker, mère d'Anakin, qui massacre leur camp en représailles. Plus tard, Boba Fett, recueilli par une tribu, apprend leur culture, leurs rites et leur honneur, et les aide contre les syndicats. Derrière leur réputation de pillards se cache un peuple fier, gardien d'un désert que les étrangers ne comprennent pas. Leur histoire récente change le regard des étrangers : Boba Fett apprend leurs rites, partage leur feu et découvre un peuple d'honneur, loin du simple pillard des récits de colons effrayés.",
    "nom": "Tuskens",
    "presentation": "Planète d'origine : Tatooine, mer de dunes et canyons rocheux où leurs tribus nomades se déplacent à dos de banthas. Entièrement enveloppés de tissus beiges et de bandages, les Tuskens, ou Pillards des sables, ne montrent jamais leur peau, par tabou culturel. Leur masque à tubes respiratoires et lunettes de métal leur donne un air effrayant. Ils portent le gaderffii, bâton à lame, et des fusils cycler à longue portée, et poussent des cris gutturaux en levant leurs armes. Tatooine, leur planète désertique d'origine, est pour eux une terre sacrée à défendre contre les colons."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Origine : Mon Cala ; respiration aquatique, ingénierie navale organique, vision panoramique et grands stratèges.",
    "categorie": "Espèce",
    "citation": "C'est un piège !",
    "histoire": "Artistes et ingénieurs, les Mon Calamari partagent Mon Cala avec les Quarren, avec qui les tensions sont anciennes. Pendant la Guerre des Clones, leur planète est envahie par les Séparatistes, puis réduite en esclavage par l'Empire, qui exploite leurs chantiers navals. En secret, ils transforment leurs croiseurs civils en vaisseaux de guerre pour la Rébellion, devenant l'épine dorsale de sa flotte. Ackbar mène la bataille d'Endor, et leur monde rejoint la Nouvelle République comme symbole de résistance. Leur histoire est celle d'un peuple pacifique forcé de devenir guerrier : leurs croiseurs, pensés comme des œuvres d'art, ont porté l'espoir de la Rébellion jusqu'à la victoire finale.",
    "nom": "Mon Calamari",
    "presentation": "Planète d'origine : Mon Cala, monde océanique couvert de mers profondes, où leurs cités flottent et plongent sous les vagues. Amphibiens à la peau saumon, rouge ou brune, tête de poisson aux grands yeux globuleux sur les côtés, bouche large et mains palmées, les Mon Calamari respirent sous l'eau comme à l'air libre. L'amiral Ackbar, commandant de la flotte rebelle, est le plus célèbre. Leurs vaisseaux organiques aux coques courbes sont parmi les plus beaux de la galaxie. Mon Cala, leur planète océanique d'origine, reste le cœur de leur culture, de leur art et de leurs chantiers."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Origine : Mon Cala, grandes profondeurs ; tentacules faciaux, griffes, résistance à la pression et mineurs des abysses.",
    "categorie": "Espèce",
    "citation": "Les profondeurs nous appartiennent.",
    "histoire": "Les Quarren estiment que les Mon Calamari, favorisés par la République, les ont relégués aux profondeurs et aux travaux pénibles de Mon Cala. Pendant la Guerre des Clones, leur chef Nossor Ri s'allie aux Séparatistes et tente de prendre la planète, avant d'être repoussé par les Jedi et le prince Lee-Char. Sous l'Empire, ils souffrent aussi de l'occupation. Leur rancœur ancienne illustre les divisions d'un même monde océanique, où deux peuples partagent la mer sans partager le pouvoir. Leur histoire rappelle que les guerres galactiques naissent aussi de vieilles injustices locales : sur Mon Cala, chaque camp croit défendre son monde contre l'autre, sous le regard des puissants.",
    "nom": "Quarren",
    "presentation": "Planète d'origine : Mon Cala, les profondeurs océaniques sombres où ils vivent loin de la lumière, sous les cités mon calamari. Amphibiens à la peau rugueuse orange, brune ou grise, tête allongée avec des tentacules pendant de la mâchoire, yeux bleus perçants et mains griffues, les Quarren ont un air sévère et méfiant. Ils respirent sous l'eau et supportent les grandes pressions des abysses. On les croise comme mineurs, soldats ou politiciens, souvent en conflit avec les Mon Calamari. Mon Cala, leur planète océanique d'origine, reste partagée malgré les rancœurs anciennes entre les deux peuples."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Origine : Bothawui ; réseau d'espionnage galactique, fourrure expressive, diplomatie et manipulation politique.",
    "categorie": "Espèce",
    "citation": "Beaucoup de Bothans sont morts pour nous apporter cette information.",
    "histoire": "Les Bothans ont bâti leur puissance non par les armes mais par l'information : le Réseau d'espionnage bothan vend ses secrets à la République, à l'Empire puis à la Rébellion. Beaucoup d'entre eux meurent pour transmettre les plans de la seconde Étoile de la Mort, sacrifice salué par Mon Mothma avant la bataille d'Endor. Leur culture clanique valorise la ruse, le statut et la survie politique. Dans une galaxie de guerres, les Bothans prouvent que savoir est parfois plus fort que tirer. Leur histoire est écrite à l'encre invisible : agents, informateurs et politiciens bothans ont influencé des batailles entières sans tirer un coup de feu, au prix de vies que personne ne connaîtra.",
    "nom": "Bothans",
    "presentation": "Planète d'origine : Bothawui, monde tempéré de la Bordure Médiane, centre d'un réseau d'espionnage redouté dans toute la galaxie. Humanoïdes félins d'environ 1,50 mètre, fourrure brune, grise ou crème, museau allongé, oreilles pointues et yeux vifs, les Bothans expriment leurs émotions par les mouvements de leur pelage. Élégants et discrets, ils portent des tenues raffinées et parlent de nombreuses langues. Leur réputation d'espions et de politiciens manipulateurs les précède partout où ils vont. Bothawui, leur planète d'origine, reste le centre discret de leurs clans, de leurs agents et de leurs secrets."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Origine : Duro et ses cités orbitales ; pilotes hors pair, longs doigts précis, vision adaptée à l'espace.",
    "categorie": "Espèce",
    "citation": "Les affaires sont les affaires.",
    "histoire": "Les Duros comptent parmi les premiers peuples à voyager entre les étoiles, aidant à cartographier les routes hyperspatiales du Noyau il y a des millénaires. Leur planète Duro, ravagée par l'industrie, les pousse à vivre dans des stations orbitales et à parcourir la galaxie. Pilotes réputés, ils servent la République, les syndicats ou leurs propres affaires. Cad Bane, tireur d'élite froid et méthodique, affronte Jedi et clones pendant la Guerre des Clones, devenant l'un des chasseurs de primes les plus craints. Leur histoire de voyageurs en fait des témoins de toute la galaxie : des premiers explorateurs aux chasseurs de primes, un Duros a presque toujours vu ce que les autres racontent.",
    "nom": "Duros",
    "presentation": "Planète d'origine : Duro, monde industriel pollué près de Corellia, entouré de cités orbitales où vivent la plupart d'entre eux. Humanoïdes minces à la peau bleue ou verte lisse, sans nez, grands yeux rouges sans pupille et bouche fine, les Duros ont de longs doigts agiles. Cad Bane, chasseur de primes au grand chapeau et au cure-dent, est le plus célèbre. Voyageurs nés, on les trouve comme pilotes, contrebandiers et explorateurs sur toutes les routes hyperspatiales de la galaxie. Duro, leur planète d'origine polluée, reste entourée des cités orbitales où vivent leurs familles."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Origine : Neimoidia et Cato Neimoidia ; commerce, armées droïdes, négociation et instinct de survie financier.",
    "categorie": "Espèce",
    "citation": "Ce n'est pas légal, je vais me plaindre au Sénat !",
    "histoire": "Les Neimoidiens contrôlent la Fédération du Commerce, immense corporation qui bloque Naboo et déclenche la crise menant à la Guerre des Clones. Manipulés par Dark Sidious, ils financent l'armée droïde séparatiste en échange de profits, tout en fuyant chaque bataille. Gunray survit à ses échecs par la lâcheté et les pots-de-vin, jusqu'à être tué par Anakin sur Mustafar avec les autres chefs séparatistes. Leur chute marque la fin de la Fédération et l'avènement de l'Empire qu'ils ont aidé à créer. Leur histoire est un avertissement sur la cupidité : à force de vendre des armées et de fuir les conséquences, les Neimoidiens ont enrichi leurs coffres et perdu leur liberté.",
    "nom": "Neimoidiens",
    "presentation": "Planète d'origine : Neimoidia, monde de la Région d'Expansion, et ses colonies-purges comme Cato Neimoidia aux cités suspendues. Humanoïdes à la peau verte ou grise, visage allongé sans nez, grands yeux rouges ou orange et bouche fine, les Neimoidiens portent de riches robes et des coiffes cérémonielles. Nute Gunray, vice-roi de la Fédération du Commerce, incarne leur cupidité prudente. Obsédés par la richesse et le statut, ils évitent le danger physique et préfèrent les droïdes et les avocats. Neimoidia, leur planète d'origine, reste le siège de leurs corporations, de leurs fortunes et de leurs intrigues."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Origine : Géonosis ; ailes, carapace, castes de ruche, usines de droïdes et canons soniques.",
    "categorie": "Espèce",
    "citation": "La ruche doit survivre.",
    "histoire": "Les Geonosiens construisent en secret l'armée droïde de la Confédération des Systèmes Indépendants dans leurs fonderies souterraines. La bataille de Géonosis, première de la Guerre des Clones, voit les Jedi et les clones affronter leurs droïdes dans l'arène et les plaines rouges. Sous l'Empire, ils sont forcés de construire l'Étoile de la Mort, puis presque exterminés pour garder le secret. Leur planète devient un cimetière silencieux, témoin du prix payé par les peuples utilisés par les puissants. Leur histoire tragique montre le destin des peuples-outils : utiles aux Séparatistes puis à l'Empire, les Geonosiens ont été sacrifiés dès que leurs maîtres n'ont plus eu besoin de leurs usines.",
    "nom": "Geonosiens",
    "presentation": "Planète d'origine : Géonosis, désert de roche rouge de la Bordure Extérieure, percé de ruches souterraines et d'usines de droïdes. Insectoïdes à la carapace brune ou rouge, tête allongée aux grands yeux, museau denté et ailes membraneuses dans le dos, les Geonosiens vivent en castes dirigées par des reines. Ouvriers, soldats et aristocrates ailés coexistent dans les tunnels. Poggle le Bref, archiduc de Géonosis, commande leurs usines qui produisent les droïdes de combat de l'armée séparatiste. Géonosis, leur planète désertique d'origine, reste percée des ruches et des usines de leurs castes."
  },
  {
    "affiliation": "République",
    "arme": "Origine : Kamino, cités sur pilotis ; clonage génétique, médecine avancée, long cou et vision dans la pénombre.",
    "categorie": "Espèce",
    "citation": "Nous sommes fiers de notre armée de clones.",
    "histoire": "Isolés sur leur océan battu par la pluie, les Kaminoens maîtrisent le clonage comme aucun autre peuple. Commandée en secret, leur grande armée de clones de Jango Fett devient l'armée de la République pendant la Guerre des Clones, avec des puces inhibitrices cachées dans chaque soldat. Après l'Ordre 66, l'Empire exploite puis détruit leurs installations de Tipoca pour effacer les preuves. Leur science a changé la galaxie, en créant des millions de soldats nés pour une guerre qui les a consumés. Leur histoire pose une question terrible : créer des soldats par millions était-il un exploit scientifique ou un crime, quand ces clones n'ont jamais eu le choix de leur vie ?",
    "nom": "Kaminoens",
    "presentation": "Planète d'origine : Kamino, monde océanique de tempêtes permanentes, où leurs cités blanches sur pilotis, comme Tipoca, dominent les vagues. Grands humanoïdes minces de plus de deux mètres, peau pâle presque translucide, très long cou, tête allongée aux grands yeux noirs en amande et crête sur le crâne, les Kaminoens bougent avec une grâce lente et inquiétante. Cloneurs géniaux, ils parlent doucement et portent des robes claires. Lama Su, premier ministre de Kamino, accueille Obi-Wan dans leurs installations. Kamino, leur planète océanique d'origine, reste battue par les tempêtes autour de leurs cités blanches."
  },
  {
    "affiliation": "Cartels",
    "arme": "Planète : Dathomir. Griffes géantes, mâchoire broyeuse, force colossale ; danger extrême au corps à corps.",
    "categorie": "Créature",
    "citation": "Le rancor de Jabba attendait sous le palais, affamé.",
    "histoire": "Sur Dathomir, les rancors sont des prédateurs respectés, parfois montés ou dressés par les sorcières, qui voient en eux des créatures intelligentes et presque sacrées. Hors de leur planète, ils deviennent des bêtes de spectacle et d'exécution. Le plus célèbre est celui de Jabba le Hutt, gardé sous son palais de Tatooine : il dévore les esclaves et les intrus jetés dans sa fosse, jusqu'au jour où Luke Skywalker le tue en abaissant une grille d'acier sur son crâne. Son gardien pleure alors sa mort comme celle d'un ami. Les dresseurs qui survivent à son apprentissage disent qu'il reconnaît son maître, protège son territoire et ne pardonne jamais une trahison, ce qui explique la loyauté farouche de son gardien malakili.",
    "nom": "Rancor",
    "presentation": "Le rancor vit surtout sur Dathomir, monde marécageux des Sœurs de la Nuit, même si des spécimens captifs finissent dans les fosses de seigneurs du crime comme Jabba sur Tatooine. C'est un colosse brun verdâtre de cinq mètres, à la peau épaisse et rugueuse, aux bras démesurés terminés par de longues griffes noires et à la tête massive percée de petits yeux jaunes. Sa bouche énorme, bordée de dents irrégulières, peut broyer un homme entier. Malgré sa masse, il avance avec une lenteur menaçante, chaque pas faisant trembler le sol."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Tatooine. Cornes recourbées et charge massive ; doux, mais dangereux s'il est provoqué ou effrayé.",
    "categorie": "Créature",
    "citation": "Les Tuskens avancent toujours avec leurs banthas.",
    "histoire": "Sur Tatooine, le bantha est au cœur de la vie des Hommes des sables : monture, lait, viande, cuir et compagnon de clan, chaque Tusken reçoit le sien dès l'enfance et le garde toute sa vie. Les colons et les contrebandiers les utilisent aussi comme bêtes de somme dans le désert de Jundland. Dans la saga, on les voit en troupeaux près de Mos Eisley et montés par les Tuskens qui attaquent Luke Skywalker. Le lait de bantha, bleu et nourrissant, est même servi au petit déjeuner chez les Lars. Les voyageurs qui traversent le désert apprennent vite à respecter ces géants paisibles, car un troupeau effrayé peut piétiner un campement entier en quelques secondes seulement.",
    "nom": "Bantha",
    "presentation": "Le bantha vit sur Tatooine, la planète désertique aux deux soleils, où il parcourt les dunes et les canyons rocheux. C'est un grand mammifère quadrupède couvert d'une épaisse fourrure brune, avec une tête massive ornée de cornes recourbées en spirale et une longue queue. Ses pattes larges l'empêchent de s'enfoncer dans le sable. Malgré sa taille imposante, proche de celle d'un éléphant, son regard est doux et patient. Les Tuskens le montent, le traient et vivent en symbiose avec lui depuis des générations."
  },
  {
    "affiliation": "Empire",
    "arme": "Planète : Tatooine. Morsure, queue puissante, endurance au désert ; monture de patrouille, danger modéré.",
    "categorie": "Créature",
    "citation": "Les stormtroopers patrouillaient le désert à dos de dewback.",
    "histoire": "Sur Tatooine, le dewback est la monture de patrouille idéale dans les zones où les speeders s'ensablent. Les stormtroopers de l'Empire l'utilisent pour traquer les droïdes échappés de la capsule de secours, fouillant le désert de Jundland à dos de dewback. Les colons et les contrebandiers s'en servent aussi comme bête de somme, car il porte de lourdes charges et connaît les points d'eau cachés. Lent mais infatigable, il incarne la vie rude des confins désertiques, loin des villes de l'espace Hutt. Les mécaniciens impériaux plaisantent souvent en disant qu'un dewback tombe moins en panne qu'un speeder, même s'il avance beaucoup plus lentement sous le soleil brûlant.",
    "nom": "Dewback",
    "presentation": "Le dewback vit sur Tatooine, la planète désertique, où il arpente les dunes et les plaines de sable sous les deux soleils. C'est un grand reptile vert olive à la peau écailleuse, aux pattes courtes et puissantes, à la longue queue musclée et à la tête allongée aux yeux placés sur les côtés. Une crête court le long de son dos. Endurant, il supporte la chaleur écrasante sans boire pendant de longues périodes. Les soldats impériaux le montent en patrouille, selle et harnais fixés sur son dos large."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Planète : Hoth. Griffes et cornes, endurance au froid glacial ; monture docile, danger faible.",
    "categorie": "Créature",
    "citation": "Et je pensais qu'ils sentaient mauvais de l'extérieur !",
    "histoire": "Sur Hoth, les rebelles de l'Alliance ont apprivoisé les tauntauns pour patrouiller autour de la base Echo, car les speeders gèlent dans le froid extrême. Luke Skywalker monte le sien en reconnaissance avant d'être attaqué par un wampa ; sa monture meurt de froid pendant la nuit. Han Solo, parti à sa recherche, éventre son propre tauntaun mort pour glisser Luke dans sa carcasse encore chaude et le sauver du gel. L'animal, au ventre fameusement malodorant, devient ainsi un héros discret de la survie rebelle. Les éclaireurs rebelles les soignent avec attention, car sans ces montures adaptées au froid, aucune patrouille ne pourrait survivre longtemps dehors, loin des hangars chauffés de la base.",
    "nom": "Tauntaun",
    "presentation": "Le tauntaun vit sur Hoth, la planète de glace balayée par les blizzards, où il survit dans les plaines enneigées et les cavernes. C'est un bipède reptilien couvert d'une fourrure grise et blanche, avec de longs bras griffus, une queue épaisse qui sert de contrepoids et une tête aux cornes recourbées chez le mâle. Ses narines se ferment contre le froid et ses pattes larges marchent sur la neige sans s'enfoncer. Docile et endurant, il sert de monture aux éclaireurs rebelles de la base Echo."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Hoth. Griffes déchirantes, crocs, camouflage dans la neige ; prédateur très dangereux.",
    "categorie": "Créature",
    "citation": "Le wampa traîna Luke dans sa caverne de glace.",
    "histoire": "Sur Hoth, le wampa est le prédateur suprême, qui chasse les tauntauns et tout ce qui s'aventure dans la neige. L'un d'eux attaque Luke Skywalker en patrouille, le traîne dans sa caverne et le suspend par les pieds au plafond de glace pour le dévorer plus tard. Luke s'échappe grâce à la Force, récupère son sabre laser et tranche le bras de la bête avant de fuir dans le blizzard. Les rebelles de la base Echo redoutent ces créatures au point de sceller les zones où elles rôdent. Les colons des mondes glacés racontent que son rugissement s'entend à des kilomètres, et que les tauntauns paniquent dès qu'ils sentent son odeur portée par le vent.",
    "nom": "Wampa",
    "presentation": "Le wampa vit sur Hoth, la planète de glace, où il chasse dans les plaines enneigées et dort dans des cavernes de glace. C'est un colosse bipède de plus de deux mètres, entièrement couvert d'une fourrure blanche épaisse qui le camoufle dans la neige. Sa tête massive porte deux cornes recourbées, des yeux jaunes perçants et une bouche garnie de crocs. Ses bras immenses se terminent par des griffes capables de déchirer une armure. Il se déplace en silence malgré sa masse, fondant sur ses proies par surprise."
  },
  {
    "affiliation": "Cartels",
    "arme": "Planète : Tatooine. Tentacules, bouche dentée, digestion lente de mille ans ; piège mortel immobile.",
    "categorie": "Créature",
    "citation": "Dans le ventre du sarlacc, la digestion dure mille ans.",
    "histoire": "Sur Tatooine, le sarlacc de Carkoon est devenu l'instrument d'exécution favori de Jabba le Hutt, qui y jette ses ennemis pour une digestion de mille ans, dit la légende. C'est là que Jabba emmène Luke Skywalker, Han Solo et Chewbacca à bord de sa barge à voiles pour les y précipiter. La bataille du puits de Carkoon tourne au désastre pour le Hutt : Luke s'échappe, Boba Fett tombe dans la fosse, et la barge explose. Le sarlacc, lui, attend toujours sous le sable, patient et affamé. Les Tuskens évitent soigneusement son territoire, car ils savent que la bête ne dort jamais vraiment et que ses tentacules guettent le moindre pas dans le sable.",
    "nom": "Sarlacc",
    "presentation": "Le sarlacc vit sur Tatooine, la planète désertique, enfoui dans le sable de la mer des Dunes, près du grand puits de Carkoon. On ne voit de lui qu'une immense bouche circulaire bordée de dents, au fond d'une fosse de sable, avec des tentacules qui jaillissent pour saisir les proies. Son corps gigantesque reste caché sous terre, racine vivante qui peut vivre des milliers d'années. Son bec central et ses sucs digestifs dissolvent lentement les victimes, maintenues en vie dans une agonie interminable."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Planète : Vendaxa, capturé pour Géonosis. Pattes-lances transperçantes, carapace ; prédateur très dangereux.",
    "categorie": "Créature",
    "citation": "L'acklay chargea dans l'arène de Géonosis.",
    "histoire": "Sur Vendaxa, l'acklay chasse dans les marécages, embusqué sous l'eau avant de bondir sur ses proies. Les Géonosiens en capturent pour leurs exécutions spectacles dans l'arène de Petranaki. C'est là qu'Obi-Wan Kenobi, Anakin Skywalker et Padmé Amidala, enchaînés à des piliers, doivent affronter trois bêtes, dont un acklay furieux. Obi-Wan esquive ses pattes-lances, le blesse avec une lance de garde, puis l'achève au sabre laser. L'arène devient ensuite le premier champ de bataille de la guerre des clones. Les chasseurs de Vendaxa le craignent autant qu'ils l'admirent, car sa carapace résiste aux tirs légers et ses pattes frappent plus vite qu'un œil humain.",
    "nom": "Acklay",
    "presentation": "L'acklay vit sur Vendaxa, planète de marais et de jungle, même si des spécimens sont capturés pour les arènes, comme celle de Géonosis. C'est un prédateur amphibie verdâtre monté sur six longues pattes articulées terminées par des griffes acérées, avec un corps cuirassé, un long cou et une tête triangulaire garnie de dents. Sa carapace dorsale épaisse le protège des coups. Rapide et agressif, il charge en claquant ses pattes avant comme des lames, capable de transpercer un homme d'un seul coup."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Planète : Ylesia, capturé pour Géonosis. Cornes, charge dévastatrice, peau cuirassée ; danger élevé.",
    "categorie": "Créature",
    "citation": "Anakin monta le reek comme une monture de guerre.",
    "histoire": "Sur Ylesia, le reek paît en troupeaux et ne charge que pour défendre son territoire, mais les dresseurs d'arène le rendent furieux en le privant de nourriture et en le piquant. Dans l'arène de Géonosis, un reek est lâché sur Anakin Skywalker, qui parvient à le calmer par la Force, grimpe sur son dos et s'en sert de monture pour secourir Padmé. La bête, devenue alliée, charge les gardes géonosiens avant d'être abattue par Jango Fett. Elle reste l'image de la force brute apprivoisée. Les dresseurs d'arène savent qu'un reek affamé est imprévisible, mais qu'un reek rassasié et respecté peut devenir étonnamment docile envers celui qui le nourrit.",
    "nom": "Reek",
    "presentation": "Le reek vit sur Ylesia, planète de jungles et de plaines, avant d'être exporté vers les arènes de la galaxie, comme celle de Géonosis. C'est une bête massive à la peau rougeâtre et cuirassée, montée sur trois pattes épaisses, avec une tête énorme armée de deux cornes latérales et d'une corne frontale. Ses petits yeux noirs et sa mâchoire puissante lui donnent un air de taureau cauchemardesque. Herbivore mais territorial, il charge tête baissée en labourant le sol, presque impossible à arrêter une fois lancé."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Planète : Cholganna, capturé pour Géonosis. Griffes, crocs, bond et escalade ; prédateur très dangereux.",
    "categorie": "Créature",
    "citation": "Le nexu grimpa le pilier vers Padmé enchaînée.",
    "histoire": "Sur Cholganna, le nexu est un chasseur redouté des forêts, qui traque ses proies à l'odeur et bondit depuis les hauteurs. Les Géonosiens en amènent un dans leur arène pour exécuter Padmé Amidala, enchaînée à un pilier. La bête grimpe le long de la colonne, griffe le dos de la sénatrice et manque de la dévorer, avant que Padmé ne se libère, ne la blesse et ne la repousse à coups de pied. Le nexu finit abattu dans la mêlée qui suit l'arrivée des Jedi et des clones. Les braconniers de Cholganna paient cher les jeunes nexus, mais beaucoup finissent déchirés par les adultes qui défendent leurs petits avec une férocité légendaire.",
    "nom": "Nexu",
    "presentation": "Le nexu vit sur Cholganna, planète de forêts denses, où il chasse en embuscade dans les sous-bois. C'est un félin quadrupède au pelage tacheté brun et crème, aux pattes griffues, à la queue bifide terminée par des pointes et à la tête percée de quatre yeux rouges. Sa bouche s'ouvre démesurément, révélant des rangées de dents fines et acérées. Souple et bondissant, il peut grimper aux piliers et aux arbres pour fondre sur ses proies. Son rugissement aigu glace le sang de ses victimes."
  },
  {
    "affiliation": "République",
    "arme": "Planète : Utapau. Griffes d'escalade, vitesse, cri perçant ; monture docile, danger faible.",
    "categorie": "Créature",
    "citation": "Boga la varactyl galopa sur les parois d'Utapau.",
    "histoire": "Sur Utapau, le varactyl est la monture des patrouilles et des messagers qui sillonnent les gouffres. Obi-Wan Kenobi monte la varactyl Boga pour traquer le général Grievous dans les niveaux inférieurs de Pau City, galopant sur les parois et les plateformes. Quand l'Ordre 66 est exécuté, le commandant Cody ordonne de tirer sur Obi-Wan : le tir fait chuter Boga et son cavalier dans l'abîme, et la fidèle monture meurt dans la chute, permettant au Jedi de survivre caché dans l'eau. Les Utapaïens les élèvent dès la naissance, les nourrissent à la main et leur apprennent les chemins sûrs entre les niveaux vertigineux de leurs cités creusées.",
    "nom": "Varactyl",
    "presentation": "Le varactyl vit sur Utapau, la planète aux cités creusées dans des gouffres vertigineux, où il escalade les parois rocheuses avec agilité. C'est un grand reptile bipède aux écailles vertes et bleutées, à la longue queue, aux pattes arrière puissantes et aux bras griffus. Sa tête allongée porte une crête de plumes colorées, et son cri aigu résonne dans les puits de la planète. Rapide et docile, il sert de monture aux Utapaïens et aux visiteurs qui doivent descendre dans les niveaux profonds."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Tatooine. Endurance au désert, sobriété ; bête de somme paisible, danger très faible.",
    "categorie": "Créature",
    "citation": "Ben Kenobi traversait le désert sur son eopie.",
    "histoire": "Sur Tatooine, l'eopie est la bête de somme des pauvres, moins coûteuse qu'un speeder et plus sobre qu'un bantha. Obi-Wan Kenobi, exilé dans le désert de Jundland sous le nom de Ben, possède une eopie nommée Rooh qui le porte lors de ses rares voyages vers Mos Eisley. Les fermiers d'humidité et les Jawa l'utilisent aussi pour leurs tournées. Quand l'Empire occupe la planète, ces animaux discrets continuent de relier les avant-postes, indifférents aux patrouilles de stormtroopers et aux chasseurs de primes. Les enfants des fermes d'humidité grandissent en les montant, et beaucoup gardent toute leur vie une tendresse particulière pour ces animaux patients et silencieux du désert.",
    "nom": "Eopie",
    "presentation": "L'eopie vit sur Tatooine, la planète désertique, où il transporte voyageurs et marchandises entre les fermes d'humidité et les ports spatiaux. C'est un quadrupède pâle et maigre, au museau allongé, aux grandes oreilles tombantes et aux pattes fines adaptées au sable. Son dos creux reçoit une selle ou des paniers de charge. Patient et frugal, il se contente de peu d'eau et connaît les pistes du désert. Son allure mélancolique et ses grognements sourds en font le compagnon des ermites et des fermiers."
  },
  {
    "affiliation": "Cartels",
    "arme": "Planète : Cantonica. Vitesse de course, ruades et charge en troupeau ; danger modéré en panique.",
    "categorie": "Créature",
    "citation": "Les fathiers libérés dévalèrent les rues de Canto Bight.",
    "histoire": "Sur Cantonica, les fathiers courent sur l'hippodrome de Canto Bight pendant que les marchands d'armes parient des fortunes. Finn et Rose Tico, en mission pour la Résistance, libèrent un troupeau entier pour échapper à la police de la ville : les bêtes dévalent les rues, piétinent le casino et s'échappent dans les plaines au clair de lune. Rose retire la selle d'un fathier et le laisse libre, symbole de leur révolte contre les profiteurs de guerre qui exploitent bêtes et enfants. Les défenseurs des animaux de Cantonica dénoncent depuis longtemps ces courses, où les bêtes blessées sont abandonnées dès qu'elles ne rapportent plus d'argent à leurs propriétaires.",
    "nom": "Fathier",
    "presentation": "Le fathier vit sur Cantonica, la planète-casino de Canto Bight, où il est élevé pour les courses qui divertissent les riches parieurs. C'est un grand quadrupède élancé au pelage clair, aux longues pattes fines, aux oreilles dressées et à la tête allongée aux naseaux frémissants. Son corps de cheval de course galactique est fait pour la vitesse, crinière courte et queue fouettant l'air. Mais derrière l'élégance, beaucoup sont maltraités, fouettés et enfermés dans des écuries sordides entre les courses. Son regard doux contraste avec la dureté des courses."
  },
  {
    "affiliation": "Résistance",
    "arme": "Planète : Ahch-To. Cris aigus, curiosité envahissante ; totalement inoffensif, danger nul.",
    "categorie": "Créature",
    "citation": "Le porg regarda Chewbacca avec de grands yeux suppliants.",
    "histoire": "Sur Ahch-To, les porgs partagent l'île avec Luke Skywalker exilé et les gardiennes Lanais, qu'ils agacent en nichant partout. Quand Rey arrive chercher le maître Jedi, un porg suit Chewbacca jusque dans le Faucon Millenium et s'installe dans le cockpit, au grand désespoir du Wookiee qui renonce à en manger un rôti sous leurs regards suppliants. Ces petites créatures, devenues mascottes de la Résistance, rappellent que la Force et la vie persistent même dans les lieux les plus isolés de la galaxie. Les Lanais les chassent des huttes à coups de balai, mais les porgs reviennent toujours, attirés par la chaleur, la nourriture et la curiosité naturelle de l'espèce.",
    "nom": "Porg",
    "presentation": "Le porg vit sur Ahch-To, la planète océanique du premier Temple Jedi, où il niche sur les falaises de l'île Temple. C'est un petit oiseau marin rondouillard, au ventre blanc, au dos brun, aux grandes ailes courtes et aux yeux noirs immenses et expressifs. Son bec orangé et ses cris aigus le rendent irrésistible. Il vole maladroitement entre les rochers, pêche dans les vagues et envahit tout : les nids, les huttes des Lanais et même le Faucon Millenium garé sur l'île."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Planète : Lothal. Crocs, griffes, taille immense, lien avec la Force ; protecteur dangereux pour les envahisseurs.",
    "categorie": "Créature",
    "citation": "Le loth-wolf blanc guida Ezra à travers la plaine.",
    "histoire": "Sur Lothal, les loth-wolves sont des créatures légendaires liées à la Force, gardiennes de l'équilibre de la planète. Ezra Bridger, jeune Jedi natif de Lothal, communique avec eux : un immense loup blanc le guide, lui parle par la Force et le conduit vers les secrets du Temple Jedi et du Monde entre les Mondes. À la libération de Lothal, les loth-wolves attaquent les stormtroopers de l'Empire aux côtés des rebelles, déchirant les rangs impériaux. Ils incarnent l'âme sauvage de Lothal refusant la domination. Les anciens de Lothal disent que les voir de nouveau est un présage, signe que la planète elle-même se réveille et refuse de mourir sous l'occupation.",
    "nom": "Loth-wolf",
    "presentation": "Le loth-wolf vit sur Lothal, la planète de prairies dorées de la Bordure Extérieure, où il rôde dans les plaines et les montagnes loin des villes impériales. C'est un loup immense, plus grand qu'un homme, au pelage gris et blanc, aux oreilles dressées et aux yeux intelligents qui semblent comprendre les humains. Sa démarche silencieuse et sa présence imposante dégagent une aura mystique, comme s'il était lié à la Force même de la planète. On le croyait éteint, jusqu'à son retour pendant l'occupation impériale."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Lothal. Griffes et morsure défensive ; petit chasseur, danger faible.",
    "categorie": "Créature",
    "citation": "Le loth-cat feula dans les herbes dorées de Lothal.",
    "histoire": "Sur Lothal, le loth-cat est l'animal familier des fermiers et des habitants des plaines, qui le gardent contre les nuisibles. Ezra Bridger, enfant des rues de Capital City, en croise souvent et apprend à communiquer avec eux par la Force, comme avec toutes les créatures de sa planète. Pendant l'occupation impériale, ces petits félins continuent leur vie dans les prairies, témoins discrets des patrouilles et des combats. Ils sont devenus l'un des symboles tendres de Lothal, aux côtés des loth-wolves majestueux. Les fermiers leur laissent des bols de lait près des granges, en échange de quoi les loth-cats gardent les réserves de grains à l'abri des rongeurs.",
    "nom": "Loth-cat",
    "presentation": "Le loth-cat vit sur Lothal, la planète de prairies dorées, où il chasse les petits rongeurs dans les herbes hautes et près des fermes. C'est un petit félin trapu au pelage brun tacheté, aux pattes courtes, aux oreilles pointues et à la queue touffue. Ses grands yeux et son museau aplati lui donnent un air à la fois mignon et grincheux. Farouche avec les inconnus, il peut griffer et mordre, mais s'apprivoise auprès de ceux qui le nourrissent, devenant un compagnon de ferme fidèle."
  },
  {
    "affiliation": "Jedi",
    "arme": "Planètes : Lothal, Atollon et mondes forestiers. Serres, vol silencieux, lien mystique ; danger faible.",
    "categorie": "Créature",
    "citation": "Morai le convor veillait sur Ahsoka Tano.",
    "histoire": "Le convor Morai apparaît auprès d'Ahsoka Tano après les événements de Mortis, où la Fille, incarnation du côté lumineux, a donné sa vie pour la sauver. Depuis, l'oiseau la suit de planète en planète, de Lothal à Peridea, comme un signe de la Force qui veille sur elle. Ezra Bridger le remarque et comprend qu'il annonce la présence d'Ahsoka. Dans la saga, les convorees planent au-dessus des moments décisifs, messagers silencieux entre le monde des vivants et les mystères de la Force cosmique. Les Jedi d'autrefois considéraient les convorees comme des messagers, car leur apparition accompagnait souvent un choix important ou un tournant dans la vie d'un chevalier.",
    "nom": "Convor",
    "presentation": "Le convor vit sur de nombreuses planètes forestières, mais on l'associe surtout à Lothal et à Atollon, où il plane au-dessus des plaines et des bases rebelles. C'est un oiseau de proie élancé, au plumage brun, vert et blanc, à la tête ronde aux grands yeux jaunes perçants et au bec crochu. Ses ailes larges lui permettent de planer en silence et de tournoyer longuement au-dessus d'un lieu. Un convor femelle aux yeux verts, Morai, suit Ahsoka Tano depuis des années, comme un guide mystique lié à la Fille de Mortis."
  },
  {
    "affiliation": "Mandaloriens",
    "arme": "Planète : Mandalore. Crocs, griffes, ailes, taille colossale ; créature légendaire, danger extrême.",
    "categorie": "Créature",
    "citation": "Le crâne du mythosaure est l'emblème des Mandaloriens.",
    "histoire": "Sur Mandalore, les premiers Mandaloriens domptaient les mythosaures et les montaient au combat, fondant leur légende de conquérants. Quand les bêtes disparurent, leur crâne resta le symbole sacré des clans, porté par Bo-Katan, Din Djarin et tous les enfants de la Watch. Après la Purge impériale, Din Djarin descend dans les Eaux vivantes sous les mines de Mandalore pour se racheter, et aperçoit dans les profondeurs un mythosaure vivant, immense et paisible. La prophétie dit que son retour annoncera la renaissance de Mandalore. Les forgerons mandaloriens gravent encore son crâne sur les armures des enfants, pour leur rappeler d'où vient leur peuple et ce qu'il a failli perdre.",
    "nom": "Mythosaure",
    "presentation": "Le mythosaure vivait sur Mandalore, la planète des guerriers en beskar, dans les temps anciens où les Mandaloriens chevauchaient ces bêtes colossales. C'est un dragon immense aux écailles sombres, aux ailes membraneuses, aux cornes recourbées et à la mâchoire garnie de crocs, assez grand pour porter un cavalier en armure. Son crâne stylisé est devenu l'emblème de tout le peuple mandalorien, gravé sur les armures et les bannières. On le croyait éteint depuis des millénaires, jusqu'à ce qu'un spécimen vivant soit aperçu dans les eaux de Mandalore."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Tatooine. Mâchoire géante, charge sous le sable, écailles cuirassées ; danger extrême.",
    "categorie": "Créature",
    "citation": "Le dragon Krayt jaillit du sable de Tatooine.",
    "histoire": "Sur Tatooine, le dragon Krayt est la terreur des Tuskens et des colons, dont il dévore les troupeaux et occupe les points d'eau. Un spécimen immense s'installe dans une épave de sarlacc près de Mos Pelgo, et Din Djarin s'allie aux Tuskens et aux habitants pour le tuer : ils l'attirent avec un bantha bourré d'explosifs, et le Mandalorien se fait avaler pour déclencher la charge de l'intérieur. Les Tuskens récupèrent la perle du dragon, trésor sacré de leur clan, et la paix revient dans le désert. Les chasseurs qui rapportent une perle de dragon Krayt deviennent des légendes dans les cantinas de Tatooine, mais très peu reviennent vivants de cette chasse.",
    "nom": "Krayt dragon",
    "presentation": "Le dragon Krayt vit sur Tatooine, la planète désertique, où il creuse son repaire dans les canyons et les anciennes épaves de la mer des Dunes. C'est un reptile colossal, long comme un train, aux écailles sableuses, aux pattes griffues, à la tête massive armée de cornes et de crocs, capable d'avaler un bantha entier. Il se déplace sous le sable comme un requin, ne laissant qu'une vague de dunes, avant de jaillir sur ses proies. Dans son ventre se forme parfois une perle précieuse, recherchée des chasseurs."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète : Vanqor. Griffes, crocs, chasse en meute, bonds prodigieux ; prédateur très dangereux.",
    "categorie": "Créature",
    "citation": "Ne tombe jamais dans un nid de gundarks.",
    "histoire": "Sur Vanqor, les gundarks attaquent les voyageurs égarés dans les canyons, comme Anakin Skywalker et Obi-Wan Kenobi lors d'une mission de la guerre des clones, où le jeune Jedi affronte la meute pour protéger son maître blessé. Han Solo évoque aussi ces bêtes avec respect, et les soldats de la galaxie comparent volontiers une situation désespérée à un nid de gundarks. Dans les arènes et les récits de chasseurs, le gundark reste le symbole du prédateur sauvage qu'on ne provoque jamais sans une très bonne raison. Les soldats clones racontent que même un Jedi préfère contourner un nid de gundarks plutôt que de le traverser, surtout lorsque la meute protège ses petits.",
    "nom": "Gundark",
    "presentation": "Le gundark vit sur Vanqor, planète rocheuse de canyons, et dans d'autres mondes sauvages où il chasse en meute dans les ravins. C'est un prédateur bipède musclé, au pelage brun, aux longs bras terminés par des griffes, aux oreilles pointues et à la tête garnie de crocs. Ses yeux rouges et sa démarche bondissante le rendent terrifiant. Il grimpe aux parois, saute sur ses proies et les déchire en groupe. Même les chasseurs expérimentés évitent les territoires des gundarks, réputés presque impossibles à distancer."
  },
  {
    "affiliation": "Empire",
    "arme": "Planète : égouts de Coruscant et Étoile de la Mort. Tentacules, noyade, œil guetteur ; danger élevé dans l'eau.",
    "categorie": "Créature",
    "citation": "Quelque chose a bougé dans l'eau du compacteur !",
    "histoire": "Le dianoga le plus célèbre vit dans le compacteur d'ordures de l'Étoile de la Mort, où il s'est installé parmi les déchets de la station impériale. Quand Luke Skywalker, Han Solo, Leia Organa et Chewbacca y tombent en fuyant les stormtroopers, la bête saisit Luke par la jambe et le traîne sous l'eau trouble. Elle le relâche soudainement quand les murs du compacteur commencent à se refermer, fuyant le bruit des machines. Les héros échappent de justesse à l'écrasement, et le dianoga reste maître de son égout. Les techniciens de la station évitaient ce compacteur, car plusieurs ouvriers avaient disparu près de l'eau trouble sans laisser d'autre trace que des bottes abandonnées.",
    "nom": "Dianoga",
    "presentation": "Le dianoga vit dans les eaux sales et les égouts de planètes comme Coruscant, et un spécimen célèbre hante le compacteur d'ordures de l'Étoile de la Mort. C'est une créature aquatique molle et tentaculaire, au corps gris verdâtre caché sous l'eau, dont seul émerge un long cou terminé par un œil unique qui observe les proies. Ses tentacules puissants saisissent les victimes et les entraînent sous la surface pour les noyer et les dévorer. Il supporte les eaux les plus polluées et se nourrit de déchets et de chair."
  },
  {
    "nom": "Mirialans",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Mirial, monde froid et désertique de la Bordure Extérieure. Les Mirialans sont des humanoïdes à la peau verte ou jaune, aux cheveux sombres et aux yeux souvent dorés ou violets. Leur signe le plus reconnaissable est le tatouage géométrique noir porté au visage, aux mains ou au corps. Chaque motif raconte un accomplissement, une épreuve ou un rang gagné. Minces, agiles et calmes, ils portent souvent des coiffes et des vêtements couvrants adaptés au climat rude de Mirial. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Mirialans ont développé une culture profondément spirituelle où le destin, la discipline et les signes du corps occupent une place centrale. Leur planète froide et isolée les a rendus patients, observateurs et très liés à leurs traditions. Plusieurs sont devenus Jedi, dont Luminara Unduli et Barriss Offee, reconnues pour leur maîtrise de soi et leur précision au sabre. Pendant la guerre des clones, des Mirialans ont servi la République comme généraux, guérisseurs ou éclaireurs. Après la chute de l'Ordre, leur discrétion les a aidés à survivre, mais leurs tatouages rappelaient toujours leur origine et leur histoire personnelle. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Mirial. Souvent sabre laser chez les Jedi, armes légères et agilité naturelle chez les autres Mirialans.",
    "citation": "Chaque tatouage raconte ce que la vie nous a appris."
  },
  {
    "nom": "Pantorans",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Planète d'origine : Pantora, lune glacée du système Orto Plutonia. Les Pantorans sont des humanoïdes à la peau bleue, aux cheveux violets, lilas ou blancs, et aux yeux jaunes ou dorés. Des marques faciales dorées, souvent sur le front et les joues, distinguent les familles et les rangs. Leur silhouette élancée et leurs vêtements épais rappellent un peuple habitué aux vents polaires. Élégants et expressifs, ils parlent avec douceur mais défendent fermement leurs intérêts politiques et commerciaux. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Pantorans ont bâti une société raffinée sur Pantora, lune froide riche en ressources et proche des routes commerciales. Leur assemblée représentait le peuple au Sénat galactique, notamment par la sénatrice Riyo Chuchi pendant la guerre des clones. Lorsque la République et les Séparatistes se sont disputé Orto Plutonia, les Pantorans ont dû protéger leurs colons et négocier avec les Talz, habitants natifs de la planète voisine. Cette crise a montré leur attachement au droit, à la diplomatie et à la protection des civils. Sous l'Empire, leur influence a diminué, mais leur culture bleue et dorée est restée reconnaissable. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Pantora. Diplomatie, blasters de défense et gardes planétaires plutôt que conquête militaire.",
    "citation": "Pantora ne plie pas devant le froid ni devant la peur."
  },
  {
    "nom": "Nautolans",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Glee Anselm, monde océanique de la Bordure Médiane. Les Nautolans sont des humanoïdes amphibies à la peau verte, bleue ou brune, avec de grands yeux noirs sans paupières apparentes. Leur tête porte de nombreux tentacules sensoriels qui détectent les phéromones et les émotions des êtres proches. Leur corps musclé, leurs mains palmées et leur sourire large les rendent immédiatement reconnaissables. À l'aise dans l'eau comme sur terre, ils dégagent souvent une impression calme, joyeuse et attentive. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Originaires des marais et des océans de Glee Anselm, les Nautolans ont appris à lire l'humeur des autres grâce à leurs tentacules, ce qui en fait d'excellents médiateurs, explorateurs et Jedi. Kit Fisto, maître Jedi souriant et redoutable duelliste, est devenu leur représentant le plus célèbre pendant la guerre des clones. Les Nautolans ont servi la République dans les batailles aquatiques et les missions de reconnaissance. Leur planète, partagée avec les Anselmi, a connu des tensions, mais leur culture reste tournée vers l'équilibre, la natation, la famille et le respect des courants naturels. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Glee Anselm. Sabre laser chez les Jedi, lances, blasters et grande aisance en combat aquatique.",
    "citation": "L'eau révèle toujours ce que les mots cachent."
  },
  {
    "nom": "Kel Dor",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Dorin, monde gazeux de l'Espace Sauvage. Les Kel Dor sont des humanoïdes à la peau orange, rouge ou brune, avec une tête allongée, des oreilles pointues et des défenses sensorielles sur le visage. Leurs yeux noirs ou argentés sont protégés par des lunettes spéciales, et un masque respiratoire couvre leur bouche. Sans cet équipement, l'oxygène des autres planètes leur est dangereux. Leur allure mystérieuse, presque masquée en permanence, contraste avec leur réputation de sagesse et de justice. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Kel Dor viennent de Dorin, planète entourée de trous noirs et baignée d'une atmosphère riche en hélium et en gaz dorin. Isolés mais curieux, ils ont développé une philosophie de la justice et du service, incarnée par les Baran Do, sages sensibles à la Force. Plo Koon, maître Jedi respecté, a représenté son peuple pendant la guerre des clones, protégeant clones et civils avec une grande compassion. Les Kel Dor ont souvent servi comme pilotes, juges ou Jedi. Leur masque obligatoire hors de Dorin rappelle que leur survie dépend d'une technologie simple mais vitale. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Dorin. Sabre laser chez les Jedi, masque respiratoire indispensable et sens aigu de la justice.",
    "citation": "La justice ne doit jamais respirer la peur."
  },
  {
    "nom": "Cereans",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Cerea, monde verdoyant de la Bordure Médiane. Les Cereans sont de grands humanoïdes minces au crâne très allongé, abritant un cerveau binaire capable de réfléchir à deux idées à la fois. Leur peau claire, leurs cheveux souvent attachés et leur barbe blanche pour les anciens donnent une image de sages calmes. Leurs mains fines et leur posture droite renforcent cette impression. Ils parlent lentement, observent beaucoup et donnent rarement une réponse sans avoir pesé toutes les conséquences possibles. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Cereans ont construit une civilisation harmonieuse sur Cerea, planète protégée par des lois strictes contre la technologie polluante et les importations dangereuses. Leur cerveau binaire les rend excellents en stratégie, médiation et réflexion politique. Ki-Adi-Mundi, maître Jedi au long crâne et à la barbe blanche, siégeait au Conseil Jedi avant et pendant la guerre des clones. Les Cereans ont longtemps défendu la paix, la nature et l'équilibre familial, malgré une démographie fragile où les hommes sont rares. Sous l'Empire, leur prudence les a aidés à préserver une partie de leurs traditions. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Cerea. Sabre laser chez les Jedi, réflexion stratégique et armes défensives limitées.",
    "citation": "Deux pensées valent mieux qu'une colère."
  },
  {
    "nom": "Iktotchi",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Iktotch, lune aride de la Bordure Médiane. Les Iktotchi sont des humanoïdes robustes à la peau brune ou rougeâtre, avec deux grandes cornes recourbées vers le bas le long du visage. Leur front épais, leurs yeux sombres et leur mâchoire forte donnent une apparence sévère. Beaucoup possèdent une télépathie limitée, utile pour sentir les intentions proches. Habitués aux vents violents d'Iktotch, ils portent des vêtements solides et se déplacent avec une assurance tranquille, presque immobile. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Iktotchi vivent sur Iktotch, lune balayée par des tempêtes où la survie exige endurance et coopération. Leur télépathie naturelle a nourri une culture franche, où mentir est difficile et où la confiance se construit vite. Saesee Tiin, maître Jedi aux cornes imposantes, était un pilote exceptionnel et un membre du Conseil Jedi. Pendant la guerre des clones, des Iktotchi ont servi comme pilotes, éclaireurs et combattants. Leur planète isolée les a rendus indépendants, mais leur loyauté envers la République et l'Ordre Jedi a marqué plusieurs générations de héros. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Iktotch. Sabre laser chez les Jedi, pilotage exceptionnel et télépathie limitée.",
    "citation": "Le vent d'Iktotch apprend à tenir debout."
  },
  {
    "nom": "Tholothians",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Planète d'origine : Tholoth, monde de la Bordure Intérieure. Les Tholothians sont des humanoïdes à la peau sombre, aux traits fins et aux yeux expressifs. Leur signe distinctif est la coiffe de tentacules charnus qui tombe autour de la tête, parfois ornée de perles ou de bijoux. Adi Gallia et Stass Allie montrent cette silhouette élégante, avec de longues excroissances souples et un port très droit. Leurs vêtements colorés ou sobres selon le rang renforcent une image de diplomates, de Jedi ou de notables respectés.",
    "histoire": "Les Tholothians sont originaires de Tholoth, mais leur histoire reste entourée de mystère, car beaucoup vivent loin de leur planète comme diplomates, Jedi ou officiers. Adi Gallia, membre du Conseil Jedi, a servi la République pendant la crise séparatiste et la guerre des clones avant de mourir face à Savage Opress. Sa cousine Stass Allie a poursuivi ce service jusqu'à l'Ordre 66. Les Tholothians sensibles à la Force ont souvent occupé des fonctions de conseillers et de négociateurs. Leur culture valorise la mémoire familiale, les ornements de tête et la retenue dans les conflits. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Tholoth. Sabre laser chez les Jedi, diplomatie et présence politique dans la République.",
    "citation": "La dignité se porte comme une couronne invisible."
  },
  {
    "nom": "Umbarans",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Planète d'origine : Umbara, monde sombre de la Bordure Extérieure. Les Umbarans sont des humanoïdes pâles aux yeux clairs, presque translucides, adaptés à une planète plongée dans une pénombre permanente. Leurs cheveux sont souvent blancs, gris ou très clairs, et leur visage fin semble fantomatique sous les lumières bleues d'Umbara. Ils portent des uniformes sombres, des casques et des équipements technologiques avancés. Leur regard perçant et leur silence donnent une impression froide, calculatrice, comme s'ils voyaient mieux dans l'obscurité que leurs ennemis. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Umbarans ont développé une société technologique et secrète sur Umbara, planète sans lumière naturelle où les plantes et les animaux brillent dans le noir. Leur caste dirigeante contrôlait la planète et ses ressources, notamment une technologie militaire très avancée. Pendant la guerre des clones, Umbara a rejoint les Séparatistes, provoquant une campagne brutale où les clones ont affronté des milices umbaranes équipées de chars, de chasseurs et de pièges lumineux. Le général Pong Krell y a trahi ses propres soldats. Après la guerre, l'Empire a surveillé Umbara pour sa technologie et son esprit indépendant. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Umbara. Technologie militaire avancée, chars, chasseurs et vision adaptée à l'obscurité.",
    "citation": "Dans le noir, Umbara voit tout."
  },
  {
    "nom": "Zygerrians",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Zygerria, monde de la Bordure Extérieure. Les Zygerrians sont des humanoïdes félins à la peau brune ou dorée, avec des oreilles pointues, des traits anguleux et parfois une petite crinière. Leurs yeux perçants, leurs dents pointues et leurs vêtements riches montrent une culture fière, marchande et cruelle. Les nobles portent bijoux, capes et armures décorées, tandis que les gardes affichent fouets électriques et uniformes intimidants. Leur posture dominante rappelle un peuple qui a longtemps confondu pouvoir, commerce et esclavage. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Zygerrians ont bâti leur richesse sur Zygerria grâce au commerce d'esclaves, activité ancienne qu'ils ont tenté de relancer pendant la guerre des clones avec l'aide des Séparatistes. La reine Miraj Scintel a organisé des ventes d'esclaves togrutas et a capturé Anakin, Obi-Wan et Ahsoka pour les humilier. L'intervention Jedi a brisé ce marché, mais la réputation des Zygerrians est restée sombre. Sous l'Empire, certains ont continué leurs trafics dans l'ombre. Leur histoire est celle d'un peuple élégant et intelligent, mais marqué par la domination et la souffrance infligée aux autres. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Zygerria. Fouets électriques, gardes armés et réseaux esclavagistes.",
    "citation": "Zygerria ne vend jamais sa fierté."
  },
  {
    "nom": "Trandoshans",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Planète d'origine : Trandosha, aussi appelée Dosha, dans la Bordure Médiane. Les Trandoshans sont de grands reptiliens humanoïdes à la peau écailleuse verte, brune ou orange, avec une tête allongée, des yeux jaunes et des dents pointues. Leurs mains griffues comptent trois doigts puissants, capables de régénérer après une blessure. Musclés et intimidants, ils portent souvent des armures de chasseur, des fusils lourds et des trophées. Leur regard de prédateur et leur sifflement rendent leur présence immédiatement menaçante. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Trandoshans viennent de Trandosha, planète voisine de Kashyyyk, avec laquelle ils entretiennent une rivalité ancienne contre les Wookiees. Leur culture vénère la Chasseuse, déesse qui récompense les points gagnés en traquant des proies dangereuses. Bossk, chasseur de primes célèbre, a travaillé pour l'Empire et pour Jabba, poursuivant notamment Han Solo. Pendant les guerres, des Trandoshans ont servi comme mercenaires, esclavagistes ou gardes. Leur capacité de régénération et leur instinct de chasse en font des adversaires redoutés. Malgré cette réputation violente, certains cherchent l'honneur plutôt que la cruauté. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Trandosha. Fusils de chasse, griffes, régénération et instinct de prédateur.",
    "citation": "La Chasseuse compte chaque trophée."
  },
  {
    "nom": "Gamorreans",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Gamorr, monde de la Bordure Extérieure. Les Gamorreans sont de massifs humanoïdes porcins à la peau verte, avec un museau court, des défenses recourbées et de petits yeux sombres. Leur corps trapu, leurs bras épais et leur ventre rond cachent une force considérable. Ils portent souvent des armures de cuir ou de métal, des casques et de grandes haches vibro. Leur langage grogné est difficile à comprendre pour les étrangers, mais leur loyauté envers un chef bien payé est célèbre dans les palais criminels.",
    "histoire": "Les Gamorreans vivent sur Gamorr, planète de forêts et de clans dirigés par des matriarches, tandis que les mâles servent souvent comme guerriers ou mercenaires. Beaucoup ont quitté leur monde pour devenir gardes de Hutt, notamment dans le palais de Jabba sur Tatooine, où ils surveillaient les prisonniers et les entrées. Leur force brute compensait leur intelligence limitée aux yeux des autres espèces, mais ils savaient obéir, patrouiller et se battre en groupe. Après la mort de Jabba, de nombreux Gamorreans sont restés dans les réseaux criminels. Leur culture clanique reste fière, bruyante et très attachée à l'honneur du groupe. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Gamorr. Haches vibro, force brute et service comme gardes de palais.",
    "citation": "Un Gamorrean garde toujours la porte."
  },
  {
    "nom": "Aqualish",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Ando, monde aquatique de la Bordure Médiane. Les Aqualish sont des humanoïdes amphibies à la peau brune, grise ou verdâtre, avec de grands yeux noirs et une bouche entourée de défenses ou de tentacules selon la sous-espèce. Certains ont des mains palmées, d'autres des doigts plus épais adaptés à la terre. Leur visage rude, presque arachnéen, les rend facilement reconnaissables dans les cantinas. Ils portent des vêtements pratiques, souvent usés, et parlent avec une voix gutturale qui impressionne les voyageurs. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Aqualish sont originaires d'Ando, planète d'océans et d'îles où plusieurs sous-espèces ont évolué entre eau et terre. Leur histoire est marquée par des conflits internes, puis par une présence forte dans le commerce, la piraterie et les syndicats criminels. Ponda Baba, Aqualish au bras coupé par Obi-Wan dans la cantina de Mos Eisley, est devenu célèbre malgré lui. D'autres ont servi comme mercenaires, contrebandiers ou gardes. Pendant la guerre des clones, Ando a été touchée par les combats séparatistes. Les Aqualish restent connus pour leur rudesse, leur adaptabilité et leur méfiance envers les autorités. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Ando. Blasters, armes de cantina et grande adaptabilité amphibie.",
    "citation": "Ando nous a appris à survivre partout."
  },
  {
    "nom": "Ithorians",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Planète d'origine : Ithor, monde jungle de la Bordure Médiane. Les Ithorians sont de grands humanoïdes pacifiques à la peau brune ou verte, avec une tête allongée en forme de marteau et deux bouches sur les côtés du cou. Leurs yeux placés aux extrémités du crâne leur donnent une vision très large. Leur corps mince, leurs longs bras et leur voix stéréophonique créent une présence étrange mais douce. Ils portent des robes simples et semblent toujours écouter la nature autant que les personnes. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Ithorians viennent d'Ithor, planète jungle sacrée qu'ils protègent depuis des vaisseaux-cités flottant au-dessus de la canopée, afin de ne pas blesser la surface. Leur culture pacifique, agricole et spirituelle valorise les plantes, les animaux et la médiation. Certains Ithorians sont devenus Jedi, prêtres ou écologistes galactiques. Pendant les guerres, leur planète a souffert des ambitions impériales et séparatistes, mais leur réputation de douceur est restée forte. Momaw Nadon, Ithorian exilé sur Tatooine, illustre leur lien profond avec la vie végétale. Leur double voix symbolise une pensée tournée vers l'harmonie. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Ithor. Pacifisme, connaissance des plantes et défense seulement en dernier recours.",
    "citation": "La jungle respire, nous respirons avec elle."
  },
  {
    "nom": "Bith",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Planète d'origine : Clak'dor VII, monde de la Bordure Médiane. Les Bith sont des humanoïdes à la peau pâle, au crâne très large et chauve, avec de grands yeux noirs sans paupières et une petite bouche plissée. Leurs mains comptent de longs doigts fins, parfaits pour les instruments de musique et les machines précises. Leur visage presque sans nez et leur tête bulbeuse les rendent inoubliables. Calmes et méthodiques, ils portent des vêtements simples et observent le monde avec une attention scientifique ou artistique. Leur planète d'origine marque leur apparence, leurs vêtements et leurs habitudes quotidiennes.",
    "histoire": "Les Bith sont originaires de Clak'dor VII, planète ravagée autrefois par des guerres biologiques, ce qui les a poussés à vivre dans des cités protégées et à valoriser la science, l'art et la musique. Leur ouïe exceptionnelle et leurs doigts agiles en ont fait des musiciens célèbres, comme le groupe Figrin D'an and the Modal Nodes dans la cantina de Mos Eisley. Les Bith excellent aussi en ingénierie, médecine et informatique. Pendant les guerres galactiques, ils ont souvent évité les combats directs, préférant travailler dans les stations, les orchestres et les laboratoires. Leur culture reste marquée par la précision et la survie collective. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Clak'dor VII. Musique, science, instruments précis et très peu d'armes lourdes.",
    "citation": "Une note juste peut ouvrir toutes les portes."
  },
  {
    "nom": "Sullustans",
    "categorie": "Espèce",
    "affiliation": "Rébellion",
    "presentation": "Planète d'origine : Sullust, monde volcanique de la Bordure Extérieure. Les Sullustans sont de petits humanoïdes à la peau pâle ou rosée, avec de grandes oreilles rondes, des yeux noirs brillants et des joues marquées de plis. Leur tête large, leur nez court et leur sourire nerveux les rendent attachants. Habitués aux tunnels et aux cavernes de Sullust, ils possèdent une orientation remarquable et une mémoire des chemins presque parfaite. Leurs vêtements de pilote ou de technicien reflètent leur talent pour les machines et les voyages spatiaux.",
    "histoire": "Les Sullustans vivent sur Sullust, planète volcanique couverte de tunnels où la corporation SoroSuub domine l'économie et la technologie. Leur sens de l'orientation et leur habileté de pilotes en ont fait des alliés précieux pour la Rébellion. Nien Nunb, copilote de Lando Calrissian à bord du Faucon Millenium pendant la bataille d'Endor, est leur héros le plus connu. Sullust a accueilli des forces rebelles avant l'attaque de la seconde Étoile de la Mort. Sous l'Empire, beaucoup de Sullustans ont résisté en secret. Leur culture mêle famille, tunnels, commerce et courage discret. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Sullust. Pilotage, navigation souterraine et blasters de rebelle.",
    "citation": "Je connais toujours le chemin du retour."
  },
  {
    "nom": "Gran",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Planète d'origine : Kinyen, monde de la Bordure Médiane. Les Gran sont des humanoïdes à la peau brune ou orange, avec trois yeux placés sur de courts pédoncules au sommet de la tête. Leur museau allongé, leurs oreilles pointues et leurs dents plates donnent une apparence de chèvre intelligente. Leurs mains à trois doigts et leur posture légèrement voûtée complètent cette silhouette. Ils portent souvent des vêtements de commerçants ou de fonctionnaires. Leur regard triple semble surveiller plusieurs directions à la fois, ce qui les rend prudents et observateurs.",
    "histoire": "Les Gran sont originaires de Kinyen, planète agricole où ils ont développé une société communautaire et commerciale. Installés aussi sur Malastare, ils y ont connu des tensions avec les Dug, notamment autour des courses de podracers et du pouvoir politique. Ask Aak, sénateur gran de Malastare, représentait son peuple pendant la crise séparatiste. Les Gran ont servi la République comme administrateurs, marchands et colons. Leur vision à trois yeux les aide dans les foules et les négociations. Malgré une image parfois opportuniste, leur culture valorise la famille élargie, la prudence et la survie collective. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Kinyen. Commerce, vigilance à trois yeux et armes défensives légères.",
    "citation": "Trois yeux voient mieux qu'un mensonge."
  },
  {
    "nom": "Weequay",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Sriluur, monde désertique de la Bordure Extérieure. Les Weequay sont des humanoïdes à la peau brune, ridée et coriace, avec un visage allongé, des yeux sombres et des cheveux souvent tressés en longues nattes. Leur peau épaisse résiste au soleil et aux vents de sable. Ils portent des armures légères, des bandoulières et des armes de mercenaire. Leur expression dure et leur silence en font des gardes intimidants. Beaucoup affichent des cicatrices ou des ornements de clan, signes d'une vie rude passée dans les déserts et les ports spatiaux.",
    "histoire": "Les Weequay viennent de Sriluur, planète aride où la survie dépend des clans, de l'eau et de la discipline. Leur société valorise la loyauté envers le groupe et le respect des anciens, mais beaucoup quittent leur monde pour devenir mercenaires, pirates ou gardes de Hutt. Hondo Ohnaka, pirate weequay charismatique, a dirigé une bande redoutée pendant la guerre des clones. D'autres Weequay servaient Jabba sur Tatooine. Leur réputation criminelle cache une culture d'honneur clanique très forte. Sous l'Empire, ils ont continué à travailler pour les syndicats, les contrebandiers et les seigneurs du crime. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Sriluur. Blasters, piques, armures légères et loyauté de clan.",
    "citation": "Le désert choisit ceux qui restent debout."
  },
  {
    "nom": "Nikto",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Kintan, monde de la Bordure Extérieure. Les Nikto sont des reptiliens humanoïdes à la peau écailleuse brune, verte ou rouge, avec un visage allongé, des yeux sombres et parfois des cornes ou des crêtes selon la sous-espèce. Leurs mains griffues et leur corps robuste conviennent aux travaux dangereux. Ils portent souvent des armures de garde, des casques et des armes lourdes. Leur apparence varie beaucoup, mais leur regard dur et leur peau de lézard les rendent reconnaissables dans les palais et les ports criminels.",
    "histoire": "Les Nikto sont originaires de Kintan, planète divisée en plusieurs sous-espèces adaptées aux déserts, montagnes et plaines. Leur histoire est marquée par la domination des Hutt, qui ont utilisé beaucoup de Nikto comme gardes, soldats et exécuteurs. Morgukai, ordre guerrier nikto, a combattu les Jedi pendant la guerre des clones avec des armes en cortosis. D'autres Nikto ont servi Jabba ou les syndicats du crime. Malgré cette image violente, leur culture possède des traditions martiales et claniques anciennes. La liberté reste un thème central, car beaucoup cherchent à échapper au contrôle des Hutt. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Kintan. Armes lourdes, armures de garde et traditions martiales morgukai.",
    "citation": "Kintan ne nous a pas faits pour obéir."
  },
  {
    "nom": "Klatooinians",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Planète d'origine : Klatooine, monde désertique de la Bordure Extérieure. Les Klatooinians sont de grands humanoïdes à la peau brune ou verdâtre, avec un visage canin, des oreilles tombantes et des dents pointues. Leur corps massif, leurs bras puissants et leur museau ridé donnent une impression de molosse intelligent. Ils portent des armures de cuir, des uniformes de garde et des armes lourdes. Leur regard fidèle mais méfiant reflète une culture longtemps soumise aux Hutt. Malgré leur taille, ils se déplacent avec prudence, comme des soldats habitués aux ordres.",
    "histoire": "Les Klatooinians viennent de Klatooine, planète aride contrôlée pendant des siècles par les Hutt grâce à un ancien traité qui les a liés au Cartel. Beaucoup sont devenus gardes, soldats ou exécuteurs pour Jabba et d'autres seigneurs du crime. Barada, Klatooinian au service de Jabba, surveillait la barge à voiles sur Tatooine. Leur culture conserve pourtant des traditions de chasse, de famille et d'honneur personnel. Après la chute de Jabba, certains ont cherché à renégocier leur liberté. Leur histoire montre comment un peuple entier peut être enfermé par un contrat, une dette et la peur. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Klatooine. Armes lourdes, service de garde et force physique impressionnante.",
    "citation": "Notre loyauté ne doit plus être une chaîne."
  },
  {
    "nom": "Devaronians",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Planète d'origine : Devaron, monde de la Bordure Intérieure. Les Devaronians mâles sont des humanoïdes à la peau rouge ou brune, avec deux cornes sur le front, des oreilles pointues et des dents pointues qui leur donnent un air de diable souriant. Les femelles, sans cornes, ont une fourrure claire et une apparence plus douce. Les mâles portent souvent des vêtements de voyageur, de contrebandier ou de marchand. Leur sourire rusé, leurs yeux vifs et leur posture détendue cachent un goût prononcé pour l'aventure et les affaires risquées.",
    "histoire": "Les Devaronians sont originaires de Devaron, planète où les femelles gèrent largement la société pendant que beaucoup de mâles partent explorer la galaxie. Cette tradition a produit des marchands, contrebandiers, pilotes et aventuriers célèbres, comme Vilmarh Grahrk. Leur réputation de négociateurs rusés les rend utiles dans les ports spatiaux, mais aussi suspects aux yeux des autorités. Pendant les guerres galactiques, des Devaronians ont travaillé pour la République, les Séparatistes, l'Empire ou les syndicats selon les profits. Leur culture valorise le voyage, l'indépendance et le retour au foyer avec des histoires à raconter. Leur planète d'origine reste au cœur de leur identité, de leurs coutumes et de leur mémoire collective.",
    "arme": "Planète d'origine : Devaron. Blasters légers, négociation rusée et goût du voyage.",
    "citation": "La galaxie est trop grande pour rester chez soi."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Mâchoire puissante, griffes et charge de tout son poids — vit sur Ryloth et Arvala-7",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Originaire notamment de Ryloth, le blurrg vit dans les marais, les plaines humides et les zones sauvages où il chasse de petites proies. Les Twi'leks et d'autres peuples l'ont domestiqué depuis longtemps comme monture de guerre et bête de somme, car il supporte bien les terrains difficiles. Pendant les guerres, des cavaliers blurrgs ont servi dans des milices locales. Sur Arvala-7, Kuiil en élevait plusieurs et a appris à Din Djarin à monter l'un d'eux pour approcher le camp des mercenaires retenant Grogu. L'animal reste pourtant imprévisible : un blurrg effrayé peut mordre son cavalier ou foncer tête baissée dans le danger.",
    "nom": "Blurrg",
    "presentation": "Le blurrg est un reptile massif au corps trapu, presque sans cou, porté par deux pattes arrière puissantes et deux bras courts terminés par des griffes. Sa peau épaisse, verdâtre ou brune, est couverte de plaques et de plis rugueux. Sa tête énorme, aplatie, s'ouvre sur une mâchoire bordée de dents pointues, sous de petits yeux méfiants. Malgré son allure de monstre des marais, il peut être dressé comme monture et avance par bonds lourds, capable de charger un adversaire avec une force étonnante pour sa taille. Planète : Ryloth et Arvala-7."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Corne frontale, défenses et charge massive — vit sur Arvala-7",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Le mudhorn vit dans les zones marécageuses d'Arvala-7, où il creuse des terriers et défend férocement son territoire. Les Jawas de la planète convoitèrent un œuf de mudhorn, réputé délicieux, et demandèrent à Din Djarin de le récupérer en échange des pièces de son vaisseau. Le Mandalorien affronta la mère dans la boue, fut projeté au sol et faillit être tué malgré son beskar. C'est Grogu qui le sauva en utilisant la Force pour soulever la bête dans les airs, révélant ses pouvoirs pour la première fois. Le mudhorn est devenu depuis le symbole du clan formé par Din et l'enfant.",
    "nom": "Mudhorn",
    "presentation": "Le mudhorn est une bête énorme des marais, au corps massif couvert d'une peau grise et boueuse, presque semblable à une carapace de pierre. Sa tête large porte une corne unique, longue et recourbée, au centre du front, ainsi que deux défenses latérales. Ses petits yeux sont enfoncés sous des bourrelets de peau épaisse. Quatre pattes courtes et puissantes soutiennent son poids considérable. Quand il charge, la boue éclabousse autour de lui et sa corne peut transpercer une armure ou renverser un véhicule léger. Planète : Arvala-7."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Pattes acérées, chélicères, toiles et carapace quasi impénétrable — vit sur Atollon",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les kryknas peuplent les plaines de corail d'Atollon, planète où l'escadron Phoenix installa sa base rebelle. Elles attaquèrent les rebelles dès leur arrivée, capturant plusieurs soldats dans leurs toiles. Les blasters ricochaient sur leur carapace, ce qui rendait les affrontements très dangereux. Kanan Jarrus et Ezra Bridger apprirent, avec l'aide du Bendu, à apaiser leur peur pour que les créatures cessent de les percevoir comme des proies. Plus tard, lors de l'attaque de Thrawn, les kryknas semèrent aussi le chaos parmi les troupes impériales, prouvant qu'elles ne servaient aucun camp. Leur toile peut retenir un humain adulte pendant des heures, et les rebelles durent installer des balises sonores pour les tenir à distance du campement principal.",
    "nom": "Krykna",
    "presentation": "La krykna est une araignée géante d'Atollon, au corps segmenté couvert d'une carapace beige et brune presque impossible à percer. Huit longues pattes articulées, terminées par des pointes acérées, lui permettent de courir très vite sur le sol rocailleux. Sa tête porte plusieurs yeux sombres et des chélicères redoutables. Le dessous de son abdomen, plus mou, est son seul point faible connu. Elle tisse des toiles épaisses entre les formations de corail de la planète pour piéger ses proies et défendre son territoire Planète : Atollon."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Force immense, tempêtes d'énergie et connaissance ancestrale — vit sur Atollon",
    "categorie": "Créature",
    "citation": "Je suis celui du milieu.",
    "histoire": "Le Bendu se présente comme celui du milieu, ni Jedi ni Sith, incarnation de l'équilibre entre lumière et obscurité. Il vivait sur Atollon bien avant l'arrivée des rebelles et rencontra Kanan Jarrus, aveugle depuis son duel contre Maul, qu'il aida à percevoir le monde autrement grâce à la Force. Il enseigna aussi à Ezra et Kanan comment coexister avec les kryknas. Lorsque Thrawn attaqua la base rebelle, le Bendu, furieux d'être dérangé, déchaîna une tempête de Force dévastatrice contre les deux camps, avant de disparaître mystérieusement, laissant derrière lui une prophétie sur la mort de Thrawn. Sa prophétie sur Thrawn, prononcée avant de disparaître, se réalisa des années plus tard lorsque les purrgils emportèrent le grand amiral loin de Lothal.",
    "nom": "Bendu",
    "presentation": "Le Bendu est un être immense et ancien, au corps massif couvert d'une peau grise et ridée, presque confondu avec les rochers et les coraux d'Atollon lorsqu'il se repose. Sa tête large porte une barbe de longs poils blancs, des yeux sombres et profonds, et des oreilles pointues. Ses bras énormes se terminent par de grandes mains à quatre doigts. Il se déplace lentement, avec une présence calme et écrasante, et sa voix grave semble résonner dans tout le paysage quand il parle Planète : Atollon."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Pouvoirs quasi divins sur la Force, métamorphose et visions — vit sur Mortis",
    "categorie": "Créature",
    "citation": "Tu es l'Élu.",
    "histoire": "Sur la planète Mortis, Anakin, Obi-Wan et Ahsoka rencontrèrent cette famille qui incarnait la Force elle-même : la Fille pour le côté lumineux, le Fils pour le côté obscur, et le Père pour l'équilibre entre les deux. Le Père voulait qu'Anakin prenne sa place pour contenir ses enfants, mais le Fils chercha à corrompre le Jedi en lui montrant son avenir de Dark Vador. La Fille mourut en protégeant le Père, puis transféra sa vie à Ahsoka. Le Père se sacrifia pour affaiblir le Fils, qu'Anakin tua ensuite. Mortis reste l'un des plus grands mystères de la Force. Certains Jedi pensent que Mortis n'était pas une vraie planète, mais un lieu de la Force où le temps et l'espace obéissaient à d'autres règles.",
    "nom": "Mortis (les êtres)",
    "presentation": "Les êtres de Mortis sont trois entités quasi divines : le Père, vieillard immense à la barbe blanche et aux yeux fatigués ; le Fils, silhouette sombre aux yeux rouges et aux traits anguleux ; et la Fille, être lumineux aux cheveux verts et à la peau pâle éclatante. Ils peuvent changer de forme, le Fils devenant une gargouille ailée et la Fille un griffon majestueux. Leur présence déforme le paysage de Mortis, où le jour et la nuit alternent selon leur équilibre Planète : Mortis."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Taille colossale, tentacules et voyage hyperspatial naturel — vit sur l'espace profond, entre les étoiles",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les purrgils voyagent en troupeaux à travers la galaxie et sont capables de passer en hyperespace par des moyens naturels, ce qui aurait inspiré les premiers voyageurs hyperspatiaux. Ezra Bridger développa un lien particulier avec eux grâce à la Force, après les avoir protégés des mineurs de gaz. Lors de la libération de Lothal, il les appela à l'aide : le troupeau encercla le destroyer Chimaera de Thrawn et l'emporta, avec Ezra à bord, vers une destination inconnue dans les Régions Inconnues. Des années plus tard, les purrgils revinrent près de Peridea, liés au destin d'Ezra et de Thrawn. Les marins de l'espace les considèrent comme un signe de chance, et les blesser est très mal vu dans de nombreux ports de la Bordure Extérieure.",
    "nom": "Purrgil",
    "presentation": "Le purrgil est une immense baleine de l'espace, au corps allongé et fuselé, couvert d'une peau gris-bleu marquée de motifs lumineux. Sa tête massive porte de grands yeux doux et une bouche énorme, tandis que de longues nageoires et des tentacules bordent son corps. Des excroissances lumineuses le long de ses flancs brillent lorsqu'il se prépare à passer en hyperespace. Malgré sa taille comparable à un vaisseau capital, il se déplace avec une grâce lente et majestueuse dans le vide spatial. Planète : l'espace profond, entre les étoiles."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Gueule géante dentée et sucs digestifs — vit sur les champs d'astéroïdes, comme celui de Hoth",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les exogorths s'installent dans les cavernes des champs d'astéroïdes, attendant qu'une proie passe à portée de leur gueule. Pendant la fuite de Hoth, Han Solo pilota le Faucon Millenium dans une grotte du champ d'astéroïdes de Hoth, ignorant qu'il s'agissait de l'estomac d'un exogorth. Alerté par les mynocks et l'humidité étrange, l'équipage comprit son erreur lorsque le sol se mit à trembler. Le Faucon s'échappa de justesse entre les dents du monstre qui se refermaient. Ces créatures rappellent que même le vide de l'espace abrite des prédateurs gigantesques et patients. Sa digestion est si lente que des épaves entières peuvent rester des années dans son ventre avant d'être complètement dissoutes par ses sucs acides.",
    "nom": "Exogorth",
    "presentation": "L'exogorth, ou limace de l'espace, est un ver colossal vivant dans les astéroïdes, long de plusieurs centaines de mètres. Son corps cylindrique et segmenté, de couleur brunâtre, se termine par une gueule circulaire bordée de dents acérées, assez grande pour avaler un vaisseau entier. Sa peau épaisse résiste au vide spatial et aux impacts. À l'intérieur de son ventre, l'humidité et les sucs digestifs créent un environnement hostile où de petits parasites comme les mynocks trouvent refuge. Planète : les champs d'astéroïdes, comme celui de Hoth."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Ventouse dentaire, drainage d'énergie et morsures de câbles — vit sur les champs d'astéroïdes et les coques de vaisseaux",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les mynocks infestent les champs d'astéroïdes et les zones où passent de nombreux vaisseaux, attirés par leurs sources d'énergie. Ils vivent souvent à l'intérieur des exogorths, profitant de la chaleur de leur ventre. Pendant la fuite de Hoth, plusieurs mynocks s'accrochèrent au Faucon Millenium caché dans une grotte, rongeant ses câbles extérieurs. Leia, Han et Chewbacca sortirent les chasser, ce qui leur permit de découvrir qu'ils se trouvaient dans l'estomac d'un exogorth. Pour les équipages, une infestation de mynocks est un danger sérieux, capable de désactiver un vaisseau en plein vol. Les mécaniciens vérifient toujours les coques après un passage en champ d'astéroïdes, car un seul mynock oublié peut provoquer une panne en plein hypersaut.",
    "nom": "Mynock",
    "presentation": "Le mynock est un petit parasite de l'espace, au corps mou et grisâtre, doté d'ailes membraneuses qui lui permettent de voler dans le vide et dans les atmosphères. Sa tête porte de grands yeux et une bouche en forme de ventouse, entourée de dents, avec laquelle il se fixe aux coques des vaisseaux. Il se nourrit d'énergie, rongeant les câbles et drainant les systèmes électriques. En groupe, les mynocks s'accrochent aux vaisseaux comme des chauves-souris, provoquant pannes et courts-circuits. Planète : les champs d'astéroïdes et les coques de vaisseaux."
  },
  {
    "affiliation": "Cartels",
    "arme": "Griffes, dents et rire strident déstabilisant — vit sur Kowak",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Originaires de Kowak, ces créatures sont souvent adoptées comme animaux de compagnie par les criminels et les excentriques de la galaxie, malgré leur caractère sournois et leur rire incessant. Le plus célèbre est Salacious B. Crumb, le bouffon de Jabba le Hutt, qui se moquait des prisonniers et des visiteurs du palais. D'autres singes-lézards ont été vus dans des cantinas et des repaires de pirates. Ils sont intelligents, voleurs et difficiles à dresser, mais leur présence apporte une touche de chaos comique partout où ils passent, surtout lorsqu'ils rient des malheurs des autres. Leur rire a déjà provoqué des bagarres dans des cantinas, car personne n'aime être moqué par une créature perchée sur l'épaule d'un contrebandier ivre.",
    "nom": "Kowakian monkey-lizard",
    "presentation": "Le singe-lézard kowakian est une petite créature au corps maigre et voûté, couvert d'une peau brunâtre et ridée. Sa tête disproportionnée porte de grandes oreilles pointues, des yeux globuleux et un long museau rempli de dents pointues, figé dans un rictus moqueur. Ses bras longs et fins se terminent par des griffes, et une queue fine lui sert à s'accrocher. Il pousse des rires aigus et stridents qui semblent se moquer de tout le monde, ce qui en fait un animal de compagnie aussi amusant qu'insupportable. Planète : Kowak."
  },
  {
    "affiliation": "Cartels",
    "arme": "Griffes, dents, agilité et moqueries incessantes — vit sur Tatooine, au palais de Jabba",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Crumb servait de bouffon et d'animal de compagnie à Jabba le Hutt dans son palais de Tatooine. Il se moquait des visiteurs, riait de Han Solo prisonnier de la carbonite et harcelait C-3PO, dont il tenta d'arracher un œil pendant la bataille de la fosse du Sarlacc. Jabba appréciait son rire cruel, qui ponctuait les exécutions et les humiliations de la cour. Crumb mourut lorsque Leia étrangla Jabba et que la barge à voiles Khetanna explosa au-dessus du désert. Malgré sa petitesse, il reste l'un des visages les plus mémorables de la cour du Hutt. Les autres membres de la cour le détestaient, mais personne n'osait le chasser, de peur de déplaire à Jabba qui riait toujours avec lui.",
    "nom": "Salacious Crumb espèce",
    "presentation": "Salacious B. Crumb est un singe-lézard kowakian au corps chétif, à la peau brune et plissée, toujours perché près du trône de Jabba. Ses grandes oreilles, ses yeux jaunes exorbités et son museau denté lui donnent une expression de moquerie permanente. Il porte parfois de petits vêtements ou des bijoux volés. Agile et rapide, il grimpe partout, tire les queues, vole de la nourriture et éclate de son rire aigu dès que quelqu'un souffre ou se ridiculise devant son maître. Planète : Tatooine, au palais de Jabba."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Reproduction fulgurante et dégâts aux câbles — vit sur les mondes marécageux de la Bordure Extérieure",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Originaire de mondes marécageux, le gizka est devenu une espèce invasive redoutée des voyageurs, car un seul couple peut engendrer des dizaines de petits en quelques jours. Pendant l'ère de l'Ancienne République, Revan en découvrit une infestation à bord de l'Ebon Hawk, embarquée lors d'une escale, et dut trouver un moyen de s'en débarrasser avant qu'ils ne rongent les câbles du vaisseau. Certains marchands les vendent comme animaux de compagnie bon marché, sans prévenir leurs clients de leur reproduction explosive. Malgré leur air innocent, les gizkas sont un véritable fléau logistique dans toute la galaxie. Des affiches dans les spatioports préviennent les voyageurs de vérifier leurs soutes, sous peine de retrouver leur vaisseau envahi en pleine traversée hyperspatiale.",
    "nom": "Gizka",
    "presentation": "Le gizka est un petit amphibien au corps rond et mou, couvert d'une peau lisse verdâtre ou brune, tachetée de motifs plus sombres. Ses grands yeux globuleux, placés sur le dessus de sa tête, lui donnent un air constamment surpris. Ses pattes palmées et sa queue courte lui permettent de nager et de sauter avec agilité. Il pousse de petits cris aigus et se reproduit à une vitesse stupéfiante, envahissant rapidement les vaisseaux, les stations et les maisons où on l'introduit par accident. Planète : les mondes marécageux de la Bordure Extérieure."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Crocs, cornes, griffes et chasse en meute — vit sur Dantooine",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les chiens kath vivent notamment sur Dantooine, où ils rôdent dans les plaines autour des fermes et des ruines de l'enclave Jedi. À l'époque de l'Ancienne République, ils attaquaient les colons et les voyageurs isolés, et les Jedi en formation devaient parfois les affronter lors de leurs épreuves. Certaines meutes, menées par des mâles dominants particulièrement agressifs, terrorisaient des villages entiers. Malgré leur dangerosité, des chasseurs les dressent comme chiens de garde et de chasse, car ils sont loyaux une fois leur respect gagné. Leur présence rappelle que Dantooine, paisible en apparence, reste une planète sauvage. Les fermiers de Dantooine construisent des enclos renforcés et gardent des blasters à portée de main lorsque les hurlements des meutes se rapprochent la nuit.",
    "nom": "Kath hound",
    "presentation": "Le chien kath est un prédateur quadrupède au corps musclé, couvert d'un pelage court brun ou gris et de plaques osseuses sur le dos et la tête. Sa mâchoire puissante est bordée de crocs, et deux cornes recourbées ornent son crâne, lui donnant un air de bête de guerre. Ses pattes se terminent par des griffes solides adaptées aux plaines et aux forêts. Il chasse en meute, communiquant par grognements et aboiements graves, et peut être apprivoisé par des chasseurs patients. Planète : Dantooine."
  },
  {
    "affiliation": "Sith",
    "arme": "Griffes colossales, crocs, résistance à la Force — vit sur Korriban et Kashyyyk",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Créés ou corrompus par les anciens Sith, les terentateks se nourrissent du sang des utilisateurs de la Force, qu'ils traquent instinctivement. Pendant l'Ancienne République, ils infestaient les tombes de Korriban et les zones sombres de Kashyyyk, où ils avaient tué de nombreux Jedi. L'Ordre lança de grandes chasses pour les exterminer, car un seul terentatek pouvait massacrer une équipe de chevaliers. Revan en affronta plusieurs pendant sa quête de la Forge Stellaire. Leur résistance à la Force en faisait des armes vivantes idéales contre les Jedi, et leur simple existence témoigne des horreurs laissées par les Sith. Encore aujourd'hui, les ruines sith les plus profondes sont évitées par les pillards, qui craignent de réveiller une de ces bêtes endormies depuis des millénaires.",
    "nom": "Terentatek",
    "presentation": "Le terentatek est un monstre immense, au corps massif couvert d'une peau épaisse et de plaques osseuses, hérissé de pointes le long du dos. Sa tête énorme, presque sans cou, s'ouvre sur une gueule remplie de crocs démesurés, sous de petits yeux cruels. Ses bras gigantesques se terminent par des griffes capables de déchirer le métal. Sa peau résiste à la Force, rendant les pouvoirs Jedi presque inutiles contre lui. Il dégage une présence sombre et affamée que les utilisateurs de la Force ressentent de loin. Planète : Korriban et Kashyyyk."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Griffes tranchantes, mâchoire dentée et bonds rapides — vit sur Dathomir",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les nydaks hantent les marais et les forêts de Dathomir, planète des Sœurs de la Nuit, où ils comptent parmi les prédateurs les plus redoutés. Cal Kestis en affronta plusieurs lors de ses expéditions sur la planète, alors qu'il cherchait les secrets des Zeffo et fuyait les Inquisiteurs. Le nydak alpha, plus grand et plus agressif que les autres, gardait certaines zones des ruines. Même les Sœurs de la Nuit respectent ces créatures et évitent leurs territoires de chasse. Sur Dathomir, chaque pas dans la brume peut réveiller un nydak affamé, ce qui rend la planète aussi dangereuse que ses sorcières.",
    "nom": "Nydak",
    "presentation": "Le nydak est un prédateur bipède des forêts de Dathomir, au corps élancé mais musclé, couvert d'une peau sombre et de plaques osseuses. Sa tête allongée porte une mâchoire dentée et des yeux perçants adaptés à la pénombre des marais. Ses longs bras se terminent par des griffes tranchantes, et ses pattes puissantes lui permettent de bondir entre les arbres. Il se déplace en silence, presque invisible dans la brume rouge de Dathomir, avant de fondre sur sa proie avec une rapidité terrifiante Planète : Dathomir."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Griffes fouisseuses et fuite rapide dans les terriers — vit sur Bogano",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les boglings vivent dans les plaines et les marécages de Bogano, planète reculée où les Zeffo avaient caché un holocron Jedi. Cal Kestis en rencontra plusieurs pendant son exploration, et l'un d'eux, particulièrement curieux, monta à bord du Mantis et devint la mascotte officieuse de l'équipage. Les boglings creusent des réseaux de terriers qui parsèment le paysage et servent parfois de raccourcis ou de cachettes. Inoffensifs, ils se nourrissent de plantes et de petits insectes. Leur présence douce contraste avec les dangers de Bogano, comme les oggdos et les créatures des marais profonds. Les boglings sont si discrets que beaucoup de visiteurs quittent Bogano sans en avoir vu un seul, malgré leurs terriers visibles partout dans les plaines.",
    "nom": "Bogling",
    "presentation": "Le bogling est une petite créature fouisseuse de Bogano, au corps rond couvert d'une fourrure brune et épaisse, avec de grandes oreilles et de petits yeux noirs curieux. Ses pattes courtes sont munies de griffes adaptées pour creuser la terre et se faufiler dans les terriers. Il possède une queue touffue et un museau pointu qui renifle constamment à la recherche de nourriture. Timide mais espiègle, il observe les visiteurs de loin avant de disparaître dans ses galeries souterraines au moindre bruit suspect Planète : Bogano."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Incisives, griffes et attaques en groupe — vit sur Bogano et les marais des bas-fonds",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les rats des marais infestent les zones humides, les égouts et les niveaux inférieurs des cités de nombreuses planètes. Sur Bogano et d'autres mondes marécageux, ils rôdent près des installations abandonnées, attirés par les déchets et les réserves de nourriture. Cal Kestis en croisa dans les tunnels et les zones inondées pendant ses explorations. En groupe, ils peuvent harceler un voyageur isolé et transmettre des maladies. Les habitants des bas-fonds les chassent parfois pour leur viande, faute de mieux. Leur prolifération est le signe d'un lieu abandonné ou mal entretenu. Leur présence attire aussi des prédateurs plus grands, ce qui rend les zones infestées encore plus dangereuses pour les voyageurs imprudents et les enfants égarés.",
    "nom": "Bog rat",
    "presentation": "Le rat des marais est un rongeur trapu au corps couvert d'une fourrure sombre et humide, avec une longue queue nue et des dents incisives proéminentes. Ses yeux brillent dans l'obscurité des tunnels et des égouts où il vit en colonies. Ses pattes griffues lui permettent de grimper aux parois et de nager dans les eaux stagnantes. Plus grand qu'un rat ordinaire, il peut atteindre la taille d'un petit chien et devient agressif lorsqu'il défend son nid ou sa nourriture. Planète : Bogano et les marais des bas-fonds."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Morsure venimeuse, griffes et embuscades — vit sur Zeffo et les ruines rocheuses",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les scazz vivent dans les zones rocheuses et les ruines de plusieurs planètes, notamment les environnements arides et les anciennes installations abandonnées. Cal Kestis en affronta sur Zeffo et d'autres mondes pendant sa quête, souvent en petits groupes tapis dans les passages étroits. Leur morsure peut empoisonner lentement leurs victimes, ce qui les rend dangereux même après le combat. Les chasseurs locaux les évitent ou les piègent pour leurs écailles. Discrets et patients, les scazz illustrent les dangers ordinaires des planètes sauvages, loin des grandes batailles de la galaxie. Les chasseurs de primes les utilisent parfois comme chiens de garde dans les ruines, en les laissant affamés près des entrées secrètes de leurs repaires.",
    "nom": "Scazz",
    "presentation": "Le scazz est un reptile prédateur au corps bas et allongé, couvert d'écailles sombres et de plaques dorsales hérissées de pointes. Sa tête triangulaire porte des yeux jaunes et une mâchoire garnie de dents recourbées vers l'intérieur, idéales pour retenir ses proies. Ses quatre pattes musclées se terminent par des griffes qui lui permettent de grimper aux rochers et aux murs des ruines. Il chasse en embuscade, immobile comme une statue, avant de bondir d'un coup sec sur tout ce qui passe à portée. Planète : Zeffo et les ruines rocheuses."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Force colossale, griffes et lancer de rochers de glace — vit sur Zeffo",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les jotaz vivent dans les hauteurs enneigées de Zeffo, ancienne planète des Zeffo, où ils défendent leur territoire contre tout intrus. Cal Kestis en affronta un dans les grottes glacées pendant sa recherche des tombes zeffo, alors que l'Empire fouillait aussi la planète. La créature lançait des blocs de glace et chargeait avec une force capable de briser les parois rocheuses. Les habitants de Zeffo racontaient des histoires de jotaz dévorant les voyageurs perdus dans les tempêtes. Rare et solitaire, le jotaz est l'un des prédateurs les plus impressionnants des mondes froids de la Bordure Extérieure. Ses empreintes dans la neige, larges comme des boucliers, suffisent à faire rebrousser chemin aux explorateurs les plus courageux des montagnes de Zeffo.",
    "nom": "Jotaz",
    "presentation": "Le jotaz est un géant bipède des montagnes glacées de Zeffo, au corps immense couvert d'une fourrure épaisse et de plaques de glace. Sa tête massive, presque sans cou, porte de petits yeux et une mâchoire énorme garnie de crocs. Ses bras démesurés, terminés par des mains griffues, peuvent arracher des rochers et les lancer sur ses ennemis. Sa peau épaisse et sa fourrure le protègent du froid extrême et des tirs de blaster, ce qui en fait un adversaire redoutable même pour un Jedi Planète : Zeffo."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Cornes massives et charge de tout son poids — vit sur Zeffo",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les phillaks paissent dans les vallées et les plaines de Zeffo, où les colons les chassaient autrefois pour leur viande et leur cuir. Pendant l'occupation impériale de la planète, les troupeaux furent perturbés par les excavations et les patrouilles, rendant les animaux plus agressifs. Cal Kestis en croisa plusieurs pendant son exploration des ruines zeffo, et dut éviter leurs charges. Les phillaks vivent en petits groupes familiaux et défendent leurs petits avec acharnement. Malgré leur taille, ce sont des proies pour les prédateurs des montagnes, comme les jotaz, dans l'équilibre fragile de Zeffo. Les troupeaux suivent les mêmes routes saisonnières depuis des générations, creusant des sentiers que les voyageurs utilisent pour traverser les plaines en sécurité relative.",
    "nom": "Phillak",
    "presentation": "Le phillak est un herbivore massif des plaines de Zeffo, au corps trapu couvert d'une peau épaisse gris-brun et de plaques osseuses sur le dos. Sa tête large porte deux grandes cornes recourbées et une mâchoire adaptée pour brouter les plantes dures des zones froides. Ses quatre pattes courtes et puissantes soutiennent son poids considérable. D'ordinaire paisible, il devient dangereux lorsqu'il se sent menacé : il baisse la tête, gratte le sol et charge avec une force capable de renverser un véhicule léger Planète : Zeffo."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Gueule immense, langue collante et bonds amphibies — vit sur Bogano",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les oggdos chassent dans les marécages de Bogano, tapis dans l'eau trouble en attendant qu'une proie s'approche du bord. Cal Kestis affronta l'oggdo Bogdo, un spécimen particulièrement énorme, dans une grotte de la planète, lors de ses premières explorations après la chute de l'Ordre Jedi. La créature faillit le dévorer, et le jeune Jedi dut fuir avant de revenir mieux préparé. Les oggdos sont redoutés des rares visiteurs de Bogano, car ils attaquent sans prévenir, même les créatures plus grandes qu'eux. Leur appétit insatiable en fait les rois des marais de la planète. Les rares habitants de Bogano marquent les mares dangereuses avec des pierres peintes, pour avertir les enfants de ne jamais s'approcher de l'eau trouble.",
    "nom": "Oggdo",
    "presentation": "L'oggdo est un amphibien prédateur des marais de Bogano, au corps massif et visqueux, couvert d'une peau verdâtre tachetée de motifs sombres. Sa tête énorme, presque aussi large que son corps, s'ouvre sur une gueule immense bordée de dents pointues, sous de petits yeux perchés sur le dessus du crâne. Ses pattes courtes et palmées lui permettent de bondir hors de l'eau avec une rapidité surprenante. Il peut projeter sa longue langue collante pour attraper ses proies à distance et les tirer vers sa gueule Planète : Bogano."
  },
  {
    "nom": "Arkaniens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires d'Arkania, planète froide des Colonies recouverte de mines et de laboratoires, les Arkaniens sont des humanoïdes élancés à la peau pâle, aux cheveux blancs et aux yeux presque sans iris. Leurs oreilles pointues et leurs quatre doigts griffus trahissent une lignée modifiée par des siècles de génétique. Fiers, méthodiques et souvent condescendants, ils portent des vêtements sobres de scientifiques. Leur réputation de généticiens brillants mais sans scrupules les précède dans toute la galaxie, des universités de Coruscant aux cliniques clandestines des bordures.",
    "histoire": "Sur Arkania, les grandes familles firent de la manipulation génétique un art et un commerce, créant des sous-espèces servantes et vendant leurs talents aux plus offrants. La République toléra longtemps leurs laboratoires tant qu'ils fournissaient médecins et chercheurs. Pendant la Guerre des Clones, des Arkaniens travaillèrent sur des projets militaires secrets, puis l'Empire recruta leurs biologistes pour ses programmes d'expérimentation. Après la chute impériale, beaucoup se réfugièrent dans la clandestinité, poursuivis pour leurs crimes ou recherchés pour leur savoir. Leur planète reste un symbole de science sans éthique, admirée et redoutée à la fois. Leur nom reste associé aux expériences interdites, aux clones ratés et aux fortunes bâties sur la modification du vivant sans jamais demander son avis.",
    "arme": "Planète d'origine : Arkania — génétique avancée, médecine expérimentale, griffes et vision adaptée à la lumière vive",
    "citation": ""
  },
  {
    "nom": "Balosars",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Originaires de Balosar, monde industriel pollué du Noyau, les Balosars sont des humanoïdes à la peau pâle ou olivâtre, aux cheveux sombres et à deux antennes rétractiles sur le crâne. Ces antennes perçoivent les vibrations et les émotions, ce qui les rend difficiles à tromper. Minces, nerveux et souvent marqués par la vie des bas-fonds, ils portent des tenues usées de contrebandiers ou d'ouvriers. Leur planète empoisonnée les a rendus résistants aux toxines, mais aussi cyniques envers les promesses des puissants.",
    "histoire": "Balosar fut ravagée par l'industrie et les déchets toxiques, poussant des générations de Balosars vers l'exil, la contrebande et les petits trafics. Elan Sleazebaggano tenta de vendre des bâtons de la mort à Obi-Wan Kenobi dans les bas-fonds de Coruscant, image typique de leur réputation. Sous l'Empire, leurs antennes sensibles en firent des informateurs et des escrocs recherchés par les cartels. Malgré cette image, beaucoup de Balosars cherchent simplement une vie meilleure loin des usines de leur monde natal, entre débrouillardise et survie quotidienne. Leur humour noir et leur débrouillardise en font des compagnons de route appréciés, à condition de surveiller son portefeuille et ses secrets.",
    "arme": "Planète d'origine : Balosar — antennes sensorielles, résistance aux toxines, talent pour la contrebande",
    "citation": "Tu veux acheter des bâtons de la mort ?"
  },
  {
    "nom": "Besalisks",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires d'Ojom, planète glacée de la Bordure Médiane, les Besalisks sont de massifs humanoïdes à quatre bras, au ventre imposant, à la peau rugueuse et à une crête osseuse sur le crâne. Leur visage large, leurs yeux petits et leur mâchoire puissante leur donnent un air bourru, souvent trompeur. Ils portent des vêtements simples de cuisiniers, de mécaniciens ou de commerçants. Leurs quatre bras leur permettent de travailler vite et de porter de lourdes charges, qualité appréciée dans les cantinas et les ateliers de la galaxie.",
    "histoire": "Peuple d'Ojom, les Besalisks essaimèrent comme restaurateurs, mécaniciens et marchands, leur force et leur endurance faisant merveille dans les métiers manuels. Dexter Jettster, ancien prospecteur devenu cuisinier sur Coruscant, aida Obi-Wan Kenobi à identifier un dart kaminoen grâce à ses voyages. Pendant la Guerre des Clones, beaucoup servirent dans la logistique républicaine. Sous l'Empire, leur discrétion et leurs réseaux de cantinas en firent des informateurs précieux pour la Rébellion. Chaleureux malgré leur carrure, ils restent des hôtes réputés dans toute la galaxie. On les reconnaît aussi à leur rire tonitruant, à leur appétit légendaire et à leur façon de traiter les inconnus comme de vieux amis.",
    "arme": "Planète d'origine : Ojom — quatre bras, grande force physique, endurance au froid",
    "citation": ""
  },
  {
    "nom": "Cathar",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Originaires de Cathar, planète de savanes et de cités-arbres de la Bordure Extérieure, les Cathar sont des félins humanoïdes au pelage rayé ou tacheté, aux oreilles pointues et aux yeux fendus dorés ou verts. Leur museau court, leurs crocs et leurs griffes rétractiles rappellent leurs ancêtres prédateurs. Agiles et fiers, ils portent des tenues de guerriers ou de Jedi, souvent ornées de motifs claniques. Leur culture de clans, de chasse et d'honneur forge des combattants loyaux, mais aussi des tempéraments passionnés difficiles à contenir.",
    "histoire": "Cathar fut dévastée par les Mandaloriens pendant les guerres mandaloriennes, massacre qui marqua durablement son peuple et nourrit sa méfiance envers les conquérants. Des Cathar devinrent Jedi, comme Juhani, compagne de Revan, prouvant leur lien fort avec la Force. Pendant la Guerre des Clones, leurs guerriers servirent la République, puis beaucoup rejoignirent la Rébellion contre l'Empire. Leur société de clans resta soudée malgré les invasions. Aujourd'hui, Cathar symbolise la résilience : un peuple félin qui refuse de plier, fidèle à ses terres et à son honneur. Leurs chants de clan, leurs danses de chasse et leurs rites d'ancêtres continuent de transmettre cette fierté aux jeunes générations de Cathar.",
    "arme": "Planète d'origine : Cathar — griffes, agilité féline, sens aiguisés et culture guerrière de clans",
    "citation": ""
  },
  {
    "nom": "Chagrians",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Originaires de Champala, planète océanique des Colonies, les Chagrians sont des humanoïdes amphibiens à la peau bleue, aux deux cornes recourbées sur le crâne et aux longs tentacules pendant de chaque côté de la bouche. Leurs yeux sombres et leur posture digne leur donnent une allure de diplomates nés. Ils portent de riches robes sénatoriales aux couleurs profondes. Adaptés à la vie aquatique comme terrestre, ils nagent avec aisance et respirent aussi bien dans l'eau que dans l'air, héritage direct des océans de Champala.",
    "histoire": "Champala entra tôt dans la République et ses Chagrians devinrent sénateurs, administrateurs et conseillers écoutés. Mas Amedda, vice-chancelier sous Palpatine, incarna leur présence au sommet du pouvoir, servant la République puis l'Empire avec une loyauté calculée. Leur culture valorise la patience, le protocole et la mémoire des marées, qualités utiles en politique. Pendant les guerres, Champala resta relativement épargnée, protégée par son importance administrative. Après la chute de l'Empire, les Chagrians aidèrent à reconstruire les institutions, fidèles à leur tradition de service public et de diplomatie. Leur calme légendaire en pleine crise a souvent évité des guerres, et leurs archives océaniques conservent des siècles de traités et de marées.",
    "arme": "Planète d'origine : Champala — amphibies, nageurs experts, diplomates et administrateurs réputés",
    "citation": ""
  },
  {
    "nom": "Clawdites",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Originaires de Zolan, planète de la Bordure Extérieure aux cités de pierre, les Clawdites sont des humanoïdes métamorphes à la peau rugueuse verdâtre, aux yeux sombres et aux traits reptiliens. Leur don le plus célèbre est de changer d'apparence : visage, taille et silhouette peuvent imiter presque n'importe quel humanoïde. Au repos, leurs écailles et leurs griffes révèlent leur vraie nature. Cette capacité fait d'eux des espions, assassins et chasseurs de primes redoutés, mais aussi un peuple souvent méprisé, accusé de n'avoir aucun visage véritable.",
    "histoire": "Sur Zolan, les Clawdites furent longtemps dominés par d'autres espèces, et leur métamorphose devint un outil de survie puis de vengeance. Zam Wesell, chasseuse de primes engagée pour assassiner Padmé Amidala, montra l'efficacité et les limites de leur don face à un Jedi. Sous l'Empire, des Clawdites servirent d'agents infiltrés, tandis que d'autres rejoignaient les cartels. Leur histoire reste marquée par la méfiance des autres peuples. Pourtant, beaucoup aspirent à être acceptés pour ce qu'ils sont, au-delà des visages qu'ils empruntent pour survivre. Certains finissent par oublier leur visage d'origine, prix terrible d'une vie passée à porter les traits et les noms des autres.",
    "arme": "Planète d'origine : Zolan — métamorphose corporelle, infiltration, espionnage et assassinat",
    "citation": ""
  },
  {
    "nom": "Falleen",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Originaires de Falleen, planète verdoyante du Noyau aux cités de marbre, les Falleen sont des humanoïdes reptiliens élégants à la peau verte ou grise, aux écailles fines et à la longue crête de cheveux sombres. Leurs yeux dorés et leurs traits fins dégagent un charme froid et calculateur. Ils sécrètent des phéromones capables d'influencer les émotions des autres espèces, atout redoutable en négociation. Fiers de leur beauté et de leur intelligence, ils portent des tenues raffinées de princes marchands et de dirigeants de syndicats criminels.",
    "histoire": "Falleen produisit des aristocrates et des criminels de haut vol, dont le prince Xizor, chef du Soleil Noir et rival de Dark Vador à la cour de l'Empereur. Leur société hiérarchisée valorise le contrôle de soi, la patience et les plans à très long terme. Pendant la Guerre des Clones, leur planète subit des expériences séparatistes qui tuèrent des milliers de Falleen, nourrissant une rancune durable. Sous l'Empire, leurs réseaux d'influence prospérèrent dans l'ombre. Les Falleen restent des joueurs redoutables, persuadés que la galaxie se gouverne par le charme et la manipulation. Leur patience est leur arme favorite : un Falleen peut attendre des décennies le moment exact pour placer le pion qui fera tomber un empire.",
    "arme": "Planète d'origine : Falleen — phéromones d'influence, charme calculateur, réseaux criminels et politiques",
    "citation": ""
  },
  {
    "nom": "Gands",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Originaires de Gand, planète brumeuse de la Bordure Extérieure à l'atmosphère d'ammoniac, les Gands sont des insectoïdes humanoïdes à la carapace chitineuse, aux grands yeux à facettes et aux antennes sensibles. Leur respiration exige un masque hors de leur monde, ce qui renforce leur image mystérieuse. Petits, agiles et silencieux, ils portent des tenues de pisteurs et de chasseurs. Leur culture interdit de prononcer son propre nom avant d'avoir accompli un exploit, coutume qui forge des traqueurs patients, humbles et d'une détermination absolue.",
    "histoire": "Sur Gand, la caste des Findsmen, pisteurs mystiques guidés par des rituels, devint célèbre dans toute la galaxie. Zuckuss, chasseur de primes engagé par Dark Vador pour traquer le Faucon Millenium, incarna leur réputation de traqueurs infaillibles. Leur société valorise l'humilité : on parle de soi à la troisième personne tant qu'on n'a pas gagné le droit d'utiliser son nom. Sous l'Empire comme sous la Nouvelle République, les Gands furent recherchés comme éclaireurs et chasseurs. Leur planète toxique reste fermée, protégeant leurs traditions ancestrales et leurs mystères. Leur rituel du nom intrigue les étrangers, mais il explique leur humilité : chez les Gands, la réputation se gagne, elle ne se proclame jamais.",
    "arme": "Planète d'origine : Gand — pisteurs Findsmen, sens insectoïdes, respiration à l'ammoniac",
    "citation": ""
  },
  {
    "nom": "Givin",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires de Yag'Dhul, planète des Colonies aux marées gravitationnelles extrêmes, les Givin sont des humanoïdes squelettiques à la peau pâle tendue sur un crâne allongé, aux orbites sombres et au nez absent. Leur apparence de squelette vivant impressionne, mais cache des esprits mathématiques exceptionnels. Ils portent des combinaisons scellées car ils peuvent survivre brièvement dans le vide spatial. Leur culture entière repose sur les mathématiques : ils calculent en permanence trajectoires, probabilités et marées, et considèrent les équations comme une forme de poésie sacrée.",
    "histoire": "Yag'Dhul, soumise aux marées de ses trois lunes, obligea les Givin à maîtriser l'astronomie et les calculs orbitaux pour survivre. Ils devinrent navigateurs, ingénieurs et calculateurs recherchés par les flottes de la République puis de l'Empire. Pendant la Guerre des Clones, leurs chantiers navals produisirent des vaisseaux pour les Séparatistes, choix qui leur coûta cher après la guerre. Leur neutralité calculée les fit souvent choisir le camp le plus probable vainqueur. Aujourd'hui, un Givin à bord reste un gage de navigation précise, même au cœur des champs d'astéroïdes les plus chaotiques. Leurs conversations déroutent les visiteurs, car ils répondent souvent par des équations, des probabilités et des calculs de trajectoire plutôt que par des mots simples.",
    "arme": "Planète d'origine : Yag'Dhul — génie mathématique, navigation orbitale, survie brève dans le vide",
    "citation": ""
  },
  {
    "nom": "Gotals",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires d'Antar 4, lune forestière de la Bordure Intérieure, les Gotals sont des humanoïdes massifs à la peau grise, au museau allongé et à deux grandes cornes coniques sur le crâne. Ces cornes perçoivent les champs électromagnétiques, leur permettant de sentir machines, émotions et même la Force à distance. Leurs yeux sombres et leur carrure imposante contrastent avec leur nature plutôt pacifique. Ils portent des tenues simples de fermiers ou de techniciens, et leur sensibilité aux ondes les rend mal à l'aise près des grandes machines.",
    "histoire": "Antar 4, colonie paisible, vit ses Gotals devenir fermiers, techniciens et parfois Jedi, leur sensibilité aux champs d'énergie facilitant la perception de la Force. Pendant la Guerre des Clones, des Gotals servirent comme éclaireurs capables de détecter droïdes et pièges électroniques. Sous l'Empire, leur don attira l'attention des Inquisiteurs, qui traquèrent les sensitifs. Beaucoup se cachèrent dans des communautés rurales loin des centres technologiques. Leur culture valorise l'harmonie avec la nature et la méfiance envers les machines bruyantes, héritage d'un sens que peu d'espèces peuvent vraiment comprendre. Près d'eux, les droïdes défaillants et les armes électroniques sont repérés avant même d'avoir pu servir, ce qui sauva bien des patrouilles républicaines.",
    "arme": "Planète d'origine : Antar 4 — cornes sensorielles détectant champs électromagnétiques et Force",
    "citation": ""
  },
  {
    "nom": "Harch",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Originaires de Secundus Ando, planète océanique de la Bordure Médiane, les Harch sont des arachnides humanoïdes à six bras, au corps velu brun ou gris et aux multiples yeux noirs brillants. Leurs chélicères, leurs pattes articulées et leur silhouette voûtée évoquent une araignée géante dressée. Malgré cette apparence effrayante, ce sont des êtres intelligents et méthodiques. Ils portent des uniformes militaires ou des tenues de techniciens adaptées à leurs nombreux membres. Leurs six bras leur permettent de piloter, tirer et réparer simultanément avec une coordination remarquable.",
    "histoire": "Secundus Ando, monde aquatique partagé avec les Aqualish, produisit des officiers et ingénieurs Harch réputés pour leur sang-froid. L'amiral Trench, commandant séparatiste aux yeux rouges et à la voix sifflante, affronta la République pendant la Guerre des Clones et survécut à plusieurs batailles. Les Harch servirent surtout la Confédération, attirés par ses promesses d'autonomie. Après la guerre, l'Empire les surveilla de près, méfiant envers leurs talents militaires. Leur peuple reste discret, préférant les profondeurs de leur planète aux projecteurs de la politique galactique et de ses intrigues. Leur regard multiple rend les embuscades presque impossibles, et leurs officiers sont réputés ne jamais paniquer, même lorsque leur vaisseau brûle autour d'eux.",
    "arme": "Planète d'origine : Secundus Ando — six bras, vision multiple, officiers et ingénieurs méthodiques",
    "citation": ""
  },
  {
    "nom": "Ishi Tib",
    "categorie": "Espèce",
    "affiliation": "Rébellion",
    "presentation": "Originaires de Tibrin, planète océanique de la Bordure Extérieure, les Ishi Tib sont des humanoïdes amphibiens à la peau verte écailleuse, au long bec osseux et aux yeux pédonculés mobiles. Leur silhouette fine et leurs mains palmées trahissent leur vie aquatique. Ils portent souvent des uniformes de pilotes ou de techniciens. Dotés d'une mémoire remarquable et d'un sens aigu du détail, ils excellent comme pilotes, mécaniciens et comptables. Leur bec émet des cliquetis expressifs, et leur culture valorise la précision, la patience et le travail bien fait.",
    "histoire": "Tibrin, monde de mers et d'îles, exporta des pilotes et techniciens Ishi Tib dans toute la galaxie. Pendant la Guerre Civile Galactique, beaucoup rejoignirent l'Alliance rebelle, pilotant chasseurs et transports avec une fiabilité légendaire. Leur planète fut occupée par l'Empire pour ses chantiers, ce qui renforça leur engagement. Après la victoire rebelle, ils servirent la Nouvelle République comme officiers et ingénieurs. Peuple discret et travailleur, les Ishi Tib ont gagné le respect des flottes galactiques par leur mémoire, leur loyauté et leur calme sous le feu. Leur bec cliquetant trahit leurs émotions malgré leur calme apparent, détail que seuls leurs amis proches savent interpréter correctement au quotidien.",
    "arme": "Planète d'origine : Tibrin — amphibiens, mémoire exceptionnelle, pilotes et techniciens précis",
    "citation": ""
  },
  {
    "nom": "Kaleesh",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Originaires de Kalee, planète aride de la Bordure Extérieure aux canyons rouges, les Kaleesh sont des humanoïdes reptiliens à la peau écailleuse rougeâtre, aux yeux dorés fendus et aux longues oreilles pointues. Ils portent traditionnellement des masques de guerre en os de créatures sacrées, ne montrant leur visage qu'à leurs proches. Minces, rapides et endurants, ils sont nés chasseurs et guerriers. Leur culture tribale valorise l'honneur, les ancêtres et la vengeance, et leurs masques racontent l'histoire de chaque famille et de chaque bataille livrée.",
    "histoire": "Kalee fut ravagée par la guerre contre les Huk, insectoïdes soutenus par la République, conflit qui forgea le général Grievous, héros kaleesh devenu cyborg séparatiste. Abandonnés par le Sénat, les Kaleesh rejoignirent massivement la Confédération pendant la Guerre des Clones. Leur planète souffrit famine et blocus, nourrissant une haine durable envers la République puis l'Empire. Après la guerre, les Kaleesh se replièrent sur leurs traditions guerrières. Leur masque reste le symbole d'un peuple fier, blessé par l'injustice, qui n'oublie ni ses morts ni ses ennemis. Leurs chants funéraires nomment chaque guerrier tombé, car oublier un ancêtre serait, pour un Kaleesh, une seconde mort bien plus honteuse.",
    "arme": "Planète d'origine : Kalee — guerriers masqués, chasseurs endurants, culture tribale de l'honneur",
    "citation": ""
  },
  {
    "nom": "Kiffar",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Originaires de Kiffu, planète de la Bordure Intérieure aux cités de pierre, les Kiffar sont des humanoïdes proches des humains, à la peau mate ou dorée, aux cheveux sombres souvent tressés et aux tatouages faciaux claniques colorés. Leurs marques, souvent jaunes ou rouges, indiquent leur clan et leur rang. Athlétiques et indépendants, ils portent des tenues de gardiens, de chasseurs de primes ou de Jedi. Beaucoup possèdent la psychométrie, don de lire les souvenirs des objets touchés, talent rare qui en fait des enquêteurs exceptionnels.",
    "histoire": "Kiffu et sa lune prison Kiffex furent gardées par les clans Kiffar, dont les Gardiens surveillaient les criminels de la galaxie. Quinlan Vos, Jedi kiffar à la psychométrie puissante, traqua les Sith pendant la Guerre des Clones au prix de grands sacrifices. Leur société clanique valorise la loyauté familiale et la justice expéditive. Sous l'Empire, des Kiffar devinrent chasseurs de primes ou résistants. Leur don de mémoire tactile reste recherché par les enquêteurs, mais aussi redouté, car il expose son porteur aux souvenirs les plus sombres des objets maudits. Leurs tatouages racontent leur clan, leurs serments et parfois leurs crimes, si bien qu'un Kiffar ne peut jamais vraiment cacher son passé.",
    "arme": "Planète d'origine : Kiffu — psychométrie, tatouages claniques, gardiens et enquêteurs nés",
    "citation": ""
  },
  {
    "nom": "Lannik",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Originaires de Lannik, planète de la Bordure Médiane aux forêts et aux cités anciennes, les Lannik sont de petits humanoïdes trapus à la peau rosée ou brunâtre, aux oreilles pointues tombantes et aux yeux vifs. Leur taille modeste cache une grande endurance et un caractère fier, parfois susceptible. Ils portent des tenues colorées de marchands, de pilotes ou de Jedi. Leur culture ancienne, riche en arts martiaux et en traditions guerrières, produit des combattants surprenants, capables de tenir tête à des adversaires deux fois plus grands qu'eux.",
    "histoire": "Lannik, membre ancien de la République, fut ravagée par des pirates et des conflits qui marquèrent son peuple. Le maître Jedi Even Piell, petit Lannik borgne au caractère de fer, siégea au Conseil Jedi et mourut en héros pendant la Guerre des Clones. Des Lannik servirent comme pilotes, espions et soldats pour la République, puis pour la Rébellion. Leur planète connut l'occupation impériale, mais leur esprit de résistance resta intact. Aujourd'hui, les Lannik sont respectés pour leur courage disproportionné et leur fidélité aux causes qu'ils choisissent de défendre. Leur petite taille trompe souvent leurs adversaires, erreur que beaucoup de pirates et de soldats impériaux ont payée très cher sur le terrain.",
    "arme": "Planète d'origine : Lannik — petits mais endurants, arts martiaux, Jedi et pilotes courageux",
    "citation": ""
  },
  {
    "nom": "Miraluka",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Originaires d'Alpheridies, planète de la Bordure Extérieure baignée par une lumière particulière, les Miraluka sont des humanoïdes presque identiques aux humains, à une différence près : ils n'ont pas d'yeux. Leurs orbites vides sont cachées par des bandeaux ou des voiles traditionnels. Ils perçoivent le monde uniquement à travers la Force, voyant les êtres vivants comme des silhouettes lumineuses. Calmes et contemplatifs, ils portent des robes simples de voyageurs ou de Jedi. Leur cécité physique est compensée par une perception spirituelle d'une finesse rare.",
    "histoire": "Alpheridies, colonisée par des Miraluka fuyant des guerres anciennes, devint un havre de méditation et d'étude de la Force. Beaucoup devinrent Jedi, comme Visas Marr, survivante de Katarr qui accompagna l'Exilée. Leur lien naturel avec la Force attira aussi les Sith, qui les traquèrent ou les corrompirent. Pendant les guerres galactiques, leurs communautés restèrent discrètes, préférant la contemplation au pouvoir. Leur culture valorise l'écoute, la patience et la vision intérieure. Un Miraluka ne voit pas les visages, mais il perçoit les intentions, ce qui en fait des juges redoutablement justes. Leur perception rend les mensonges presque transparents, car les émotions des autres brillent pour eux comme des flammes impossibles à dissimuler longtemps.",
    "arme": "Planète d'origine : Alpheridies — vision par la Force, sans yeux, sensibilité spirituelle naturelle",
    "citation": ""
  },
  {
    "nom": "Noghri",
    "categorie": "Espèce",
    "affiliation": "Empire",
    "presentation": "Originaires de Honoghr, planète de la Bordure Extérieure jadis verdoyante, les Noghri sont de petits humanoïdes trapus à la peau grise, aux yeux sombres, aux crocs saillants et aux griffes acérées. Leur silhouette voûtée et musclée, leur museau court et leur odorat prodigieux en font des prédateurs nés. Ils portent des tenues sombres de commandos et se déplacent sans bruit. Leur culture clanique repose sur l'honneur, la dette et la loyauté absolue envers ceux qui les ont aidés, valeurs qui ont façonné toute leur histoire tragique.",
    "histoire": "Honoghr fut dévastée pendant la Guerre des Clones, et Dark Vador fit croire aux Noghri que l'Empire nettoyait leur planète, s'assurant leur loyauté de commandos assassins. Rukh, garde du corps du grand amiral Thrawn, incarna leur efficacité silencieuse. Leia Organa révéla la tromperie impériale, et les Noghri se retournèrent contre l'Empire, tuant Thrawn. Libérés, ils devinrent gardes et éclaireurs pour la Nouvelle République. Leur histoire reste celle d'un peuple trompé par le mensonge, dont l'honneur finit par triompher de la manipulation des puissants. Leur odorat peut suivre une piste vieille de plusieurs jours, et leur silence en mission est devenu légendaire dans les services secrets galactiques.",
    "arme": "Planète d'origine : Honoghr — commandos furtifs, odorat prodigieux, honneur et dette de sang",
    "citation": ""
  },
  {
    "nom": "Pau'ans",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires d'Utapau, planète de la Bordure Extérieure creusée de puits géants, les Pau'ans sont de grands humanoïdes minces à la peau grise striée, au crâne allongé et aux dents pointues. Leurs yeux sombres enfoncés et leurs longues mains leur donnent une allure spectrale et aristocratique. Ils vivent très longtemps et portent de riches robes d'administrateurs. Gouvernants des cités-puits d'Utapau, ils partagent leur monde avec les petits Utai, qu'ils dirigent avec une politesse froide et une mémoire institutionnelle redoutable. Leur regard semble traverser les siècles.",
    "histoire": "Utapau, monde de sinkholes abritant des cités verticales, fut gouvernée par les Pau'ans pendant des millénaires, en symbiose avec les Utai travailleurs. Tion Medon, administrateur du port, accueillit Obi-Wan Kenobi pendant la Guerre des Clones tout en cachant la présence séparatiste. L'Empire occupa ensuite la planète pour ses ressources, et les Pau'ans négocièrent leur survie avec prudence. Leur longévité en fait des témoins précieux de l'histoire galactique. Patients, formalistes et calculateurs, ils préfèrent les accords discrets aux affrontements, protégeant leurs cités-puits par la diplomatie autant que par les armes. Leur politesse glaciale cache une mémoire parfaite des dettes, des insultes et des accords, même ceux conclus plusieurs siècles auparavant par leurs ancêtres.",
    "arme": "Planète d'origine : Utapau — très longue vie, administrateurs des cités-puits, diplomatie prudente",
    "citation": ""
  },
  {
    "nom": "Phindiens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires de Phindar, planète de la Bordure Extérieure aux paysages rocheux, les Phindiens sont de grands humanoïdes minces à la peau pâle, aux longs bras, aux yeux sombres et au crâne allongé sans cheveux. Leur silhouette gracile et leurs doigts démesurés leur donnent une élégance étrange. Ils portent des tenues simples de voyageurs ou de techniciens. Dotés d'une grande intelligence et d'une mémoire précise, ils excellent dans les sciences et la navigation. Leur culture valorise la connaissance et la liberté, marquée par une longue lutte contre la dictature.",
    "histoire": "Phindar fut opprimée par le Syndicat, régime qui effaçait la mémoire des dissidents, jusqu'à la révolte menée avec l'aide de jeunes Jedi comme Obi-Wan Kenobi. Libérés, les Phindiens devinrent voyageurs, scientifiques et pilotes, méfiants envers toute autorité. Pendant la Guerre des Clones, leur planète resta en marge, accueillant réfugiés et contrebandiers. Sous l'Empire, beaucoup rejoignirent des réseaux de résistance discrets. Leur histoire de mémoire volée puis retrouvée fait d'eux des défenseurs acharnés de la liberté de pensée, et des alliés précieux pour qui lutte contre la tyrannie. Leur lutte contre l'effacement des mémoires a fait de Phindar un refuge pour archivistes, dissidents et témoins que les tyrans voulaient faire taire.",
    "arme": "Planète d'origine : Phindar — intelligence vive, mémoire précise, navigateurs et scientifiques libres",
    "citation": ""
  },
  {
    "nom": "Rakata",
    "categorie": "Espèce",
    "affiliation": "Sith",
    "presentation": "Originaires de Lehon, planète océanique des Régions Inconnues aux ruines colossales, les Rakata sont des humanoïdes amphibies à la peau brunâtre ou verdâtre, au crâne allongé, aux yeux pédonculés sur les côtés de la tête et aux dents pointues. Leur silhouette voûtée et leurs longs doigts évoquent des prédateurs anciens. Ils furent les maîtres de l'Empire Infini, civilisation cruelle fondée sur la Force obscure. Leurs temples et machines, comme la Forge Stellaire, témoignent d'une technologie terrifiante, mêlant ingénierie avancée et rituels du côté obscur.",
    "histoire": "Il y a des millénaires, les Rakata conquirent la galaxie grâce à la Force et à la Forge Stellaire, réduisant des peuples entiers en esclavage, dont les ancêtres des humains et des Duros. Une peste et la perte de leur lien à la Force provoquèrent l'effondrement de leur Empire Infini. Revan découvrit leurs ruines sur Lehon pendant la Guerre Civile Jedi. Réduits à des tribus primitives, les Rakata survivants gardent la mémoire de leur grandeur déchue. Leur chute reste l'avertissement le plus ancien de la galaxie : le pouvoir obscur finit toujours par dévorer ses maîtres. Leurs ruines parsèment encore des mondes oubliés, et chaque artefact rakata retrouvé rappelle le prix terrible d'un pouvoir fondé sur la domination.",
    "arme": "Planète d'origine : Lehon — anciens maîtres de l'Empire Infini, technologie de la Force obscure",
    "citation": ""
  },
  {
    "nom": "Aiwha",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Kamino, l'aiwha survole les océans déchaînés et les cités sur pilotis. Cette immense créature volante possède un corps allongé de cétacé, une peau lisse gris-bleu, de longues nageoires latérales semblables à des ailes, une queue puissante et une tête étroite prolongée par un bec osseux. Ses yeux sombres perçoivent les mouvements sous la pluie permanente. Malgré sa taille impressionnante, elle glisse avec une grâce silencieuse, pousse des cris mélodieux et peut porter un cavalier kaminoen sur son dos entre les plateformes de Tipoca City.",
    "histoire": "Originaire des mers de Kamino, l'aiwha s'est adapté aux tempêtes, aux courants violents et aux longues distances séparant les rares terres émergées. Les Kaminoens l'ont apprivoisée depuis des générations pour voyager, transporter des messages et surveiller leurs installations de clonage. Obi-Wan Kenobi en aperçoit lors de son arrivée sur la planète, lorsque les cloneurs préparent l'armée de la République. L'animal n'est pas un prédateur agressif : il se nourrit de créatures marines, évite les vaisseaux et retourne fidèlement vers son maître. Sa présence renforce l'image étrange et paisible de Kamino, monde d'eau, de pluie et de secrets génétiques. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Kamino — vol océanique, grande endurance, transport de cavalier, aucun armement naturel notable.",
    "citation": ""
  },
  {
    "nom": "Akk dog",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Haruun Kal, l'akk dog rôde dans les jungles humides et les zones volcaniques. Ce reptile quadrupède massif possède une peau écailleuse vert sombre, une mâchoire puissante garnie de dents recourbées, des pattes griffues et une crête dorsale qui se hérisse lorsqu'il chasse. Ses yeux jaunes brillent dans la pénombre et son odorat repère une proie à grande distance. Fait remarquable, certains akk dogs sont sensibles à la Force et créent un lien mental avec leur maître, ce qui les rend à la fois redoutables et d'une loyauté exceptionnelle.",
    "histoire": "Les Korunnai de Haruun Kal apprivoisent parfois ces prédateurs pour garder leurs campements et traquer leurs ennemis dans la jungle. Pendant les Guerres des Clones, Mace Windu, originaire de cette planète, connaît bien leur réputation. Un akk dog lié à un utilisateur de la Force peut anticiper ses ordres, partager ses émotions et défendre son maître jusqu'à la mort. À l'état sauvage, il chasse en solitaire ou en petit groupe, attaquant par embuscade. Sa férocité a nourri de nombreuses légendes locales, où il incarne la nature indomptable de Haruun Kal. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Haruun Kal — morsure puissante, griffes, odorat fin, sensibilité possible à la Force.",
    "citation": ""
  },
  {
    "nom": "Anooba",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Tatooine, l'anooba parcourt les dunes et les canyons rocheux à la recherche de proies. Ce quadrupède prédateur possède un corps musclé couvert d'une fourrure brun sable, une tête allongée, des oreilles pointues, des yeux perçants et une mâchoire remplie de crocs. Sa queue épaisse l'aide à garder l'équilibre sur le sable, tandis que ses pattes larges évitent de s'enfoncer. Rapide, endurant et agressif lorsqu'il a faim, il ressemble à un mélange de loup, de hyène et de reptile adapté aux déserts brûlants de la Bordure Extérieure.",
    "histoire": "L'anooba chasse les petits animaux du désert et s'attaque parfois aux troupeaux des fermiers d'humidité. Les Tuskens et certains chasseurs le traquent pour sa fourrure ou le dressent comme animal de garde, mais son caractère imprévisible rend l'apprivoisement dangereux. Il supporte la chaleur grâce à ses sorties nocturnes et à sa capacité à conserver l'eau. Lors des tempêtes de sable, il se réfugie dans les grottes des canyons. Dans les récits de Tatooine, entendre son hurlement au loin annonce souvent qu'un voyageur isolé ferait mieux de rejoindre rapidement un abri. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Tatooine — course rapide, crocs, griffes, chasse nocturne dans le désert.",
    "citation": ""
  },
  {
    "nom": "Arkanian dragon",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Arkania, le dragon arkanien hante les montagnes glacées et les cavernes profondes. Cette créature reptilienne ailée possède des écailles pâles presque blanches, un long cou, une tête cornue, des dents acérées et de grandes ailes membraneuses capables de la porter au-dessus des pics enneigés. Ses yeux clairs brillent dans l'obscurité des grottes, et sa queue se termine par des pointes osseuses. Bien qu'il ne crache pas de feu comme les dragons des légendes, sa taille, sa force et son cri strident suffisent à terrifier les voyageurs imprudents.",
    "histoire": "Les Arkaniens, peuple de scientifiques et de généticiens, étudient ce dragon depuis des siècles tout en le tenant à distance de leurs laboratoires. Il se nourrit de grands mammifères montagnards et défend farouchement son territoire. Certains récits affirment que des Jedi de l'Ancienne République ont affronté ces bêtes lors de missions sur Arkania. Le dragon joue aussi un rôle symbolique dans la culture locale, représentant la puissance ancienne d'une planète tournée vers la science. Le rencontrer dans une tempête de neige reste un événement rare, dangereux et inoubliable pour les explorateurs. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Arkania — vol, griffes, morsure, queue épineuse, adaptation au froid extrême.",
    "citation": ""
  },
  {
    "nom": "Bane back spider",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Dathomir, la bane back spider tisse ses toiles dans les forêts brumeuses et les ruines anciennes. Cette araignée géante possède un abdomen renflé marqué de motifs sombres, huit longues pattes articulées, des crochets venimeux et plusieurs yeux luisants qui surveillent chaque vibration de sa toile. Son corps brun et noir se confond avec l'écorce des arbres morts. Silencieuse malgré sa taille, elle descend lentement vers sa proie, l'immobilise dans une soie résistante, puis injecte un venin paralysant avant de se nourrir dans l'obscurité humide de la planète des Sœurs de la Nuit.",
    "histoire": "Les Sœurs de la Nuit connaissent bien cette araignée et utilisent parfois son venin ou sa soie dans leurs rituels et leurs remèdes. La créature chasse les animaux de la forêt et peut menacer un humain isolé, surtout près des marais où ses toiles barrent les passages. Cal Kestis a pu croiser la faune hostile de Dathomir, monde imprégné de magie et de danger. La bane back spider n'attaque pas sans raison : elle protège son territoire et ses œufs. Son apparition silencieuse au-dessus d'un sentier suffit pourtant à faire fuir les voyageurs les plus courageux. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Dathomir — venin paralysant, toile très résistante, crochets, camouflage forestier.",
    "citation": ""
  },
  {
    "nom": "Barve",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Kashyyyk, le barve se déplace lentement dans les niveaux inférieurs de la forêt, là où la lumière traverse à peine les wroshyrs géants. Cette créature massive possède un corps trapu, une peau épaisse brun verdâtre, de courtes pattes puissantes, une tête large et de petits yeux adaptés à la pénombre. Sa bouche broie les plantes, les champignons et les restes organiques du sol forestier. Malgré son air placide, il peut charger brutalement lorsqu'il est surpris, renversant branches et petits arbres sur son passage dans les profondeurs dangereuses de Kashyyyk.",
    "histoire": "Les Wookiees respectent le barve comme un élément ancien de leur écosystème, mais évitent de descendre trop bas dans la forêt, territoire de prédateurs bien plus dangereux. Le barve contribue à nettoyer le sol en consommant la matière végétale en décomposition. Il sert aussi de proie aux grands carnivores, ce qui maintient l'équilibre fragile des niveaux inférieurs. Les chasseurs wookiees apprennent à reconnaître ses traces et ses grognements sourds. Dans les récits transmis aux jeunes, le barve rappelle que même une créature lente et herbivore peut devenir mortelle lorsqu'elle se sent acculée. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Kashyyyk — masse corporelle, charge puissante, peau épaisse, vie dans la forêt profonde.",
    "citation": ""
  },
  {
    "nom": "Boma",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Dxun, lune jungle d'Onderon, le boma charge à travers la végétation dense avec une puissance terrifiante. Ce quadrupède massif possède une peau épaisse gris-brun, une tête énorme protégée par des plaques osseuses, de petits yeux furieux, des défenses recourbées et des pattes musclées terminées par des sabots. Sa queue courte bat nerveusement avant l'attaque. Herbivore mais extrêmement territorial, il fonce tête baissée sur tout intrus, capable de renverser un soldat en armure ou de briser les barricades légères des campements installés dans la jungle de Dxun.",
    "histoire": "Les Mandaloriens établis sur Dxun ont appris à respecter le boma, qu'ils chassent parfois pour prouver leur courage. Pendant les Guerres Mandaloriennes et les conflits de l'Ancienne République, des voyageurs comme les compagnons de l'Exilée ont dû affronter ces bêtes près des tombes anciennes. Le boma se nourrit de plantes dures et défend son troupeau avec acharnement. Son cuir épais résiste aux tirs légers, ce qui oblige les chasseurs à viser les zones sensibles. Dans la culture d'Onderon, il symbolise la force brute d'une nature qui ne se laisse jamais domestiquer complètement. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Dxun — charge dévastatrice, défenses, plaques osseuses, cuir très épais.",
    "citation": ""
  },
  {
    "nom": "Cannok",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Dxun, le cannock fouille la jungle et les ruines à la recherche de nourriture. Cette créature bipède trapue possède une peau rugueuse brun verdâtre, un ventre rebondi, de courtes pattes griffues, de longs bras et une tête large dominée par une bouche pleine de dents irrégulières. Ses yeux globuleux surveillent les alentours pendant qu'il renifle le sol. Charognard opportuniste, il mange presque tout : carcasses, fruits tombés, déchets et parfois de petites proies. En groupe, les cannocks deviennent bruyants, agressifs et capables de harceler un voyageur blessé ou isolé.",
    "histoire": "Les Mandaloriens de Dxun considèrent le cannock comme une nuisance qui envahit les camps dès que de la nourriture est laissée sans surveillance. Pendant les événements de l'Ancienne République, les visiteurs de la lune d'Onderon en croisaient près des tombes sith et des anciennes installations. Malgré leur apparence comique, leurs morsures peuvent infecter les plaies et leur nombre compense leur faible taille. Ils fuient généralement les grands prédateurs comme le boma. Dans l'écosystème de Dxun, ils jouent le rôle d'éboueurs de la jungle, recyclant ce que les autres créatures abandonnent derrière elles. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Dxun — morsure, griffes, odorat développé, comportement de charognard en groupe.",
    "citation": ""
  },
  {
    "nom": "Chuba",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le chuba vit près des lacs, des marais et des rivières bordées de roseaux. Ce petit amphibien rond possède une peau lisse vert olive tachetée de brun, de grands yeux globuleux, une bouche large et de courtes pattes palmées. Il gonfle parfois sa gorge pour pousser un coassement sonore qui résonne au crépuscule. Lent sur la terre ferme, il nage avec agilité et disparaît sous l'eau au moindre danger. Les enfants de Naboo le connaissent bien, car il fréquente les jardins humides et les abords paisibles des cités lacustres.",
    "histoire": "Le chuba se nourrit d'insectes, de petites plantes aquatiques et de larves, contribuant à limiter les nuisibles autour des habitations. Les Gungans le considèrent comme un animal familier des zones humides et certains le gardent près de leurs villages sous-marins. Il n'est ni dangereux ni agressif, mais sa peau sécrète une substance au goût désagréable qui décourage les prédateurs. Pendant la saison des pluies, des centaines de chubas chantent ensemble dans les marais. Pour les habitants de Naboo, leur concert nocturne fait partie des sons les plus reconnaissables de la planète. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — nage, saut, coassement, peau au goût répulsif, vie amphibie.",
    "citation": ""
  },
  {
    "nom": "Dalgo",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Onderon, le dalgo parcourt les plaines et les forêts claires en troupeaux prudents. Cette créature quadrupède élancée possède un corps musclé couvert d'une fourrure brun doré, un long cou, une tête fine, des oreilles mobiles et des pattes rapides terminées par des sabots. Ses grands yeux surveillent les prédateurs venus de la jungle ou du ciel. Herbivore gracieux, il peut bondir par-dessus les rochers et changer brusquement de direction. Les habitants d'Onderon admirent sa vitesse, mais savent qu'un dalgo paniqué peut blesser gravement avec ses ruades puissantes.",
    "histoire": "Les Onderoniens ont parfois tenté d'apprivoiser le dalgo comme monture ou animal de trait, avec des résultats mitigés à cause de son tempérament nerveux. Il se nourrit d'herbes, de feuilles et de fruits, migrant selon les saisons entre les plaines et les lisières de forêt. Les prédateurs de Dxun et d'Onderon le chassent, ce qui a façonné ses sens aiguisés. Pendant les conflits de l'Ancienne République, les voyageurs croisaient des troupeaux près d'Iziz. Le dalgo incarne la beauté fragile d'Onderon, monde partagé entre cités fortifiées et nature sauvage toujours proche. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Onderon — course rapide, bonds, ruades, ouïe et vue très développées.",
    "citation": ""
  },
  {
    "nom": "Dactillion",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Utapau, le dactillion plane entre les parois vertigineuses des cités creusées dans des gouffres géants. Cette créature volante possède un corps reptilien élancé, de grandes ailes membraneuses, un long cou, un bec denté et des serres puissantes capables de saisir un cavalier ou une proie. Sa peau verdâtre et ses yeux perçants lui permettent de repérer les courants ascendants. Apprivoisé par les Utapauns, il sert de monture aérienne pour descendre dans les niveaux inférieurs, patrouiller les falaises et voyager entre les plateformes suspendues au-dessus du vide.",
    "histoire": "Pendant la Guerre des Clones, Obi-Wan Kenobi monte un dactillion nommé Boga pour poursuivre le général Grievous dans la cité de Pau City. L'animal montre alors sa vitesse, son agilité et sa loyauté, avant d'être tué lors de l'exécution de l'Ordre 66. Les Utapauns élèvent ces créatures depuis des générations et les traitent avec respect. À l'état sauvage, le dactillion chasse les oiseaux et petits animaux des falaises. Son cri résonne dans les gouffres d'Utapau, rappelant que même les cités les plus avancées dépendent encore des animaux de leur planète. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Utapau — vol plané, serres, bec denté, monture aérienne des Utapauns.",
    "citation": ""
  },
  {
    "nom": "Eel de Naboo",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, l'anguille des profondeurs glisse dans les lacs souterrains et les rivières obscures qui relient les cités gunganes. Son corps long et serpentiforme, couvert d'une peau lisse bleu-gris, ondule silencieusement entre les algues et les rochers. Sa tête étroite porte de petits yeux, des barbillons sensibles et une bouche garnie de dents fines. Elle perçoit les vibrations de l'eau et peut produire de faibles décharges électriques pour étourdir ses proies. Rarement visible depuis la surface, elle incarne les mystères cachés sous les eaux calmes de Naboo.",
    "histoire": "Les Gungans connaissent ces anguilles et évitent les zones où elles se rassemblent pour chasser. Elles se nourrissent de poissons, de crustacés et parfois de petits amphibiens imprudents. Lors des traversées du noyau planétaire, les voyageurs découvrent que les eaux de Naboo abritent des prédateurs bien plus grands, comme l'opee et le colo claw fish. L'anguille, plus discrète, participe à l'équilibre des écosystèmes souterrains. Les pêcheurs racontent que ses décharges font parfois scintiller l'eau la nuit, créant de brèves lueurs bleues sous la surface des lacs endormis. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — nage serpentiforme, dents fines, perception des vibrations, décharges électriques faibles.",
    "citation": ""
  },
  {
    "nom": "Fambaa",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le fambaa avance lentement dans les plaines herbeuses en portant les générateurs de bouclier des Gungans. Cette créature quadrupède immense possède un corps massif couvert d'une peau épaisse gris-brun, une tête large aux yeux doux, de longues oreilles tombantes et des pattes puissantes terminées par des pieds plats. Malgré sa taille comparable à un petit véhicule, son tempérament est calme et patient. Les Gungans le harnachent avec des plateformes et des équipements, transformant cet herbivore paisible en élément central de leur armée traditionnelle sur les champs de bataille de Naboo.",
    "histoire": "Lors de la bataille de Naboo contre la Fédération du Commerce, les fambaas portent les boucliers qui protègent l'armée gungane des tirs des droïdes. Leur force permet de déplacer de lourdes machines sans carburant, en harmonie avec la technologie organique des Gungans. Ils se nourrissent de grandes quantités d'herbe et de plantes des marais. Bien que pacifiques, ils peuvent écraser un ennemi s'ils paniquent. Les Gungans les traitent comme des partenaires précieux et les soignent avec attention. Le fambaa symbolise l'alliance entre nature et technologie qui caractérise la culture gungane de Naboo. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — force immense, transport de bouclier gungan, peau épaisse, tempérament calme.",
    "citation": ""
  },
  {
    "nom": "Falumpaset",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le falumpaset tire les chariots et parcourt les routes de campagne entre les villages. Cette créature quadrupède robuste possède un corps trapu, une peau rugueuse brun-gris, une tête allongée, de grandes oreilles, une trompe courte et des pattes épaisses adaptées aux terrains humides. Ses yeux paisibles et sa démarche lente donnent une impression de tranquillité. Animal de trait apprécié des fermiers, il peut porter de lourdes charges, traverser les rivières peu profondes et travailler de longues heures sous le soleil doux des plaines de Naboo sans se plaindre.",
    "histoire": "Les habitants de Naboo utilisent le falumpaset depuis des générations pour l'agriculture, le transport et les fêtes locales. Il se nourrit d'herbe, de fruits et de plantes aquatiques, et reconnaît la voix de son maître. Pendant l'invasion de la Fédération du Commerce, certains ont aidé les réfugiés à fuir les zones occupées. Bien qu'il ne soit pas fait pour la guerre, sa masse peut intimider les petits prédateurs. Dans les villages, les enfants le décorent parfois de rubans colorés. Le falumpaset représente le rythme paisible et rural de Naboo, loin des batailles galactiques. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — animal de trait, grande endurance, port de charges, traversée des zones humides.",
    "citation": ""
  },
  {
    "nom": "Gualama",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le gualama galope dans les prairies fleuries et les collines verdoyantes. Cette créature quadrupède élégante possède un corps fin, une robe claire tachetée, un long cou, une tête délicate, des oreilles pointues et des pattes rapides terminées par des sabots. Sa crinière courte flotte lorsqu'il court, et ses grands yeux expriment une vigilance constante. Herbivore rapide, il fuit les prédateurs par des bonds gracieux. Les nobles et les fermiers de Naboo l'apprécient comme monture légère, capable de parcourir de longues distances sur les sentiers de campagne.",
    "histoire": "Le gualama est élevé dans les domaines de Naboo pour la monte, les promenades et parfois les cérémonies officielles. Il se nourrit d'herbes tendres et de fleurs, et vit en petits groupes lorsqu'il est sauvage. Son caractère doux demande néanmoins une main expérimentée, car il sursaute facilement aux bruits soudains. Pendant les périodes troublées, des messagers l'ont utilisé pour relier les villages isolés. Dans l'imaginaire de Naboo, il incarne la grâce naturelle de la planète, entre lacs paisibles, palais de marbre et plaines où la vie semble suivre un rythme ancien. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — galop rapide, bonds, monture légère, sens très vigilants.",
    "citation": ""
  },
  {
    "nom": "Ikopi",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, l'ikopi broute dans les plaines et les lisières de forêt en petits troupeaux. Cette créature quadrupède possède un corps compact couvert d'une fourrure brun-roux, une tête allongée, de petites cornes recourbées, des oreilles mobiles et des pattes fines terminées par des sabots. Ses yeux sombres surveillent les prédateurs pendant qu'elle arrache l'herbe et les jeunes pousses. Rapide lorsqu'elle est alarmée, elle bondit par-dessus les buissons et disparaît dans les hautes herbes. Les fermiers de Naboo la connaissent comme un animal discret, utile mais parfois envahissant pour les cultures.",
    "histoire": "L'ikopi joue un rôle important dans les écosystèmes de Naboo en dispersant les graines et en servant de proie aux carnivores des plaines. Certains habitants élèvent des troupeaux pour le lait, la laine ou la viande, tandis que les Gungans le laissent généralement vivre libre près des marais. Il supporte bien les saisons humides et se réfugie sous les arbres lors des fortes pluies. Pendant l'occupation de la Fédération du Commerce, les ikopis sauvages ont continué à paître malgré les patrouilles de droïdes. Leur présence paisible rappelle la richesse naturelle de Naboo, même en temps de guerre. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — course, bonds, petites cornes, vie en troupeau dans les plaines.",
    "citation": ""
  },
  {
    "nom": "Kaadu",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le kaadu sert de monture aux éclaireurs gungans dans les marais et les plaines. Cette créature bipède possède un corps élancé couvert d'une peau lisse verdâtre, un long cou, une tête étroite au bec plat, de grands yeux et de puissantes pattes arrière terminées par des pieds palmés. Elle court vite sur la terre ferme et nage avec aisance, ce qui la rend parfaite pour les patrouilles entre lacs et forêts. Son cri aigu alerte son cavalier, et son équilibre remarquable lui permet de franchir les terrains boueux sans glisser.",
    "histoire": "Lors de la bataille de Naboo, les cavaliers gungans montent des kaadus contre les droïdes de la Fédération du Commerce. Jar Jar Binks lui-même se retrouve entraîné dans les combats aux côtés de ces animaux agiles. Les Gungans les élèvent dès le plus jeune âge et créent un lien fort avec leur monture. Le kaadu se nourrit de plantes aquatiques, d'insectes et de petits animaux des marais. Bien qu'il ne soit pas un prédateur, ses coups de patte peuvent blesser un ennemi trop proche. Il incarne l'adaptation parfaite à la vie amphibie de Naboo. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — monture gungane, course, nage, pieds palmés, coups de patte défensifs.",
    "citation": ""
  },
  {
    "nom": "Kaddu",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Naboo, le kaddu glisse dans les eaux calmes des lacs et des canaux qui entourent les cités. Cette créature aquatique possède un corps allongé et souple, une peau lisse bleu-vert, de petites nageoires latérales, une queue puissante et une tête arrondie aux yeux saillants. Elle respire à la surface avant de plonger entre les plantes immergées à la recherche de nourriture. Discrète et rapide, elle évite les grands prédateurs en se cachant dans les roseaux. Les pêcheurs de Naboo la reconnaissent aux cercles qu'elle laisse sur l'eau au lever du soleil.",
    "histoire": "Le kaddu se nourrit d'algues, de larves et de petits crustacés, participant à la propreté des eaux de Naboo. Les Gungans le considèrent comme un animal familier des zones humides et le laissent approcher leurs villages sous-marins. Il n'est pas dangereux pour les humains, mais peut mordre s'il est capturé. Pendant les saisons chaudes, les kaddus se rassemblent dans les baies peu profondes pour se reproduire. Leur présence indique généralement une eau saine et riche en vie. Pour les habitants de Naboo, observer un kaddu plonger au crépuscule fait partie des petits plaisirs des bords de lac. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Naboo — nage rapide, plongée, camouflage dans les roseaux, vie aquatique paisible.",
    "citation": ""
  },
  {
    "nom": "Manta de Kamino",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Kamino, la manta glisse sous la surface des océans tempétueux, entre les piliers des cités sur pilotis. Cette créature marine possède un corps plat et large, une peau sombre tachetée de clair, de grandes nageoires en forme d'ailes, une longue queue fine et des yeux adaptés à la pénombre des profondeurs. Elle ondule lentement dans les courants, bouche ouverte pour filtrer le plancton et les petits organismes. Malgré sa taille impressionnante, elle est paisible et évite les plateformes kaminoennes, préférant les zones profondes où la pluie et les vagues se font moins sentir.",
    "histoire": "Les Kaminoens observent la manta comme un indicateur de la santé de leurs océans. Elle migre selon les courants et les saisons, suivant les bancs de nourriture loin des cités de clonage. Les aiwhas volent au-dessus d'elle, tandis que les prédateurs marins la laissent généralement tranquille à cause de sa taille. Pendant la Guerre des Clones, les batailles autour de Kamino ont troublé ces migrations anciennes. La manta ne possède ni dents redoutables ni venin, mais un coup de sa queue peut renverser une petite embarcation. Elle incarne la majesté silencieuse des mers de Kamino. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Kamino — nage par ondulation, filtration du plancton, grande taille, migration océanique.",
    "citation": ""
  },
  {
    "nom": "Massiff",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Sur Tatooine, le massiff rôde dans les canyons et les déserts rocheux en quête de proies. Cette créature quadrupède reptilienne possède un corps musclé couvert d'écailles brun sable, une tête massive, une mâchoire puissante garnie de dents, des épines dorsales et une queue épaisse. Ses yeux jaunes brillent sous le soleil, et ses griffes raclent la pierre lorsqu'il charge. Prédateur agressif, il chasse en meute et peut s'attaquer à des voyageurs isolés. Les Tuskens l'apprivoisent parfois comme animal de garde, profitant de son odorat et de sa férocité naturelle.",
    "histoire": "On trouve aussi des massiffs sur Géonosis, où ils servent de bêtes de garde dans les arènes et les installations séparatistes. Sur Tatooine, les fermiers d'humidité redoutent leurs attaques nocturnes contre les troupeaux. Leur peau épaisse résiste au soleil et aux tempêtes de sable, et ils peuvent survivre longtemps sans eau. Pendant les Guerres des Clones, des soldats ont dû affronter des massiffs dressés par les Séparatistes. Malgré leur dangerosité, certains chasseurs de primes les utilisent pour traquer leurs cibles. Le massiff reste l'un des prédateurs les plus reconnaissables des mondes désertiques de la Bordure Extérieure. Les habitants de sa planète ont appris à composer avec sa présence, entre respect, prudence et fascination durable.",
    "arme": "Planète : Tatooine, aussi présent sur Géonosis — morsure puissante, griffes, chasse en meute, garde dressée.",
    "citation": ""
  },
  {
    "nom": "Rattataki",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Originaire de Rattatak, planète aride de la Bordure Extérieure, le Rattataki est un humanoïde à la peau pâle, presque blanche, souvent marquée de tatouages sombres et de cicatrices de guerre. Crâne chauve, traits anguleux et regard dur lui donnent une allure inquiétante. Son corps sec et musclé est fait pour survivre dans les arènes et les déserts de pierre. Beaucoup portent des armures légères, des lames courbes ou des armes de gladiateur. Asajj Ventress, célèbre assassin séparatiste, illustre leur réputation de combattants froids, agiles et impitoyables.",
    "histoire": "Sur Rattatak, les clans rattataki se sont longtemps affrontés pour l’eau, les territoires et le prestige des arènes. Cette culture violente a forgé des guerriers recherchés comme mercenaires, gardes et assassins dans toute la galaxie. Pendant la Guerre des Clones, Asajj Ventress devient l’arme secrète du comte Dooku, traquant les Jedi pour les Séparatistes. Son parcours révèle aussi la souffrance de son peuple, vendu, exploité et abandonné par les puissants. Les Rattataki restent associés aux Sœurs de la Nuit, à la vengeance et à une survie obtenue par la force. Pour les voyageurs, retenir sa planète d’origine aide à comprendre ses coutumes, ses peurs, ses talents et la place qu’il cherche dans une galaxie immense.",
    "arme": "Planète d’origine : Rattatak. Traits : agilité, endurance, tatouages claniques, talent pour les lames et le combat d’arène.",
    "citation": "La survie appartient à ceux qui frappent les premiers."
  },
  {
    "nom": "Rishi",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Rishi, monde tropical de la Bordure Extérieure couvert de jungles, de falaises et de mers chaudes, le Rishi est un petit humanoïde aviaire au corps frêle et aux grands yeux expressifs. Son bec court, ses plumes colorées et ses membres fins rappellent un oiseau intelligent. Il communique par sifflements, chants et gestes rapides. Pacifique et curieux, il vit dans des villages perchés et observe les voyageurs avec prudence. Malgré sa petite taille, il connaît parfaitement les vents, les marées et les routes cachées de sa planète.",
    "histoire": "Les Rishi ont longtemps vécu loin des grandes guerres, protégés par l’isolement de leur monde et par leurs talents d’observateurs. Leur planète devient pourtant un point stratégique pendant la Guerre des Clones, lorsque les Séparatistes y installent une station d’écoute. Les clones de la base Rishi doivent alors défendre ce poste vital contre les droïdes commando. Cet épisode montre comment un peuple discret peut se retrouver au cœur d’un conflit galactique. Les Rishi restent surtout connus comme guides, conteurs et gardiens de traditions orales anciennes. Cette origine planétaire explique beaucoup de ses réflexes : nourriture, vêtements, métiers choisis, rapport aux étrangers et manière de réagir face au danger ou à l’injustice.",
    "arme": "Planète d’origine : Rishi. Traits : vision perçante, chant complexe, connaissance des jungles, des vents et des côtes tropicales.",
    "citation": "Le vent porte toujours une nouvelle histoire."
  },
  {
    "nom": "Sith (espèce)",
    "categorie": "Espèce",
    "affiliation": "Sith",
    "presentation": "Originaire de Korriban, aujourd’hui appelée Moraband, planète désertique et sombre de la Bordure Extérieure, le Sith est un humanoïde à la peau rouge, aux yeux jaunes ou dorés et aux protubérances osseuses sur le visage. Des barbillons pendent parfois de ses joues, renforçant son aspect menaçant. Sa silhouette élancée, ses vêtements noirs et ses bijoux rituels évoquent une noblesse ancienne. Sensible à la Force, il est naturellement attiré par le côté obscur. Son apparence inspire la peur avant même qu’il dégaine un sabre laser.",
    "histoire": "Les Sith formaient autrefois un empire puissant, bâti sur la conquête, la magie obscure et la domination des plus faibles. Après leurs défaites face aux Jedi et à la République, leur espèce décline, mais leur philosophie survit grâce aux Seigneurs Sith. Korriban devient un monde-tombeau, rempli de cryptes, de statues géantes et d’esprits anciens. Le nom Sith finit par désigner moins un peuple qu’un ordre voué au côté obscur. Pourtant, leur héritage génétique et culturel continue de hanter la galaxie, symbole d’ambition, de haine et de pouvoir absolu. Dans les archives galactiques, son monde natal reste donc la première clé pour comprendre son caractère, son histoire collective et ses relations avec les autres peuples.",
    "arme": "Planète d’origine : Korriban / Moraband. Traits : peau rouge, forte sensibilité à la Force, alchimie sith, culture de conquête.",
    "citation": "La paix est un mensonge, il n’y a que la passion."
  },
  {
    "nom": "Skakoans",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Originaire de Skako, planète à l’atmosphère dense et toxique pour la plupart des espèces, le Skakoan est un humanoïde massif obligé de porter une combinaison pressurisée hors de son monde. Son casque métallique, ses tuyaux, ses valves et son armure de survie cachent presque entièrement son corps. Sa voix filtrée semble mécanique et intimidante. Malgré cette apparence de machine, il est intelligent, calculateur et très doué pour l’industrie. Wat Tambor, chef du Techno-Syndicat, incarne leur rôle dans la fabrication d’armes et de droïdes séparatistes.",
    "histoire": "Les Skakoans se sont développés dans un environnement hostile qui les a poussés vers la technologie, la pression contrôlée et l’ingénierie lourde. Leur Techno-Syndicat devient une puissance industrielle majeure, fournissant vaisseaux, armes et droïdes pendant la Guerre des Clones. Alliés aux Séparatistes, ils transforment des mondes entiers en usines de guerre. Après la défaite séparatiste, l’Empire surveille étroitement leurs installations. Les Skakoans restent associés à l’industrie froide, aux expériences dangereuses et à une vision du progrès où le profit compte plus que les vies. Les conteurs insistent souvent sur cette planète d’origine, car elle a façonné son corps, sa culture, ses légendes et sa façon de survivre parmi les étoiles.",
    "arme": "Planète d’origine : Skako. Traits : combinaison pressurisée, génie industriel, résistance aux atmosphères extrêmes, voix filtrée.",
    "citation": "La production ne doit jamais s’arrêter."
  },
  {
    "nom": "Talz",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire d’Alzoc III, monde glacé de la Bordure Extérieure, le Talz est un grand humanoïde couvert d’une épaisse fourrure blanche, grise ou brune. Ses quatre yeux sombres lui donnent une vision particulière, adaptée aux tempêtes de neige et aux reflets de glace. Sa bouche munie de petites défenses et ses longues griffes peuvent sembler effrayantes, mais il est souvent pacifique. Il porte des vêtements simples, des lances et des outils de chasse. En colonies comme Orto Plutonia, les Talz défendent farouchement leurs familles et leurs territoires gelés.",
    "histoire": "Les Talz vivent en clans soudés, adaptés aux plaines glacées et aux longues nuits polaires. Longtemps ignorés par la République, ils attirent l’attention lorsque des colons et des soldats s’installent près de leurs territoires. Sur Orto Plutonia, un malentendu avec les Pantorans et les clones manque de provoquer une guerre, avant que la diplomatie ne rétablisse la paix. Cet épisode révèle leur intelligence, leur mémoire et leur refus d’être traités comme des bêtes. Les Talz restent un peuple discret, loyal, protecteur et profondément attaché à ses terres froides. Pour les voyageurs, retenir sa planète d’origine aide à comprendre ses coutumes, ses peurs, ses talents et la place qu’il cherche dans une galaxie immense.",
    "arme": "Planète d’origine : Alzoc III. Traits : fourrure isolante, quatre yeux, griffes, endurance au froid extrême et esprit clanique.",
    "citation": "La glace protège ceux qui respectent la glace."
  },
  {
    "nom": "Togorians",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Togoria, planète de savanes, de jungles et de grandes plaines de la Bordure Extérieure, le Togorian est un félin humanoïde imposant, musclé et couvert de fourrure rayée. Ses oreilles pointues, ses yeux perçants, ses griffes rétractiles et sa queue puissante rappellent un prédateur noble. Il se déplace avec souplesse malgré sa taille. Les mâles partent souvent chasser ou servir comme mercenaires, tandis que les femelles gèrent les cités et les familles. Leur allure majestueuse inspire respect, prudence et parfois admiration chez les voyageurs.",
    "histoire": "La société togorienne repose sur la chasse, l’honneur familial et une répartition traditionnelle des rôles entre les sexes. Beaucoup de Togorians quittent leur planète pour devenir pilotes, gardes, chasseurs de primes ou soldats, emportant leur réputation de combattants redoutables. Leur monde reste relativement éloigné des grandes puissances, mais leurs talents sont recherchés dans les marges galactiques. Ils détestent être enfermés ou traités comme des animaux. Fiers et indépendants, les Togorians préfèrent choisir leurs maîtres, leurs contrats et leurs batailles plutôt que subir l’Empire ou les cartels. Cette origine planétaire explique beaucoup de ses réflexes : nourriture, vêtements, métiers choisis, rapport aux étrangers et manière de réagir face au danger ou à l’injustice.",
    "arme": "Planète d’origine : Togoria. Traits : force féline, griffes, sens aiguisés, agilité, réputation de chasseur et de mercenaire.",
    "citation": "Un chasseur libre ne connaît pas de cage."
  },
  {
    "nom": "Toydarians",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Originaire de Toydaria, planète marécageuse de l’Espace Hutt, le Toydarian est un petit humanoïde ailé au ventre rond, au long museau et aux oreilles tombantes. Ses ailes battent sans cesse pour le maintenir en vol stationnaire, au-dessus des comptoirs et des marchés. Sa peau bleue ou grise, ses yeux rusés et ses mains agiles renforcent son image de marchand malin. Watto, ferrailleur de Tatooine, montre leur talent pour le commerce, le marchandage et les affaires douteuses. Leur esprit résiste même aux manipulations mentales Jedi.",
    "histoire": "Les Toydarians ont bâti leur réputation sur le commerce, les pièces détachées, les paris et les négociations serrées. Leur planète, proche des Hutts, les a habitués aux contrebandiers, aux esclavagistes et aux marchands peu scrupuleux. Pendant la Guerre des Clones, leur roi Katuunko cherche à préserver la neutralité de Toydaria face aux Séparatistes et à la République. Cette prudence illustre leur instinct de survie politique. Partout dans la galaxie, un Toydarian sait estimer un prix, sentir une arnaque et transformer un débris en profit. Dans les archives galactiques, son monde natal reste donc la première clé pour comprendre son caractère, son histoire collective et ses relations avec les autres peuples.",
    "arme": "Planète d’origine : Toydaria. Traits : vol stationnaire, résistance aux trucs mentaux Jedi, talent commercial et mémoire des prix.",
    "citation": "Les crédits d’abord, les excuses ensuite."
  },
  {
    "nom": "Ugnaughts",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Gentes, planète industrielle et polluée du secteur Anoat, l’Ugnaught est un petit humanoïde trapu à la peau rosée, au museau porcin et aux défenses recourbées. Ses yeux vifs, ses mains habiles et son dos voûté trahissent une vie de travail dans les fonderies, les mines et les usines. Il porte souvent des combinaisons tachées, des gants renforcés et des outils accrochés à la ceinture. Malgré les moqueries, il est courageux, loyal et remarquablement doué pour réparer machines, droïdes et systèmes complexes.",
    "histoire": "Les Ugnaughts ont été exploités par de nombreuses puissances, déplacés vers des mondes industriels comme Bespin, où ils travaillent dans les mines de gaz tibanna de la Cité des Nuages. Leur culture valorise le travail bien fait, la famille élargie et la mémoire des dettes d’honneur. Kuiil, ancien esclave affranchi devenu fermier sur Arvala-7, montre leur dignité et leur détermination. Souvent sous-estimés à cause de leur taille, les Ugnaughts savent pourtant survivre aux empires, aux cartels et aux machines les plus dangereuses. Les conteurs insistent souvent sur cette planète d’origine, car elle a façonné son corps, sa culture, ses légendes et sa façon de survivre parmi les étoiles.",
    "arme": "Planète d’origine : Gentes. Traits : talent mécanique, endurance, loyauté, connaissance des usines, des mines et des droïdes.",
    "citation": "J’ai parlé."
  },
  {
    "nom": "Utai",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire d’Utapau, planète de gouffres vertigineux et de cités creusées dans la roche, l’Utai est un petit humanoïde pâle, chauve et aux yeux sombres profondément enfoncés. Son corps compact, ses longs bras et ses mains précises l’aident à travailler dans les hangars, les fermes et les ateliers des niveaux inférieurs. Il parle souvent en cliquetis et en sons rapides, incompréhensibles pour les étrangers. Discret et travailleur, il sert les Pau’ans, plus grands et prestigieux, tout en connaissant mieux qu’eux les machines et les passages secrets.",
    "histoire": "Sur Utapau, les Utai forment la base laborieuse d’une société dominée par les Pau’ans, administrateurs et notables des cités-gouffres. Ils entretiennent les vaisseaux, cultivent les champignons, guident les varactyls et maintiennent les systèmes vitaux. Pendant la Guerre des Clones, le général Grievous installe une base séparatiste sur leur monde, attirant Obi-Wan Kenobi et l’armée clone. Les Utai subissent alors l’occupation sans perdre leur sens pratique. Leur histoire rappelle que les grandes batailles reposent aussi sur des peuples modestes, invisibles mais indispensables. Pour les voyageurs, retenir sa planète d’origine aide à comprendre ses coutumes, ses peurs, ses talents et la place qu’il cherche dans une galaxie immense.",
    "arme": "Planète d’origine : Utapau. Traits : petite taille, dextérité, connaissance des cités-gouffres, des varactyls et des machines.",
    "citation": "Les profondeurs gardent leurs propres secrets."
  },
  {
    "nom": "Vulptereens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Vulpter, planète industrielle et surpeuplée du Noyau, le Vulptereen est un petit humanoïde au museau pointu, aux grandes oreilles et aux yeux sombres très mobiles. Sa peau grisâtre, ses dents fines et ses mains griffues lui donnent un air de rongeur intelligent. Il se déplace vite dans les rues encombrées, les marchés et les ateliers de recyclage. Souvent pauvre mais débrouillard, il connaît les ruelles, les pièces détachées et les combines des grandes villes. Son apparence fragile cache une grande capacité d’adaptation urbaine.",
    "histoire": "Les Vulptereens ont grandi dans les cités-usines de Vulpter, où la pollution, la foule et la concurrence ont forgé un peuple rapide et opportuniste. Beaucoup émigrent vers Coruscant ou d’autres mondes du Noyau pour travailler comme mécaniciens, coursiers, ferrailleurs ou pilotes de podracer. Dud Bolt, célèbre pilote, montre leur goût du risque et leur talent pour les machines rapides. Méprisés par les élites, ils survivent grâce à leurs réseaux, leur humour nerveux et leur connaissance des bas-fonds. Leur planète d’origine reste un symbole d’industrie étouffante. Cette origine planétaire explique beaucoup de ses réflexes : nourriture, vêtements, métiers choisis, rapport aux étrangers et manière de réagir face au danger ou à l’injustice.",
    "arme": "Planète d’origine : Vulpter. Traits : vitesse, réflexes, odorat fin, talent pour la mécanique urbaine et les courses dangereuses.",
    "citation": "Dans la foule, le plus rapide mange le premier."
  },
  {
    "nom": "Wroonians",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Wroona, planète océanique et tempérée du Noyau, le Wroonian est un humanoïde à la peau bleue, aux cheveux sombres et aux traits proches de ceux des humains. Ses yeux expressifs et son sourire facile lui donnent une allure sociable, presque familière. Il porte souvent des vêtements colorés de voyageur, de marchand ou de pilote. Adapté aux mers, aux ports et aux routes commerciales, il aime les échanges, les histoires et les nouvelles cultures. Sa ressemblance avec les humains et les Pantorans provoque parfois des confusions amusantes.",
    "histoire": "Les Wroonians se sont répandus tôt dans la galaxie grâce à leurs talents de navigateurs, de commerçants et de diplomates informels. Leur monde, Wroona, entretient des liens anciens avec les routes du Noyau et les colonies humaines. Pendant les grandes guerres, beaucoup servent comme pilotes, contrebandiers ou intermédiaires, évitant de s’enfermer dans un camp. Leur réputation de peuple ouvert et adaptable les rend utiles partout où il faut négocier. Ils incarnent une galaxie cosmopolite, où une peau bleue et un bon sourire ouvrent bien des portes. Dans les archives galactiques, son monde natal reste donc la première clé pour comprendre son caractère, son histoire collective et ses relations avec les autres peuples.",
    "arme": "Planète d’origine : Wroona. Traits : sociabilité, navigation, commerce, adaptation aux ports et aux cultures étrangères.",
    "citation": "Un bon port vaut mieux qu’une forteresse."
  },
  {
    "nom": "Xexto",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Troiken, planète de déserts, de montagnes et de cités anciennes de la Bordure Extérieure, le Xexto est un petit humanoïde à six membres, dont quatre bras fins et très agiles. Sa tête allongée, son cou flexible et ses grands yeux lui donnent une silhouette étrange mais élégante. Il peut manipuler plusieurs commandes à la fois, ce qui en fait un pilote exceptionnel. Gasgano, pilote de podracer, illustre leur rapidité, leur coordination et leur goût des machines complexes. Leur corps léger semble fait pour les réflexes extrêmes.",
    "histoire": "Les Xexto ont développé une civilisation ancienne sur Troiken, marquée par les cités troglodytes, les routes commerciales et les rivalités entre clans. Leur anatomie à six membres les a rendus précieux comme pilotes, techniciens et opérateurs de systèmes compliqués. Dans les courses de podracers, leur capacité à contrôler plusieurs leviers simultanément devient un avantage spectaculaire. Malgré leur fragilité apparente, ils voyagent loin de leur planète et s’intègrent aux ports galactiques. Leur histoire mêle tradition, ingéniosité et fascination pour la vitesse, loin des grandes armées. Les conteurs insistent souvent sur cette planète d’origine, car elle a façonné son corps, sa culture, ses légendes et sa façon de survivre parmi les étoiles.",
    "arme": "Planète d’origine : Troiken. Traits : six membres, coordination exceptionnelle, pilotage, réflexes et manipulation simultanée.",
    "citation": "Quatre mains valent mieux qu’un plan parfait."
  },
  {
    "nom": "Yuzzem",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Ragna III, planète sauvage de la Bordure Extérieure couverte de forêts et de plaines froides, le Yuzzem est un grand humanoïde poilu, massif et doté d’une force impressionnante. Sa fourrure épaisse, ses longs bras, ses griffes et son museau court rappellent un ours intelligent. Malgré son apparence intimidante, il peut être doux, loyal et très protecteur envers ses compagnons. Il porte souvent des harnais, des armes lourdes ou des outils de chasse. Sa taille et sa puissance en font un garde redouté dans les marges galactiques.",
    "histoire": "Les Yuzzem vivent en groupes familiaux sur Ragna III, chassant, protégeant leurs territoires et transmettant leurs traditions oralement. Leur force les a rendus attractifs pour les esclavagistes, les cartels et les chefs de guerre, qui cherchent à les utiliser comme gardes ou soldats. Certains quittent leur monde pour devenir mercenaires, mais beaucoup restent attachés à leur clan. Leur réputation de monstres cache une culture de loyauté, de patience et de respect des anciens. Quand un Yuzzem donne sa parole, il la tient jusqu’au bout, même face à l’Empire. Pour les voyageurs, retenir sa planète d’origine aide à comprendre ses coutumes, ses peurs, ses talents et la place qu’il cherche dans une galaxie immense.",
    "arme": "Planète d’origine : Ragna III. Traits : force énorme, fourrure épaisse, griffes, endurance, loyauté clanique et instinct protecteur.",
    "citation": "La force sans loyauté n’est qu’un poids mort."
  },
  {
    "nom": "Zeltrons",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire de Zeltros, planète festive et paradisiaque du Noyau, le Zeltron est un humanoïde séduisant à la peau rouge, rose ou magenta, aux cheveux colorés et au sourire charmeur. Son corps harmonieux, ses yeux pétillants et son parfum naturel attirent l’attention dans les cantinas et les palais. Il produit des phéromones qui influencent l’humeur des autres, renforçant son charisme. Amoureux du plaisir, de la musique et des rencontres, il semble insouciant. Pourtant, derrière la fête, beaucoup possèdent une intelligence sociale redoutable et une grande empathie.",
    "histoire": "Zeltros est célèbre pour ses fêtes, ses plages, ses casinos et sa culture du plaisir, qui attire voyageurs, artistes et contrebandiers. Les Zeltrons ont appris à désamorcer les conflits par le charme, l’humour et la compréhension des émotions. Pendant les guerres galactiques, certains deviennent espions, diplomates, chanteurs ou agents d’influence, utilisant leurs phéromones avec prudence. Leur planète reste un refuge loin des batailles, mais aussi un lieu où secrets et crédits changent de mains. Leur histoire prouve que le plaisir peut être une arme politique très efficace. Cette origine planétaire explique beaucoup de ses réflexes : nourriture, vêtements, métiers choisis, rapport aux étrangers et manière de réagir face au danger ou à l’injustice.",
    "arme": "Planète d’origine : Zeltros. Traits : phéromones, empathie, charisme, séduction, lecture des émotions et talent social.",
    "citation": "La vie est trop courte pour refuser une fête."
  },
  {
    "nom": "Anzati",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Originaire d’Anzat, planète mystérieuse et redoutée de la Bordure Médiane, l’Anzati est un humanoïde apparemment ordinaire, au visage pâle et aux yeux hypnotiques. De ses joues peuvent surgir de fins proboscis, utilisés pour aspirer la « soupe », l’énergie vitale ou la matière cérébrale de ses victimes. Cette particularité terrifiante explique sa réputation de vampire galactique. Élégant, patient et très longévif, il se fond dans les foules pour chasser. Son apparence calme rend sa nature prédatrice encore plus inquiétante pour ceux qui connaissent les légendes.",
    "histoire": "Les Anzati vivent très longtemps et accumulent expériences, identités et secrets au fil des siècles. Leur besoin de se nourrir de la soupe les pousse vers les grandes villes, les ports et les lieux où disparaître est facile. Certains deviennent assassins, chasseurs de primes ou espions, utilisant leur patience et leur charme hypnotique. Les Jedi se méfient d’eux, car leur faim peut viser les êtres sensibles à la Force. Anzat reste entourée de rumeurs, et peu osent vérifier ce qui s’y passe réellement. Leur histoire est celle d’une faim ancienne. Dans les archives galactiques, son monde natal reste donc la première clé pour comprendre son caractère, son histoire collective et ses relations avec les autres peuples.",
    "arme": "Planète d’origine : Anzat. Traits : longévité, proboscis aspirateurs, hypnose, patience de prédateur et discrétion absolue.",
    "citation": "La soupe des vivants a le goût des siècles."
  },
  {
    "nom": "Barabels",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Originaire de Barab I, planète sombre et radioactive de la Bordure Extérieure, le Barabel est un reptilien humanoïde couvert d’écailles noires ou brunes, presque impénétrables. Sa tête allongée, ses dents acérées, ses griffes et sa queue puissante lui donnent une allure de prédateur ancestral. Ses yeux adaptés à l’obscurité brillent dans la pénombre des cavernes. Il supporte des radiations mortelles pour d’autres espèces. Fier, direct et parfois brutal, il respecte la force et la parole donnée. Beaucoup deviennent chasseurs, gardes ou mercenaires redoutés.",
    "histoire": "Sur Barab I, les Barabels survivent dans des cavernes protégées des radiations et des tempêtes de leur étoile. Cette vie dure a forgé une culture de chasse, d’honneur et de méfiance envers les étrangers. Lorsque la galaxie les découvre, leur résistance et leur férocité attirent les recruteurs militaires et les cartels. Certains servent l’Empire ou la Nouvelle République, tandis que d’autres préfèrent la liberté des marges. Leur planète d’origine reste un monde hostile, mais pour eux, c’est un foyer sacré. Un Barabel n’oublie ni une dette ni une insulte. Les conteurs insistent souvent sur cette planète d’origine, car elle a façonné son corps, sa culture, ses légendes et sa façon de survivre parmi les étoiles.",
    "arme": "Planète d’origine : Barab I. Traits : écailles résistantes, vision nocturne, griffes, tolérance aux radiations et force reptilienne.",
    "citation": "L’obscurité de Barab nous a rendus forts."
  },
  {
    "nom": "Chevin",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Originaire de Vinsoth, planète aride et isolée de la Bordure Extérieure, le Chevin est un grand humanoïde massif à la peau épaisse, au museau allongé et aux défenses recourbées. Son crâne large, ses petits yeux rusés et son ventre imposant lui donnent une silhouette de marchand puissant. Il se déplace lentement, mais son esprit calcule vite profits, dettes et trahisons. Souvent vêtu de riches étoffes, il aime afficher sa réussite. Ephant Mon, proche de Jabba le Hutt, illustre leur présence dans les réseaux criminels et commerciaux.",
    "histoire": "Les Chevin ont développé une culture de marchands, de courtiers et de chefs de clan sur Vinsoth, loin des centres de pouvoir. Leur talent pour négocier les a conduits vers les Hutts, les cartels et les marchés noirs de la Bordure Extérieure. Certains deviennent esclavagistes, trafiquants d’armes ou conseillers de seigneurs du crime. Leur apparence lourde trompe souvent leurs adversaires, qui découvrent trop tard leur mémoire et leur patience. Dans la galaxie, un Chevin riche connaît les prix, les routes secrètes et les faiblesses de ses partenaires. Pour les voyageurs, retenir sa planète d’origine aide à comprendre ses coutumes, ses peurs, ses talents et la place qu’il cherche dans une galaxie immense.",
    "arme": "Planète d’origine : Vinsoth. Traits : mémoire commerciale, patience, force physique, réseaux criminels et sens des affaires.",
    "citation": "Chaque dette finit par trouver son prix."
  },
  {
    "nom": "Defel",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Originaire d’Af’El, planète sombre où la lumière visible est rare, le Defel est un humanoïde lupin couvert d’une fourrure noire qui absorbe presque toute la lumière. Ses yeux rouges, ses oreilles pointues et ses griffes lui donnent une silhouette de spectre. Dans l’obscurité, il devient pratiquement invisible, ne laissant que deux points brillants. Sa vision est adaptée aux ultraviolets, ce qui le rend mal à l’aise sous les soleils éclatants. Discret, patient et observateur, il excelle comme espion, voleur ou chasseur de primes nocturne.",
    "histoire": "Les Defel ont évolué sur Af’El, un monde baigné d’une lumière faible où se cacher est une condition de survie. Leur fourrure absorbante et leur vision ultraviolette en font des maîtres de l’infiltration. Lorsqu’ils quittent leur planète, ils portent souvent des lunettes protectrices et évitent les lieux trop éclairés. Les services de renseignement, les cartels et les chasseurs de primes recherchent leurs talents. Pourtant, beaucoup préfèrent rester invisibles, fidèles à leur nature. Leur histoire est celle d’un peuple-ombre, craint parce qu’on ne le voit presque jamais venir. Cette origine planétaire explique beaucoup de ses réflexes : nourriture, vêtements, métiers choisis, rapport aux étrangers et manière de réagir face au danger ou à l’injustice.",
    "arme": "Planète d’origine : Af’El. Traits : fourrure absorbant la lumière, vision ultraviolette, griffes, furtivité et patience nocturne.",
    "citation": "Ce que la lumière ignore, l’ombre le possède."
  },
  {
    "nom": "Dresselliens",
    "categorie": "Espèce",
    "affiliation": "Rébellion",
    "presentation": "Originaire de Dressel, planète de plaines, de forêts et de cités agricoles de la Bordure Médiane, le Dressellien est un humanoïde ridé à la peau sombre, au crâne allongé et aux yeux profonds. Son visage marqué, ses mains longues et sa posture voûtée lui donnent un air grave et ancien. Il porte souvent des vêtements simples de voyageur, de soldat ou de technicien. Malgré une apparence fragile, il est endurant, observateur et très attaché à sa communauté. Les Dresselliens sont connus pour leur courage discret et leur sens du devoir.",
    "histoire": "Les Dresselliens ont longtemps vécu en communautés soudées sur Dressel, protégeant leurs terres contre les envahisseurs et les seigneurs de guerre. Pendant la Guerre civile galactique, plusieurs rejoignent l’Alliance rebelle comme éclaireurs, pilotes ou commandos. Leur connaissance des terrains difficiles et leur patience en font des combattants précieux. L’Empire tente de briser leur résistance, mais leur mémoire collective nourrit la révolte. Après la chute de l’Empire, ils participent à la reconstruction de la Nouvelle République. Leur histoire mêle humilité, sacrifice et fidélité à la liberté. Dans les archives galactiques, son monde natal reste donc la première clé pour comprendre son caractère, son histoire collective et ses relations avec les autres peuples.",
    "arme": "Planète d’origine : Dressel. Traits : endurance, observation, discrétion, courage collectif et connaissance des terrains sauvages.",
    "citation": "Nous tenons, parce que Dressel tient en nous."
  },
  {
    "nom": "Elom",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaire d’Elom, planète froide et montagneuse de la Bordure Extérieure, l’Elom est un humanoïde robuste à la peau gris-bleu, au museau court et aux défenses visibles. Ses yeux sombres, ses oreilles mobiles et sa fourrure clairsemée l’aident à supporter les vents glacés des hauts plateaux. Il porte des vêtements épais, des harnais de mineur et des outils de montagne. Travailleur, méfiant et très attaché à son clan, il connaît les tunnels, les minerais et les passages dangereux. Sa silhouette massive inspire respect dans les colonies minières.",
    "histoire": "Les Elom vivent depuis longtemps dans les montagnes et les mines d’Elom, où les ressources attirent compagnies, contrebandiers et puissances galactiques. Leur société clanique protège les galeries, les réserves et les anciens chemins souterrains. Pendant les guerres, des factions tentent de contrôler leurs mines, provoquant résistances et négociations difficiles. Certains Elom quittent leur planète comme mineurs, gardes ou techniciens, emportant leur réputation de travailleurs infatigables. Leur histoire reste liée à la pierre, au froid et à la défense d’un foyer que les étrangers sous-estiment souvent. Les conteurs insistent souvent sur cette planète d’origine, car elle a façonné son corps, sa culture, ses légendes et sa façon de survivre parmi les étoiles.",
    "arme": "Planète d’origine : Elom. Traits : résistance au froid, force, connaissance des mines, endurance et loyauté de clan.",
    "citation": "La montagne garde ceux qui la respectent."
  },
  {
    "nom": "Mogg",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Taris. Mogg est un petit animal discret des zones humides. On le reconnaît à son corps bas, sa peau sombre et ses yeux saillants. Il fréquente les zones humides et ruines de Taris, où il se camoufle dans la vase. De tempérament prudent, il se fige dès qu'un prédateur approche. Dans son écosystème, il nettoie les rives en mangeant insectes et débris. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Mogg apparaît dans les récits de voyageurs traversant les marais. Cette présence n'est pas seulement décorative : il signale les eaux calmes mais rarement sûres. Les habitants des environs ont appris à respecter ses zones de reproduction, tandis que les étrangers commettent souvent l'erreur de le confondre avec une simple pierre. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la vie cachée des marécages. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Taris — Petit animal des marais ; morsure faible, camouflage efficace.",
    "citation": ""
  },
  {
    "nom": "Nuna",
    "categorie": "Créature",
    "affiliation": "République",
    "presentation": "Planète : Naboo. Nuna est un oiseau aquatique trapu de Naboo. On le reconnaît à son bec plat, son cou court et son plumage brun. Il fréquente les lacs et marais de Naboo, où il fouille la vase avec son bec. De tempérament sociable, il se déplace en groupes bruyants. Dans son écosystème, il nourrit prédateurs et habitants. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Nuna apparaît autour des lacs de Naboo et dans les marchés. Cette présence n'est pas seulement décorative : il illustre la faune paisible de la planète. Les habitants des environs ont appris à l'élever pour sa chair réputée, tandis que les étrangers commettent souvent l'erreur de sous-estimer sa vitesse dans l'eau. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la douceur trompeuse de Naboo. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Oiseau de Naboo ; aucun danger réel, chair très appréciée.",
    "citation": ""
  },
  {
    "nom": "Opee sea killer",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Naboo. Opee sea killer est un immense prédateur marin de Naboo. On le reconnaît à sa gueule démesurée, ses dents recourbées et sa queue puissante. Il fréquente les profondeurs océaniques de Naboo, où il chasse dans l'obscurité totale. De tempérament agressif, il fond sur ses proies par surprise. Dans son écosystème, il domine la chaîne alimentaire sous-marine. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Opee sea killer apparaît lors de la traversée du noyau de Naboo. Cette présence n'est pas seulement décorative : il transforme le voyage en course pour survivre. Les habitants des environs ont appris à éviter ses territoires de chasse, tandis que les étrangers commettent souvent l'erreur de croire qu'un submersible suffit à le dissuader. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les monstres des abysses. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Prédateur de Naboo ; mâchoires capables d'écraser un submersible.",
    "citation": ""
  },
  {
    "nom": "Orray",
    "categorie": "Créature",
    "affiliation": "Séparatistes",
    "presentation": "Planète : Géonosis. Orray est un reptile de trait robuste de Géonosis. On le reconnaît à sa carapace segmentée, ses pattes griffues et sa tête allongée. Il fréquente les plaines rocheuses de Géonosis, où il supporte chaleur et poussière. De tempérament docile mais têtu, il tire de lourdes charges sans faiblir. Dans son écosystème, il sert au transport local. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Orray apparaît dans l'arène et les convois géonosiens. Cette présence n'est pas seulement décorative : il montre la vie quotidienne derrière la guerre. Les habitants des environs ont appris à le guider fermement par les rênes, tandis que les étrangers commettent souvent l'erreur de le laisser paniquer près des foules. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à Géonosis et ses arènes. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Géonosis — Animal de trait géonosien ; force de traction, griffes défensives.",
    "citation": ""
  },
  {
    "nom": "Peko-peko",
    "categorie": "Créature",
    "affiliation": "République",
    "presentation": "Planète : Naboo. Peko-peko est un oiseau coloré des forêts de Naboo. On le reconnaît à son long bec, sa crête et ses plumes vives. Il fréquente les arbres près des lacs de Naboo, où il repère insectes et fruits de loin. De tempérament curieux, il saute de branche en branche en criant. Dans son écosystème, il disperse graines et contrôle les insectes. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Peko-peko apparaît dans les paysages verdoyants de Naboo. Cette présence n'est pas seulement décorative : il apporte couleur et mouvement aux forêts. Les habitants des environs ont appris à écouter ses cris d'alerte, tandis que les étrangers commettent souvent l'erreur de le capturer pour son plumage. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la faune lumineuse de Naboo. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Oiseau de Naboo ; bec pointu, aucun danger sérieux.",
    "citation": ""
  },
  {
    "nom": "Pika",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Tatooine. Pika est un petit mammifère vif des régions froides. On le reconnaît à ses oreilles rondes, sa fourrure épaisse et sa queue courte. Il fréquente les rochers près des oasis de Tatooine, où il stocke nourriture et chaleur. De tempérament nerveux, il disparaît dans ses terriers au moindre bruit. Dans son écosystème, il nourrit de nombreux prédateurs. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Pika apparaît dans les récits de montagnards et d'explorateurs. Cette présence n'est pas seulement décorative : il rappelle la fragilité des écosystèmes froids. Les habitants des environs ont appris à ne pas boucher ses galeries, tandis que les étrangers commettent souvent l'erreur de le poursuivre sur terrain glissant. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la survie en altitude. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Tatooine — Petit mammifère des hauteurs ; rapide, inoffensif, très alerte.",
    "citation": ""
  },
  {
    "nom": "Pikobi",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Naboo. Pikobi est un petit reptavien rapide et carnivore. On le reconnaît à son long bec denté, ses pattes palmées et sa queue d'équilibre. Il fréquente les marais gungans de Naboo, où il pêche et sonde la vase. De tempérament méfiant, il court et nage en petits groupes. Dans son écosystème, il chasse poissons et petits crustacés. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Pikobi apparaît près des points d'eau des mondes arides. Cette présence n'est pas seulement décorative : il guide indirectement les voyageurs perdus. Les habitants des environs ont appris à suivre ses traces à l'aube, tandis que les étrangers commettent souvent l'erreur de le chasser jusqu'à épuisement. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les déserts et leurs secrets. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Reptavien de Naboo ; bec denté, course et nage rapides.",
    "citation": ""
  },
  {
    "nom": "Puffer pig",
    "categorie": "Créature",
    "affiliation": "Rébellion",
    "presentation": "Planète : Lothal. Puffer pig est un porc extraterrestre capable de gonfler. On le reconnaît à son museau rond, ses petites pattes et sa peau élastique. Il fréquente les fermes et plaines de Lothal, où il se gonfle pour intimider. De tempérament gourmand, il roule lorsqu'il est effrayé. Dans son écosystème, il amuse autant qu'il nourrit. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Puffer pig apparaît dans les fermes de Lothal et les marchés. Cette présence n'est pas seulement décorative : il apporte une touche comique aux scènes rurales. Les habitants des environs ont appris à le calmer avec de la nourriture, tandis que les étrangers commettent souvent l'erreur de le surprendre par derrière. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à Lothal et sa vie agricole. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Lothal — Animal de Lothal ; gonflement défensif, charge maladroite.",
    "citation": ""
  },
  {
    "nom": "Ronto",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Tatooine. Ronto est un grand herbivore de trait de Tatooine. On le reconnaît à son long cou, sa tête étroite et ses pattes massives. Il fréquente les déserts et canyons de Tatooine, où il endure chaleur et longues marches. De tempérament calme, il avance lentement sous de lourdes charges. Dans son écosystème, il transporte voyageurs et marchandises. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Ronto apparaît avec les Jawas et les fermiers de Tatooine. Cette présence n'est pas seulement décorative : il incarne le transport traditionnel du désert. Les habitants des environs ont appris à le ménager pendant les tempêtes, tandis que les étrangers commettent souvent l'erreur de le surcharger sous le soleil. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à Tatooine et ses caravanes. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Tatooine — Animal de trait de Tatooine ; endurance énorme, coup de patte dangereux.",
    "citation": ""
  },
  {
    "nom": "Sando aqua monster",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Naboo. Sando aqua monster est un colosse aquatique de Naboo. On le reconnaît à sa gueule immense, ses yeux minuscules et son corps serpentiforme. Il fréquente les abysses de Naboo, où il avale des proies gigantesques. De tempérament solitaire, il surgit des profondeurs sans prévenir. Dans son écosystème, il règne sur les plus grands prédateurs. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Sando aqua monster apparaît lors du voyage sous-marin vers Otoh Gunga. Cette présence n'est pas seulement décorative : il révèle l'échelle terrifiante des océans. Les habitants des environs ont appris à fuir dès que l'eau se trouble, tandis que les étrangers commettent souvent l'erreur de rester dans sa trajectoire. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les profondeurs inexplorées de Naboo. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Monstre marin de Naboo ; taille colossale, gueule dévorante.",
    "citation": ""
  },
  {
    "nom": "Shaak",
    "categorie": "Créature",
    "affiliation": "République",
    "presentation": "Planète : Naboo. Shaak est un herbivore paisible de Naboo. On le reconnaît à son corps rond, ses pattes fines et sa tête douce. Il fréquente les prairies et bords de lacs de Naboo, où il broute sans dégrader les sols. De tempérament doux, il se regroupe près de l'eau. Dans son écosystème, il nourrit habitants et prédateurs. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Shaak apparaît dans les pâturages de Naboo. Cette présence n'est pas seulement décorative : il symbolise l'harmonie rurale de la planète. Les habitants des environs ont appris à le guider sans le brusquer, tandis que les étrangers commettent souvent l'erreur de le séparer brutalement du troupeau. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les paysages pastoraux de Naboo. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Naboo — Herbivore de Naboo ; inoffensif, viande et lait recherchés.",
    "citation": ""
  },
  {
    "nom": "Sleen",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Tatooine. Sleen est un lézard rapide des déserts. On le reconnaît à sa peau écailleuse, sa queue fine et ses griffes. Il fréquente les rochers chauds de Tatooine, où il se faufile entre les pierres. De tempérament opportuniste, il vole nourriture et petits objets. Dans son écosystème, il nettoie les campements abandonnés. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Sleen apparaît autour des fermes et cantinas désertiques. Cette présence n'est pas seulement décorative : il montre l'adaptation des petites espèces. Les habitants des environs ont appris à protéger les réserves de nourriture, tandis que les étrangers commettent souvent l'erreur de le saisir à mains nues. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la vie rude de Tatooine. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Tatooine — Lézard désertique ; morsure rapide, fuite éclair.",
    "citation": ""
  },
  {
    "nom": "Snerb",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Dantooine. Snerb est un petit animal fouisseur peu connu. On le reconnaît à son museau pointu, ses pattes fortes et sa fourrure terne. Il fréquente les sols meubles et galeries souterraines, où il creuse des réseaux complexes. De tempérament timide, il sort surtout la nuit. Dans son écosystème, il aère les sols et mange des larves. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Snerb apparaît dans les rapports d'explorateurs de mondes reculés. Cette présence n'est pas seulement décorative : il prouve que même les espèces discrètes comptent. Les habitants des environs ont appris à respecter ses terriers, tandis que les étrangers commettent souvent l'erreur de le confondre avec un rongeur commun. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les mondes peu cartographiés. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Dantooine — Fouisseur nocturne ; griffes creuseuses, morsure défensive.",
    "citation": ""
  },
  {
    "nom": "Spamel",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Jedha. Spamel est un grand animal de monte des plaines. On le reconnaît à son cou élancé, ses longues pattes et son museau fin. Il fréquente les déserts et oasis de Jedha, où il court longtemps sans s'épuiser. De tempérament nerveux mais loyal, il réagit à la voix de son cavalier. Dans son écosystème, il relie villages et campements éloignés. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Spamel apparaît dans les récits de nomades et de messagers. Cette présence n'est pas seulement décorative : il représente la mobilité avant les speeders. Les habitants des environs ont appris à le dresser patiemment dès le jeune âge, tandis que les étrangers commettent souvent l'erreur de le monter sans selle adaptée. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les plaines sauvages. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Jedha — Animal de monte ; vitesse, endurance, ruade puissante.",
    "citation": ""
  },
  {
    "nom": "Spinebarrel",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Jakku. Spinebarrel est une petite plante désertique épineuse. On le reconnaît à sa tige verte, ses épines et sa fleur discrète. Il fréquente les sables arides de Jakku, où il survit avec très peu d'eau. De tempérament immobile, il pousse dans quelques millimètres de sable. Dans son écosystème, il nourrit parfois les habitants du désert. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Spinebarrel apparaît près des sentiers marécageux peu fréquentés. Cette présence n'est pas seulement décorative : il brouille la frontière entre plante et animal. Les habitants des environs ont appris à contourner ses zones de capture, tandis que les étrangers commettent souvent l'erreur de s'appuyer sur son tronc. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les marais vivants et dangereux. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Jakku — Plante de Jakku ; épines protectrices, chair comestible, survie extrême.",
    "citation": ""
  },
  {
    "nom": "Ssi-ruu",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Lwhekk. Ssi-ruu est un reptile intelligent et conquérant. On le reconnaît à sa tête allongée, sa queue puissante et ses griffes. Il fréquente Lwhekk et les vaisseaux de son empire, où il utilise une technologie d'entéchement. De tempérament dominateur, il organise ses forces avec discipline. Dans son écosystème, il menace les peuples voisins. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Ssi-ruu apparaît dans les récits d'invasion après Endor. Cette présence n'est pas seulement décorative : il montre un danger venu des marges galactiques. Les habitants des environs ont appris à ne jamais négocier sans escorte, tandis que les étrangers commettent souvent l'erreur de sous-estimer son intelligence. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les empires reptiles inconnus. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Lwhekk — Espèce reptilienne intelligente ; griffes, technologie d'entéchement, flotte d'invasion.",
    "citation": ""
  },
  {
    "nom": "Swamp slug",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Dagobah. Swamp slug est une limace géante des marécages. On le reconnaît à son corps mou, ses antennes et sa bouche circulaire. Il fréquente les eaux stagnantes de Dagobah, où il glisse dans la boue profonde. De tempérament lent, il aspire débris et petites proies. Dans son écosystème, il recycle la matière des marais. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Swamp slug apparaît dans les brumes de Dagobah. Cette présence n'est pas seulement décorative : il renforce l'atmosphère primitive de la planète. Les habitants des environs ont appris à éviter les berges qu'il fréquente, tandis que les étrangers commettent souvent l'erreur de marcher dans ses traces visqueuses. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à Dagobah et ses marais mystérieux. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Dagobah — Limace des marais ; succion puissante, mucus collant.",
    "citation": ""
  },
  {
    "nom": "Tarch",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Hjaff. Tarch est un prédateur trapu des zones rocheuses. On le reconnaît à sa mâchoire massive, ses épaules larges et ses griffes. Il fréquente les canyons et grottes sèches, où il tend des embuscades silencieuses. De tempérament territorial, il charge lorsque sa tanière est menacée. Dans son écosystème, il limite les herbivores des canyons. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Tarch apparaît dans les avertissements des guides locaux. Cette présence n'est pas seulement décorative : il rend certains passages presque infranchissables. Les habitants des environs ont appris à repérer ses marques sur les rochers, tandis que les étrangers commettent souvent l'erreur de camper près de sa tanière. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les canyons sauvages. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Hjaff — Prédateur des canyons ; mâchoire puissante, charge brutale.",
    "citation": ""
  },
  {
    "nom": "Thune",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Dantooine. Thune est un grand herbivore de troupeau. On le reconnaît à son corps massif, ses pattes robustes et sa tête basse. Il fréquente les savanes et plaines de Dantooine, où il broute longuement les herbes hautes. De tempérament paisible, il se déplace lentement en troupeau. Dans son écosystème, il nourrit prédateurs et colons. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Thune apparaît dans les marchés et ports des mondes océaniques. Cette présence n'est pas seulement décorative : il relie les habitants à la mer nourricière. Les habitants des environs ont appris à pêcher sans épuiser les bancs, tandis que les étrangers commettent souvent l'erreur de le harponner depuis une petite barque. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à les mers froides et généreuses. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Dantooine — Herbivore de Dantooine ; taille imposante, charge défensive du troupeau.",
    "citation": ""
  },
  {
    "nom": "Tooka",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Planète : Lothal. Tooka est un petit félin domestique très répandu. On le reconnaît à ses oreilles pointues, sa queue touffue et ses grands yeux. Il fréquente les villes, fermes et vaisseaux, où il chasse les nuisibles avec agilité. De tempérament affectueux, il ronronne puis disparaît pour chasser. Dans son écosystème, il protège réserves et habitations. Son allure, ses sons et sa façon de se déplacer permettent aux observateurs expérimentés de deviner rapidement s'il est calme, affamé, blessé ou prêt à fuir.",
    "histoire": "Dans la saga, Tooka apparaît à Lothal et dans de nombreux foyers. Cette présence n'est pas seulement décorative : il apporte chaleur et humour au quotidien. Les habitants des environs ont appris à le nourrir sans le rendre dépendant, tandis que les étrangers commettent souvent l'erreur de le réveiller brusquement. Au fil des récits, l'organisme devient un repère vivant de son monde, associé à la vie domestique galactique. Il rappelle que la galaxie ne se résume ni aux batailles ni aux vaisseaux : ses routes, ses fermes, ses marais et ses océans abritent une faune ancienne, parfois utile, parfois dangereuse, toujours impossible à ignorer lorsqu'on traverse son territoire sans préparation.",
    "arme": "Planète : Lothal — Félin domestique ; griffes, chasse des nuisibles, grande agilité.",
    "citation": ""
  },
  {
    "nom": "Abyssins",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Originaires de Byss, dans le Noyau profond, les Abyssins sont de grands humanoïdes d’environ deux mètres, à la peau brune, verte ou grise, au crâne allongé et surtout à l’œil unique énorme placé au centre du front. Leurs bras sont longs, leurs mains puissantes, et leur corps robuste semble taillé pour survivre aux déserts, aux radiations et aux conditions extrêmes de Byss. Malgré leur air menaçant, ce sont surtout des nomades endurants, habitués aux tempêtes, à la soif et aux longues marches sans aide extérieure.",
    "histoire": "Sur Byss, monde dangereux aux déserts brûlants et aux tempêtes violentes, les Abyssins ont développé une culture nomade fondée sur l’endurance et la mémoire des routes. Leur régénération remarquable les a rendus célèbres dans la galaxie, où certains sont devenus gardes, mercenaires ou chasseurs de primes. L’Empire s’est intéressé à Byss pour son isolement, et Palpatine en a fait plus tard un monde secret. Les Abyssins, eux, ont continué à traverser leurs terres arides en clans, respectés pour leur capacité à survivre là où presque personne ne tient longtemps. Leur œil unique, adapté aux lumières dures de Byss, est devenu le symbole d’un peuple que ni le désert ni l’Empire n’ont réussi à faire disparaître complètement.",
    "arme": "Régénération rapide, grande force, résistance extrême ; planète d’origine : Byss.",
    "citation": ""
  },
  {
    "nom": "Advozse",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Advozse viennent de Riflor, planète volcanique de la Bordure extérieure. Ce sont des humanoïdes trapus, à la peau sombre et épaisse, au visage marqué par une unique corne frontale pointue qui les rend immédiatement reconnaissables. Leurs yeux sont petits, leur bouche large, et leur corps compact supporte bien la chaleur des plaines de lave de Riflor. Leur allure austère cache un peuple fier, très attaché à ses traditions, à ses clans et à la défense de son monde natal face aux étrangers.",
    "histoire": "Riflor, couverte de volcans et de coulées de lave, a forgé des Advozse prudents et méfiants envers les visiteurs. Leur société valorise la discipline, la famille et la survie dans un environnement où une erreur peut être mortelle. Certains Advozse ont quitté Riflor pour devenir mercenaires, gardes ou pilotes, mais beaucoup restent profondément liés à leur planète. Pendant les guerres galactiques, leur monde reculé les a souvent tenus à l’écart des grands conflits, sans pour autant les rendre ignorants des dangers venus de l’espace. Leur corne frontale n’est pas qu’un trait physique : elle rappelle à chaque Advozse que Riflor exige respect, prudence et courage devant les forces de la nature.",
    "arme": "Corne frontale, peau résistante à la chaleur, endurance ; planète d’origine : Riflor.",
    "citation": ""
  },
  {
    "nom": "Agbui",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Agbui sont originaires de Vinsoth, monde aride de la Bordure extérieure. Petits humanoïdes élancés, ils ont une peau pâle, de grands yeux sombres et des membres fins qui leur donnent une silhouette fragile. Leur visage allongé et leurs oreilles discrètes renforcent leur air discret, presque timide. Sur Vinsoth, ils vivent dans l’ombre des Chevins, plus grands et plus dominants, et ont appris à se rendre utiles par l’intelligence, la prudence et la connaissance des routes désertiques plutôt que par la force.",
    "histoire": "L’histoire des Agbui est marquée par la domination des Chevins sur Vinsoth, où ils ont longtemps occupé une place subalterne. Malgré cela, ils ont conservé leurs communautés, leurs métiers et leur sens de l’observation. Certains ont quitté leur planète pour travailler comme techniciens, serviteurs, guides ou intermédiaires dans les ports de la Bordure extérieure. Leur discrétion les rend parfois invisibles aux yeux des puissants, mais ceux qui les connaissent savent qu’ils retiennent tout : visages, dettes, passages secrets et dangers du désert. Cette mémoire des routes et des visages fait des Agbui des témoins précieux, même lorsque les puissants de Vinsoth préfèrent les ignorer ou les réduire au silence.",
    "arme": "Discrétion, mémoire, connaissance du désert ; planète d’origine : Vinsoth.",
    "citation": ""
  },
  {
    "nom": "Aleena",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Aleena viennent d’Aleen, planète de la Bordure médiane. Très petits, souvent moins d’un mètre, ils ont un corps reptilien, une peau bleue, grise ou verte, de grands yeux et un museau court. Leur queue fine et leurs mains agiles les aident à grimper et à se déplacer vite. Malgré leur taille, les Aleena sont vifs, curieux et souvent très expressifs. Sur Aleen, ils vivent dans des cités adaptées à leur stature, où la vitesse, l’humour et la débrouillardise comptent plus que la force brute.",
    "histoire": "Aleen a donné naissance à une société animée, tournée vers le commerce et les courses. Les Aleena sont connus pour aimer la vitesse, notamment les courses de pods, où leur petite taille et leurs réflexes font merveille. Ratts Tyerell, pilote de podracer, est l’un des Aleena les plus célèbres. Leur planète a connu des tensions et des catastrophes, mais leur peuple reste réputé joyeux et tenace. Dans la République, on les croise comme pilotes, mécaniciens, marchands ou spectateurs passionnés des circuits de course. Leur petite taille, loin d’être une faiblesse, est devenue une signature : les Aleena transforment la vitesse, l’agilité et l’humour en véritables armes sociales.",
    "arme": "Réflexes rapides, agilité, petite taille utile en pilotage ; planète d’origine : Aleen.",
    "citation": ""
  },
  {
    "nom": "Amani",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Amani sont originaires de Maridun, monde de savanes et de jungles de la Bordure extérieure. Grands humanoïdes à la peau jaune ou verdâtre, ils ont un long cou, une tête étroite, de grands yeux et des bras puissants terminés par des mains griffues. Leur silhouette élancée leur permet de voir loin dans les hautes herbes de Maridun. Chasseurs et guerriers tribaux, ils portent souvent des armes simples et des ornements de clan, et leur présence impressionne autant qu’elle inquiète les colons étrangers.",
    "histoire": "Sur Maridun, les Amani vivent en tribus nomades qui chassent dans les plaines et défendent leurs territoires. L’arrivée de colons, notamment des Lurmen pacifistes pendant la Guerre des clones, a créé des tensions avec les Amani, qui voyaient ces nouveaux venus comme des intrus. Leur culture valorise la force, la chasse et l’honneur du clan. Peu présents dans la galaxie civilisée, ils restent surtout connus des explorateurs et des soldats passés par Maridun, qui se souviennent de leur taille et de leur méfiance. Leur long cou et leur regard perçant font d’eux des sentinelles naturelles des savanes, capables de repérer un danger avant même que les colons comprennent la menace.",
    "arme": "Grande taille, griffes, chasse en savane ; planète d’origine : Maridun.",
    "citation": ""
  },
  {
    "nom": "Anx",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Anx viennent de Gravlex Med, planète de la Bordure médiane. Ce sont de grands humanoïdes à la peau bleue ou grise, au crâne allongé vers l’arrière et aux traits calmes. Leur silhouette fine et leur posture droite leur donnent une allure noble, presque fragile. Sur Gravlex Med, monde de faible gravité, leurs corps se sont adaptés à des déplacements gracieux. Les Anx sont réputés réfléchis, patients et bons diplomates, plus à l’aise dans les débats et les négociations que dans les combats rapprochés.",
    "histoire": "Gravlex Med a produit une civilisation tournée vers la politique, l’administration et la diplomatie. Les Anx ont souvent représenté leur monde au Sénat galactique, où leur calme et leur mémoire des procédures étaient appréciés. Horox Ryyder fut l’un de leurs sénateurs connus sous la République. Leur planète, exposée aux invasions et aux crises, a appris à compter sur la parole autant que sur la défense. Dans la galaxie, les Anx sont vus comme des médiateurs sérieux, capables d’écouter longuement avant de trancher. Cette patience diplomatique explique pourquoi les Anx sont souvent choisis lorsque des mondes entiers cherchent une voix calme plutôt qu’une démonstration de force immédiate.",
    "arme": "Diplomatie, patience, mémoire politique ; planète d’origine : Gravlex Med.",
    "citation": ""
  },
  {
    "nom": "Arcona",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Arcona sont originaires de Cona, monde désertique de la Bordure extérieure. Humanoïdes reptiliens à la peau écailleuse brune ou verte, ils ont une tête triangulaire, de grands yeux dorés sans pupilles visibles et des mains à trois doigts. Leur corps supporte très bien la chaleur et le manque d’eau de Cona. Les Arcona sont connus pour leur sens de la communauté, leur nez sensible aux odeurs et leur faiblesse tragique pour le sel, qui agit sur eux comme une drogue puissante et addictive.",
    "histoire": "Sur Cona, les Arcona ont bâti une société collective où le groupe passe avant l’individu. Leur planète pauvre en eau les a rendus résistants, mais aussi vulnérables aux trafiquants qui exploitent leur addiction au sel. Beaucoup d’Arcona ont quitté Cona pour travailler comme ouvriers, guides ou petits commerçants dans les ports spatiaux. Leur réputation est celle d’êtres honnêtes et solidaires, parfois naïfs face aux escrocs. Dans les cantinas de Tatooine et d’ailleurs, on les reconnaît à leurs yeux dorés et à leur allure de lézards pensifs. Leur addiction au sel reste leur grande blessure collective, rappelant comment une faiblesse biologique peut devenir une chaîne entre les mains des trafiquants galactiques.",
    "arme": "Résistance à la chaleur, odorat développé, esprit collectif ; planète d’origine : Cona.",
    "citation": ""
  },
  {
    "nom": "Askajians",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Askajians viennent d’Askaj, planète reculée de la Bordure extérieure. Ce sont de grands humanoïdes massifs, à la peau épaisse et sombre, au visage large et aux traits durs. Leur corps puissant, leurs bras longs et leur démarche lente donnent l’impression de géants tranquilles. Sur Askaj, monde rude et peu visité, ils vivent dans des communautés isolées où la force physique et l’endurance sont essentielles. Leur apparence intimidante contraste souvent avec un tempérament patient, habitué aux longues saisons et aux travaux pénibles.",
    "histoire": "Askaj est restée longtemps à l’écart des grandes routes galactiques, et les Askajians ont conservé une vie simple, centrée sur leurs villages et leurs terres. Quelques-uns ont été recrutés comme gardes, porteurs ou mercenaires, car leur carrure inspire le respect. Leur histoire est peu connue dans le Noyau, ce qui renforce leur image de peuple mystérieux. Ceux qui les rencontrent découvrent pourtant une société stable, attachée à ses coutumes, qui ne cherche ni la gloire ni les conflits des grandes puissances galactiques. Leur isolement protège leurs coutumes, mais il entretient aussi les rumeurs : beaucoup imaginent des brutes, alors que les Askajians valorisent surtout la stabilité et la parole tenue.",
    "arme": "Force physique, endurance, carrure imposante ; planète d’origine : Askaj.",
    "citation": ""
  },
  {
    "nom": "Bimms",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Bimms sont originaires de Bimmisaari, monde de la Bordure médiane. Petits humanoïdes à la peau jaune ou brune, ils ont de grandes oreilles, un visage rond et des yeux vifs qui leur donnent un air curieux. Leur taille modeste ne les empêche pas d’être très actifs : marchands, guides, conteurs et négociants, ils remplissent les marchés de Bimmisaari de voix et de marchandises. Leur culture aime les histoires, les échanges et les rencontres, et leur planète est connue pour ses bazars animés.",
    "histoire": "Bimmisaari est devenue un carrefour commercial où les Bimms excellent dans l’art de vendre, raconter et négocier. Leur planète a attiré voyageurs, contrebandiers et diplomates, tous accueillis dans des marchés colorés. Les Bimms ont appris à tirer profit de leur position sans devenir une puissance militaire. Pendant les crises galactiques, leur monde a parfois servi de lieu de rencontre discret. Leur réputation est celle d’hôtes bavards et malins, capables de transformer une simple conversation en affaire, en rumeur utile ou en récit mémorable. Dans leurs marchés, une histoire bien racontée vaut parfois autant qu’une cargaison, car les Bimms savent que la réputation voyage plus vite que les vaisseaux.",
    "arme": "Commerce, négociation, connaissance des marchés ; planète d’origine : Bimmisaari.",
    "citation": ""
  },
  {
    "nom": "Bosphs",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Bosphs viennent de Bosph, planète de la Bordure extérieure. Humanoïdes fins à la peau pâle, ils ont un visage allongé, de grands yeux sombres et une silhouette délicate qui les fait paraître fragiles. Sur Bosph, monde peu connu, ils vivent dans des communautés discrètes, loin des grandes routes. Leur apparence calme et leur voix douce renforcent leur image de peuple réservé. Les Bosphs sont rarement vus dans le Noyau, et ceux qui voyagent le font souvent comme artisans, scribes ou observateurs silencieux.",
    "histoire": "L’histoire des Bosphs est surtout celle d’un peuple resté à l’écart. Bosph n’a jamais été un centre politique majeur, et ses habitants ont préféré préserver leurs traditions plutôt que chercher l’influence. Quelques Bosphs ont rejoint des équipages, des archives ou des ateliers dans la Bordure, où leur patience était appréciée. Leur discrétion les protège, mais les rend aussi vulnérables quand des puissances extérieures s’intéressent à leur monde. Dans la galaxie, ils symbolisent ces espèces tranquilles que l’histoire officielle oublie presque toujours. Cette discrétion n’est pas de la faiblesse : c’est une stratégie ancienne pour traverser les siècles sans attirer l’attention des empires, des cartels ou des conquérants.",
    "arme": "Patience, discrétion, artisanat ; planète d’origine : Bosph.",
    "citation": ""
  },
  {
    "nom": "Caamasi",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Caamasi sont originaires de Caamas, monde paisible du Noyau. Humanoïdes à la fourrure fine dorée ou brune, ils ont un museau court, de grands yeux doux et une allure calme qui inspire confiance. Leur planète Caamas était réputée pour ses forêts, ses cités harmonieuses et sa culture de non-violence. Les Caamasi possèdent une mémoire collective particulière, transmise par des souvenirs partagés, ce qui renforce leur sens de la communauté. Leur présence apaise souvent les tensions, même dans les assemblées les plus divisées.",
    "histoire": "Caamas fut un monde respecté de la République, connu pour ses diplomates et sa philosophie pacifique. Les Caamasi ont servi comme médiateurs, archivistes et conseillers, convaincus que la mémoire commune pouvait éviter de répéter les erreurs. Leur planète a subi de terribles destructions pendant les conflits galactiques, laissant une blessure profonde dans leur peuple. Malgré cela, beaucoup de Caamasi ont continué à défendre la paix et la réconciliation. Leur histoire rappelle que certaines civilisations choisissent la douceur même quand la galaxie les écrase. Leur mémoire partagée fait de chaque Caamasi un héritier vivant de son peuple, portant les joies, les deuils et les leçons de Caamas dans son propre esprit.",
    "arme": "Mémoire collective, diplomatie, non-violence ; planète d’origine : Caamas.",
    "citation": ""
  },
  {
    "nom": "Chadra-Fan",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Chadra-Fan viennent de Chad, planète océanique de la Bordure extérieure. Petits humanoïdes rongeurs, ils ont une fourrure brune ou grise, de grandes oreilles, un museau pointu et des yeux brillants. Leur taille d’environ un mètre et leurs mains agiles en font d’excellents techniciens, capables de se glisser dans les conduits et de réparer ce que d’autres ne peuvent atteindre. Sur Chad, monde couvert d’eau, ils vivent dans des habitats adaptés aux marées, toujours prêts à bricoler, nager ou démonter une machine.",
    "histoire": "Chad a façonné des Chadra-Fan débrouillards, habitués à vivre entre eau, machines et espaces confinés. Beaucoup ont quitté leur planète pour devenir mécaniciens, techniciens de vaisseaux ou petits réparateurs dans les ports spatiaux. Leur curiosité peut les attirer vers les ennuis, mais leur habileté les rend précieux. Dans la galaxie, on les croise souvent près des moteurs, des droïdes et des systèmes de survie. Leur réputation est celle de petites mains rapides, capables de sauver un vaisseau avec quelques outils et beaucoup d’audace. Leur agilité dans les conduits et les compartiments étroits explique pourquoi tant d’équipages préfèrent un Chadra-Fan à un droïde lorsqu’une réparation urgente devient vraiment critique.",
    "arme": "Agilité, technique, natation ; planète d’origine : Chad.",
    "citation": ""
  },
  {
    "nom": "Chistori",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Chistori sont une espèce reptilienne dont la planète d’origine reste mal connue, ce qui ajoute à leur mystère. Grands et musclés, ils ont une peau écailleuse sombre, une tête allongée, des yeux perçants et une mâchoire puissante. Leur silhouette de prédateurs les rend intimidants, surtout lorsqu’ils portent des armures ou des armes de chasse. On les rencontre surtout loin de leur monde natal, comme mercenaires, gardes ou chasseurs, et leur origine incertaine nourrit les rumeurs dans les cantinas de la Bordure.",
    "histoire": "L’histoire des Chistori est fragmentaire, car leur planète d’origine n’est pas clairement établie dans les archives galactiques. Ce que l’on sait vient surtout d’individus rencontrés comme combattants, éclaireurs ou hommes de main. Leur réputation de prédateurs patients les précède, et peu de gens cherchent à les provoquer. Certains ont servi des seigneurs du crime ou des compagnies mercenaires, où leur force et leur sang-froid étaient recherchés. Leur mystère fait partie de leur image : un peuple de chasseurs dont la galaxie connaît les griffes, mais pas vraiment le foyer. Sans planète d’origine clairement connue, ils restent des silhouettes de chasseurs dans la Bordure, respectées, craintes et entourées d’un mystère que personne n’a encore dissipé.",
    "arme": "Force, griffes, instinct de chasseur ; planète d’origine : inconnue, espèce répandue dans la Bordure.",
    "citation": ""
  },
  {
    "nom": "Coynites",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Coynites sont originaires de Coyn, planète de la Bordure extérieure. Humanoïdes reptiliens à la peau écailleuse, ils ont un museau allongé, des yeux vifs et une posture fière. Leur corps athlétique et leurs griffes en font des combattants redoutés. Sur Coyn, leur société est organisée autour de l’honneur, des duels et du respect des codes guerriers. Ils portent souvent des armes traditionnelles et considèrent la lâcheté comme une honte. Leur apparence de lézards nobles correspond bien à leur réputation de mercenaires disciplinés.",
    "histoire": "Coyn a produit une culture guerrière où le courage et la parole donnée comptent énormément. Les Coynites ont longtemps vendu leurs services comme mercenaires, mais selon des règles strictes qui les distinguent des simples tueurs. Leur histoire est marquée par des conflits avec des voisins et par la défense de leur honneur collectif. Dans la galaxie, un Coynite engagé est réputé loyal envers son contrat, mais dangereux si on le trompe. Leur peuple reste fier, attaché à Coyn et à ses traditions de combat ritualisé. Leur code guerrier impose aussi de reconnaître un adversaire courageux, ce qui rend les Coynites plus honorables que beaucoup de mercenaires rencontrés dans la Bordure extérieure.",
    "arme": "Code d’honneur, duels, griffes et armes traditionnelles ; planète d’origine : Coyn.",
    "citation": ""
  },
  {
    "nom": "Dathomiriens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Dathomiriens viennent de Dathomir, monde sauvage de la Bordure extérieure couvert de forêts rouges et de marais. Humanoïdes proches des humains, ils ont souvent une peau pâle, des traits marqués et, pour les Sœurs de la Nuit, des tatouages et des tenues rituelles impressionnantes. Sur Dathomir, la magie des Sœurs, les rancors apprivoisés et les clans rivaux façonnent une culture dure et mystique. Les femmes y occupent une place centrale dans plusieurs clans, tandis que les hommes, comme les Frères de la Nuit, vivent sous leur autorité.",
    "histoire": "Dathomir est célèbre pour les Sœurs de la Nuit, sorcières utilisant une forme sombre de la Force, et pour des figures comme Mère Talzin, Asajj Ventress ou Merrin. La planète a été ravagée par les guerres, les Sith et les massacres, laissant des clans brisés et des survivants marqués. Les Dathomiriens ont une histoire de survie, de rituels et de vengeance, mais aussi de liens profonds avec leur monde et ses créatures. Leur nom évoque la brume rouge, les rancors et une magie que même les Jedi préfèrent ne pas approcher. Entre brume rouge, clans rivaux et rancors, Dathomir a façonné un peuple où la survie, la magie et la mémoire des morts restent intimement liées chaque jour.",
    "arme": "Magie des Sœurs de la Nuit, rancors apprivoisés, survie sauvage ; planète d’origine : Dathomir.",
    "citation": ""
  },
  {
    "nom": "Dowutins",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Dowutins sont originaires de Dowut, planète de la Bordure extérieure. Grands humanoïdes massifs, ils ont une peau épaisse, un visage large, de petits yeux et une silhouette imposante qui rappelle un colosse tranquille. Leur corps robuste supporte bien les travaux lourds et les environnements difficiles de Dowut. Malgré leur taille, beaucoup de Dowutins ont un tempérament patient et une voix grave qui rassure. On les voit souvent comme gardes, ouvriers ou soldats, car leur présence suffit parfois à calmer une foule ou dissuader une bagarre.",
    "histoire": "Dowut est un monde peu central dans la politique galactique, mais ses habitants ont trouvé leur place dans les armées, les chantiers et les services de sécurité. Les Dowutins sont appréciés pour leur fiabilité et leur force, même si leur lenteur apparente peut tromper les observateurs pressés. Certains ont servi la République ou la Résistance, où leur carrure faisait d’eux des protecteurs naturels. Leur histoire reste discrète, loin des grandes légendes, mais leur peuple incarne une solidité simple : tenir bon, protéger les autres et ne pas reculer. Leur calme impressionne autant que leur taille : un Dowutin qui se place entre un danger et ses protégés devient presque un mur vivant difficile à contourner.",
    "arme": "Force colossale, endurance, présence dissuasive ; planète d’origine : Dowut.",
    "citation": ""
  },
  {
    "nom": "Draethos",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Draethos viennent de Thosa, planète de la Bordure extérieure. Humanoïdes grands et minces, ils ont une peau sombre, un visage allongé, des yeux profonds et une allure presque spectrale. Leur corps élancé et leurs gestes lents donnent une impression de calme inquiétant. Sur Thosa, monde isolé, ils ont développé une culture réservée, tournée vers la pensée et la maîtrise de soi. Les Draethos sont réputés intelligents, parfois télépathes selon les récits, et leur présence silencieuse peut mettre mal à l’aise ceux qui ne les connaissent pas.",
    "histoire": "Thosa est restée longtemps à l’écart des grandes affaires galactiques, et les Draethos ont cultivé une réputation de sages distants. Quelques-uns ont quitté leur planète pour devenir conseillers, espions ou médiateurs, où leur capacité d’observation faisait merveille. Leur histoire est peu documentée, ce qui nourrit les légendes sur leurs pouvoirs mentaux. Dans les ports de la Bordure, on les croise rarement, mais on s’en souvient : silhouettes hautes, regard profond, paroles rares. Leur peuple semble préférer comprendre la galaxie sans se laisser entraîner par elle. Leur silence n’est pas vide ; il semble toujours contenir une observation, un jugement ou une pensée que les autres espèces mettent longtemps à comprendre vraiment.",
    "arme": "Observation, calme mental, réputation télépathique ; planète d’origine : Thosa.",
    "citation": ""
  },
  {
    "nom": "Dug",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Dug sont originaires de Malastare, planète de la Bordure médiane connue pour ses courses et ses marécages. Petits humanoïdes à la peau brune ou grise, ils marchent sur leurs bras puissants, leurs jambes servant surtout à manipuler les objets. Leur visage allongé, leurs oreilles tombantes et leur museau expressif les rendent reconnaissables entre tous. Sur Malastare, ils vivent aux côtés des Gran, avec lesquels les tensions sont anciennes. Les Dug sont vifs, agressifs parfois, et très doués pour la mécanique et le pilotage.",
    "histoire": "Malastare a une histoire marquée par la rivalité entre Dug et Gran, chacun revendiquant une place dominante sur la planète. Les Dug se sont fait connaître dans les courses de pods, où Sebulba est devenu célèbre autant pour son talent que pour sa triche. Leur culture valorise la débrouillardise, la provocation et la vitesse. Dans la galaxie, on les croise comme pilotes, mécaniciens ou petits escrocs. Leur petite taille ne doit pas tromper : un Dug en colère, suspendu à ses bras puissants, peut être étonnamment rapide et dangereux. Leur façon de marcher sur les bras surprend toujours les étrangers, mais sur Malastare, c’est le signe d’un peuple rapide, fier et impossible à humilier facilement.",
    "arme": "Bras puissants, pilotage, mécanique ; planète d’origine : Malastare.",
    "citation": ""
  },
  {
    "nom": "Elomin",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Elomin sont originaires d’Elom, monde froid de la Bordure extérieure. Humanoïdes à la peau rouge ou rosée, ils ont des cornes recourbées sur la tête, un visage marqué et une silhouette robuste adaptée aux climats rudes d’Elom. Leurs yeux sombres et leur posture droite leur donnent un air fier, parfois intimidant. Sur leur planète glaciale, ils vivent dans des communautés résistantes, habituées au vent, à la neige et aux longues nuits. Leur apparence démoniaque aux yeux de certains étrangers contraste avec une culture ordonnée et patiente.",
    "histoire": "Elom, planète froide et isolée, a forgé des Elomin endurants et attachés à leurs traditions. Leur monde a attiré l’attention de l’Empire et d’autres puissances pour ses ressources et sa position, exposant son peuple à des pressions extérieures. Certains Elomin ont quitté leur planète pour devenir soldats, gardes ou explorateurs, où leur résistance au froid était un atout. Leur histoire reste peu connue dans le Noyau, mais elle parle de survie dans un environnement hostile et de fierté face aux envahisseurs qui sous-estimaient leur détermination. Leurs cornes et leur peau rouge les rendent inoubliables, mais ce sont surtout leur patience et leur résistance au froid qui définissent les Elomin loin d’Elom.",
    "arme": "Cornes, résistance au froid, endurance ; planète d’origine : Elom.",
    "citation": ""
  },
  {
    "nom": "Evocii",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Evocii sont originaires d’Evocar, monde devenu Nal Hutta après l’arrivée des Hutts. Petits humanoïdes à la peau verte ou brune, ils ont de grands yeux, un visage fin et une silhouette fragile qui reflète des siècles de domination. Sur Nal Hutta, planète marécageuse contrôlée par les Hutts, ils vivent souvent dans la pauvreté, au service des cartels. Leur apparence discrète cache une grande capacité d’adaptation : ils connaissent les marais, les passages cachés et les dangers d’un monde où les puissants les ont presque effacés.",
    "histoire": "L’histoire des Evocii est tragique : leur monde Evocar fut pris par les Hutts, qui le renommèrent Nal Hutta et réduisirent ses habitants natifs à une place subalterne. Malgré l’oppression, les Evocii ont survécu dans les marécages, les bidonvilles et les marges du pouvoir hutt. Certains ont fui pour chercher une vie libre, d’autres sont restés en espérant retrouver un jour leur terre. Leur peuple rappelle que derrière les palais des cartels, il existe des natifs dépossédés dont la mémoire conserve le vrai nom de la planète. Leur survie discrète sur Nal Hutta est une forme de résistance : tant qu’un Evocii se souvient d’Evocar, les Hutts n’ont pas entièrement gagné leur conquête.",
    "arme": "Connaissance des marais, discrétion, survie sous domination hutt ; planète d’origine : Evocar, devenue Nal Hutta.",
    "citation": ""
  },
  {
    "nom": "Vornskr",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Prédateur canin de Myrkr, le vornskr possède un corps musclé couvert d’une fourrure sombre, de longues pattes griffues et une queue terminée par un aiguillon venimeux. Ses yeux brillent dans la pénombre des forêts où il traque les proies sensibles à la Force. Il chasse surtout à l’odorat et grâce à une perception instinctive de cette énergie, ce qui le rend redoutable pour les Jedi. Solitaire ou en petits groupes, il défend farouchement son territoire sur Myrkr, monde boisé de la Bordure Extérieure.",
    "histoire": "Les vornskrs vivaient dans les forêts de Myrkr bien avant l’arrivée des colons, évoluant aux côtés des ysalamiris dont ils percevaient l’influence sur la Force. Les contrebandiers et les chasseurs apprirent à les craindre, car ils repéraient les utilisateurs de la Force et attaquaient sans hésiter. Talon Karrde en apprivoisa deux, Sturm et Drang, utilisés comme gardes sur Myrkr. Pendant la campagne de Thrawn, leur présence rappela que la faune locale pouvait neutraliser certains avantages Jedi. Ils restent le symbole sauvage et imprévisible de Myrkr. Les dresseurs expérimentés savent qu’un vornskr ne se soumet jamais complètement : il respecte la force, la patience et la nourriture régulière, mais conserve toujours l’instinct de traquer ce qui brille dans la Force autour de lui.",
    "arme": "Griffes, crocs et aiguillon caudal venimeux ; détection instinctive de la Force.",
    "citation": ""
  },
  {
    "nom": "Ysalamiri",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Petit lézard arboricole de Myrkr, l’ysalamiri mesure moins d’un mètre, avec une peau écailleuse, de courtes pattes munies de griffes et une queue enroulée autour des branches. Il se nourrit de la sève des arbres olbio et reste presque immobile pendant des jours. Son pouvoir unique consiste à créer une bulle où la Force est repoussée, protection évoluée contre les vornskrs. Sur Myrkr, ces créatures vivent en colonies dans la canopée et ne survivent guère loin de leurs arbres nourriciers.",
    "histoire": "Les ysalamiris furent découverts lorsque les explorateurs comprirent pourquoi la Force semblait absente dans certaines zones de Myrkr. Le Grand Amiral Thrawn exploita leur capacité en les transportant sur des cadres nutritifs, créant des zones protégées contre les Jedi et contre Joruus C’baoth. Talon Karrde contrôla longtemps leur commerce, tandis que les impériaux cherchaient à les militariser. Leur fragilité rendait leur usage difficile : détachés brutalement de l’arbre olbio, ils mouraient. Ils devinrent néanmoins l’un des contre-pouvoirs naturels les plus célèbres face à la Force. Leur commerce resta strictement surveillé, car une colonie entière pouvait transformer un palais, une prison ou un vaisseau en zone morte pour les Jedi, bouleversant l’équilibre d’une bataille sans tirer un seul coup de blaster.",
    "arme": "Bulle répulsive contre la Force ; aucun moyen d’attaque direct.",
    "citation": ""
  },
  {
    "nom": "Taozin",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Immense mille-pattes aveugle originaire de Va’art, le taozin possède un corps segmenté protégé par une carapace presque impénétrable et de nombreuses pattes articulées. Il vit dans les cavernes humides et les marécages sombres, guidé par l’odorat et les vibrations. Sa peau contient des nodules qui le rendent presque invisible dans la Force, adaptation contre les prédateurs sensibles. Sur Va’art, il chasse lentement mais sûrement, écrasant ou dévorant les créatures qui s’aventurent dans ses galeries. Sa taille peut dépasser plusieurs mètres.",
    "histoire": "Le taozin est surtout connu pour sa carapace utilisée par les Sith et les assassins : des armures fabriquées dans sa peau permettaient de masquer leur présence aux Jedi. Darth Maul porta une protection de ce type lors de missions secrètes, notamment contre des cibles sensibles à la Force. Les chasseurs de Va’art risquaient leur vie pour récolter cette matière rare, car l’animal résistait aux armes ordinaires. Les légendes locales en font un gardien des profondeurs, presque impossible à détecter avant qu’il ne surgisse des ténèbres. Les armuriers qui travaillent sa carapace doivent la traiter lentement, car une mauvaise préparation détruit ses propriétés. Une pièce authentique vaut une fortune auprès des assassins, des Sith et des chasseurs de Jedi.",
    "arme": "Carapace quasi impénétrable, mandibules puissantes, invisibilité dans la Force.",
    "citation": ""
  },
  {
    "nom": "Voxyn",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Créature génétiquement créée par les Yuuzhan Vong, le voxyn ressemble à un chien-loup massif au pelage sombre, doté d’ailes membraneuses, de griffes acérées et d’une queue hérissée. Son cri ultrasonique peut briser les os et désorienter ses proies. Conçu pour traquer les Jedi, il perçoit leur présence dans la Force et les poursuit avec une endurance terrifiante. Les voxyn furent élevés dans des installations yuuzhan vong, notamment sur Myrkr occupée, où leurs meutes devinrent une menace directe pour les chevaliers infiltrés.",
    "histoire": "Pendant l’invasion yuuzhan vong, les voxyn furent créés à partir de matériel génétique de vornskr afin de chasser les Jedi. Une mission de jeunes chevaliers sur Myrkr visait à détruire leur reine et empêcher leur reproduction. Anakin Solo y trouva la mort en protégeant ses compagnons, tandis que Jacen Solo fut capturé. La destruction de la reine limita leur nombre, mais les voxyn restants continuèrent de hanter les Jedi. Ils incarnent la biotechnologie guerrière des Yuuzhan Vong, née pour exterminer les utilisateurs de la Force. Leur cri, leurs ailes et leur odorat surnaturel en faisaient des prédateurs presque parfaits, mais leur dépendance à la reine révélait la faiblesse de cette arme vivante créée trop vite par les modeleurs vong.",
    "arme": "Cri ultrasonique, griffes, crocs, ailes et traque des Jedi par la Force.",
    "citation": ""
  },
  {
    "nom": "Amphistaff",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Serpent vivant utilisé comme arme par les Yuuzhan Vong, l’amphistaff possède un corps long et souple couvert d’écailles dures, une tête triangulaire et des crocs venimeux. Il peut se raidir instantanément pour devenir un bâton, un fouet ou une lance, selon la volonté de son maître. Originaire des mondes-biotechnologies yuuzhan vong et élevé sur leurs vaisseaux-mondes, il ne se laisse manier que par celui qu’il reconnaît. Son venin et sa force en font une arme vivante redoutée au corps à corps.",
    "histoire": "L’amphistaff accompagnait les guerriers yuuzhan vong lors de l’invasion de la galaxie, remplaçant les armes mécaniques rejetées par leur religion. Les Jedi durent apprendre à affronter une arme capable de changer de forme, de mordre et de résister aux sabres laser pendant de brefs instants. Des duels célèbres opposèrent des chevaliers à des commandants vong armés d’amphistaffs. Après la guerre, la plupart disparurent avec leurs maîtres ou furent relâchés sur Zonama Sekot. Ils symbolisent l’union entre créature, arme et foi yuuzhan vong. Un amphistaff mal nourri ou maltraité pouvait se retourner contre son porteur, rappelant aux guerriers vong que leur arme n’était pas un outil inerte, mais un compagnon dangereux exigeant respect et discipline constante.",
    "arme": "Corps durcissable en bâton ou fouet, morsure venimeuse, écailles résistantes.",
    "citation": ""
  },
  {
    "nom": "Chazrach",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Petit reptile bipède originaire d’un monde conquis par les Yuuzhan Vong, le chazrach possède une peau écailleuse, un museau allongé, des dents pointues et des bras griffus. Réduit en esclavage et conditionné par des implants, il servait de chair à canon dans les armées vong. Malgré sa petite taille, il attaquait en hordes, armé de lances organiques et d’une férocité désespérée. Les chazrachs étaient transportés sur les vaisseaux-mondes et déployés sur les planètes envahies, notamment lors des batailles contre la Nouvelle République.",
    "histoire": "Les chazrachs furent asservis par les Yuuzhan Vong après la conquête de leur planète, puis utilisés comme troupes sacrifiables pendant l’invasion galactique. Leur obéissance venait de la douleur et du conditionnement, non d’une loyauté réelle. Les soldats de la Nouvelle République les affrontèrent sur plusieurs mondes, découvrant des créatures terrorisées autant que dangereuses. Après la défaite vong, certains survivants furent libérés ou abandonnés. Leur destin illustre la cruauté du système vong, qui transformait des peuples entiers en outils de guerre vivants. Les libérateurs découvrirent que beaucoup de chazrachs craignaient encore leurs anciens maîtres, même après la guerre, et qu’il fallait du temps pour leur apprendre qu’ils n’étaient plus des armes mais des êtres libres.",
    "arme": "Griffes, dents, lances organiques et attaques en horde.",
    "citation": ""
  },
  {
    "nom": "Dovin basal",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Créature biotechnologique yuuzhan vong, le dovin basal ressemble à une masse charnue munie de tentacules et d’organes sensoriels, installée dans les coques des vaisseaux-mondes et des coraux skippers. Il manipule la gravité, créant des singularités capables d’absorber les tirs, de dévier les missiles et de propulser les vaisseaux. Originaire des écosystèmes artificiels vong, il vit intégré à la structure qu’il protège. Sur les mondes occupés, des dovin basals géants servaient aussi à remodeler les champs gravitationnels et à défendre les positions vong.",
    "histoire": "Les dovin basals furent l’une des armes les plus déroutantes de l’invasion yuuzhan vong. Leurs singularités avalaient les tirs de turbolaser et perturbaient les boucliers de la Nouvelle République, forçant les tacticiens à inventer de nouvelles méthodes. À Helska, un dovin basal planétaire modifiait le climat et la gravité. Les Jedi comprirent qu’il fallait saturer ces créatures de feu pour les épuiser. Après la guerre, la plupart furent détruits ou retirés avec les vaisseaux vong, laissant le souvenir d’une défense vivante presque impénétrable. Les pilotes de la Nouvelle République apprirent à coordonner leurs salves pour saturer ces créatures, car un dovin basal isolé pouvait absorber des tirs qui auraient détruit n’importe quel bouclier mécanique ordinaire.",
    "arme": "Manipulation gravitationnelle, singularités défensives et propulsion organique.",
    "citation": ""
  },
  {
    "nom": "Grutchin",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Insecte biotechnologique yuuzhan vong, le grutchin possède une carapace sombre, six pattes griffues, des mandibules capables de déchirer le métal et un corps allongé adapté au vide spatial. Lancé contre les vaisseaux ennemis, il s’accroche à la coque et la ronge jusqu’à provoquer des brèches mortelles. Élevé dans les vaisseaux-mondes vong, il survit brièvement dans l’espace et se déplace grâce à de petites membranes. Sur les champs de bataille orbitaux, des essaims de grutchins transformaient des croiseurs entiers en épaves éventrées.",
    "histoire": "Les grutchins furent employés dès les premières batailles contre la Nouvelle République, notamment pour attaquer les vaisseaux qui croyaient leurs coques invulnérables. Les équipages durent sortir dans l’espace ou utiliser des armes de bord pour les arracher avant qu’ils ne percent les compartiments. Leur appétit pour le métal et les systèmes électroniques en faisait une arme psychologique autant que matérielle. Après l’invasion, les survivants furent exterminés dès qu’ils étaient repérés. Ils restent l’exemple parfait de l’arsenal vivant yuuzhan vong, conçu pour dévorer la technologie. Le bruit de leurs mandibules sur la coque terrorisait les équipages, car il annonçait une brèche imminente, une dépressurisation possible et la mort lente dans le vide si rien n’était fait rapidement.",
    "arme": "Mandibules dévoreuses de métal, griffes, survie temporaire dans le vide.",
    "citation": ""
  },
  {
    "nom": "Rakamat",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Immense créature de siège yuuzhan vong, le rakamat ressemble à un colosse quadrupède couvert de plaques osseuses, portant sur son dos des organes lanceurs de plasma et des structures de commandement. Il avance lentement sur les champs de bataille planétaires, écrasant les fortifications sous ses pattes massives. Élevé dans les écosystèmes de guerre vong et déployé sur les mondes envahis, il combine artillerie vivante et forteresse mobile. Sa peau épaisse résiste aux tirs légers, tandis que ses projectiles organiques ravagent les positions défensives.",
    "histoire": "Les rakamat furent utilisés lors des grandes invasions terrestres yuuzhan vong, servant de plateformes d’artillerie contre les villes et les bases de la Nouvelle République. Leur apparition semait la panique, car les armes conventionnelles peinaient à percer leur cuirasse. Les Jedi et les commandos devaient viser leurs organes vulnérables ou les attirer dans des pièges. Après la guerre, ces monstres furent abattus ou laissés mourir avec les écosystèmes vong. Ils symbolisent la guerre totale des envahisseurs, où même les machines de siège étaient des êtres vivants. Son avancée lente mais inexorable forçait les défenseurs à abandonner des positions entières, car rester sous son artillerie organique revenait à attendre l’écrasement ou l’incendie des bunkers les plus solides.",
    "arme": "Artillerie plasma organique, masse écrasante, cuirasse osseuse épaisse.",
    "citation": ""
  },
  {
    "nom": "Slivilith",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Créature volante yuuzhan vong, le slivilith possède un corps allongé, de grandes ailes membraneuses et une tête munie d’yeux composés et de mandibules. Il sert de monture ou de vecteur vivant pour transporter des guerriers et des charges organiques au-dessus des champs de bataille. Élevé dans les vaisseaux-mondes et les zones occupées, il vole avec agilité malgré sa taille. Sur les planètes envahies, les sliviliths patrouillaient le ciel, repérant les troupes ennemies et fondant sur elles pour les harceler ou les déchiqueter.",
    "histoire": "Les sliviliths furent employés comme appui aérien par les Yuuzhan Vong pendant l’invasion, complétant les coraux skippers dans l’atmosphère des mondes conquis. Les forces de la Nouvelle République apprirent à les abattre avant qu’ils ne signalent leurs positions. Leur nature vivante rendait leur comportement imprévisible, mais leur lien avec leurs maîtres vong assurait une obéissance presque totale. Après la défaite des envahisseurs, la plupart disparurent faute de soins adaptés. Ils rappellent que l’armée vong ne possédait presque aucune machine : même son aviation respirait. Leurs ailes fragiles exigeaient des soins constants, et les modeleurs vong devaient réparer les déchirures après chaque bataille, faute de quoi ces montures vivantes perdaient rapidement leur valeur militaire sur le terrain.",
    "arme": "Griffes, mandibules, vol rapide et transport de guerriers ou de charges.",
    "citation": ""
  },
  {
    "nom": "Tsik-seru",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Petite créature biotechnologique yuuzhan vong, le tsik-seru ressemble à un insecte ailé au corps segmenté, doté d’un dard et de glandes produisant des substances chimiques. Il servait de messager, de capteur vivant ou d’arme de harcèlement selon sa modification. Élevé dans les écosystèmes vong, il pouvait voler dans les couloirs des vaisseaux-mondes et sur les planètes occupées. Sa taille réduite lui permettait de passer inaperçu, tandis que ses piqûres provoquaient douleur, paralysie ou infection chez les victimes non préparées. Il reste très discret.",
    "histoire": "Les tsik-seru furent utilisés par les Yuuzhan Vong comme outils vivants de communication et de surveillance, remplaçant les droïdes qu’ils méprisaient. Dans les zones occupées, ils transmettaient des signaux chimiques entre unités et repéraient les intrus. Les résistants apprirent à les écraser ou à brouiller leurs phéromones. Après la guerre, ces créatures disparurent avec les infrastructures vong, incapables de survivre sans leurs maîtres. Elles montrent jusqu’où allait la biotechnologie vong : même les messages et les capteurs étaient des êtres vivants modifiés. Leur petite taille les rendait difficiles à éliminer complètement, et les équipes de décontamination devaient inspecter les conduits, les réserves et les zones humides où ils pouvaient pondre ou se cacher durablement.",
    "arme": "Dard venimeux, vol discret, signaux chimiques et surveillance.",
    "citation": ""
  },
  {
    "nom": "Yuuzhan Vong corail",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Le corail yuuzhan vong, appelé yorik corail, est un organisme vivant à croissance rapide formant des structures dures, poreuses et teintées de rouge, de gris ou de brun. Il constitue la coque des coraux skippers, des vaisseaux-mondes et des bâtiments vong. Cultivé dans des cuves organiques et sur les mondes transformés, il se répare lentement et peut être façonné par les modeleurs. Sur les planètes envahies, des récifs de corail remplaçaient les villes, créant des paysages étrangers où la technologie semblait pousser comme une forêt minérale.",
    "histoire": "Le yorik corail fut le matériau central de la civilisation yuuzhan vong, utilisé pour construire vaisseaux, armes et habitats sans recourir au métal. Pendant l’invasion, les coraux skippers en corail résistaient aux tirs grâce à leurs dovin basals et à leur coque vivante. Les scientifiques de la Nouvelle République étudièrent ses propriétés pour comprendre l’ennemi. Après la guerre, les structures de corail furent démantelées ou laissées à Zonama Sekot. Il reste le symbole d’une culture qui considérait la vie comme l’unique matière légitime de construction. Les modeleurs vong sculptaient ce corail avec une précision rituelle, car une croissance mal contrôlée pouvait déformer un vaisseau, bloquer un passage ou affaiblir une coque au moment le plus critique.",
    "arme": "Coque vivante autoréparatrice, résistance aux tirs, croissance contrôlée.",
    "citation": ""
  },
  {
    "nom": "Bouncer",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Créature flottante originaire de Ruusan, le bouncer ressemble à une méduse aérienne translucide, avec un corps sphérique, de longs tentacules et des organes lumineux. Il dérive dans les courants d’air des vallées, se nourrissant de micro-organismes et communiquant par des impulsions télépathiques simples. Les bouncers sont pacifiques et curieux, attirés par les émotions fortes. Sur Ruusan, monde marqué par les anciennes guerres Jedi-Sith, ils survivent dans les zones sauvages et servent parfois de guides involontaires aux voyageurs perdus. Il inspire confiance.",
    "histoire": "Les bouncers furent observés sur Ruusan après les batailles de la Vallée des Jedi, où leur sensibilité aux émotions les rendait étrangement réactifs aux lieux chargés de Force. Des explorateurs racontèrent qu’ils suivaient les Jedi ou fuyaient les zones de mort. Leur nature télépathique limitée intrigua les scientifiques, sans jamais en faire des animaux domestiques fiables. Protégés par l’isolement de Ruusan, ils continuent de flotter au-dessus des plaines et des ruines. Ils incarnent la vie fragile qui persiste après les catastrophes galactiques. Leur douceur contraste avec la violence de Ruusan, et certains voyageurs affirment qu’un bouncer qui les suit annonce un lieu sûr, tandis qu’un groupe qui fuit signale un danger proche ou une douleur ancienne.",
    "arme": "Tentacules urticants légers, communication télépathique, flottement aérien.",
    "citation": ""
  },
  {
    "nom": "Drebbin",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Grand animal de charge originaire de Tatooine, le drebbin possède un corps massif, une peau épaisse couleur sable, de courtes pattes puissantes et une tête allongée munie de petites cornes. Adapté aux déserts, il supporte la chaleur, la soif et les longues marches entre les fermes d’humidité. Les colons l’utilisent pour tirer des chariots et transporter de l’eau, tandis que les Jawas l’échangent parfois contre des pièces. Sur Tatooine, sa lenteur légendaire est compensée par une endurance remarquable et un tempérament généralement docile.",
    "histoire": "Les drebbins furent domestiqués par les fermiers de Tatooine qui ne pouvaient s’offrir de véhicules fiables dans les zones reculées. Ils accompagnaient les caravanes entre Mos Eisley, Anchorhead et les fermes isolées, survivant aux tempêtes de sable grâce à leurs narines filtrantes. Les Tuskens les chassaient parfois pour leur viande, tandis que les colons les protégeaient comme des biens précieux. À l’ère impériale, ils restaient présents dans les marchés ruraux. Leur présence rappelle que, même sur une planète technologique, les animaux de trait gardent une place essentielle. Les enfants des fermes leur donnent souvent des noms, car un drebbin fidèle peut accompagner une famille pendant des années, tirant les charges, supportant les tempêtes et reconnaissant la voix de ses maîtres.",
    "arme": "Force de traction, endurance désertique, cornes défensives.",
    "citation": ""
  },
  {
    "nom": "Filar-Nitzan",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Créature parasitaire originaire de régions sombres de la galaxie, le filar-nitzan est un ver translucide presque invisible, doté de filaments nerveux et d’une bouche minuscule. Il pénètre le corps d’un hôte et s’installe près du cerveau, influençant ses émotions et ses perceptions. On le rencontre dans des environnements humides, des épaves et des mondes peu explorés où il attend un porteur. Sa présence peut provoquer paranoïa, agressivité ou visions, rendant son diagnostic difficile. Les médecins le considèrent comme l’un des parasites les plus insidieux connus.",
    "histoire": "Les filar-nitzans furent signalés lors d’expéditions où des équipages entiers semblaient perdre la raison sans cause apparente. Les Jedi découvrirent que le parasite réagissait aux émotions et pouvait amplifier la peur ou la colère de son hôte. Des traitements chirurgicaux et des techniques de Force permirent parfois de l’extraire, mais non sans risque. Les autorités sanitaires mirent en garde les voyageurs contre les eaux stagnantes de certains mondes. Cette créature reste un avertissement : dans la galaxie, le danger peut être microscopique et intérieur. Les médecins recommandent une quarantaine stricte après toute exposition suspecte, car un hôte infecté peut sembler normal pendant des jours avant que ses décisions ne deviennent étranges, violentes ou dangereusement imprévisibles pour son entourage.",
    "arme": "Parasitisme cérébral, manipulation émotionnelle, discrétion presque totale.",
    "citation": ""
  },
  {
    "nom": "Gernarl",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Prédateur quadrupède originaire des plaines de Dantooine, le gernarl possède un corps trapu, une fourrure brune rayée, de puissantes mâchoires et des griffes adaptées à la course. Il chasse en meute les herbivores des prairies, utilisant la coordination et l’endurance plutôt que la vitesse pure. Sur Dantooine, il évite généralement les fermes, mais peut attaquer le bétail isolé. Ses yeux jaunes et son museau court lui donnent un air de hyène massive. Les colons le respectent comme un régulateur naturel de la faune locale.",
    "histoire": "Les gernarls peuplaient les plaines de Dantooine bien avant l’installation des colons et de l’enclave Jedi. Les fermiers apprirent à protéger leurs troupeaux sans exterminer les meutes, car elles limitaient les herbivores destructeurs. Pendant les guerres, les populations reculèrent vers les zones sauvages, puis revinrent lorsque les fermes furent reconstruites. Des récits locaux parlent de gernarls suivant les voyageurs à distance, curieux mais prudents. Ils font partie de l’équilibre fragile de Dantooine, monde agricole où la nature reste présente malgré la colonisation. Les meutes marquent leur territoire par des cris graves à la tombée de la nuit, et les fermiers expérimentés savent reconnaître ces appels pour rentrer le bétail avant que la chasse ne commence vraiment.",
    "arme": "Mâchoires puissantes, griffes, chasse en meute et endurance.",
    "citation": ""
  },
  {
    "nom": "Ginntho",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Araignée géante originaire de Dathomir, le ginntho possède un corps velu, huit longues pattes articulées, des yeux multiples et des crochets venimeux. Il tisse des toiles entre les arbres des forêts brumeuses et attend que ses proies s’y empêtrent. Les Sœurs de la Nuit connaissent ses territoires et évitent ses zones de chasse, sauf lorsqu’elles récoltent son venin. Sur Dathomir, monde sauvage imprégné de magie, le ginntho est un prédateur redouté des voyageurs imprudents. Sa taille peut dépasser celle d’un humain adulte.",
    "histoire": "Les ginnthos ont toujours hanté les forêts de Dathomir, où les clans de sorcières apprirent à lire leurs toiles comme des signes de danger. Des rancors jeunes et des voyageurs égarés figurent parmi leurs proies. Pendant les conflits impliquant les Sœurs de la Nuit, leurs territoires servaient parfois de défenses naturelles contre les intrus. Les chasseurs qui tentaient de capturer un ginntho pour son venin revenaient rarement indemnes. La créature symbolise Dathomir : belle, ancienne et mortelle pour ceux qui sous-estiment sa faune. Ses toiles retiennent la brume du matin et brillent faiblement entre les arbres, offrant un avertissement visible aux voyageurs attentifs, mais les imprudents ne les voient souvent qu’une fois déjà empêtrés dedans.",
    "arme": "Venin, toiles géantes, crochets et embuscade silencieuse.",
    "citation": ""
  },
  {
    "nom": "Graal",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Grand herbivore originaire d’Alderaan, le graal possède un corps élancé, une robe claire, de longues pattes fines et des bois ramifiés utilisés pour se défendre. Il vivait dans les prairies et les forêts claires, broutant en troupeaux paisibles sous la surveillance des gardes-chasse alderaanien. Sa grâce en faisait un symbole de la nature harmonieuse d’Alderaan. Après la destruction de la planète par l’Étoile de la Mort, seuls quelques graals survécurent dans des réserves et des zoos hors monde, devenant des reliques vivantes d’un monde perdu.",
    "histoire": "Avant la destruction d’Alderaan, les graals étaient protégés par les lois environnementales de la planète et admirés pour leur élégance. Les artistes les représentaient dans les jardins et les fresques, aux côtés des thrantas. Lorsque l’Empire détruisit Alderaan, la plupart disparurent avec leurs habitats. Les survivants conservés dans des sanctuaires devinrent des symboles de mémoire pour les réfugiés alderaaniens. Leur rareté en fit des créatures précieuses, protégées par la Nouvelle République. Le graal rappelle ce que la galaxie a perdu sous le feu de l’Étoile de la Mort. Les réfugiés alderaaniens visitent ces sanctuaires comme des lieux de mémoire, car voir un graal vivant leur rappelle les prairies, les forêts et la paix d’un monde que l’Empire a effacé en un instant.",
    "arme": "Bois défensifs, vitesse, vigilance en troupeau.",
    "citation": ""
  },
  {
    "nom": "Granite slug",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Énorme limace des cavernes originaire des mondes rocheux comme Hoth et les astéroïdes riches en minéraux, le granite slug possède un corps mou segmenté, une peau grise dure comme la pierre et une bouche râpeuse capable de broyer la roche. Il se nourrit de minéraux et creuse lentement des galeries dans la glace ou la pierre. Sur Hoth, des spécimens furent observés dans les grottes profondes, loin des wampas. Sa lenteur le rend peu dangereux, sauf s’il bloque un passage ou s’effondre sur des explorateurs.",
    "histoire": "Les granite slugs furent découverts par des mineurs et des explorateurs qui suivaient leurs galeries à la recherche de minerais. Leur digestion transformait certains minéraux en dépôts exploitables, attirant les prospecteurs. Sur Hoth, les rebelles de la base Echo évitaient les cavernes où ces créatures creusaient, car leurs tunnels fragilisaient la glace. Des contrebandiers racontaient avoir croisé des spécimens gigantesques dans des astéroïdes. Malgré leur aspect repoussant, ils jouent un rôle écologique en recyclant la roche et en ouvrant des passages dans les profondeurs. Leur passage laisse des traces brillantes sur la pierre, et les mineurs suivent parfois ces marques pour trouver des veines minérales, tout en évitant de déranger une créature capable d’effondrer un tunnel entier.",
    "arme": "Bouche broyeuse de roche, masse corporelle, creusement de galeries.",
    "citation": ""
  },
  {
    "nom": "Greddle",
    "categorie": "Créature",
    "affiliation": "Indépendants",
    "presentation": "Petit mammifère fouisseur originaire de Dantooine, le greddle possède un corps rond couvert de fourrure brune, de grandes oreilles, des pattes avant griffues et des dents adaptées aux racines. Il vit en colonies dans les prairies, creusant des terriers complexes où il stocke graines et tubercules. Sur Dantooine, les fermiers le considèrent tantôt comme un nuisible, tantôt comme un allié qui aère les sols. Timide mais curieux, il sort à l’aube et au crépuscule, surveillant les prédateurs avant de disparaître dans ses galeries.",
    "histoire": "Les greddles peuplent les plaines de Dantooine depuis des générations, coexistant avec les colons et les Jedi de l’ancienne enclave. Leurs terriers servaient parfois de repères aux enfants des fermes, qui les observaient sans les capturer. Pendant les périodes de sécheresse, leurs réserves de graines attiraient d’autres animaux, créant de petits écosystèmes autour des colonies. Les agronomes de la Nouvelle République étudièrent leur rôle dans la régénération des sols. Modeste et discret, le greddle montre que la faune galactique ne se limite pas aux monstres légendaires. Leurs colonies servent aussi de refuge à de petits insectes et oiseaux des plaines, ce qui en fait des maillons discrets mais importants de la vie sauvage de Dantooine, malgré leur réputation de chapardeurs.",
    "arme": "Griffes fouisseuses, dents, fuite rapide dans les terriers.",
    "citation": ""
  },
  {
    "nom": "Farghul",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Farghul sont originaires de Farrfin. On les reconnaît à des humanoïdes félins au pelage soyeux, aux oreilles pointues, aux yeux vifs et à la longue queue expressive. Ils sont souples, curieux et très sociables, ils lisent les émotions dans les odeurs et les postures. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec de simples humanoïdes de passage.",
    "histoire": "Dans l'histoire galactique, les Farghul occupent une place discrète mais réelle. Marchands, artistes et diplomates, ils ont diffusé leurs clans dans les ports de la bordure sans jamais renier leurs fêtes, leurs parfums et leurs serments familiaux. Leur planète, Farrfin, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Farghul, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Griffes rétractiles, sens aiguisés, planète Farrfin",
    "citation": "« Un Farghul sent le mensonge avant de l'entendre. »"
  },
  {
    "nom": "Feeorin",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Les Feeorin sont originaires de Odryn. On les reconnaît à de grands humanoïdes musclés à la peau verte ou bleue, aux tentacules crâniens et aux traits durs de prédateurs marins. Ils sont longévité remarquable, force brute et tempérament fier, ils vieillissent en devenant plus massifs et plus redoutables. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Feeorin occupent une place discrète mais réelle. Anciens conquérants devenus mercenaires, pirates et gardes du corps, ils ont servi des seigneurs de guerre comme des cartels, toujours en quête d'un chef digne de leur loyauté. Leur planète, Odryn, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Feeorin, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Force immense, longévité, planète Odryn",
    "citation": ""
  },
  {
    "nom": "Felacatians",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Felacatians sont originaires de Felacat. On les reconnaît à des humanoïdes félins élancés dont le corps se transforme sous l'effet du stress, griffes, crocs et pelage surgissant en quelques secondes. Ils sont élégants et réservés au repos, ils deviennent des prédateurs rapides quand la peur ou la colère les submerge. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Felacatians occupent une place discrète mais réelle. Leur monde isolé a longtemps caché cette métamorphose aux étrangers, et leurs voyageurs apprennent dès l'enfance à maîtriser leurs émotions pour ne pas révéler leur secret. Leur planète, Felacat, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Felacatians, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Métamorphose féline, griffes, planète Felacat",
    "citation": ""
  },
  {
    "nom": "Feluciens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Feluciens sont originaires de Felucia. On les reconnaît à des êtres végétaux humanoïdes aux corps fibreux, aux couleurs de champignons lumineux et aux sens tournés vers la Force vivante. Ils sont ils communiquent par phéromones, ressentent la jungle comme un seul organisme et vivent en tribus guidées par des chamans. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Feluciens occupent une place discrète mais réelle. Sur felucia, leurs villages ont survécu aux guerres, aux jedi déchus et aux envahisseurs en s'enfonçant dans la végétation géante, où la planète elle-même semble les protéger. Leur planète, Felucia, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Feluciens, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Lien à la Force, phéromones, planète Felucia",
    "citation": "« La jungle respire, nous respirons avec elle. »"
  },
  {
    "nom": "Ferroans",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Ferroans sont originaires de Ferro. On les reconnaît à des humanoïdes grands et minces à la peau bleue, aux yeux sombres et aux traits calmes de navigateurs des routes anciennes. Ils sont pacifiques, patients et attachés aux traditions, ils excellent dans le commerce, la cartographie et la médiation. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Ferroans occupent une place discrète mais réelle. Leurs caravanes spatiales ont relié les mondes de la bordure pendant des siècles, transportant vivres, récits et cartes, tout en refusant de prendre parti dans les grandes guerres. Leur planète, Ferro, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Ferroans, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Navigation, diplomatie, planète Ferro",
    "citation": ""
  },
  {
    "nom": "Fia",
    "categorie": "Espèce",
    "affiliation": "République",
    "presentation": "Les Fia sont originaires de Galantos. On les reconnaît à des humanoïdes amphibies à la peau lisse, aux grands yeux et aux mains palmées adaptées aux marécages et aux cités flottantes. Ils sont méthodiques, prudents et très attachés à leurs archives, ils forment des administrateurs et des ingénieurs réputés. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Fia occupent une place discrète mais réelle. Membres anciens de la république, ils ont défendu galantos contre les pirates et les crises politiques en s'appuyant sur leurs lois, leurs digues et leur mémoire collective impeccable. Leur planète, Galantos, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Fia, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Amphibies, administration, planète Galantos",
    "citation": ""
  },
  {
    "nom": "Filords",
    "categorie": "Espèce",
    "affiliation": "Cartels",
    "presentation": "Les Filords sont originaires de Filordus. On les reconnaît à des humanoïdes trapus au crâne allongé, aux yeux perçants et à l'allure de comptables capables de tout évaluer d'un regard. Ils sont calculateurs, discrets et obsédés par les contrats, ils transforment chaque faveur en dette et chaque dette en pouvoir. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Filords occupent une place discrète mais réelle. Leurs maisons financières ont prêté aux hutts, aux syndicats et aux gouverneurs, survivant aux changements de régime parce que tout le monde, un jour, leur doit de l'argent. Leur planète, Filordus, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Filords, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Finance, contrats, planète Filordus",
    "citation": "« Tout se paie, même le silence. »"
  },
  {
    "nom": "Firrerreo",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Firrerreo sont originaires de Firrerre. On les reconnaît à des humanoïdes à la peau dorée, aux cheveux bicolores et aux yeux capables de changer de teinte selon l'émotion. Ils sont ils guérissent vite, vivent longtemps et cachent leurs sentiments derrière une courtoisie presque théâtrale. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec de simples humanoïdes de passage.",
    "histoire": "Dans l'histoire galactique, les Firrerreo occupent une place discrète mais réelle. Leur civilisation a failli disparaître sous les bombardements et les manipulations génétiques, laissant des survivants dispersés qui protègent farouchement le souvenir de firrerre. Leur planète, Firrerre, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Firrerreo, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Guérison rapide, longévité, planète Firrerre",
    "citation": ""
  },
  {
    "nom": "Fosh",
    "categorie": "Espèce",
    "affiliation": "Jedi",
    "presentation": "Les Fosh sont originaires de Fosh. On les reconnaît à de petits humanoïdes aviaires au plumage coloré, au bec fin et aux yeux immenses toujours en mouvement. Ils sont vifs, émotifs et très sensibles à la Force, ils ressentent les humeurs d'une pièce comme un vent sur leurs plumes. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Fosh occupent une place discrète mais réelle. Rares hors de leur monde, quelques fosh sont devenus jedi, leur hypersensibilité faisant d'eux des éclaireurs précieux mais aussi des âmes faciles à blesser par la guerre. Leur planète, Fosh, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Fosh, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Sensibilité à la Force, plumage, planète Fosh",
    "citation": ""
  },
  {
    "nom": "Gen'Dai",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Les Gen'Dai sont originaires de Gen'Dai, monde d'origine inconnu. On les reconnaît à des êtres tentaculaires sans squelette, capables de reformer leur corps, souvent cachés dans une armure massive qui contient leur masse nerveuse. Ils sont quasi immortels, régénérateurs et d'une patience terrifiante, ils peuvent survivre à des blessures qui tueraient n'importe qui. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à.",
    "histoire": "Dans l'histoire galactique, les Gen'Dai occupent une place discrète mais réelle. Le plus célèbre, durge, a traversé les siècles comme chasseur de primes et fléau des jedi, prouvant qu'un gen'dai en colère est une catastrophe presque impossible à arrêter. Leur planète, Gen'Dai, monde d'origine inconnu, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Gen'Dai, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Régénération extrême, armure, origine inconnue",
    "citation": ""
  },
  {
    "nom": "Gossam",
    "categorie": "Espèce",
    "affiliation": "Séparatistes",
    "presentation": "Les Gossam sont originaires de Castell. On les reconnaît à de petits humanoïdes reptiliens au long museau, aux yeux jaunes et aux mains fines faites pour les claviers et les contrats. Ils sont avides, prudents et brillants en affaires, ils préfèrent gagner une guerre par les crédits plutôt que par les armes. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Gossam occupent une place discrète mais réelle. Dirigeants du commerce guild, ils ont financé la confédération des systèmes indépendants et transformé castell en plaque tournante de leurs profits pendant la guerre des clones. Leur planète, Castell, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Gossam, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Commerce Guild, finance, planète Castell",
    "citation": ""
  },
  {
    "nom": "Gourge",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Gourge sont originaires de Gourge, monde peu cartographié. On les reconnaît à des humanoïdes robustes à la peau épaisse, aux épaules larges et aux traits marqués par une vie de labeur et de voyages. Ils sont endurants, directs et loyaux envers leur clan, ils se méfient des promesses faciles des grandes puissances galactiques. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à.",
    "histoire": "Dans l'histoire galactique, les Gourge occupent une place discrète mais réelle. Peu nombreux hors de leurs routes, on les croise comme dockers, guides ou gardes dans les ports oubliés, où leur réputation de parole tenue vaut plus qu'un contrat signé. Leur planète, Gourge, monde peu cartographié, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Gourge, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Endurance, loyauté de clan, origine peu cartographiée",
    "citation": ""
  },
  {
    "nom": "Gree",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Gree sont originaires de Gree. On les reconnaît à des êtres céphalopodes anciens, au corps gris, aux tentacules et à l'esprit tourné vers des technologies que les autres espèces comprennent à peine. Ils sont brillants, ritualistes et obsédés par les castes, ils mesurent la valeur d'un individu à sa fonction dans la grande machine sociale. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à.",
    "histoire": "Dans l'histoire galactique, les Gree occupent une place discrète mais réelle. Leur empire prédate la république, avec des portails et des machines vivantes, puis ils se sont repliés sur leurs enclaves, gardant des secrets que même les jedi n'ont jamais percés. Leur planète, Gree, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Gree, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Technologie ancienne, castes, planète Gree",
    "citation": ""
  },
  {
    "nom": "H'nemthe",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les H'nemthe sont originaires de H'nemthe. On les reconnaît à des humanoïdes insectoïdes aux grands yeux composés, aux antennes sensibles et aux corps délicats adaptés aux cités ruches. Ils sont travailleurs, précis et très communautaires, ils excellent dans les métiers demandant patience, coordination et sens du détail. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec de simples humanoïdes de passage.",
    "histoire": "Dans l'histoire galactique, les H'nemthe occupent une place discrète mais réelle. Leurs colonies ont essaimé vers les stations et les mondes agricoles, où leurs équipes entières se louent comme un seul organisme, fidèle, rapide et presque impossible à corrompre. Leur planète, H'nemthe, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les H'nemthe, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Yeux composés, travail en ruche, planète H'nemthe",
    "citation": ""
  },
  {
    "nom": "Hapes",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Hapes sont originaires de Hapes, dans l'Amas de Hapès. On les reconnaît à des humains d'une beauté célèbre, aux traits fins, aux yeux clairs et à l'allure aristocratique entretenue par des siècles de sélection. Ils sont fiers, raffinés et politiquement redoutables, ils vivent dans un matriarcat où les reines mères règnent par l'intrigue autant que par la flotte. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent..",
    "histoire": "Dans l'histoire galactique, les Hapes occupent une place discrète mais réelle. L'amas de hapès est resté fermé à la galaxie pendant des générations, ses vaisseaux élégants et ses cours dangereuses ne s'ouvrant qu'aux alliances qui servent la couronne. Leur planète, Hapes, dans l'Amas de Hapès, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Hapes, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Flotte hapienne, matriarcat, Amas de Hapès",
    "citation": "« À Hapès, un sourire peut déclarer une guerre. »"
  },
  {
    "nom": "Herglic",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Herglic sont originaires de Giju. On les reconnaît à de grands humanoïdes massifs à la peau lisse, au museau de cétacé et aux mains puissantes faites pour soulever comme pour commercer. Ils sont bons vivants, bruyants et très sociables, ils aiment les paris, les festins et les affaires conclues autour d'une table pleine. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à.",
    "histoire": "Dans l'histoire galactique, les Herglic occupent une place discrète mais réelle. Leurs marchands ont parcouru les routes de la bordure, transportant marchandises et rumeurs, et leurs casinos flottants sont devenus des légendes chez les contrebandiers. Leur planète, Giju, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Herglic, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Force, commerce, planète Giju",
    "citation": ""
  },
  {
    "nom": "Hoojib",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Hoojib sont originaires de Arbra. On les reconnaît à de petites créatures lapines au pelage doux, aux longues oreilles et aux yeux brillants qui cachent une intelligence collective surprenante. Ils sont ils se nourrissent d'énergie, communiquent par télépathie de groupe et deviennent dangereux quand leur colonie a faim. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec.",
    "histoire": "Dans l'histoire galactique, les Hoojib occupent une place discrète mais réelle. Sur arbra, ils ont aidé les rebelles contre l'empire en drainant l'énergie des machines impériales, prouvant que même les plus mignons peuvent saboter une occupation. Leur planète, Arbra, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Hoojib, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Télépathie, absorption d'énergie, planète Arbra",
    "citation": ""
  },
  {
    "nom": "Houk",
    "categorie": "Espèce",
    "affiliation": "Chasseurs de primes",
    "presentation": "Les Houk sont originaires de Lijuter. On les reconnaît à de grands humanoïdes brutaux à la peau épaisse, aux bras énormes et aux traits simiesques taillés pour l'intimidation. Ils sont violents, simples et très résistants, ils cherchent les métiers où leur force parle avant eux. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec de simples humanoïdes de passage.",
    "histoire": "Dans l'histoire galactique, les Houk occupent une place discrète mais réelle. Gardes, cogneurs de cantina et mercenaires, les houk ont servi les hutts et les gangs, leur réputation suffisant souvent à faire reculer un client avant le premier coup. Leur planète, Lijuter, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Houk, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Force brute, peau épaisse, planète Lijuter",
    "citation": ""
  },
  {
    "nom": "Hybride humain-Twi'lek",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Hybride humain-Twi'lek sont originaires de Ryloth et mondes humains, selon les familles. On les reconnaît à des humanoïdes mêlant traits humains et lekku plus courts, peaux variées du rose au bleu, et regards souvent marqués par deux héritages. Ils sont adaptables, expressifs et habitués aux regards curieux, ils naviguent entre cultures avec une aisance que les purs natifs leur envient parfois. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent..",
    "histoire": "Dans l'histoire galactique, les Hybride humain-Twi'lek occupent une place discrète mais réelle. Nés de familles mixtes sur ryloth, coruscant ou les routes marchandes, ils ont prouvé que la galaxie mélange les peuples bien plus vite que les lois ne l'admettent. Leur planète, Ryloth et mondes humains, selon les familles, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Hybride humain-Twi'lek, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Lekku courts, double héritage, Ryloth",
    "citation": ""
  },
  {
    "nom": "Iskaloniens",
    "categorie": "Espèce",
    "affiliation": "Indépendants",
    "presentation": "Les Iskaloniens sont originaires de Iskalon. On les reconnaît à des humanoïdes amphibies élancés à la peau lisse, aux yeux adaptés aux profondeurs et aux mains palmées de nageurs-nés. Ils sont calmes, communautaires et profondément attachés à l'océan, ils vivent en cités sous-marines rythmées par les marées. Leur apparence raconte déjà leur mode de vie : chaque détail du corps, de la posture ou du regard sert à survivre, communiquer ou impressionner. Hors de leur planète, on les croise dans les ports, les cours, les cantinas ou les équipages, où leur réputation les précède souvent. Les voyageurs apprennent vite à ne pas les confondre avec de simples humanoïdes de passage.",
    "histoire": "Dans l'histoire galactique, les Iskaloniens occupent une place discrète mais réelle. Leur monde a souffert des guerres et des catastrophes, mais leurs communautés ont reconstruit sous les vagues, gardant leurs chants, leurs coquillages sculptés et leur mémoire des courants. Leur planète, Iskalon, a façonné leurs lois, leurs métiers et leur rapport aux autres peuples. Quand les grandes puissances se disputent les routes et les ressources, ils doivent choisir entre neutralité, alliance ou fuite, et ces choix laissent des traces dans chaque famille. Les archives les mentionnent comme témoins, alliés, adversaires ou survivants, rarement comme figurants. Comprendre les Iskaloniens, c'est comprendre un morceau de la galaxie que les héros traversent souvent sans le voir.",
    "arme": "Amphibies, cités sous-marines, planète Iskalon",
    "citation": ""
  },
  {
    "affiliation": "Indépendants",
    "arme": "Planète inconnue ; aucune capacité confirmée, fiche à vérifier avant publication définitive.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "L'histoire du Hamby reste donc volontairement limitée : aucune apparition célèbre, aucun héros, aucun chasseur et aucune planète ne sont solidement rattachés à ce nom dans les références accessibles. Cette absence est elle-même une information utile pour un site d'archives, car elle évite de transformer une rumeur de liste en faux canon. Si Nicolas retrouve plus tard la source exacte, la fiche pourra être réécrite avec la vraie description, le vrai monde et le vrai rôle. En attendant, Hamby doit être considéré comme un dossier ouvert : nom conservé pour ne pas perdre la demande, mais contenu marqué comme non confirmé. C'est plus honnête pour les visiteurs et cela protège la cohérence des autres fiches, qui reposent sur des créatures mieux établies.",
    "nom": "Hamby",
    "presentation": "Planète d'origine : inconnue, car le nom Hamby n'est pas documenté comme une créature précise dans les sources Star Wars courantes. Cette fiche sert donc de repère prudent plutôt que d'inventer une apparence : aucun portrait fiable, aucune taille, aucun régime alimentaire et aucun monde natal ne peuvent être affirmés sans risque d'erreur. Si un Hamby apparaît dans une liste de faune, il faut le traiter comme un nom à vérifier, peut-être une confusion avec un personnage, une espèce voisine ou une mention très obscure. Sur le site, mieux vaut signaler cette incertitude que présenter une planète fabriquée."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Vorzyd IV ; vue exceptionnelle, bec crochu, serres et piqué rapide.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Sur Vorzyd IV, monde marqué par les tensions entre jeunes et adultes à l'époque de Qui-Gon Jinn et du jeune Obi-Wan Kenobi, le hark appartient au paysage naturel plus qu'aux grandes batailles. Il est surtout mentionné comme un oiseau de proie local, symbole d'une vigilance presque surnaturelle. Les habitants pouvaient comparer un guetteur attentif à un hark, tant son œil semblait ne rien manquer. Il ne joue pas de rôle militaire et n'est pas domestiqué comme un animal de guerre ; sa place est celle d'un chasseur discret des cieux de Vorzyd IV. Dans une encyclopédie des créatures, il rappelle que même une simple mention peut donner une identité à une planète : un rapace, une vue perçante, et tout un monde devient plus vivant.",
    "nom": "Hark",
    "presentation": "Planète : Vorzyd IV. Le hark est un rapace au regard particulièrement perçant, fait pour repérer de petites proies depuis le ciel. On l'imagine avec des ailes larges et puissantes, un bec crochu, des serres acérées et un plumage sombre adapté aux vols au-dessus des plaines et des zones habitées de Vorzyd IV. Sa vue exceptionnelle est son trait le plus cité : il détecte un mouvement au sol bien avant que sa proie ne remarque son ombre. Prédateur solitaire, il fond en piqué rapide, saisit sa cible et repart vers un perchoir élevé."
  },
  {
    "affiliation": "Sith",
    "arme": "Ambria, Korriban et mondes obscurs ; morsure, griffes, corruption du côté obscur.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les hssiss sont liés aux mondes où le côté obscur a laissé une empreinte durable. Sur Ambria, leur existence est associée aux anciennes catastrophes de la Force ; sur Korriban et Oricon, ils hantent les tombeaux et les ruines Sith ; sur Vjun, ils renforcent l'atmosphère sinistre des terres acides et des forteresses abandonnées. Les Sith les toléraient ou les utilisaient comme gardiens naturels, car un Jedi qui s'approchait d'un lieu corrompu pouvait sentir leur faim avant même de les voir. Ils ne sont pas de simples bêtes : leur lien avec le côté obscur les rend plus dangereux, plus patients et plus difficiles à repousser. Les rencontrer signifie souvent qu'on est déjà entré dans un endroit où la Force elle-même est malade.",
    "nom": "Hssiss",
    "presentation": "Planètes : Ambria, Korriban, Vjun, Mimban et Oricon sont souvent associées aux hssiss. Ces grands reptiles sombres, parfois appelés dragons du côté obscur, atteignent environ trois mètres. Leur corps massif est couvert d'écailles vertes ou noires, avec une tête allongée, des dents puissantes, des griffes et une queue épaisse. Ils vivent dans les grottes, les marais et les lieux saturés par le côté obscur. Semi-intelligents et corrompus par cette énergie, ils ressentent les êtres sensibles à la Force et peuvent les troubler, comme si leur présence pesait directement sur l'esprit."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Colla IV ; double rangée de dents, bond félin, terreur instinctive des Colicoids.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les hueches ont fini par disparaître de Colla IV, probablement exterminés ou repoussés jusqu'à l'extinction par les Colicoids, mais leur souvenir est resté gravé dans les réflexes de l'espèce. Vers 252 av. BY, une attaque de hueches contre un nid colicoid, impliquant la reine Jinnix, montre qu'ils représentaient encore une menace réelle à l'époque de la Haute République. Bien plus tard, un hologramme de hueche fut utilisé pour effrayer un témoin colicoid pendant une affaire judiciaire, preuve que la peur survivait à l'animal. Le hueche est donc fascinant : éteint, rarement vu, mais toujours présent dans le comportement de ses anciennes proies. Il rappelle que les Colicoids, créateurs des droïdekas, avaient eux aussi un cauchemar naturel.",
    "nom": "Hueche",
    "presentation": "Planète : Colla IV, monde des Colicoids insectoïdes. Le hueche était un prédateur félin redouté, doté de deux rangées de dents tranchantes comme des rasoirs. Son corps devait être souple, musclé et fait pour bondir sur des proies pourtant protégées par une carapace de chitine. Il était le seul prédateur naturel connu des Colicoids, pourtant réputés féroces. À sa simple vue, même en hologramme, un Colicoid se recroquevillait en boule et roulait pour fuir. Cette réaction instinctive montre à quel point le hueche avait marqué l'évolution de Colla IV."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Aucune planète ; coque de vaisseau, pas une créature ni une arme animale.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Dans l'univers Star Wars, les coques protègent les équipages contre le vide, les tirs, les débris et les rentrées atmosphériques. Celle du Millennium Falcon, large et plate, est devenue aussi reconnaissable qu'un visage. Les mécaniciens parlent de coque percée, renforcée ou rafistolée après chaque bataille. Confondre Hull avec une créature montre pourquoi les archives doivent vérifier chaque nom avant publication : un mot anglais courant peut se glisser dans une liste et créer une fausse espèce. Cette fiche peut donc servir d'avertissement discret, ou être retirée plus tard au profit d'une vraie créature. En attendant, elle reste exacte : Hull appartient aux vaisseaux, pas aux jungles, aux marais ou aux déserts d'une planète.",
    "nom": "Hull",
    "presentation": "Planète : aucune, car Hull n'est pas une créature dans Star Wars : le mot désigne la coque d'un vaisseau ou d'un véhicule, comme la coque en soucoupe du Millennium Falcon. Cette fiche évite donc d'inventer un animal qui n'existe pas. Si le nom apparaît dans une liste de créatures, c'est presque sûrement une erreur de classement venue d'un index alphabétique. Pour le site de Nicolas, il vaut mieux le signaler comme terme technique plutôt que comme faune : pas de planète d'origine, pas d'apparence animale, pas de régime alimentaire. La seule « description » honnête est celle d'une structure protectrice de navire."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Hoth ; griffes fouisseuses, odorat exceptionnel, survie dans les cavernes de glace.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Sur Hoth, l'ice scrabbler faisait partie de la faune humble que les Rebelles croisaient autour de la base Echo, loin des tauntauns de patrouille et du danger mortel des wampas. Ces petits charognards profitaient des déchets, des réserves mal fermées et des zones abritées du vent. Leur odorat les guidait vers la moindre trace de nourriture, ce qui pouvait devenir une nuisance dans une base cachée où chaque ration comptait. Ils montrent une autre face de Hoth : pas seulement une planète de bataille entre AT-AT et speeders, mais un écosystème froid où de minuscules animaux survivent grâce aux lichens des grottes. Après l'évacuation rebelle, ils ont sans doute continué à fouiller la glace, indifférents à l'Empire comme à la Rébellion.",
    "nom": "Ice scrabbler",
    "presentation": "Planète : Hoth, monde de glace où l'Alliance rebelle installa la base Echo. L'ice scrabbler est un petit mammifère charognard couvert de fourrure, avec des griffes pour creuser, un museau marqué et une crête osseuse le long du dos. Son odorat exceptionnel lui permet de trouver de la nourriture sous la neige, notamment des lichens dans les cavernes de glace. Il n'est pas un grand prédateur comme le wampa, mais un opportuniste tenace : il fouille, gratte, vole des restes et survit là où presque rien ne pousse. Sa petite taille le rend discret, mais sa présence pouvait agacer les Rebelles."
  },
  {
    "affiliation": "République",
    "arme": "Clak'dor VII et Tatooine ; musicien Bith, ouïe fine et doigts d'instrumentiste.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Ickabel G'ont appartient à l'histoire des Modal Nodes, dont la musique accompagne l'entrée de Luke Skywalker et Obi-Wan Kenobi dans la cantina de Mos Eisley. Ce lieu, sur Tatooine, rassemble contrebandiers, chasseurs de primes et voyageurs de toutes espèces, et le groupe Bith y donne une ambiance immédiatement reconnaissable. Les Bith, originaires de Clak'dor VII, sont réputés pour leur ouïe fine, leur intelligence et leur sens musical. Ickabel n'a donc pas de rôle de prédateur ni de monture : son « arme » est son instrument et sa précision. Si son nom figure dans une liste de créatures, il faut le corriger ou le déplacer vers les personnages. Cette fiche garde le nom demandé tout en rétablissant la vérité pour les visiteurs du site.",
    "nom": "Ickabel",
    "presentation": "Planète associée : Clak'dor VII, monde des Bith, même si Ickabel G'ont est surtout connu par la musique plutôt que par la faune. Ickabel n'est pas une créature : c'est un Bith, membre de Figrin D'an and the Modal Nodes, le groupe qui joue à la cantina de Mos Eisley sur Tatooine. Les Bith ont une grande tête chauve, de grands yeux noirs sans paupières, une peau pâle et de longs doigts adaptés aux instruments. Présenter Ickabel comme animal serait donc faux ; la fiche doit le replacer parmi les musiciens de la galaxie."
  },
  {
    "affiliation": "République",
    "arme": "Iktotchon ; lune, aucune capacité animale, confusion possible avec les Iktotchi.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Iktotchon est connu pour ses vents violents et pour les Iktotchi, dont certains deviennent Jedi, comme Saesee Tiin, membre du Conseil Jedi à l'époque de la République. Leur don de prévoir brièvement l'avenir est lié à leur monde rude, où anticiper une tempête peut sauver une vie. Iktotch, sa lune, n'a pas d'histoire de chasse ou de domestication ; elle appartient à la géographie du système. La confondre avec une bête viendrait probablement d'une liste alphabétique mal triée. Cette fiche conserve donc le nom demandé, mais explique clairement qu'il ne faut pas l'ajouter à la faune. Si Nicolas veut une vraie entrée proche, « Iktotchi » serait le bon choix, avec Iktotchon comme planète d'origine et Saesee Tiin comme exemple célèbre.",
    "nom": "Iktotch",
    "presentation": "Planète associée : Iktotchon, dont Iktotch est une lune, et non une créature. Le nom peut prêter à confusion parce qu'il ressemble à Iktotchi, l'espèce humanoïde originaire d'Iktotchon, reconnaissable à ses cornes recourbées, sa peau épaisse et ses capacités de précognition limitées. Iktotch elle-même doit être décrite comme un corps céleste : une lune liée au système d'Iktotchon, sans pattes, sans dents et sans comportement animal. Pour une page d'espèces et créatures, cette fiche sert donc de correction : le vrai sujet intéressant est le lien entre la lune, la planète Iktotchon et les Iktotchi."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Muunilinst et Dantooine ; corne unique, queue d'équilibre, fuite par bonds.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les iriazes vivent en petits groupes dans les zones ouvertes, broutant l'herbe et surveillant l'horizon. Sur Dantooine, planète agricole et ancien lieu Jedi, ils font partie de la faune tranquille que les colons aperçoivent loin des enclaves et des ruines. Sur Muunilinst, monde des banquiers Muuns et du Clan Bancaire Intergalactique, leur présence rappelle que même une planète de finance possède des plaines et des animaux sauvages. Ils ne sont ni montures de guerre ni prédateurs célèbres ; leur intérêt vient de leur silhouette impossible à confondre. Dans un bestiaire, l'iriaz montre la diversité de Star Wars : un herbivore bipède à corne unique, mi-antilope, mi-kangourou, parfaitement adapté à deux planètes très différentes.",
    "nom": "Iriaz",
    "presentation": "Planètes : Muunilinst et Dantooine. L'iriaz est un ongulé bipède à l'allure étonnante : une seule corne sur la tête, une longue queue semblable à celle d'un kangourou, une fourrure brune et de grandes pattes arrière faites pour bondir ou se tenir en équilibre. Malgré sa posture dressée, il reste un herbivore des plaines, vigilant face aux prédateurs. Sa queue sert de contrepoids quand il se déplace, et sa corne unique peut dissuader un agresseur trop proche. Sur Dantooine, il s'intègre aux prairies paisibles ; sur Muunilinst, il contraste avec le monde bancaire des Muuns."
  },
  {
    "affiliation": "Rébellion",
    "arme": "Secteur Larrin ; actrice d'holovid, notoriété publique, aucun trait animal.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "À l'époque de l'Empire, les holovids divertissent les mondes du Noyau comme les bordures, mais ils servent aussi la propagande, les rumeurs et parfois les messages cachés. J'fe Din, actrice de Starflash, appartient à cette culture populaire que les Rebelles, les contrebandiers et les citoyens ordinaires connaissent. Son nom peut apparaître dans des listes alphabétiques et être confondu avec une créature à cause de son apostrophe inhabituelle. Pourtant, son histoire n'est pas celle d'un prédateur de jungle : c'est celle d'une image publique dans une galaxie en guerre. Pour le site, il vaut mieux la déplacer vers les personnages ou la signaler comme correction. Ainsi, les visiteurs comprennent que toutes les entrées d'une liste ne sont pas forcément des bêtes.",
    "nom": "J'fe",
    "presentation": "Planète associée : le secteur Larrin et les circuits d'holovids de la galaxie, plutôt qu'un monde de faune sauvage. J'fe Din n'est pas une créature : c'est une actrice d'holovid, connue pour Starflash, et liée dans les récits à l'univers de la Rébellion. La décrire comme un animal serait donc une erreur. Son apparence relève d'une personne publique, pas d'une espèce : visage d'actrice, présence à l'écran, image diffusée dans les cantinas et les foyers. Cette fiche garde le nom demandé, mais le replace honnêtement parmi les personnages et les célébrités de l'ère impériale."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Mondes arctiques de la Bordure Extérieure ; cornes canalisant la Force, poussée collective.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les colons des mondes froids ont transporté des jakobeasts loin de leur planète d'origine, car un troupeau capable de se défendre par la Force valait de l'or dans la Bordure Extérieure. Leur lait nourrit les familles isolées, leur fourrure protège du vent, et leur viande permet de passer les longs hivers. Mais les éleveurs doivent respecter leur lien collectif : effrayer un jakobeast, c'est risquer de réveiller tout le troupeau. Quand les cornes se chargent d'énergie, même un prédateur affamé hésite. Cette créature montre une Force différente de celle des Jedi : pas de sabre, pas de temple, seulement un instinct partagé par des bêtes de neige. Le jakobeast est donc à la fois bétail précieux et gardien naturel des colonies arctiques.",
    "nom": "Jakobeast",
    "presentation": "Planètes : plusieurs mondes arctiques de la Bordure Extérieure, où les jakobeasts vivent dans les toundras glacées. De la taille d'un bantha, cette bête de troupeau possède une fourrure fine rayée de gris et de blanc, deux défenses fines pour creuser la neige, et deux cornes recourbées sur le crâne. Sensible à la Force, le jakobeast canalise cette énergie entre ses cornes, où elle peut crépiter comme de l'électricité. En troupeau, ces animaux génèrent une poussée de Force collective capable de repousser les prédateurs. Malgré cette défense étonnante, ils sont domestiqués pour leur viande, leur lait et leur fourrure."
  },
  {
    "affiliation": "Cartels",
    "arme": "Tatooine ; cornes, sabots de désert, endurance de bête de somme.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Sur Tatooine, les jerbas font partie de la vie quotidienne des fermiers d'humidité, des éleveurs et des voyageurs qui traversent les déserts entre Anchorhead, Mos Eisley et les fermes isolées. Des attaches pour jerbas et banthas existaient près de la station Tosche, et les animaux méfiants fréquentaient les abords des bâtiments. Leur cuir servait à faire des bottes, des tapis et même le cordon du pendentif en japor de Padmé Amidala ; Leia Organa porta des bottes en cuir de jerba pendant sa captivité chez Jabba. Le jerba n'est pas une créature de légende, mais un animal utile dont chaque partie compte dans un monde pauvre en eau. C'est précisément ce qui le rend important : Tatooine survit grâce à des bêtes comme lui.",
    "nom": "Jerba",
    "presentation": "Planète : Tatooine, désert des soleils jumeaux. Le jerba est un quadrupède d'allure chevaline, couvert d'une fourrure longue et hirsute, avec une tête allongée, deux cornes tordues, une longue queue poilue et des sabots adaptés au sable. Bête de somme et animal d'élevage, il fournit lait, viande, cuir et fourrure aux colons de Tatooine. Moins massif qu'un bantha, il reste robuste et patient sous le soleil. Une tête de jerba empaillée décorait même le palais de Jabba le Hutt, parmi les trophées du seigneur du crime."
  },
  {
    "affiliation": "Jedi",
    "arme": "Dagobah ; bec dentelé, vol bas dans les marais, chant apaisant lié à la Force.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Sur Dagobah, le chant du jubba fait partie de l'équilibre étrange des marais : une mélodie douce, presque inquiétante, qui calme les bêtes et peut même apaiser les êtres sensibles à la Force. Les jubbas sont plus intelligents qu'ils n'en ont l'air ; domestiqués, certains jouaient les idiots pour éviter d'être harcelés par leurs propriétaires. Leurs prédateurs comprennent les serpents-dragons et d'autres chasseurs des marais, ce qui les oblige à nicher haut et à rester vigilants. Dans le refuge de Yoda, un tel oiseau semble parfaitement à sa place : petit, coloré, discret, mais lié à la Force d'une manière naturelle. Le jubba prouve que Dagobah n'est pas seulement sombre et boueuse ; elle chante aussi, si l'on sait écouter.",
    "nom": "Jubba",
    "presentation": "Planète : Dagobah, monde marécageux où Yoda trouva refuge. Le jubba est un oiseau reptavien sensible à la Force, petit par le corps mais doté d'une envergure d'environ un mètre. Son plumage éclatant mêle rouge, violet, brun et jaune, avec une crête gonflée, de grands yeux jaunes, un large bec dentelé et une longue queue violette terminée en deux pointes. Il construit de lourds nids de boue et de branches dans les arbres des marais. Prédateur discret, il chasse serpents, rongeurs, insectes et même araignées blanches noueuses, tout en chantant un sifflement mélodieux qui apaise les créatures autour de lui."
  },
  {
    "affiliation": "Sith",
    "arme": "Korriban ; bouche dévorante, corps vermiforme géant, embuscade dans les tombeaux.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Sur Korriban, les k'lor'slugs font partie des dangers qui gardent les tombeaux des anciens Seigneurs Sith. Les aspirants de l'académie de Dreshdae apprenaient vite que la Vallée des Seigneurs Sombres ne pardonnait ni l'arrogance ni la lenteur. Un k'lor'slug pouvait surgir d'un passage effondré et dévorer un étudiant avant même qu'il dégaine son sabre d'entraînement. Leur présence renforce l'image de Korriban : une planète où même la faune semble nourrie par la mort et le côté obscur. Le dejarik les a rendus familiers dans toute la galaxie, mais cette célébrité de plateau cache une vérité simple. Sur Korriban, le monstre du jeu devient un prédateur bien réel, patient dans la poussière des tombeaux.",
    "nom": "K'lor'slug",
    "presentation": "Planète : Korriban, monde-tombeau des Sith, même si des k'lor'slugs ont aussi été signalés ailleurs, dont un énorme spécimen sur Taris. Cette créature vermiforme géante possède un corps segmenté, une bouche vorace et une allure de limace monstrueuse adaptée aux cryptes, aux couloirs sombres et aux ruines. Elle chasse les pilleurs de tombes, les archéologues imprudents et les acolytes Sith trop faibles pour survivre aux épreuves de Korriban. Son nom est aussi connu grâce au dejarik, où sa figurine holographique affronte d'autres monstres sur l'échiquier. Dans la réalité, mieux vaut ne jamais la croiser hors du jeu."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Arapia ; taille colossale, exosquelette, survie brève dans le vide, immense savoir.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "L'histoire des Kadri'Ra est marquée par une chute tragique : Arapia comptait autrefois environ cent quarante millions d'individus sous la République, avant que l'esclavage et les persécutions ne réduisent leur population à environ quatorze mille vers 0 av. BY. Cette catastrophe contraste avec leur réputation de sages vivant plus d'un millénaire. Saadoon-Kauldi, notable pendant la Guerre civile galactique, montre qu'ils pouvaient encore peser dans les affaires de la galaxie malgré leur déclin. Leur lien avec les Duinuogwuin, dragons spatiaux légendaires, renforce leur aura. Pour un bestiaire, les Kadri'Ra obligent à réfléchir : où s'arrête la créature, où commence la civilisation ? Leur fiche doit donc inspirer le respect autant que l'émerveillement.",
    "nom": "Kadri'Ra",
    "presentation": "Planète adoptive : Arapia. Les Kadri'Ra sont une espèce sentiente immense, à la fois dragon, insectoïde et vermiforme, apparentée aux Duinuogwuin. Certains atteignent deux cents mètres, avec un exosquelette puissant, un corps allongé et une longévité de mille à quinze cents ans. Ils peuvent survivre brièvement dans le vide spatial, ce qui les rend presque mythiques aux yeux des voyageurs. Malgré leur taille terrifiante, ce sont des savants et des philosophes, plus intéressés par la connaissance que par la domination. Les classer comme simples créatures est donc réducteur : ce sont des êtres pensants, anciens et respectés."
  },
  {
    "affiliation": "Séparatistes",
    "arme": "Karkaris ; mâchoires de requin, dents régénérantes, nage fulgurante, grande résistance.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Pendant la Guerre des Clones, Karkaris se déclara neutre, mais beaucoup de Karkarodons rejoignirent la Confédération des Systèmes Indépendants. Le plus célèbre, Riff Tamson, fut envoyé par le comte Dooku pour aider à occuper Mon Cala. Il assassina le roi Yos Kolina, manipula les Quarrens, captura le prince Lee-Char et se proclama maître de la planète, avant d'être tué lors de la révolte menée par Lee-Char et Nossor Ri. Les Karkarodons avaient aussi créé l'Hydroid Medusa, arme biologique cybernétique née sur Karkaris. Leur réputation vient donc d'un mélange de chasseurs naturels et de stratèges séparatistes. Tous ne sont pas des tyrans, mais Tamson a durablement marqué l'image de son peuple.",
    "nom": "Karkarodon",
    "presentation": "Planète : Karkaris, monde océanique voisin du système Mon Calamari. Les Karkarodons sont des humanoïdes aquatiques semblables à des requins : corps grand et élancé, tête pointue, fentes branchiales, mains et pieds palmés, peau souvent bleue et blanche ou tachetée. Leurs mâchoires contiennent de nombreuses rangées de dents tranchantes, qui tombent et repoussent rapidement. Ils nagent très vite, jambes croisées comme une nageoire caudale verticale, et préfèrent l'eau salée. Amphibies, ils peuvent respirer à l'air libre, mais restent plus à l'aise et plus dangereux sous la surface."
  },
  {
    "affiliation": "Cartels",
    "arme": "Kintan ; guérison rapide, bras puissants, bâtons, férocité de bête de garde hutte.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Originaire des Endless Wastes de Kintan, le kintan strider a disparu de sa planète à cause de la pollution et de la chasse excessive. Heureusement pour l'espèce, des individus avaient été transportés, élevés et domestiqués sur d'autres mondes avant cette extinction locale ; un grand nombre fut même conservé dans la prison rakata de Belsavis. Les gangsters hutts les employaient comme bêtes de garde, car leur férocité et leur régénération en faisaient des adversaires terrifiants. Comme le k'lor'slug, le kintan strider est connu du grand public grâce au dejarik, où sa figurine affronte d'autres monstres holographiques. Mais derrière le jeu se cache une histoire triste : un prédateur de Kintan sauvé hors de chez lui après la destruction de son habitat.",
    "nom": "Kintan strider",
    "presentation": "Planète : Kintan, monde des Nikto dans l'Espace Hutt. Le kintan strider est une créature féroce au corps massif et bosselé, souvent blanche, avec de grandes épaules, de longs bras traînant presque au sol, des mains à trois doigts et des jambes puissantes. Sa tête semble presque fondue dans son torse, sans cou bien visible. Rapide, agile et assoiffé de combat, il possède une capacité de guérison exceptionnelle : des blessures apparemment mortelles peuvent se refermer assez vite pour lui permettre de contre-attaquer. Il utilise parfois bâtons et grandes perches comme armes ou outils pour manger."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Yavin 4 ; mandibules, griffes, castes de ruche et tactiques collectives.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Pendant la Guerre civile galactique, une ruche agressive de klikniks occupait le Temple of the Blueleaf Cluster sur Yavin 4, transformant une ruine Massassi en piège vivant. Les Rebelles et les explorateurs devaient se méfier des éclaireurs, puis des vagues de guerriers protégeant la reine. Après la bataille de Yavin, le docteur Maldien mena sur Corellia des expériences illégales de bio-ingénierie pour créer des créatures agressives et intelligentes, en lien avec ce type d'organismes. Les klikniks montrent que Yavin 4 n'est pas seulement la base de l'Alliance ou le lieu de la destruction de l'Étoile de la Mort. Sous la jungle, une société insectoïde entière chasse, défend et obéit à sa reine.",
    "nom": "Klicknik",
    "presentation": "Planète : Yavin 4, lune jungle des temples Massassi. Le nom est souvent écrit Kliknik, mais la fiche garde Klicknik comme demandé. Ce sont des insectoïdes dangereux, semblables à de grandes mantes de la taille d'un humain, avec un exosquelette sombre, des pattes griffues et des mandibules faites pour déchirer la chair. Carnivores voraces, ils vivent en vastes ruches souterraines dirigées par une reine. La colonie est divisée en ouvriers, chasseurs, guerriers et défenseurs, chacun avec un rôle précis. Leur organisation collective les rend bien plus dangereux qu'un prédateur solitaire."
  },
  {
    "affiliation": "Indépendants",
    "arme": "Dagobah ; dards sédatifs, huit yeux, corps de bois calcifié, transformation en gnarltree.",
    "categorie": "Créature",
    "citation": "Les araignées noueuses font partie du cycle de vie des gnarltrees !",
    "histoire": "Le cycle de vie de l'araignée blanche noueuse commence dans les colonies de bourgeons des racines d'un gnarltree de Dagobah. Une fois libérée, elle chasse dans les marais, utilisant ses dards pour capturer et calmer ses proies. Si elle survit assez longtemps, elle choisit une clairière, plante ses pattes dans le sol et se laisse envelopper par une écorce semblable à une chrysalide. Ses pattes deviennent des racines, sa tête durcit en tronc, et elle grandit en gnarltree immense. La commandante Halka Four-Den et son équipe Alpha étudièrent ces créatures sur Dagobah avant d'être débordées par la faune et la flore locales. Peu d'êtres résument aussi bien Dagobah : animal, plante et piège vivant à la fois.",
    "nom": "Knobby white spider",
    "presentation": "Planète : Dagobah, monde de marais et de forêts noyées. L'araignée blanche noueuse est l'un des organismes les plus bizarres de la galaxie : grande comme un landspeeder, elle possède un corps pâle et bosselé, une tête bulbeuse, huit pattes noueuses, huit yeux regardant dans toutes les directions et un grand dard sous le ventre. Sa chair est en réalité du bois calcifié. Ce n'est pas une vraie araignée, mais une racine mobile, phase adolescente du gnarltree. Elle quitte l'arbre parent, erre dans les marais pendant cinq à sept ans et dévore des animaux pour accumuler l'énergie nécessaire à sa transformation."
  },
  {
    "affiliation": "Cartels",
    "arme": "Mimban, Indoumodo et Naboo ; venin mortel, dards, dents, infiltration silencieuse.",
    "categorie": "Créature",
    "citation": "",
    "histoire": "Les kouhuns sont devenus célèbres lors de la tentative d'assassinat contre Padmé Amidala sur Coruscant, au début de l'Attaque des clones. Jango Fett remit une paire de kouhuns à Zam Wesell, chasseuse de primes chargée d'éliminer la sénatrice. Zam les introduisit par la fenêtre de l'appartement de Padmé, espérant que les créatures la tueraient pendant son sommeil. Anakin Skywalker sentit le danger et les détruisit à coups de sabre laser avant qu'ils n'atteignent leur cible. Cet épisode montre comment une petite bête de Mimban ou d'Indoumodo peut devenir une arme politique entre les mains de cartels, de chasseurs de primes et de comploteurs. Le kouhun est donc une créature d'assassin : silencieuse, venimeuse et presque impossible à remarquer trop tard.",
    "nom": "Kouhun",
    "presentation": "Planètes : Mimban et Indoumodo, avec une sous-espèce géante dans les marais de Naboo. Le kouhun ressemble à un mille-pattes venimeux, corps segmenté, nombreuses pattes, dards et dents capables de percer la peau. Petit mais mortel, il se glisse dans les conduits, les chambres et les recoins sombres pour approcher sa victime. Son venin peut tuer en quelques minutes. La sous-espèce géante de Naboo projette même du poison à distance. Le kouhun n'a pas besoin d'être énorme pour terrifier : sa force est la discrétion, la vitesse et une toxine que les assassins savent exploiter."
  }
];
