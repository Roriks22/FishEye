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

## Technologies

- Next.js et React
- TypeScript
- Prisma avec SQLite
- Sass
