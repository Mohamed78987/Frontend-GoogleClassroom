import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useLocation } from 'react-router-dom';

export default function TravauxGroupePage() {
  const [groupes, setGroupes] = useState([]);
  const [groupeId, setGroupeId] = useState('');
  const [travaux, setTravaux] = useState([]);
  const [message, setMessage] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classeId = params.get('classe');
    if (classeId) {
      api.get(`/groupes/classe/${classeId}`).then(res => setGroupes(res.data));
    }
  }, [location.search]);

  const handleShowTravaux = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.get(`/travaux/groupe/${groupeId}`);
      setTravaux(res.data);
    } catch (err) {
      setMessage('Erreur lors du chargement des travaux');
    }
  };

  return (
    <div className="container my-4">
      <h2>Travaux soumis (et corrections)</h2>
      <form onSubmit={handleShowTravaux} className="mb-3">
        <select
          value={groupeId}
          onChange={e => setGroupeId(e.target.value)}
          required
          className="form-select"
        >
          <option value="">-- Choisir un groupe --</option>
          {groupes.map(g => (
            <option key={g.id} value={g.id}>{g.nom} (ID: {g.id})</option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary mt-2">Afficher les travaux</button>
      </form>
      {message && <div className="alert alert-danger">{message}</div>}
      {travaux.length > 0 && (
        <ul className="list-group">
          {travaux.map(travail => (
            <li key={travail.id} className="list-group-item mb-3">
              <b>{travail.titre}</b> <br />
              <span className="text-muted">Déposé le : {new Date(travail.date_soumission).toLocaleString()}</span><br />
              {travail.fichier && (
                <div>
                  <a
                    href={`http://localhost:5000/uploads/${travail.fichier}`}
                    target="_blank" rel="noopener noreferrer"
                  >
                    📄 Voir le travail soumis
                  </a>
                </div>
              )}
              {/* --- Partie correction --- */}
              {travail.fichier_correction && (
                <div className="mt-2 p-2 bg-success bg-opacity-10 rounded-2">
                  <b>Correction du professeur :</b><br />
                  <a
                    href={`http://localhost:5000/uploads/${travail.fichier_correction}`}
                    target="_blank" rel="noopener noreferrer"
                  >
                    📥 Télécharger la correction
                  </a>
                  <br />
                  {travail.commentaire_correction && (
                    <div className="fst-italic mt-1">
                      <span>Commentaire : </span>{travail.commentaire_correction}
                    </div>
                  )}
                  <div className="text-secondary small">
                    Corrigé le : {travail.date_correction ? new Date(travail.date_correction).toLocaleString() : "N/A"}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
