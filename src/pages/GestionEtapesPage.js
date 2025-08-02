import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function GestionEtapesPage() {
  const [groupeId, setGroupeId] = useState('');
  const [etapes, setEtapes] = useState([]);
  const [message, setMessage] = useState('');

  const fetchEtapes = async (id) => {
    try {
      const res = await api.get(`/avancements/groupe/${id}`);
      setEtapes(res.data);
    } catch (err) {
      setMessage("Erreur lors du chargement des étapes.");
    }
  };

  const handleGroupeChange = (e) => {
    const id = e.target.value;
    setGroupeId(id);
    if (id) fetchEtapes(id);
    else setEtapes([]);
  };

  const handleUpdate = async (etapeId, statut, commentaire) => {
    setMessage('');
    try {
      await api.post('/avancements/update', {
        id: etapeId,
        statut,
        commentaire,
      });
      setMessage('Mise à jour effectuée.');
      fetchEtapes(groupeId); // refresh
    } catch (err) {
      setMessage("Erreur lors de la mise à jour.");
    }
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4">Gestion des étapes d’un projet</h2>
      <div className="mb-3">
        <input
          className="form-control"
          type="number"
          placeholder="ID du groupe"
          value={groupeId}
          onChange={handleGroupeChange}
        />
      </div>
      {message && (
        <div className="alert alert-info py-2 text-center">{message}</div>
      )}
      {etapes.length > 0 && (
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Étape</th>
              <th>Statut</th>
              <th>Commentaire</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {etapes.map((etape) => (
              <tr key={etape.id}>
                <td>{etape.etape}</td>
                <td>
                  <select
                    className="form-select"
                    value={etape.statut}
                    onChange={(e) =>
                      handleUpdate(etape.id, e.target.value, etape.commentaire)
                    }
                  >
                    <option value="En cours">En cours</option>
                    <option value="Validé">Validé</option>
                    <option value="Refusé">Refusé</option>
                  </select>
                </td>
                <td>
                  <input
                    className="form-control"
                    type="text"
                    defaultValue={etape.commentaire || ""}
                    onBlur={(e) =>
                      handleUpdate(etape.id, etape.statut, e.target.value)
                    }
                  />
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() =>
                      handleUpdate(
                        etape.id,
                        etape.statut,
                        etape.commentaire || ""
                      )
                    }
                  >
                    Valider
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
