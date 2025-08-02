import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from "../contexts/AuthContext";

export default function GroupesPage() {
  const { user } = useContext(AuthContext);
  const [groupes, setGroupes] = useState([]);
  const [classeId, setClasseId] = useState('');
  const location = useLocation();
  const [message, setMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('classe');
    setClasseId(id);

    if (id && user) {
      api.get(`/groupes/classe/${id}?user_id=${user.id}`)
        .then(res => setGroupes(res.data))
        .catch(() => setMessage("Erreur lors du chargement des groupes"));
    }
  }, [location.search, user]);

  // Suppression d'un groupe (professeur uniquement)
  const handleDelete = async (id) => {
    if (!window.confirm("Confirmer la suppression du groupe ?")) return;
    try {
      await api.delete(`/groupes/${id}`);
      setGroupes(groupes.filter(g => g.id !== id));
      setMessage("Groupe supprimé !");
    } catch {
      setMessage("Erreur lors de la suppression");
    }
  };

  if (!classeId) {
    return (
      <div className="alert alert-danger mt-5">
        Aucune classe sélectionnée. Merci d’accéder à cette page via “Mes Classes”.
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h2 className="mb-4">Groupes de la classe {classeId}</h2>

      {/* Bouton “Nouveau groupe” visible uniquement pour le professeur */}
      {user?.role === "professeur" && (
        <Link
          to={`/creer-groupe?classe=${classeId}`}
          className="btn btn-success mb-3"
        >
          + Nouveau groupe
        </Link>
      )}

      {message && (
        <div className={`alert ${message.startsWith("Erreur") ? "alert-danger" : "alert-success"} mb-2`}>
          {message}
        </div>
      )}

      {groupes.length === 0 ? (
        <div className="alert alert-info">Aucun groupe pour cette classe.</div>
      ) : (
        <ul className="list-group">
          {groupes.map(groupe => (
            <li key={groupe.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <b>{groupe.nom}</b>
                <span className="ms-3 text-muted small">
                  Coordinateur : <b>{groupe.coordinateurNom || "Non défini"}</b>
                </span>
                {groupe.isCoordinateur && (
                  <span className="badge bg-primary ms-2">Vous êtes coordinateur</span>
                )}
                <div className="mt-1 small text-secondary">
                  Membres :{" "}
                  {groupe.membres && groupe.membres.length > 0
                    ? groupe.membres.map(m => `${m.nom} ${m.prenom}`).join(", ")
                    : <i>aucun membre</i>}
                </div>
              </div>

              <div>
                {/* Actions coordinateur uniquement */}
                {groupe.isCoordinateur && (
                  <>
                    <Link
                      to={`/soumettre-travail?groupe=${groupe.id}&classe=${classeId}`}
                      className="btn btn-outline-info btn-sm me-2"
                    >
                      Soumettre travail
                    </Link>
                    <Link
                      to={`/gerer-avancement?groupe=${groupe.id}&classe=${classeId}`}
                      className="btn btn-outline-secondary btn-sm me-2"
                    >
                      Gérer avancement
                    </Link>
                  </>
                )}
                {/* Action accessible à tous */}
                <Link
                  to={`/avancement-groupe?groupe=${groupe.id}&classe=${classeId}`}
                  className="btn btn-outline-success btn-sm"
                >
                  Voir avancement
                </Link>
                {/* Bouton supprimer pour prof uniquement */}
                {user?.role === "professeur" && (
                  <button
                    onClick={() => handleDelete(groupe.id)}
                    className="btn btn-outline-danger btn-sm ms-2"
                  >
                    Supprimer
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
