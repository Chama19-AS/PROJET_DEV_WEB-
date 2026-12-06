import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getAllRegistrations } from "../services/registrationService";
import "./Registrations.css";

function AdminDashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRegistrations() {
      try {
        const data = await getAllRegistrations();
        setRegistrations(data);
      } catch (err) {
        setError("Impossible de charger les inscriptions");
      } finally {
        setLoading(false);
      }
    }

    loadRegistrations();
  }, []);

  if (loading) {
    return <p className="page-message">Chargement...</p>;
  }

  // les 3 indicateurs
  const total = registrations.length;
  const actives = registrations.filter((r) => r.status === "active").length;
  const annulees = total - actives;

  // le tableau a besoin de lignes simples, donc on aplatit les données
  const columns = [
    { key: "participant", label: "Participant" },
    { key: "email", label: "Email" },
    { key: "evenement", label: "Événement" },
    { key: "statut", label: "Statut" },
  ];

  const rows = registrations.map((r) => ({
    id: r.id,
    participant: `${r.user.first_name} ${r.user.last_name}`,
    email: r.user.email,
    evenement: r.event.title,
    statut: r.status === "active" ? "Inscrit" : "Annulée",
  }));

  return (
    <div className="page-inscriptions">
      <h1>Administration</h1>

      {error && <p className="message-erreur">{error}</p>}

      <div className="compteurs">
        <div className="compteur">
          <p className="compteur-nombre">{total}</p>
          <p>Inscriptions au total</p>
        </div>
        <div className="compteur">
          <p className="compteur-nombre">{actives}</p>
          <p>Inscriptions actives</p>
        </div>
        <div className="compteur">
          <p className="compteur-nombre">{annulees}</p>
          <p>Inscriptions annulées</p>
        </div>
      </div>

      <DataTable columns={columns} data={rows} />
    </div>
  );
}

export default AdminDashboard;