import React from "react";
import DashboardHome from "../components/DashboardHome";
import { BsPeopleFill, BsMegaphoneFill, BsClipboardCheck } from "react-icons/bs";
import { MdAddBox, MdAssignment, MdTimeline } from "react-icons/md";
import { RiEdit2Line } from "react-icons/ri";

const actions = [
  {
    to: "/mes-classes-prof",
    label: "Mes Classes",
    icon: <BsPeopleFill className="me-2" />,
    className: "btn-primary"
  },
  {
    to: "/creer-classe",
    label: "Créer une Classe",
    icon: <MdAddBox className="me-2" />,
    className: "btn-success"
  },
  {
    to: "/creer-annonce",
    label: "Publier une Annonce",
    icon: <BsMegaphoneFill className="me-2" />,
    className: "btn-warning"
  },
  
  
  
];

export default function AccueilProfesseur() {
  return (
    <DashboardHome
      title="Espace Professeur"
      description="Gérez vos classes, groupes, tâches, annonces et le suivi d’avancement de vos projets tutorés."
      actions={actions}
    />
  );
}
