
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser, logout } from "../services/authService";

function ProtectedRoute({ children, allowedRoles }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const location = useLocation();

    useEffect(() => {
        let active = true;

        async function verifyUser() {
            const token = localStorage.getItem("token");

            if (!token) {
                if (active) setLoading(false);
                return;
            }

            try {
                const data = await getCurrentUser();

                // Le backend peut renvoyer directement l'utilisateur
                // ou le placer dans une propriété "user".
                const currentUser = data.user ?? data;
                console.log("Utilisateur connecté :", currentUser);
                console.log("Rôle reçu :", currentUser.role);

                if (active) {
                    setUser(currentUser);
                }
            } catch (error) {
                logout();

                if (active) {
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        verifyUser();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <p>Vérification de votre connexion...</p>;
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

   if (
    allowedRoles &&
    !allowedRoles.includes(String(user.role || "").toUpperCase())
) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
