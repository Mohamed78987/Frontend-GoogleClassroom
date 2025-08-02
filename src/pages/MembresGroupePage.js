import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function MembresGroupePage() {
  const [groupeId, setGroupeId] = useState('');
  const [etudiants, setEtudiants] = useState([]);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.get(`/groupes/${groupeId}/etudiants`);
      setEtudiants(res.data);
    } catch (err) {
      setMessage('Erreur lors du chargement des membres');
    }
  };

  return (
    <div>
      <h2>Membres d’un groupe</h2>
      <form onSubmit={handleSearch}>
        <input
          type="number"
          placeholder="ID du groupe"
          value={groupeId}
          onChange={e => setGroupeId(e.target.value)}
          required
        />
        <button type="submit">Afficher membres</button>
      </form>
      {message && <div style={{color:'red'}}>{message}</div>}
      {etudiants.length > 0 && (
        <ul>
          {etudiants.map(e => (
            <li key={e.id}>{e.nom} {e.prenom} - {e.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
