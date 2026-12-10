import { PrismaClient } from "../../generated/prisma/client";
import { resolve } from "node:path";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl?.startsWith("file:")) {
  throw new Error(
    'DATABASE_URL doit être une URL de fichier SQLite commençant par "file:".',
  );
}

const databasePath = databaseUrl.slice("file:".length);

const database = new PrismaClient({
  datasourceUrl: `file:${resolve(process.cwd(), "prisma", databasePath)}`,
});

export default database;
