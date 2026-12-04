
import "dotenv/config";
import { Umzug, SequelizeStorage } from "umzug";
import { Sequelize } from "sequelize";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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
        glob: path.join(__dirname, "../seeders/*.js").replace(/\\/g, "/"),
        resolve: ({ name, path: seederPath, context }) => ({
            name,
            up: async () => {
                const seeder = await import(pathToFileURL(seederPath).href);
                return seeder.up({ context });
            },
            down: async () => {
                const seeder = await import(pathToFileURL(seederPath).href);
                return seeder.down({ context });
            },
        }),
    },
    context: connection.getQueryInterface(),
    storage: new SequelizeStorage({
        sequelize: connection,
        tableName: "SequelizeData",
    }),
    logger: console,
});

try {
    await connection.authenticate();
    console.log("Connexion à la base de test réussie.");

    const pending = await umzug.pending();
    console.log("Seeders détectés :", pending.map(s => s.name));

    await umzug.up();
    console.log("Seeders exécutés avec succès !");
} catch (error) {
    console.error("Erreur lors des seeders :", error);
    process.exitCode = 1;
} finally {
    await connection.close();
}
