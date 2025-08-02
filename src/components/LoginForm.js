import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [form, setForm] = useState({ email: '', mot_de_passe: '' });
  const [message, setMessage] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.utilisateur, res.data.token);
      // Redirection automatique selon le rôle
      if (res.data.utilisateur.role === "professeur") {
        navigate("/professeur");
      } else if (res.data.utilisateur.role === "coordinateur") {
        navigate("/coordinateur");
      } else {
        navigate("/etudiant");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la connexion');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-5 shadow" style={{ maxWidth: 400, width: '100%' }}>
        <h2 className="mb-4 text-center text-primary">Connexion</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Adresse Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              placeholder="Saisir votre email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Mot de passe</label>
            <input
              name="mot_de_passe"
              type="password"
              className="form-control"
              placeholder="Mot de passe"
              value={form.mot_de_passe}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-primary w-100 mb-2" type="submit">
            Se connecter
          </button>
          {message && (
            <div className="alert alert-danger mt-3 mb-0 py-2 text-center">
              {message}
            </div>
          )}
        </form>
        <p className="text-center mt-3">
          Pas encore de compte ?{" "}
          <a href="/register" className="link-primary fw-semibold">S'inscrire</a>
        </p>

      </div>
    </div>
  );
}

export default LoginForm;
