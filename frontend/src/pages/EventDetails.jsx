import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventById } from '../services/eventService';
import RegisterButton from '../components/RegisterButton';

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

  if (loading) return <div className="p-8 text-gray-500">Chargement de l’événement...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!event) return null;

  const formattedDate = new Date(event.date).toLocaleString('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <Link to="/events" className="text-sm text-blue-600 hover:underline">
        ← Retour aux événements
      </Link>

      <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
        <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded bg-blue-100 text-blue-800">
          {event.category?.name || 'Sans catégorie'}
        </span>

        <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
        <p className="text-gray-700 whitespace-pre-line">{event.description}</p>

        <div className="border-t pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="block text-gray-500">Date et heure</span>
            <strong className="text-gray-900">{formattedDate}</strong>
          </div>
          <div>
            <span className="block text-gray-500">Lieu</span>
            <strong className="text-gray-900">{event.location}</strong>
          </div>
          <div>
            <span className="block text-gray-500">Capacité totale</span>
            <strong className="text-gray-900">{event.capacity} places</strong>
          </div>
        </div>
        <RegisterButton eventId={event.id} />
      </div>
    </div>
  );
}