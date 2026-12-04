import { useEffect, useState } from "react";
import RegistrationCard from "../components/RegistrationCard";
import {
  getMyRegistrations,
  cancelRegistration,
} from "../services/registrationService";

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
    return <p>Chargement...</p>;
  }

  return (
    <div>
      <h1>Mes inscriptions</h1>

      {error && <p>{error}</p>}

      {registrations.length === 0 ? (
        <p>Tu n'es inscrit à aucun événement pour le moment.</p>
      ) : (
        registrations.map((registration) => (
          <RegistrationCard
            key={registration.id}
            registration={registration}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyRegistrations;