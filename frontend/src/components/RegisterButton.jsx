import { useState } from 'react';
import { registerToEvent } from '../services/registrationService';
import './RegisterButton.css';

export default function RegisterButton({ eventId }) {
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  async function handleClick() {
    try {
      await registerToEvent(eventId);
      setDone(true);
      setMessage('Inscription réussie !');
    } catch (err) {
      // le serveur renvoie juste un code, on regarde lequel
      if (err.message === 'Erreur 409') {
        setMessage('Tu es déjà inscrit.');
      } else if (err.message === 'Erreur 400') {
        setMessage('Événement complet ou terminé.');
      } else if (err.message === 'Erreur 401') {
        setMessage('Connecte-toi pour t\'inscrire.');
      } else {
        setMessage('Impossible de s\'inscrire.');
      }
    }
  }

  return (
    <div>
      <button className="bouton-inscrire" onClick={handleClick} disabled={done}>
        S'inscrire
      </button>
      {message && <p className="message-inscription">{message}</p>}
    </div>
  );
}