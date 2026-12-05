// frontend/src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/eventService';
import EventCard from '../components/EventCard';

export default function Home() {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEvents()
      .then((data) => setFeaturedEvents(data.slice(0, 3)))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <section className="bg-blue-50 border border-blue-100 rounded-xl p-8 text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Découvrez et gérez vos événements
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Parcourez les conférences, ateliers et rencontres disponibles, filtrez par catégorie ou par date et gérez vos inscriptions en quelques clics.
        </p>
        <Link
          to="/events"
          className="inline-block px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          Voir tous les événements
        </Link>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Prochains événements</h2>
          <Link to="/events" className="text-sm text-blue-600 hover:underline">
            Tout afficher →
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500">Chargement des événements...</p>
        ) : featuredEvents.length === 0 ? (
          <p className="text-gray-500">Aucun événement disponible pour le moment.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}