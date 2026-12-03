// frontend/src/components/EventCard.jsx
import { Link } from 'react-router-dom';

export default function EventCard({ event, isAdmin = false, onEdit, onDelete }) {
  const formattedDate = new Date(event.date).toLocaleString('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold px-2 py-1 rounded bg-blue-100 text-blue-800">
            {event.category?.name || 'Sans catégorie'}
          </span>
          <span className="text-xs text-gray-500">
            Capacité : {event.capacity} places
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-1">{event.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{event.description}</p>

        <div className="text-sm text-gray-700 space-y-1">
          <p><strong>Date :</strong> {formattedDate}</p>
          <p><strong>Lieu :</strong> {event.location}</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t flex items-center justify-between gap-2">
        <Link
          to={`/events/${event.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Voir les détails
        </Link>

        {isAdmin && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onEdit?.(event)}
              className="text-xs px-2.5 py-1 rounded bg-amber-500 text-white hover:bg-amber-600"
            >
              Modifier
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(event.id)}
              className="text-xs px-2.5 py-1 rounded bg-red-600 text-white hover:bg-red-700"
            >
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}