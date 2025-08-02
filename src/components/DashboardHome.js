import React from "react";
import { Link } from "react-router-dom";

/**
 * DashboardHome : composant d'accueil/raccourcis ultra réutilisable
 * Props :
 * - title (string)
 * - description (string)
 * - actions (array of { to, label, icon, className })
 * - children (optionnel, zone libre)
 */
export default function DashboardHome({ title, description, actions, children }) {
  return (
    <div className="container py-5">
      <div className="card shadow rounded-4 mx-auto" style={{ maxWidth: 600 }}>
        <div className="card-body text-center">
          <h1 className="mb-3 text-primary fw-bold">{title}</h1>
          <p className="lead text-secondary mb-4">{description}</p>
          <div className="d-grid gap-3 mb-4">
            {actions && actions.length > 0 ? (
              actions.map((act, idx) => (
                <Link
                  key={idx}
                  to={act.to}
                  className={`btn btn-lg rounded-pill fw-semibold ${act.className}`}
                  tabIndex={0}
                  style={{
                    transition: "background 0.2s, color 0.2s",
                    boxShadow: "0 1px 8px #0001",
                  }}
                >
                  {act.icon || <span className="me-2">🔗</span>} {act.label}
                </Link>
              ))
            ) : (
              <span className="text-muted">Aucune action disponible.</span>
            )}
          </div>
          {children && <div>{children}</div>}
        </div>
      </div>
    </div>
  );
}
