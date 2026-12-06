
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await login({
                email: formData.email.trim(),
                password: formData.password,
            });
            console.log("TOKEN APRÈS CONNEXION :", localStorage.getItem("token"));

            navigate("/");

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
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
            maxWidth: "480px",
            padding: "40px",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",

        },
        title: {
            color: "#312E81",
            fontSize: "28px",
            textAlign: "center",
            marginBottom: "12px",
        },
        subtitle: {
            color: "#6B7280",
            textAlign: "center",
            lineHeight: "1.6",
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
            
        },
        input: {
            padding: "13px",
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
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
        register: {
            textAlign: "center",
            marginTop: "25px",
            color: "#6B7280",
        },
        link: {
            color: "#7C3AED",
            fontWeight: "600",
            textDecoration: "none",
        },
    };

    return (
        <section style={styles.page}>
            <div style={styles.card}>

                <h1 style={styles.title}>
                    Bon retour parmi nous !
                </h1>

                <p style={styles.subtitle}>
                    Connectez-vous pour profiter de tous les événements Eventify.
                </p>

                <form onSubmit={handleSubmit}>

                    <div style={styles.field}>
                        <label htmlFor="email" style={styles.label}>
                            Adresse e-mail
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="exemple@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label htmlFor="password" style={styles.label}>
                            Mot de passe
                        </label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Votre mot de passe"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            style={styles.input}
                            required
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
                            opacity: loading ? 0.6 : 1,
                        }}
                        disabled={loading}
                    >
                        {loading ? "Connexion en cours..." : "Se connecter"}
                    </button>

                </form>

                <p style={styles.register}>
                    Pas encore de compte ?{" "}
                    <Link to="/register" style={styles.link}>
                        Créer un compte
                    </Link>
                </p>

            </div>
        </section>
    );
}

export default Login;
