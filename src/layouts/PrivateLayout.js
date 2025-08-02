import React, { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

// Menus dynamiques par rôle
const menus = {
  etudiant: [
    { to: "/etudiant", label: "Accueil" },
    { to: "/mes-classes-etudiant", label: "Mes Classes" },
    { to: "/rejoindre-classe", label: "Rejoindre une Classe" },
   
    { to: "/annonces", label: "Annonces" }
  ],
  professeur: [
    { to: "/professeur", label: "Accueil" },
    { to: "/mes-classes-prof", label: "Mes Classes" },
    { to: "/creer-classe", label: "Créer une Classe" },
    
    { to: "/creer-annonce", label: "Publier Annonce" }
  ]
  // Pas de coordinateur ici, ce n'est plus un rôle global !
};

export default function PrivateLayout({ children }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3 py-2 shadow sticky-top">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">
            GOOGLE-CLASSROOM
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {menus[user.role]?.map((item, idx) => (
                <li className="nav-item" key={idx}>
                  <Link
                    to={item.to}
                    className={`nav-link${location.pathname === item.to ? " active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="navbar-text text-white fw-semibold me-3 d-none d-md-inline">
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)} — {user.nom} {user.prenom}
            </span>
            <button
              onClick={handleLogout}
              className="btn btn-warning fw-bold ms-2"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </nav>
      <main className="container-fluid py-4 px-1">{children}</main>
    </>
  );
}
