import React, { useState } from 'react';
import api from '../services/api';

function RegisterForm({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    mot_de_passe: '',
    role: 'etudiant'
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/auth/register', form);
      setMessage('Inscription réussie ! Vous pouvez vous connecter.');
      onRegisterSuccess && onRegisterSuccess();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de l’inscription');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-5 shadow" style={{ maxWidth: 500, width: '100%' }}>
        <h2 className="mb-4 text-center text-primary">Inscription</h2>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Nom</label>
              <input
                name="nom"
                className="form-control"
                placeholder="Nom"
                value={form.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Prénom</label>
              <input
                name="prenom"
                className="form-control"
                placeholder="Prénom"
                value={form.prenom}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Adresse Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              placeholder="Email"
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
          <div className="mb-3">
            <label className="form-label fw-semibold">Rôle</label>
            <select
              name="role"
              className="form-select"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="etudiant">Étudiant</option>
              <option value="professeur">Professeur</option>
            </select>
          </div>
          <button className="btn btn-success w-100 mb-2" type="submit">
            S'inscrire
          </button>
          {message && (
            <div className={`alert ${message.includes('réussie') ? 'alert-success' : 'alert-danger'} mt-3 mb-0 py-2 text-center`}>
              {message}
            </div>
          )}
        </form>
        <p className="text-center mt-3">
          Déjà inscrit ?{' '}
          <a href="/login" className="link-primary fw-semibold">Se connecter</a>
        </p>
      </div>
    </div>
  );
}

export default RegisterForm;
