import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventById } from '../services/eventService';
import RegisterButton from '../components/RegisterButton';
import './Events.css';
import '../components/EventCard.css';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEventById(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="message-vide">Chargement de l’événement...</div>;
  if (error) return <div className="message-erreur">{error}</div>;
  if (!event) return null;

  const formattedDate = new Date(event.date).toLocaleString('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return (
    <div className="page-detail">
      <Link to="/events" className="lien-retour">
        ← Retour aux événements
      </Link>

      <div className="detail-carte">
        <span className="badge-categorie">
          {event.category?.name || 'Sans catégorie'}
        </span>

        <h1>{event.title}</h1>
        <p className="detail-description">{event.description}</p>

        <div className="detail-infos">
          <div>
            <span className="detail-label">Date et heure</span>
            <strong>{formattedDate}</strong>
          </div>
          <div>
            <span className="detail-label">Lieu</span>
            <strong>{event.location}</strong>
          </div>
          <div>
            <span className="detail-label">Capacité totale</span>
            <strong>{event.capacity} places</strong>
          </div>
        </div>
        <RegisterButton eventId={event.id} />
      </div>
    </div>
  );
}