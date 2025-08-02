// src/pages/GererAvancementPage.js

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useLocation } from "react-router-dom";

const statusColors = {
  'En attente': 'secondary',
  'Validée': 'success',
  'Refusée': 'danger'
};

export default function GererAvancementPage() {
  const [groupes, setGroupes] = useState([]);
  const [groupeId, setGroupeId] = useState('');
  const [etapes, setEtapes] = useState([]);
  const [newEtape, setNewEtape] = useState('');
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);
  const [editStatut, setEditStatut] = useState('En attente');
  const [editCommentaire, setEditCommentaire] = useState('');
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const classeId = params.get('classe'); // récupère la classe courante

  // Charger tous les groupes de la classe (pour le prof)
  useEffect(() => {
    if (classeId) {
      api.get(`/groupes/classe/${classeId}`)
        .then(res => setGroupes(res.data))
        .catch(() => setGroupes([]));
    }
  }, [classeId]);

  // Charger les étapes du groupe sélectionné
  useEffect(() => {
    if (groupeId) {
      fetchEtapes(groupeId);
    } else {
      setEtapes([]);
    }
    // eslint-disable-next-line
  }, [groupeId]);

  // Fonction utilitaire pour charger les étapes d'un groupe
  const fetchEtapes = async (gid) => {
    setLoading(true);
    try {
      const res = await api.get(`/avancements/groupe/${gid}`);
      setEtapes(res.data);
    } catch {
      setEtapes([]);
      setMessage('Erreur chargement étapes');
    } finally {
      setLoading(false);
    }
  };

  // Changement de groupe sélectionné
  const handleSearch = (e) => {
    e.preventDefault();
    if (!groupeId) {
      setMessage("Sélectionnez un groupe.");
      return;
    }
    setMessage('');
    // Les étapes seront rechargées automatiquement par useEffect
  };

  // Création d'une nouvelle étape
  const handleCreateEtape = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/avancements/create', {
        groupe_id: groupeId,
        etape: newEtape
      });
      setNewEtape('');
      fetchEtapes(groupeId);
    } catch {
      setMessage('Erreur création étape');
    }
  };

  // Lancement de l'édition
  const handleEdit = (etape) => {
    setEditId(etape.id);
    setEditStatut(etape.statut);
    setEditCommentaire(etape.commentaire || '');
  };

  // Enregistrement de la modification
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.put(`/avancements/update/${editId}`, {
        statut: editStatut,
        commentaire: editCommentaire
      });
      setEditId(null);
      setEditStatut('En attente');
      setEditCommentaire('');
      fetchEtapes(groupeId);
    } catch {
      setMessage('Erreur modification');
    }
  };

  // Suppression d'une étape
  const handleDeleteEtape = async (id) => {
    if (!window.confirm("Supprimer cette étape ?")) return;
    try {
      await api.delete(`/avancements/delete/${id}`);
      fetchEtapes(groupeId);
    } catch {
      setMessage('Erreur suppression étape');
    }
  };

  return (
    <div className="container my-4">
      <h2>Gérer l’avancement des groupes (Classe {classeId})</h2>
      {/* Liste déroulante des groupes */}
      <form onSubmit={handleSearch} className="mb-3">
        <select
          className="form-select d-inline-block"
          style={{ width: 300, marginRight: 12 }}
          value={groupeId}
          onChange={e => setGroupeId(e.target.value)}
          required
        >
          <option value="">-- Sélectionner un groupe --</option>
          {groupes.map(g => (
            <option key={g.id} value={g.id}>
              {g.nom} (ID: {g.id})
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">Voir étapes</button>
      </form>

      {/* Ajout d'étape */}
      {groupeId && (
        <form onSubmit={handleCreateEtape} className="mb-4">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Nouvelle étape (ex: Sujet validé, Rendu 1...)"
              value={newEtape}
              onChange={e => setNewEtape(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-success">Ajouter Étape</button>
          </div>
        </form>
      )}

      {/* Loader */}
      {loading && (
        <div className="text-center my-3">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      )}

      {/* Tableau des étapes */}
      {etapes.length > 0 && !loading && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>Étape</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Commentaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {etapes.map((e, idx) => (
              <tr key={e.id}>
                <td>{idx + 1}</td>
                <td>{e.etape}</td>
                <td>
                  {editId === e.id ? (
                    <select
                      value={editStatut}
                      onChange={ev => setEditStatut(ev.target.value)}
                      className="form-select"
                    >
                      <option>En attente</option>
                      <option>Validée</option>
                      <option>Refusée</option>
                    </select>
                  ) : (
                    <span className={`badge bg-${statusColors[e.statut] || "secondary"}`}>
                      {e.statut}
                    </span>
                  )}
                </td>
                <td>{e.date_avancement ? new Date(e.date_avancement).toLocaleDateString() : ''}</td>
                <td>
                  {editId === e.id ? (
                    <input
                      type="text"
                      value={editCommentaire}
                      onChange={ev => setEditCommentaire(ev.target.value)}
                      className="form-control"
                    />
                  ) : (
                    e.commentaire || ''
                  )}
                </td>
                <td>
                  {editId === e.id ? (
                    <button onClick={handleUpdate} className="btn btn-primary btn-sm">
                      Enregistrer
                    </button>
                  ) : (
                    <>
                      <button type="button" onClick={() => handleEdit(e)} className="btn btn-outline-secondary btn-sm me-2">
                        Éditer
                      </button>
                      <button type="button" onClick={() => handleDeleteEtape(e.id)} className="btn btn-outline-danger btn-sm">
                        Supprimer
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {message && <div className="alert alert-danger mt-3">{message}</div>}
    </div>
  );
}
