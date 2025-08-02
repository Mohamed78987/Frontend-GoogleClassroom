import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const statusColors = {
  'En attente': 'secondary',
  'Validée': 'success',
  'Refusée': 'danger'
};

export default function AvancementGroupePage() {
  const { user } = useContext(AuthContext);
  const [groupes, setGroupes] = useState([]);
  const [groupeId, setGroupeId] = useState('');
  const [etapes, setEtapes] = useState([]);
  const [message, setMessage] = useState('');
  const location = useLocation();

  // Cherche le groupeId dans l'URL si présent
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const gid = params.get('groupe');
    if (gid) {
      setGroupeId(gid);
    }
  }, [location.search]);

  // Charge la liste des groupes de la classe si besoin (optionnel)
  useEffect(() => {
    // Si pas de groupeId (accès libre), propose la liste
    if (!groupeId && user) {
      // Exemple : récupère tous les groupes où l'utilisateur est membre dans la classe courante
      // Adapte l'API selon ton besoin réel
      api.get(`/groupes/classe/${new URLSearchParams(location.search).get('classe')}?user_id=${user.id}`)
        .then(res => setGroupes(res.data))
        .catch(() => setGroupes([]));
    }
  }, [groupeId, user, location.search]);

  // Charge les étapes du groupe sélectionné (ou passé en URL)
  useEffect(() => {
    if (groupeId) {
      api.get(`/avancements/groupe/${groupeId}`)
        .then(res => setEtapes(res.data))
        .catch(() => setMessage('Erreur lors du chargement du workflow'));
    }
  }, [groupeId]);

  const handleSelect = (e) => {
    setGroupeId(e.target.value);
    setMessage('');
    setEtapes([]);
  };

  return (
    <div className="container my-4">
      <h2>Avancement du projet</h2>

      {!groupeId && (
        <div className="mb-3">
          <select
            className="form-select"
            value={groupeId}
            onChange={handleSelect}
            required
            style={{ width: 300 }}
          >
            <option value="">-- Choisir un groupe --</option>
            {groupes.map(g => (
              <option key={g.id} value={g.id}>
                {g.nom}
              </option>
            ))}
          </select>
        </div>
      )}

      {message && <div className="alert alert-danger">{message}</div>}

      {etapes.length > 0 && (
        <table className="table table-bordered mt-4">
          <thead>
            <tr>
              <th>#</th>
              <th>Étape</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Commentaire</th>
            </tr>
          </thead>
          <tbody>
            {etapes.map((e, idx) => (
              <tr key={e.id}>
                <td>{idx + 1}</td>
                <td>{e.etape}</td>
                <td>
                  <span className={`badge bg-${statusColors[e.statut]}`}>
                    {e.statut}
                  </span>
                </td>
                <td>{e.date_avancement ? new Date(e.date_avancement).toLocaleDateString() : ""}</td>
                <td>{e.commentaire || ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!groupeId && !etapes.length && (
        <div className="alert alert-info">
          Sélectionnez un groupe pour voir l’avancement.
        </div>
      )}
    </div>
  );
}
