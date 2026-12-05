// frontend/src/pages/Events.jsx
import { useEffect, useState } from 'react';
import {
  getEvents,
  getCategories,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../services/eventService';
import EventCard from '../components/EventCard';
import EventForm from '../components/EventForm';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // États réservés à l'interface Admin
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  // Adaptation selon le rôle stocké (à relier à votre AuthContext si disponible)
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = user?.role === 'admin';

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [eventsData, categoriesData] = await Promise.all([
        getEvents({ search, categoryId, date }),
        getCategories(),
      ]);
      setEvents(eventsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search, categoryId, date]);

  const handleSaveEvent = async (formData) => {
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, formData);
      } else {
        await createEvent(formData);
      }
      setShowForm(false);
      setEditingEvent(null);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Supprimer cet événement ?')) return;
    try {
      await deleteEvent(id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategoryId('');
    setDate('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Catalogue des événements</h1>

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              setEditingEvent(null);
              setShowForm((prev) => !prev);
            }}
            className="px-4 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            {showForm ? 'Fermer le formulaire' : '+ Nouvel événement'}
          </button>
        )}
      </div>

      {isAdmin && showForm && (
        <EventForm
          categories={categories}
          initialData={editingEvent}
          onSubmit={handleSaveEvent}
          onCancel={() => {
            setShowForm(false);
            setEditingEvent(null);
          }}
        />
      )}

      {/* Barre de recherche et filtres */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-lg border">
        <input
          type="text"
          placeholder="Rechercher un titre, lieu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 bg-white"
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="border rounded px-3 py-2 bg-white"
        >
          <option value="">Toutes les catégories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded px-3 py-2 bg-white"
        />

        <button
          type="button"
          onClick={handleResetFilters}
          className="border rounded px-3 py-2 bg-white text-gray-700 hover:bg-gray-100"
        >
          Réinitialiser
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      {loading ? (
        <p className="text-gray-500">Chargement...</p>
      ) : events.length === 0 ? (
        <p className="text-gray-500">Aucun événement ne correspond à vos critères.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isAdmin={isAdmin}
              onEdit={(ev) => {
                setEditingEvent(ev);
                setShowForm(true);
              }}
              onDelete={handleDeleteEvent}
            />
          ))}
        </div>
      )}
    </div>
  );
}