import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function CreerAnnoncePage() {
  const { user } = useContext(AuthContext);
  const [classes, setClasses] = useState([]);
  const [classeId, setClasseId] = useState('');
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [fichier, setFichier] = useState(null);
  const [lien, setLien] = useState('');
  const [message, setMessage] = useState('');

  // Charger les classes du professeur connecté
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
      formData.append('contenu', contenu);
      if (lien) formData.append('lien', lien);
      if (fichier) formData.append('fichier', fichier);

      await api.post('/annonces/create', formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("Annonce publiée !");
      setTitre('');
      setContenu('');
      setFichier(null);
      setLien('');
      setClasseId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la publication');
    }
  };

  return (
    <div className="container my-4">
      <h2>Publier une annonce/documentation</h2>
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
          placeholder="Contenu du message"
          value={contenu}
          onChange={e => setContenu(e.target.value)}
          required
        />
        <input
          type="file"
          className="form-control mb-2"
          onChange={e => setFichier(e.target.files[0])}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Lien externe (optionnel)"
          value={lien}
          onChange={e => setLien(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Publier</button>
        {message && <div className="alert alert-info mt-3">{message}</div>}
      </form>
    </div>
  );
}
