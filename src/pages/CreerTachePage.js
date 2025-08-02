import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function CreerTachePage() {
  const { user } = useContext(AuthContext);
  const [classes, setClasses] = useState([]);
  const [classeId, setClasseId] = useState('');
  const [titre, setTitre] = useState('');
  const [consigne, setConsigne] = useState('');
  const [deadline, setDeadline] = useState('');
  const [fichier, setFichier] = useState(null);
  const [message, setMessage] = useState('');

  // Charger toutes les classes créées par le prof connecté
  useEffect(() => {
    if (user && user.role === "professeur") {
      api.get(`/classes/professeur/${user.id}`).then(res => setClasses(res.data));
    }
  }, [user]);

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('classe_id', classeId);
      formData.append('professeur_id', user.id);
      formData.append('titre', titre);
      formData.append('consigne', consigne);
      formData.append('deadline', deadline);
      if (fichier) formData.append('fichier', fichier);

      await api.post('/taches/create', formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("Tâche créée !");
      setTitre('');
      setConsigne('');
      setDeadline('');
      setFichier(null);
      setClasseId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la création');
    }
  };

  return (
    <div className="container my-4">
      <h2>Créer une tâche/projet</h2>
      <form onSubmit={handleSubmit}>
        {/* Liste déroulante des classes */}
        <select
          className="form-select mb-2"
          value={classeId}
          onChange={e => setClasseId(e.target.value)}
          required
        >
          <option value="">-- Sélectionner la classe --</option>
          {classes.map(c => (
            <option key={c.id} value={c.id}>
              {c.nom} (ID: {c.id})
            </option>
          ))}
        </select>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Titre"
          value={titre}
          onChange={e => setTitre(e.target.value)}
          required
        />
        <textarea
          className="form-control mb-2"
          placeholder="Consigne"
          value={consigne}
          onChange={e => setConsigne(e.target.value)}
        />
        <input
          type="datetime-local"
          className="form-control mb-2"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          required
        />
        <input
          type="file"
          className="form-control mb-2"
          onChange={e => setFichier(e.target.files[0])}
        />
        <button type="submit" className="btn btn-success">Créer</button>
        {message && <div className="alert alert-info mt-3">{message}</div>}
      </form>
    </div>
  );
}
