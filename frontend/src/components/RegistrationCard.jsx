function RegistrationCard({ registration, onCancel }) {
  const event = registration.event;

  return (
    <div className="registration-card">
      <h3>{event.title}</h3>
      <p>Date : {new Date(event.date).toLocaleDateString('fr-FR')}</p>
      <p>Lieu : {event.location}</p>
      <p>Statut : {registration.status === 'active' ? 'Inscrit' : 'Annulée'}</p>

     
      {registration.status === 'active' && (
        <button onClick={() => onCancel(registration.id)}>Annuler</button>
      )}
    </div>
  );
}

export default RegistrationCard;