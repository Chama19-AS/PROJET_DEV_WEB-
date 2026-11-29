function RegistrationCard({ registration, onCancel }) {
  const event = registration.event;

  return (
    <div className="registration-card">
      <h3>{event.title}</h3>
      <p>Date : {new Date(event.date).toLocaleDateString('fr-FR')}</p>
      <p>Lieu : {event.location}</p>
      <p>Statut : {registration.status === 'active' ? 'Inscrit' : 'Annulée'}</p>

      {/* le bouton annuler ne s'affiche que si l'inscription est active */}
      {registration.status === 'active' && (
        <button onClick={() => onCancel(registration._id)}>Annuler</button>
      )}
    </div>
  );
}

export default RegistrationCard;