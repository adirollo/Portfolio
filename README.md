# Portfolio — Alix Di Rollo

Portfolio personnel statique, hébergé sans serveur ni dépendance à installer.

## Architecture

Le portfolio utilise une séparation MVC légère en JavaScript natif, pour l’accueil comme pour toutes les pages de détail :

- `js/models/portfolio.js` contient les données du profil, des compétences, projets, formations et technologies.
- `js/models/details.js` contient les contenus des pages de détail.
- `js/views/portfolioView.js` et `js/views/detailView.js` rendent respectivement l’accueil et une page de détail.
- `js/controllers/portfolioController.js` gère l’accueil et ses filtres ; `js/controllers/detailController.js` sélectionne le bon contenu selon la route.
- `index.html` et les pages HTML à la racine sont des points d’entrée légers vers les contrôleurs. `style.css` contient les styles partagés.

Les URL existantes des projets, compétences et du portfolio d’apprentissage sont conservées. Elles chargent toutes le même contrôleur de détail et gardent leurs contenus dans le modèle.

## Modifier le portfolio

Pour ajouter ou mettre à jour une entrée de l’accueil, modifiez `js/models/portfolio.js`. Pour modifier une page de détail, mettez à jour l’entrée correspondante dans `js/models/details.js`. Les fichiers d’images et le CV restent à la racine ; les liens internes utilisent des chemins relatifs `./` pour fonctionner sur le domaine racine et sous un chemin de projet GitHub Pages.

Lancez localement le site depuis la racine du dépôt avec `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000`. Les modules JavaScript ES importés ne sont généralement pas chargés directement depuis une URL `file://`.
