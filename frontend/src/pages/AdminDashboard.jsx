import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getAllRegistrations } from "../services/registrationService";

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
    return <p>Chargement...</p>;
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
    <div>
      <h1>Administration</h1>

      {error && <p>{error}</p>}

      <div>
        <p>Inscriptions au total : {total}</p>
        <p>Inscriptions actives : {actives}</p>
        <p>Inscriptions annulées : {annulees}</p>
      </div>

      <DataTable columns={columns} data={rows} />
    </div>
  );
}

export default AdminDashboard;