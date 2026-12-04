import { useEffect, useState } from "react";
import RegistrationCard from "../components/RegistrationCard";
import {
  getMyRegistrations,
  cancelRegistration,
} from "../services/registrationService";
import "./Registrations.css";

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRegistrations() {
      try {
        const data = await getMyRegistrations();
        setRegistrations(data);
      } catch (err) {
        setError("Impossible de charger tes inscriptions");
      } finally {
        setLoading(false);
      }
    }

    loadRegistrations();
  }, []);

  async function handleCancel(id) {
    try {
      await cancelRegistration(id);
      // on change le statut dans la liste, sans recharger la page
      setRegistrations(
        registrations.map((r) =>
          r.id === id ? { ...r, status: "cancelled" } : r
        )
      );
    } catch (err) {
      setError("Impossible d'annuler l'inscription");
    }
  }

  if (loading) {
    return <p className="page-message">Chargement...</p>;
  }

  return (
    <div className="page-inscriptions">
      <h1>Mes inscriptions</h1>

      {error && <p className="message-erreur">{error}</p>}

      {!error && registrations.length === 0 && (
        <p className="message-vide">
          Tu n'es inscrit à aucun événement pour le moment.
        </p>
      )}

      {registrations.length > 0 && (
        <div className="liste-cartes">
          {registrations.map((registration) => (
            <RegistrationCard
              key={registration.id}
              registration={registration}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;