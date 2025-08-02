import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from "../contexts/AuthContext";

export default function SoumettreTravailPage() {
  const { user } = useContext(AuthContext);
  const [groupes, setGroupes] = useState([]);
  const [groupeId, setGroupeId] = useState('');
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [fichier, setFichier] = useState(null);
  const [message, setMessage] = useState('');
  const [classeId, setClasseId] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('classe');
    setClasseId(id);

    if (id && user) {
      api.get(`/groupes/classe/${id}?user_id=${user.id}`)
        .then(res => {
          // On filtre les groupes où je suis coordinateur
          setGroupes(res.data.filter(g => g.isCoordinateur));
        });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('groupe_id', groupeId);
      formData.append('titre', titre);
      formData.append('description', description);
      formData.append('fichier', fichier);

      await api.post('/travaux/soumettre', formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("Travail soumis avec succès !");
      setTitre('');
      setDescription('');
      setFichier(null);
      setGroupeId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la soumission');
    }
  };

  // Protection : accès refusé si aucun groupe où je suis coordinateur
  if (groupes.length === 0) {
    return (
      <div className="container my-4">
        <div className="alert alert-danger">
          Vous n'êtes coordinateur d'aucun groupe dans cette classe.<br />
          <b>Accès réservé au coordinateur.</b>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h2>Soumettre un travail (Classe {classeId})</h2>
      <form onSubmit={handleSubmit}>
        <select
          value={groupeId}
          onChange={e => setGroupeId(e.target.value)}
          required
          className="form-select mb-3"
        >
          <option value="">-- Choisir un groupe --</option>
          {groupes.map(g => (
            <option key={g.id} value={g.id}>{g.nom}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Titre"
          value={titre}
          onChange={e => setTitre(e.target.value)}
          required
          className="form-control mb-3"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="form-control mb-3"
        />
        <input
          type="file"
          onChange={e => setFichier(e.target.files[0])}
          required
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-success">Soumettre</button>
        <div style={{color: message.startsWith('Erreur') ? 'red' : 'green'}}>{message}</div>
      </form>
    </div>
  );
}
