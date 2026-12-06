
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "./assets/logo-eventify.png";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import MyRegistrations from "./pages/MyRegistrations";
import AdminDashboard from "./pages/AdminDashboard";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import { getCurrentUser } from "./services/authService";
import "./App.css";

function AppContent() {
    const [user, setUser] = useState(null);
    const location = useLocation();

    useEffect(() => {
        let active = true;

        async function loadUser() {
            const token = localStorage.getItem("token");

            if (!token) {
                setUser(null);
                return;
            }

            try {
                const currentUser = await getCurrentUser();
                if (active) setUser(currentUser);
            } catch (error) {
                if (active) setUser(null);
            }
        }

        loadUser();

        return () => {
            active = false;
        };
    }, [location.pathname]);

    return (
        <div className="app">
            <header className="navbar">
                <Link to="/" className="navbar-logo">
                    <img src={logo} alt="Logo Eventify" />
                </Link>

                <nav>
                    <ul className="navbar-links">
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/events">Événements</Link></li>
                        <li><Link to="/login">Connexion</Link></li>
                        <li>
                            <Link to="/register" className="navbar-button">
                                Inscription
                            </Link>
                        </li>
                        <li><Link to="/profile">Mon profil</Link></li>
                        <li><Link to="/my-registrations">Mes inscriptions</Link></li>

                        {user?.role === "ADMIN" && (
                            <li>
                                <Link to="/admin">Administration</Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </header>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/events/:id" element={<EventDetails />} />
                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/my-registrations"
                        element={
                            <ProtectedRoute>
                                <MyRegistrations />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>

            <footer className="footer">
                © 2026 Eventify - Découvrez. Participez. Partagez.
            </footer>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
