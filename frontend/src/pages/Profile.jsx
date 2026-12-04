
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getCurrentUser,
    updateCurrentUser,
    logout
} from "../services/authService";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        dob: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Récupérer les informations de l'utilisateur
    useEffect(() => {
        let active = true;

        async function fetchProfile() {
            try {
                const data = await getCurrentUser();

                if (active) {
                    setUser(data);

                    setFormData({
                        first_name: data.first_name || "",
                        last_name: data.last_name || "",
                        email: data.email || "",
                        dob: data.dob || "",
                    });
                }
            } catch (error) {
                if (active) {
                    setError(error.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchProfile();

        return () => {
            active = false;
        };
    }, []);

    // Gérer les changements dans les champs
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    // Enregistrer les modifications du profil
    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");
        setSaving(true);

        try {
            const data = await updateCurrentUser({
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim(),
                dob: formData.dob || null,
            });

            setUser(data.user);

            setFormData({
                first_name: data.user.first_name || "",
                last_name: data.user.last_name || "",
                email: data.user.email || "",
                dob: data.user.dob || "",
            });

            setSuccess(data.message || "Profil mis à jour avec succès.");

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    // Déconnexion
    function handleLogout() {
        logout();
        navigate("/login");
    }

    const styles = {
        page: {
            minHeight: "75vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "50px 20px",
            backgroundColor: "#FFF7ED",
        },
        card: {
            width: "100%",
            maxWidth: "550px",
            padding: "40px",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
           
        },
        title: {
            color: "#312E81",
            fontSize: "28px",
            textAlign: "center",
            marginBottom: "10px",
        },
        subtitle: {
            color: "#6B7280",
            textAlign: "center",
            marginBottom: "30px",
        },
        field: {
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            marginBottom: "20px",
        },
        label: {
            color: "#1F2937",
            fontWeight: "600",
        },
        input: {
            padding: "13px",
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
            width: "100%",
            boxSizing: "border-box",
        },
        button: {
            width: "100%",
            padding: "14px",
            backgroundColor: "#7C3AED",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
           
            cursor: "pointer",
        },
        logoutButton: {
            width: "100%",
            padding: "13px",
            marginTop: "15px",
            backgroundColor: "#FFFFFF",
            color: "#DC2626",
            border: "1px solid",
            borderRadius: "8px",
            fontSize: "15px",
            cursor: "pointer",
        },
        error: {
            color: "#DC2626",
            marginBottom: "15px",
            fontSize: "14px",
        },
        success: {
            color: "#16A34A",
            marginBottom: "15px",
            fontSize: "14px",
        },
        role: {
            textAlign: "center",
            color: "#6B7280",
            marginBottom: "25px",
        },
    };

    if (loading) {
        return (
            <section style={styles.page}>
                <p>Chargement de votre profil...</p>
            </section>
        );
    }

    if (!user) {
        return (
            <section style={styles.page}>
                <div style={styles.card}>
                    <p style={styles.error}>
                        {error || "Impossible de charger votre profil."}
                    </p>
                    <button
                        style={styles.button}
                        onClick={() => navigate("/login")}
                    >
                        Retour à la connexion
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section style={styles.page}>
            <div style={styles.card}>

                <h1 style={styles.title}>
                    Mon profil
                </h1>

                <p style={styles.subtitle}>
                    Consultez et modifiez vos informations personnelles.
                </p>

                <p style={styles.role}>
                    Rôle : <strong>{user.role}</strong>
                </p>

                <form onSubmit={handleSubmit}>

                    <div style={styles.field}>
                        <label htmlFor="first_name" style={styles.label}>
                            Prénom
                        </label>

                        <input
                            type="text"
                            id="first_name"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label htmlFor="last_name" style={styles.label}>
                            Nom
                        </label>

                        <input
                            type="text"
                            id="last_name"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label htmlFor="email" style={styles.label}>
                            Adresse e-mail
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label htmlFor="dob" style={styles.label}>
                            Date de naissance
                        </label>

                        <input
                            type="date"
                            id="dob"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            style={styles.input}
                        />
                    </div>

                    {error && (
                        <p style={styles.error}>{error}</p>
                    )}

                    {success && (
                        <p style={styles.success}>{success}</p>
                    )}

                    <button
                        type="submit"
                        style={{
                            ...styles.button,
                            opacity: saving ? 0.6 : 1,
                        }}
                        disabled={saving}
                    >
                        {saving ? "Enregistrement..." : "Enregistrer les modifications"}
                    </button>

                </form>

                <button
                    type="button"
                    style={styles.logoutButton}
                    onClick={handleLogout}
                >
                    Se déconnecter
                </button>

            </div>
        </section>
    );
}

export default Profile;
