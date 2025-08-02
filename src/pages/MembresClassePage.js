import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useLocation } from "react-router-dom";
import { BsPeopleFill, BsPersonBadgeFill, BsStarFill } from "react-icons/bs";

export default function MembresClassePage() {
  const location = useLocation();
  const [etudiants, setEtudiants] = useState([]);
  const [classe, setClasse] = useState(null);
  const [loading, setLoading] = useState(true);

  // Récupère l'id de la classe depuis l'URL (?classe=2)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classeId = params.get("classe");
    if (!classeId) return;

    setLoading(true);
    // 1. Charger les infos de la classe (nom, code)
    api.get(`/classes/${classeId}`).then(res => setClasse(res.data));

    // 2. Charger les étudiants de la classe (y compris coordinateur s'il y en a)
    api.get(`/classes/${classeId}/etudiants`)
      .then(res => setEtudiants(res.data))
      .finally(() => setLoading(false));
  }, [location.search]);

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-primary">
        <BsPeopleFill className="me-2 mb-1" />
        Membres de la classe {classe ? (
          <span>
            <span className="fw-bold">{classe.nom}</span>
            {" "}<span className="badge bg-primary">{classe.code}</span>
          </span>
        ) : null}
      </h2>

      {loading ? (
        <div>Chargement...</div>
      ) : etudiants.length === 0 ? (
        <div className="alert alert-info">Aucun membre dans cette classe.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Rôle</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((m, idx) => (
                <tr key={m.id}>
                  <td>{idx + 1}</td>
                  <td className="fw-bold">{m.nom}</td>
                  <td>{m.prenom}</td>
                  <td>{m.email}</td>
                  <td>
                    {m.role === "coordinateur" ? (
                      <span className="badge bg-info text-dark">
                        <BsStarFill className="mb-1 me-1" />
                        Coordinateur
                      </span>
                    ) : (
                      <span className="badge bg-secondary">
                        <BsPersonBadgeFill className="mb-1 me-1" />
                        Étudiant
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
