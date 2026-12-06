
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "../services/eventService";
import EventCard from "../components/EventCard";
import "./Home.css";

export default function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadEvents() {
            try {
                const data = await getEvents();
                const eventList = Array.isArray(data)
                    ? data
                    : data.events || [];

                setEvents(
                    [...eventList].sort(
                        (a, b) => new Date(a.date) - new Date(b.date)
                    )
                );
            } catch (err) {
                setError("Impossible de charger les événements pour le moment.");
            } finally {
                setLoading(false);
            }
        }

        loadEvents();
    }, []);

    const featuredEvents = events.slice(0, 3);

    return (
        <div className="home-page">

           
            <section className="home-hero">
                <div className="hero-content">
                    <span className="hero-label">
                        BIENVENUE DANS L'UNIVERS EVENTIFY
                    </span>

                    <h1>
                        Vivez des expériences.
                        <span> Créez des souvenirs.</span>
                    </h1>

                    <p>
                        Concerts, conférences, ateliers et rencontres :
                        découvrez les événements qui vous ressemblent
                        et partagez des moments inoubliables.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/events" className="hero-button primary">
                            Découvrir les événements
                        </Link>

                        <Link to="/register" className="hero-button secondary">
                            Rejoindre Eventify
                        </Link>
                    </div>
                </div>

                <div className="hero-decoration">
                    <div className="hero-circle circle-one"></div>
                    <div className="hero-circle circle-two"></div>
                    <div className="hero-message">
                        <strong>Des événements</strong>
                        <p>Des souvenirs uniques</p>
                    </div>
                </div>
            </section>

            
            <section className="home-events">
                <div className="home-section-heading">
                    <div>
                        <span className="section-label">À NE PAS MANQUER</span>
                        <h2>Découvrez nos événements</h2>
                        <p>
                            Trouvez votre prochaine expérience parmi
                            les événements proposés sur Eventify.
                        </p>
                    </div>

                    <Link to="/events" className="see-all-link">
                        Voir tous les événements →
                    </Link>
                </div>

                {loading && (
                    <p className="home-message">
                        Chargement des événements...
                    </p>
                )}

                {!loading && error && (
                    <p className="home-message error">
                        {error}
                    </p>
                )}

                {!loading && !error && featuredEvents.length === 0 && (
                    <div className="home-empty">
                        <h3>Les événements arrivent bientôt !</h3>
                        <p>
                            Aucun événement n'est disponible pour le moment.
                            Revenez prochainement pour découvrir notre programme.
                        </p>
                        <Link to="/events" className="empty-link">
                            Explorer les événements
                        </Link>
                    </div>
                )}

                {!loading && !error && featuredEvents.length > 0 && (
                    <div className="home-events-grid">
                        {featuredEvents.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                            />
                        ))}
                    </div>
                )}
            </section>

           
            <section className="home-how">
                <div className="how-heading">
                    <span className="section-label">L'EXPÉRIENCE EVENTIFY</span>
                    <h2>Les bons moments commencent ici</h2>
                    <p>
                        Trois étapes simples pour profiter pleinement
                        de vos événements préférés.
                    </p>
                </div>

                <div className="how-grid">
                    <article className="how-card">
                        <h3>Découvrez</h3>
                        <p>
                            Explorez une sélection d'événements
                            et trouvez ceux qui vous correspondent.
                        </p>
                    </article>

                    <article className="how-card">
                        <h3>Participez</h3>
                        <p>
                            Inscrivez-vous facilement et préparez-vous
                            à vivre de nouvelles expériences.
                        </p>
                    </article>

                    <article className="how-card">
                        <h3>Partagez</h3>
                        <p>
                            Retrouvez des personnes qui partagent
                            vos passions et vos centres d'intérêt.
                        </p>
                    </article>
                </div>
            </section>

           
            <section className="home-cta">
                <div>
                    <span>VOTRE PROCHAINE AVENTURE VOUS ATTEND</span>
                    <h2>Prêt à vivre quelque chose de nouveau ?</h2>
                    <p>
                        Rejoignez Eventify et ne manquez plus
                        les événements qui vous passionnent.
                    </p>
                </div>

                <Link to="/register" className="cta-button">
                    Créer mon compte →
                </Link>
            </section>

        </div>
    );
}
