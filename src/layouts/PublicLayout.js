import React from "react";

export default function PublicLayout({ children }) {
  return (
    <>
      <nav className="navbar navbar-light bg-white shadow-sm px-4 mb-4">
        <span className="navbar-brand fw-bold text-primary">GOOGLE-CLASSROOM</span>
      </nav>
      <main className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        {children}
      </main>
    </>
  );
}
