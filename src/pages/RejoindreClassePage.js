import React, { useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function RejoindreClassePage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const { user } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/classes/join", { code, etudiant_id: user.id });
      setMessage("Inscription à la classe réussie !");
      setCode("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur lors de l’inscription.");
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{maxWidth: 500}}>
        <h2 className="mb-4 text-success">Rejoindre une classe</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Code de la classe</label>
            <input
              className="form-control"
              value={code}
              onChange={e => setCode(e.target.value)}
              required
              maxLength={10}
            />
          </div>
          <button type="submit" className="btn btn-success w-100">Rejoindre</button>
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </form>
      </div>
    </div>
  );
}
