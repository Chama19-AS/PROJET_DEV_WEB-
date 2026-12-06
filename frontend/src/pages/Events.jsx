
import { useCallback, useEffect, useState } from 'react';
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
import { getCurrentUser } from '../services/authService';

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

  // Récupération sécurisée de l'utilisateur connecté
  const [isAdmin, setIsAdmin] = useState(false);

useEffect(() => {
  async function checkAdmin() {
    try {
      const user = await getCurrentUser();
      setIsAdmin(user.role === "ADMIN");
    } catch {
      setIsAdmin(false);
    }
  }

  if (localStorage.getItem("token")) {
    checkAdmin();
  }
}, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const [eventsData, categoriesData] = await Promise.all([
        getEvents({ search, categoryId, date }),
        getCategories(),
      ]);

      setEvents(eventsData);
      setCategories(categoriesData);
      console.log("Catégories récupérées :", categoriesData);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des événements.');
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, date]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSaveEvent = async (formData) => {
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, formData);
      } else {
        await createEvent(formData);
      }

      setShowForm(false);
      setEditingEvent(null);
      await fetchData();
    } catch (err) {
      alert(err.message || 'Impossible d’enregistrer cet événement.');
    }
  };
  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Supprimer cet événement ?')) return;

    try {
      await deleteEvent(id);
      await fetchData();
    } catch (err) {
      alert(err.message || 'Impossible de supprimer cet événement.');
    }
  };

  // Réinitialisation des filtres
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
        <p className="message-vide">
          Aucun événement ne correspond à vos critères.
        </p>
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
