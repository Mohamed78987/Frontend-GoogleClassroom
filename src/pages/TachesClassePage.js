import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { useLocation, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const deadlineColor = (deadline) => {
  if (!deadline) return "";
  const now = new Date();
  const d = new Date(deadline);
  if (now > d) return "danger";
  if ((d - now) < 1000 * 60 * 60 * 24 * 2) return "warning"; // < 2 jours
  return "success";
};

export default function TachesClassePage() {
  const { user } = useContext(AuthContext);
  const [taches, setTaches] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classeId = params.get('classe');
    if (classeId) {
      api.get(`/taches/classe/${classeId}?user_id=${user?.id}`).then(res => setTaches(res.data));
    }
    // eslint-disable-next-line
  }, [location.search, user]);

  return (
    <div className="container my-4">
      <h2 className="mb-4">Tâches à faire</h2>
      {taches.length === 0 ? (
        <div className="alert alert-info">Aucune tâche assignée pour cette classe.</div>
      ) : (
        <ul className="list-group">
          {taches.map(t => (
            <li key={t.id} className="list-group-item py-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <b>{t.titre}</b>
                  {t.statut && (
                    <span className={`badge ms-2 bg-${t.statut === "Corrigé" ? "success" : t.statut === "Rendu" ? "primary" : "secondary"}`}>
                      {t.statut}
                    </span>
                  )}
                </div>
                {t.deadline && (
                  <span className={`badge bg-${deadlineColor(t.deadline)}`}>
                    {new Date(t.deadline).toLocaleDateString()}
                    {new Date() > new Date(t.deadline) ? " (Dépassé)" : ""}
                  </span>
                )}
              </div>
              <div className="mt-1">{t.consigne}</div>
              {t.fichier && (
                <div className="my-1">
                  <a href={`http://localhost:5000/uploads/${t.fichier}`} target="_blank" rel="noopener noreferrer">
                    📎 Télécharger le document joint
                  </a>
                </div>
              )}

              {/* Affichage du barème ou de la note si déjà corrigé */}
              {t.note !== undefined && (
                <div className="text-success fw-semibold my-1">
                  Note : {t.note} / {t.bareme || 20}
                </div>
              )}

              {/* Actions disponibles à l’étudiant */}
              {user?.role === "etudiant" && t.statut !== "Corrigé" && (
                <div className="mt-2">
                  <Link
                    to={`/soumettre-travail?tache=${t.id}&classe=${t.classe_id}`}
                    className="btn btn-outline-success btn-sm"
                  >
                    Rendre le travail
                  </Link>
                  {t.statut === "Rendu" && <span className="ms-2 text-success">Travail déjà envoyé</span>}
                </div>
              )}

              {/* Meta info */}
              <div className="text-secondary small mt-2">
                Publié le : {t.date_creation && (new Date(t.date_creation).toLocaleString())}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
