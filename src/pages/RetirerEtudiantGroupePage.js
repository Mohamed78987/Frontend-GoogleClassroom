import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function RetirerEtudiantGroupePage() {
  const [groupe_id, setGroupeId] = useState('');
  const [etudiant_id, setEtudiantId] = useState('');
  const [groupes, setGroupes] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/groupes/all').then(res => setGroupes(res.data));
    api.get('/users/etudiants').then(res => setEtudiants(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/groupes/remove-etudiant', { groupe_id, etudiant_id });
      setMessage("Étudiant retiré du groupe !");
      setGroupeId('');
      setEtudiantId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur retrait étudiant');
    }
  };

  return (
    <div>
      <h2>Retirer un étudiant d’un groupe</h2>
      <form onSubmit={handleSubmit}>
        <select value={groupe_id} onChange={e => setGroupeId(e.target.value)} required>
          <option value="">-- Choisir un groupe --</option>
          {groupes.map(g => (
            <option key={g.id} value={g.id}>{g.nom} (ID: {g.id})</option>
          ))}
        </select>
        <select value={etudiant_id} onChange={e => setEtudiantId(e.target.value)} required>
          <option value="">-- Choisir un étudiant --</option>
          {etudiants.map(et => (
            <option key={et.id} value={et.id}>{et.nom} {et.prenom} (ID: {et.id})</option>
          ))}
        </select>
        <button type="submit">Retirer</button>
      </form>
      <div style={{color: message.startsWith('Erreur') ? 'red' : 'green'}}>{message}</div>
    </div>
  );
}
