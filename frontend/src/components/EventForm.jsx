
import { useState, useEffect } from 'react';
import './EventForm.css';

export default function EventForm({ categories = [], initialData = null, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    capacity: 50,
    categoryId: '',
  });

  useEffect(() => {
    if (initialData) {
      const isoDate = initialData.date
        ? new Date(initialData.date).toISOString().slice(0, 16)
        : '';
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        date: isoDate,
        location: initialData.location || '',
        capacity: initialData.capacity || 50,
        categoryId: initialData.categoryId || initialData.category?.id || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: 50,
        categoryId: categories[0]?.id || '',
      });
    }
  }, [initialData, categories]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'capacity' || name === 'categoryId' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire-evenement">
      <h2>
        {initialData ? 'Modifier l’événement' : 'Créer un événement'}
      </h2>

      <div>
        <label>Titre</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="champ"
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          required
          className="champ"
        />
      </div>

      <div className="formulaire-ligne">
        <div>
          <label>Date et heure</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="champ"
          />
        </div>

        <div>
          <label>Lieu</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="champ"
          />
        </div>
      </div>

      <div className="formulaire-ligne">
        <div>
          <label>Capacité</label>
          <input
            type="number"
            name="capacity"
            min="1"
            value={formData.capacity}
            onChange={handleChange}
            required
            className="champ"
          />
        </div>

        <div>
          <label>Catégorie</label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
            className="champ"
          >
            <option value="">-- Choisir une catégorie --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="formulaire-boutons">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bouton-secondaire"
          >
            Annuler
          </button>
        )}
        <button
          type="submit"
          className="bouton-principal"
        >
          {initialData ? 'Enregistrer' : 'Créer'}
        </button>
      </div>
    </form>
  );
}