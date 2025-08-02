import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function CreerGroupePage() {
  const [nom, setNom] = useState('');
  const [membres, setMembres] = useState([]); // IDs sélectionnés (toujours des strings !)
  const [etudiants, setEtudiants] = useState([]);
  const [coordinateurId, setCoordinateurId] = useState('');
  const [message, setMessage] = useState('');
  const [classeId, setClasseId] = useState('');

  useEffect(() => {
    // Récupérer la classe dans l’URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get('classe');
    setClasseId(id);

    if (id) {
      api.get(`/classes/${id}/etudiants`).then(res => setEtudiants(res.data));
    }
  }, []);

  // 🔥 Réinitialiser le coordinateur si il n'est plus dans les membres sélectionnés
  useEffect(() => {
    if (coordinateurId && !membres.includes(coordinateurId)) {
      setCoordinateurId('');
    }
  }, [membres, coordinateurId]);

  const handleMembresChange = e => {
    const selectedIds = Array.from(e.target.selectedOptions).map(o => String(o.value));
    setMembres(selectedIds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/groupes/create', {
        nom,
        classe_id: classeId,
        membres, // array de strings
        coordinateur_id: coordinateurId,
      });
      setMessage('Groupe créé avec succès !');
      setNom('');
      setMembres([]);
      setCoordinateurId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur à la création du groupe');
    }
  };

  return (
    <div className="container my-4">
      <h2>Créer un Groupe (Classe {classeId})</h2>
      {!classeId ? (
        <div className="alert alert-danger">Aucune classe sélectionnée.</div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nom du groupe"
            value={nom}
            onChange={e => setNom(e.target.value)}
            required
            className="form-control mb-3"
          />
          <label>Membres du groupe :</label>
          <select
            multiple
            className="form-select mb-2"
            value={membres}
            onChange={handleMembresChange}
            required
            size={Math.max(2, Math.min(6, etudiants.length))} // hauteur adaptée
          >
            {etudiants.map(et => (
              <option key={et.id} value={et.id}>
                {et.nom} {et.prenom} (ID: {et.id})
              </option>
            ))}
          </select>
          {/* Feedback visuel des membres sélectionnés */}
          <div className="mb-3">
            {membres.length > 0 ? (
              <div className="text-muted small">
                Membres sélectionnés :{" "}
                {membres
                  .map(id => {
                    const et = etudiants.find(e => String(e.id) === id);
                    return et ? `${et.nom} ${et.prenom}` : "";
                  })
                  .filter(Boolean)
                  .join(", ")}
              </div>
            ) : (
              <div className="text-danger small">Sélectionnez au moins un membre.</div>
            )}
          </div>
          <label>Coordinateur :</label>
          <select
            className="form-select mb-3"
            value={coordinateurId}
            onChange={e => setCoordinateurId(e.target.value)}
            required
            disabled={membres.length === 0}
          >
            <option value="">-- Choisir le coordinateur --</option>
            {etudiants
              .filter(et => membres.includes(String(et.id)))
              .map(et => (
                <option key={et.id} value={et.id}>
                  {et.nom} {et.prenom} (ID: {et.id})
                </option>
              ))}
          </select>
          <button type="submit" className="btn btn-primary">Créer</button>
          <div style={{color: message.startsWith('Erreur') ? 'red' : 'green'}}>{message}</div>
        </form>
      )}
    </div>
  );
}
