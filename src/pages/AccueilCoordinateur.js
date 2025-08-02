import React from "react";
import DashboardHome from "../components/DashboardHome";
import {
  BsPeopleFill,
  BsFileEarmarkText,
  BsArrowUpCircle,
  BsClipboardCheck,
  BsMegaphoneFill
} from "react-icons/bs";
import { MdTraffic, MdUpload } from "react-icons/md";
import { RiMailSendLine } from "react-icons/ri";

const actions = [
  {
    to: "/mes-classes-etudiant",
    label: "Mes Classes",
    icon: <BsPeopleFill className="me-2" />,
    className: "btn-primary"
  },
  {
    to: "/groupes",
    label: "Mes Groupes",
    icon: <BsPeopleFill className="me-2" />,
    className: "btn-outline-primary"
  },
  {
    to: "/soumettre-travail",
    label: "Soumettre un Travail du Groupe",
    icon: <MdUpload className="me-2" />,
    className: "btn-success"
  },
  {
    to: "/messagerie-groupe",
    label: "Répondre au Professeur",
    icon: <RiMailSendLine className="me-2" />,
    className: "btn-info"
  },
  {
    to: "/travaux-groupe",
    label: "Voir Travaux & Corrections",
    icon: <BsFileEarmarkText className="me-2" />,
    className: "btn-outline-success"
  },
  {
    to: "/avancement-groupe",
    label: "Avancement du Projet",
    icon: <MdTraffic className="me-2" />,
    className: "btn-outline-warning"
  },
  {
    to: "/taches",
    label: "Tâches à faire",
    icon: <BsClipboardCheck className="me-2" />,
    className: "btn-outline-info"
  },
  {
    to: "/annonces",
    label: "Annonces & Documents",
    icon: <BsMegaphoneFill className="me-2" />,
    className: "btn-outline-warning"
  }
];

export default function AccueilCoordinateur() {
  return (
    <DashboardHome
      title="Espace Coordinateur"
      description="Coordonnez votre groupe, soumettez les travaux et échangez avec le professeur."
      actions={actions}
    />
  );
}
