import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./contexts/AuthContext";
import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";
import PrivateRoute from "./components/PrivateRoute";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import AccueilEtudiant from "./pages/AccueilEtudiant";
import AccueilProfesseur from "./pages/AccueilProfesseur";
import AccueilCoordinateur from "./pages/AccueilCoordinateur";
import GroupesPage from './pages/GroupesPage';
import CreerGroupePage from './pages/CreerGroupePage';
import AjouterEtudiantGroupePage from './pages/AjouterEtudiantGroupePage';
import MembresGroupePage from './pages/MembresGroupePage';
import RetirerEtudiantGroupePage from './pages/RetirerEtudiantGroupePage';
import SoumettreTravailPage from './pages/SoumettreTravailPage';
import TravauxGroupePage from './pages/TravauxGroupePage';
import CorrigerTravailPage from './pages/CorrigerTravailPage';
import AvancementGroupePage from './pages/AvancementGroupePage';
import GererAvancementPage from "./pages/GererAvancementPage";
import GestionEtapesPage from './pages/GestionEtapesPage';
import CreerClassePage from './pages/CreerClassePage';
import RejoindreClassePage from './pages/RejoindreClassePage';
import MesClassesEtudiantPage from './pages/MesClassesEtudiantPage';
import MesClassesProfPage from './pages/MesClassesProfPage';
import CreerAnnoncePage from "./pages/CreerAnnoncePage";
import AnnoncesClassePage from "./pages/AnnoncesClassePage";
import CreerTachePage from "./pages/CreerTachePage";
import TachesClassePage from "./pages/TachesClassePage";
import MembresClassePage from "./pages/MembresClassePage";

function App() {
  const { user } = useContext(AuthContext);
  return (
    <Routes>
      {/* Pages publiques, visibles même déconnecté */}
      <Route path="/login" element={
        <PublicLayout>
          <LoginPage />
        </PublicLayout>
      } />
      <Route path="/register" element={
        <PublicLayout>
          <RegisterPage />
        </PublicLayout>
      } />

      {/* Toutes les pages privées */}
      <Route path="/*" element={
        <PrivateRoute>
          <PrivateLayout>
            <Routes>
              {/* Dashboard selon rôle */}
              <Route path="/etudiant" element={<AccueilEtudiant />} />
              <Route path="/professeur" element={<AccueilProfesseur />} />
              <Route path="/coordinateur" element={<AccueilCoordinateur />} />
              {/* Gestion groupes */}
              <Route path="/groupes" element={<GroupesPage />} />
              <Route path="/creer-groupe" element={<CreerGroupePage />} />
              <Route path="/ajouter-etudiant-groupe" element={<AjouterEtudiantGroupePage />} />
              <Route path="/membres-groupe" element={<MembresGroupePage />} />
              <Route path="/retirer-etudiant-groupe" element={<RetirerEtudiantGroupePage />} />
              {/* Travaux */}
              <Route path="/soumettre-travail" element={<SoumettreTravailPage />} />
              <Route path="/travaux-groupe" element={<TravauxGroupePage />} />
              <Route path="/corriger-travail" element={<CorrigerTravailPage />} />
              {/* Avancement */}
              <Route path="/avancement-groupe" element={<AvancementGroupePage />} />
              <Route path="/gerer-avancement" element={<GererAvancementPage />} />
              <Route path="/gestion-etapes" element={<GestionEtapesPage />} />
              <Route path="/creer-classe" element={<CreerClassePage professeurId={user?.id} />} />

              <Route path="/rejoindre-classe" element={<RejoindreClassePage />} />
              <Route path="/mes-classes-etudiant" element={<MesClassesEtudiantPage />} />
              <Route path="/mes-classes-prof" element={<MesClassesProfPage />} />
              <Route path="/creer-annonce" element={<CreerAnnoncePage />} />
              <Route path="/annonces" element={<AnnoncesClassePage />} />
              <Route path="/creer-tache" element={<CreerTachePage />} />
              <Route path="/taches" element={<TachesClassePage />} />
               <Route path="/taches-classe" element={<TachesClassePage />} />
               <Route path="/membres-classe" element={<MembresClassePage />} />
              {/* Page par défaut */}
              <Route path="*" element={<Navigate to="/etudiant" />} />
            </Routes>
          </PrivateLayout>
        </PrivateRoute>
      } />
    </Routes>
  );
}

export default App;
