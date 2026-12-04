
import bcrypt from "bcryptjs";

export async function up({ context: queryInterface }) {
    const hashedPassword = await bcrypt.hash("EventifyTest2026!", 10);

    await queryInterface.bulkInsert("users", [
        {
            first_name: "Admin",
            last_name: "Eventify",
            email: "admin@eventify.test",
            password: hashedPassword,
            dob: null,
            role: "ADMIN",
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);
}

export async function down({ context: queryInterface }) {
    await queryInterface.bulkDelete("users", {
        email: "admin@eventify.test",
    });
}
