import "dotenv/config";
import { Umzug, SequelizeStorage } from "umzug";
import { Sequelize } from "sequelize";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";

const useTestDatabase = process.argv.includes("--test");

const databaseUrl = useTestDatabase
    ? process.env.DATABASE_TEST_URL
    : process.env.DATABASE_URL;

const connection = new Sequelize(databaseUrl, {
    dialect: "postgres",
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const umzug = new Umzug({
    migrations: {
        glob: path.join(__dirname, "../migrations/*.js").replace(/\\/g, "/"),
        resolve: ({ name, path: migrationPath, context }) => ({
            name,
            up: async () => {
                const migration = await import(pathToFileURL(migrationPath).href);
                return migration.up({ context });
            },
            down: async () => {
                const migration = await import(pathToFileURL(migrationPath).href);
                return migration.down({ context });
            },
        }),
    },
    context: connection.getQueryInterface(),
    storage: new SequelizeStorage({ sequelize: connection }),
    logger: console,
});

try {
    await connection.authenticate();
    console.log("Connexion à la base de test réussie.");
    const pending = await umzug.pending();
console.log("Migrations détectées :", pending.map(m => m.name));
    await umzug.up();
    console.log("Migrations exécutées avec succès !");
} catch (error) {
    console.error("Erreur lors des migrations :", error);
    process.exitCode = 1;
} finally {
    await connection.close();
}