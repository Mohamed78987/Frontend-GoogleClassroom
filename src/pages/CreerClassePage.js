import React, { useState } from "react";
import api from "../services/api";

export default function CreerClassePage({ professeurId }) {
  const [nom, setNom] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const genererCode = () => {
    // Génère un code de 6 caractères alphanumériques unique
    setCode(Math.random().toString(36).substring(2, 8).toUpperCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/classes/create", { nom, code, professeur_id: professeurId });
      setMessage("Classe créée !");
      setNom("");
      setCode("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur lors de la création.");
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{maxWidth: 500}}>
        <h2 className="mb-4 text-primary">Créer une classe/module</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nom de la classe</label>
            <input
              className="form-control"
              value={nom}
              onChange={e => setNom(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 d-flex gap-2">
            <input
              className="form-control"
              value={code}
              onChange={e => setCode(e.target.value)}
              placeholder="Code d’invitation"
              required
              maxLength={10}
            />
            <button type="button" className="btn btn-outline-primary" onClick={genererCode}>Générer</button>
          </div>
          <button type="submit" className="btn btn-primary w-100">Créer la classe</button>
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </form>
      </div>
    </div>
  );
}
