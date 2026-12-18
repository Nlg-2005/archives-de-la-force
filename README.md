# Archives de la Force

Site personnel de Nicolas, étudiant en première année de Bachelor Data & IA à HETIC, grand fan de Star Wars depuis l'enfance.

Le site présente 21 œuvres de l'univers Star Wars dans l'ordre chronologique galactique : 11 films, 7 séries et 3 jeux vidéo, de *Knights of the Old Republic* jusqu'à *L'Ascension de Skywalker*.

## Fonctionnalités

- Recherche par personnage, planète, époque ou titre
- Filtres Films / Séries / Jeux vidéo
- Bouton « Archive aléatoire »
- Compteur d'archives affichées
- Page fiche détaillée pour chaque œuvre : contexte géopolitique, histoire complète, enjeux de la Force, personnages et lieux clés
- Navigation précédent / suivant entre les œuvres, dans l'ordre chronologique
- Couleur d'accent différente pour chaque œuvre

## Structure du projet

- `index.html` — page d'accueil et grille des archives
- `fiche.html` — page de détail d'une œuvre, ouverte avec `fiche.html?id=...`
- `style.css` — style sombre, accents bleu ciel et jaune, polices Orbitron et Plus Jakarta Sans
- `archives-sw.js` — données des 21 œuvres, recherche, filtres, bouton aléatoire et affichage des fiches

Aucune clé API : toutes les données sont écrites directement dans le JavaScript.

## Lancer le site en local

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension Live Server de VS Code.

## Prochaines étapes

- Page Personnages : cartes, recherche et filtres Jedi / Sith
- Page Carte galactique : planètes cliquables et fiches
- Page Atelier sabre laser : création d'un sabre avec aperçu lumineux en direct
- Mise en ligne avec GitHub Pages

## Mention

Projet de fan réalisé à titre personnel et pédagogique. Ce site n'est affilié ni à Lucasfilm, ni à Disney, ni à Star Wars. Tous les noms, personnages et univers cités appartiennent à leurs ayants droit respectifs.
