import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import { BsPeopleFill } from "react-icons/bs";

export default function MesClassesEtudiantPage() {
  const { user } = useContext(AuthContext);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    if (user) {
      api.get(`/classes/etudiant/${user.id}`)
        .then(res => setClasses(res.data))
        .catch(() => {
          // Gère une erreur éventuelle
          setClasses([]);
        });
    }
  }, [user]);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-success">
        <BsPeopleFill className="me-2" />
        Mes Classes
      </h2>

      {classes.length === 0 ? (
        <div className="alert alert-info">Aucune classe rejointe.</div>
      ) : (
        <div className="row g-3">
          {classes.map((classe) => (
            <div className="col-md-6" key={classe.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{classe.nom}</h5>
                  <div className="mb-2">
                    <span className="badge bg-primary">Code : {classe.code}</span>
                  </div>
                  <div className="d-grid gap-2">
                    <Link to={`/groupes?classe=${classe.id}`} className="btn btn-outline-primary btn-sm">
                      Voir les groupes
                    </Link>
                    <Link to={`/travaux-groupe?classe=${classe.id}`} className="btn btn-outline-success btn-sm">
                      Mes travaux & corrections
                    </Link>
                    <Link to={`/avancement-groupe?classe=${classe.id}`} className="btn btn-outline-secondary btn-sm">
                      Voir avancement projet
                    </Link>
                    
                    <Link to={`/annonces?classe=${classe.id}`} className="btn btn-outline-warning btn-sm">
                      Annonces & documentation
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
