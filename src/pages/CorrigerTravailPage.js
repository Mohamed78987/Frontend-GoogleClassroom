// src/pages/CorrigerTravailPage.js

import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { useLocation } from 'react-router-dom';

export default function CorrigerTravailPage() {
  const [groupes, setGroupes] = useState([]);
  const [groupeId, setGroupeId] = useState('');
  const [travaux, setTravaux] = useState([]);
  const [travail_id, setTravailId] = useState('');
  const [fichier_correction, setFichierCorrection] = useState(null);
  const [commentaire_correction, setCommentaire] = useState('');
  const [message, setMessage] = useState('');
  const location = useLocation();
  const fileInputRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classeId = params.get('classe');

    if (classeId) {
      api.get(`/groupes/classe/${classeId}`)
        .then(res => {
          setGroupes(res.data);
        })
        .catch(err => {
          console.error('Erreur lors du chargement des groupes', err);
          setMessage('Erreur lors du chargement des groupes');
        });
    } else {
      console.warn('⚠️ Aucun paramètre "classe" dans l’URL');
    }
  }, [location.search]);

  const handleShowTravaux = async (e) => {
    e.preventDefault();
    setMessage('');
    setTravaux([]);
    setTravailId('');
    try {
      const res = await api.get(`/travaux/groupe/${groupeId}`);
      setTravaux(res.data);
    } catch (err) {
      setMessage('Erreur lors du chargement des travaux');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('id', travail_id);
      formData.append('fichier_correction', fichier_correction);
      formData.append('commentaire_correction', commentaire_correction);

      await api.post('/travaux/corriger', formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setMessage("✅ Correction envoyée !");
      setTravailId('');
      setFichierCorrection(null);
      setCommentaire('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      // Recharger la liste des travaux après correction
      if (groupeId) {
        const res = await api.get(`/travaux/groupe/${groupeId}`);
        setTravaux(res.data);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de l’envoi de la correction');
    }
  };

  return (
    <div className="container my-4">
      <h2>Corriger un travail de groupe</h2>

      {/* Sélection du groupe */}
      <form onSubmit={handleShowTravaux} className="mb-3">
        <select
          value={groupeId}
          onChange={e => setGroupeId(e.target.value)}
          required
          className="form-select"
        >
          <option value="">-- Choisir un groupe --</option>
          {groupes.map(g => (
            <option key={g.id} value={g.id}>
              {g.nom} (ID: {g.id})
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="btn btn-outline-primary mt-2"
          disabled={!groupeId}
        >
          Voir les travaux soumis
        </button>
      </form>

      {/* Liste des travaux avec lien de téléchargement */}
      {travaux.length > 0 && (
        <>
          <h5 className="mt-4">Travaux soumis :</h5>
          <ul className="list-group mb-4">
            {travaux.map(t => {
              // Debug du chemin fichier
              console.log("🔍 Fichier travail:", t.fichier);

              // Construction URL correcte
              const fichierUrl = t.fichier.startsWith('uploads/')
                ? `http://localhost:5000/${t.fichier}`
                : `http://localhost:5000/uploads/${t.fichier}`;

              return (
                <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{t.titre}</span>
                  <a
                    href={fichierUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Télécharger
                  </a>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {/* Formulaire de correction */}
      {travaux.length > 0 && (
        <form onSubmit={handleSubmit} className="mb-4">
          <select
            value={travail_id}
            onChange={e => setTravailId(e.target.value)}
            required
            className="form-select mb-2"
          >
            <option value="">-- Travail à corriger --</option>
            {travaux.map(t => (
              <option key={t.id} value={t.id}>
                {t.titre} (ID: {t.id})
              </option>
            ))}
          </select>

          <input
            ref={fileInputRef}
            type="file"
            className="form-control mb-2"
            onChange={e => setFichierCorrection(e.target.files[0])}
            required
          />

          <textarea
            className="form-control mb-2"
            placeholder="Commentaire de correction"
            value={commentaire_correction}
            onChange={e => setCommentaire(e.target.value)}
          />

          <button type="submit" className="btn btn-success">
            Envoyer la correction
          </button>
        </form>
      )}

      {/* Message */}
      {message && (
        <div className={`alert mt-3 ${message.startsWith("Erreur") ? "alert-danger" : "alert-success"}`}>
          {message}
        </div>
      )}
    </div>
  );
}
