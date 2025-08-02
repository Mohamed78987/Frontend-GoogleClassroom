// MesClassesProfPage.js

import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import {
  BsPeopleFill, BsClipboardCheck, BsMegaphoneFill,
  BsPlusCircleFill, BsListCheck, BsPersonLinesFill, BsEyeFill
} from "react-icons/bs";
import { MdAssignmentTurnedIn, MdAnnouncement } from "react-icons/md";
import { FaTasks } from "react-icons/fa";

const actions = [
  {
    label: "Gérer Groupes",
    icon: <BsPeopleFill size={17} className="text-primary" />,
    to: id => `/groupes?classe=${id}`,
    className: "btn-outline-primary"
  },
  {
    label: "Nouveau Groupe",
    icon: <BsPlusCircleFill size={17} className="text-success" />,
    to: id => `/creer-groupe?classe=${id}`,
    className: "btn-outline-success"
  },
  {
    label: "Corriger un travail",
    icon: <MdAssignmentTurnedIn size={17} className="text-danger" />,
    to: id => `/corriger-travail?classe=${id}`,
    className: "btn-outline-danger"
  },
  {
    label: "Suivi d'avancement",
    icon: <BsListCheck size={15} className="text-info" />,
    to: id => `/gerer-avancement?classe=${id}`,
    className: "btn-outline-info"
  },
  {
    label: "Publier Annonce",
    icon: <MdAnnouncement size={17} className="text-warning" />,
    to: id => `/creer-annonce?classe=${id}`,
    className: "btn-outline-warning"
  },
  {
    label: "Voir Annonces",
    icon: <BsMegaphoneFill size={15} className="text-secondary" />,
    to: id => `/annonces?classe=${id}`,
    className: "btn-outline-secondary"
  },
  {
    label: "Assigner Tâche",
    icon: <FaTasks size={15} className="text-dark" />,
    to: id => `/creer-tache?classe=${id}`,
    className: "btn-outline-dark"
  },
  {
    label: "Tâches à faire",
    icon: <BsClipboardCheck size={15} className="text-info" />,
    to: id => `/taches-classe?classe=${id}`,
    className: "btn-outline-info"
  },
  {
    label: "Membres de la classe",
    icon: <BsPersonLinesFill size={16} className="text-primary" />,
    to: id => `/membres-classe?classe=${id}`,
    className: "btn-outline-primary"
  }
];

export default function MesClassesProfPage() {
  const { user } = useContext(AuthContext);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    if (user) {
      api.get(`/classes/professeur/${user.id}`).then(res => setClasses(res.data));
    }
  }, [user]);

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-primary fw-bold" style={{ fontSize: "1.7rem" }}>
        <BsEyeFill className="me-2 mb-1 text-primary" size={22} />
        Mes Classes <span className="text-dark" style={{ fontWeight: 400 }}>(Professeur)</span>
      </h2>

      {classes.length === 0 ? (
        <div className="alert alert-info">Aucune classe créée.</div>
      ) : (
        <div className="row g-3">
          {classes.map((classe) => (
            <div className="col-12 col-md-6 col-lg-6" key={classe.id}>
              <div className="card shadow border-0 h-100"
                style={{
                  borderRadius: "1.1rem",
                  background: "#fff",
                  minHeight: 180,
                  maxHeight: 230,
                  padding: "0.7rem 0.7rem 0.5rem 0.7rem",
                  boxShadow: "0 2px 12px 0 rgba(60,80,175,0.09)"
                }}>
                <div className="card-body p-2">
                  <div className="d-flex align-items-center mb-2">
                    <BsPeopleFill className="me-2 text-primary" size={17} />
                    <h4 className="card-title fw-semibold mb-0" style={{ fontSize: "1.05rem" }}>
                      {classe.nom.charAt(0).toUpperCase() + classe.nom.slice(1)}
                    </h4>
                    <span className="badge bg-primary ms-auto" style={{
                      fontSize: ".93rem",
                      borderRadius: "0.7rem",
                      letterSpacing: ".06em"
                    }}>
                      {classe.code}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="d-flex flex-wrap gap-2">
                    {actions.map((action, idx) => (
                      <Link
                        to={action.to(classe.id)}
                        key={idx}
                        className={`btn ${action.className} d-flex align-items-center flex-grow-1 flex-shrink-0 px-2 py-1`}
                        style={{
                          fontWeight: 500,
                          fontSize: "0.98rem",
                          borderRadius: "0.55rem",
                          minWidth: 130,
                          marginBottom: "3px",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {action.icon}
                        <span className="ms-1">{action.label}</span>
                      </Link>
                    ))}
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
