
import { Link } from 'react-router-dom';
import './EventCard.css';

export default function EventCard({ event, isAdmin = false, onEdit, onDelete }) {
  const formattedDate = new Date(event.date).toLocaleString('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="carte-evenement">
      <div>
        <div className="carte-haut">
          <span className="badge-categorie">
            {event.category?.name || 'Sans catégorie'}
          </span>
          <span className="carte-capacite">
            Capacité : {event.capacity} places
          </span>
        </div>

        <h3 className="carte-titre">{event.title}</h3>
        <p className="carte-description">{event.description}</p>

        <div className="carte-infos">
          <p><strong>Date :</strong> {formattedDate}</p>
          <p><strong>Lieu :</strong> {event.location}</p>
        </div>
      </div>

      <div className="carte-bas">
        <Link
          to={`/events/${event.id}`}
          className="lien-details"
        >
          Voir les détails
        </Link>

        {isAdmin && (
          <div className="carte-boutons">
            <button
              type="button"
              onClick={() => onEdit?.(event)}
              className="bouton-modifier"
            >
              Modifier
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(event.id)}
              className="bouton-supprimer"
            >
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}