import './RegistrationCard.css';

function RegistrationCard({ registration, onCancel }) {
  const event = registration.event;

  return (
    <div className="registration-card">
      <h3>{event.title}</h3>
      <p>Date : {new Date(event.date).toLocaleDateString('fr-FR')}</p>
      <p>Lieu : {event.location}</p>

      {registration.status === 'active' ? (
        <p className="statut-actif">Statut : Inscrit</p>
      ) : (
        <p className="statut-annule">Statut : Annulée</p>
      )}

      {registration.status === 'active' && (
        <button className="bouton-annuler" onClick={() => onCancel(registration.id)}>
          Annuler
        </button>
      )}
    </div>
  );
}

export default RegistrationCard;