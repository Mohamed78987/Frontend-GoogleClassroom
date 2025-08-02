import React from "react";
import DashboardHome from "../components/DashboardHome";
import {
  BsPeopleFill,
  BsFileEarmarkText,
  BsArrowUpCircle,
  BsClipboardCheck,
  BsMegaphoneFill
} from "react-icons/bs";
import { MdTraffic } from "react-icons/md";

const actions = [
  {
    to: "/mes-classes-etudiant",
    label: "Mes Classes",
    icon: <BsPeopleFill className="me-2" />,
    className: "btn-primary"
  },
  {
    to: "/rejoindre-classe",
    label: "Rejoindre une Classe",
    icon: <BsArrowUpCircle className="me-2" />,
    className: "btn-success"
  },
  
  
  
  
  {
    to: "/annonces",
    label: "Annonces & Documents",
    icon: <BsMegaphoneFill className="me-2" />,
    className: "btn-outline-warning"
  }
];

export default function AccueilEtudiant() {
  return (
    <DashboardHome
      title="Espace Étudiant"
      description="Gérez vos classes, groupes, travaux, avancement et toutes les tâches du projet tutoré."
      actions={actions}
    />
  );
}
