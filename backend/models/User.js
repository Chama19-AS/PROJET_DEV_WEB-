
import { Model, DataTypes } from "sequelize";
import connection from "../db.js";
import bcrypt from "bcryptjs";

class User extends Model {
    async comparePassword(password) {
        return bcrypt.compare(password, this.password);
    }
}

User.init({
    first_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isStrongPassword(value) {
                if (value.startsWith("$2b$") || value.startsWith("$2a$") || value.startsWith("$2y$")) {
                    return;
                }

                if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{6,32}$/.test(value)) {
                    throw new Error("Le mot de passe doit contenir 6 à 32 caractères avec une minuscule, une majuscule, un chiffre et un caractère spécial");
                }
            }
}
    },
    dob: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    role: {
        type: DataTypes.ENUM("USER", "ADMIN"),
        allowNull: false,
        defaultValue: "USER"
    }
}, {
    sequelize: connection,
    modelName: "User",
    tableName: "users",
    timestamps: true,
    hooks: {
        beforeCreate: async (user) => {
            user.password = await bcrypt.hash(user.password, 10);
        },
        beforeUpdate: async (user) => {
            if (user.changed("password")) {
                user.password = await bcrypt.hash(user.password, 10);
            }
        }
    }
});

export default User;
