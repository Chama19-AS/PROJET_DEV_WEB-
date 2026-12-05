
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
import './Events.css';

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
    <div className="page-evenements">
      <div className="evenements-entete">
        <h1>Catalogue des événements</h1>

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              setEditingEvent(null);
              setShowForm((prev) => !prev);
            }}
            className="bouton-principal"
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
      <div className="filtres">
        <input
          type="text"
          placeholder="Rechercher un titre, lieu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="champ"
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="champ"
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
          className="champ"
        />

        <button
          type="button"
          onClick={handleResetFilters}
          className="bouton-secondaire"
        >
          Réinitialiser
        </button>
      </div>

      {error && <p className="message-erreur">{error}</p>}

      {loading ? (
        <p className="message-vide">Chargement...</p>
      ) : events.length === 0 ? (
        <p className="message-vide">Aucun événement ne correspond à vos critères.</p>
      ) : (
        <div className="liste-evenements">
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