# FishEye

FishEye est une application de découverte de photographes et de consultation de leurs galeries de médias.

## Prérequis

- Node.js et npm

## Installation et lancement

1. Récupérer le projet et installer les dépendances :

   ```bash
   git clone https://github.com/Roriks22/FishEye.git
   cd FishEye
   npm ci
   ```

2. À la racine du projet, créer un fichier `.env` contenant :

   ```env
   DATABASE_URL="file:dev.db"
   ```

   Cette URL utilise la base SQLite fournie dans `prisma/dev.db`. Le fichier `.env` est local et ne doit pas être publié.

3. Générer le client Prisma, puis démarrer l’application :

   ```bash
   npx prisma generate
   npm run dev
   ```

   Ouvrir [http://localhost:3000](http://localhost:3000). Le script de développement tente également d’ouvrir le navigateur automatiquement.

## Commandes utiles

```bash
npm run dev       # Démarrer le serveur de développement
npm run lint      # Vérifier le code avec ESLint
npm run build     # Construire l’application pour la production
npm run start     # Démarrer l’application après npm run build
```

Le schéma de la base se trouve dans `prisma/schema.prisma`. Après toute modification du schéma, régénérer le client avec `npx prisma generate`.

## Choix techniques

- **Next.js avec l’App Router et React** : les pages récupèrent les données côté serveur. Les interactions de la galerie (tri, likes et ouverture des médias) et le formulaire sont gérés dans des composants clients.
- **Prisma et SQLite** : SQLite permet de conserver la base de données fournie avec le projet sans service de base de données séparé. Le modèle relie un photographe à ses médias (relation un-à-plusieurs).
- **TypeScript** : les types sont partagés entre les pages, les composants et les appels de données afin de rendre les échanges plus explicites.
- **Sass et CSS Modules** : les styles sont organisés par composant, avec des styles globaux pour la mise en page commune.
- **Actions serveur** : le tri et l’ajout de likes passent par des actions Next.js qui interrogent la base et renvoient les médias mis à jour.

Le formulaire de contact est une démonstration d’interface : il ne transmet pas encore le message à un service d’envoi.

## Accessibilité

- La langue du document est déclarée en français (`lang="fr"`).
- Les médias de la galerie ont un texte alternatif basé sur leur titre ; les champs du formulaire ont des libellés associés et sont obligatoires.
- Plusieurs commandes disposent de noms accessibles, notamment les boutons de fermeture et de navigation de la lightbox. Les erreurs et certains états de chargement sont signalés avec des rôles ARIA adaptés.
- La lightbox et le formulaire de contact peuvent être fermés avec `Échap`; la lightbox se parcourt avec les flèches gauche et droite. Les vignettes vidéo peuvent être ouvertes au clavier.
- À l’ouverture du formulaire, le focus va sur le bouton de fermeture ; à la fermeture, il revient au bouton qui l’a ouvert.
- J’ai effectué des vérifications manuelles au clavier et sur les formulaires.

Ces vérifications ne constituent pas un audit complet. Le focus n’est pas encore piégé dans les fenêtres modales et l’utilisation entièrement au clavier du menu de tri reste à améliorer.

## Utilisation de l’intelligence artificielle

J’ai utilisé GitHub Copilot et ChatGPT comme outils d’aide pour écrire ou compléter certains éléments de code et pour mieux comprendre le code. Une assistance IA a également servi à préparer la documentation du projet. Les propositions de l’IA restent des suggestions : les choix et la responsabilité du code final me reviennent.
