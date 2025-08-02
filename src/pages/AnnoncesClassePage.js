import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useLocation } from "react-router-dom";

export default function AnnoncesClassePage() {
  const [annonces, setAnnonces] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classeId = params.get('classe');
    if (classeId) {
      api.get(`/annonces/classe/${classeId}`).then(res => setAnnonces(res.data));
    }
  }, [location.search]);

  return (
    <div className="container my-4">
      <h2>Annonces et documents de la classe</h2>
      {annonces.length === 0 ? (
        <div className="alert alert-info">Aucune annonce pour cette classe.</div>
      ) : (
        <ul className="list-group">
          {annonces.map(a => (
            <li key={a.id} className="list-group-item">
              <b>{a.titre}</b>
              <p>{a.contenu}</p>
              {a.fichier && (
                <a href={`http://localhost:5000/uploads/${a.fichier}`} target="_blank" rel="noopener noreferrer">
                  📄 Télécharger le fichier joint
                </a>
              )}
              {a.lien && (
                <div>
                  <a href={a.lien} target="_blank" rel="noopener noreferrer">
                    🔗 Lien externe
                  </a>
                </div>
              )}
              <div className="text-muted">Publié le : {new Date(a.date_creation).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
