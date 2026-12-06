import { DataTypes } from "sequelize";

export async function up({ context: queryInterface }) {
    await queryInterface.createTable("Registrations", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: "users", key: "id" },
            onDelete: "CASCADE",
        },
        eventId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: "events", key: "id" },
            onDelete: "CASCADE",
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: "active",
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    });

    // un utilisateur ne peut pas s'inscrire 2 fois au même événement
    await queryInterface.addIndex("Registrations", ["userId", "eventId"], {
        unique: true,
    });
}

export async function down({ context: queryInterface }) {
    await queryInterface.dropTable("Registrations");
}
