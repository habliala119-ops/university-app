import { useState } from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";
import defaultImage from "../assets/lol.jpeg";

function StudentCard(props) {
   const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
   const ville = props.ville || "Non renseignée";
  const image = props.image || defaultImage;
 function basculerCoordonnees() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img src={image} alt={`Photo de ${props.prenom}`} />

      <h2>Fiche étudiant</h2>

      <p>
        <strong>Nom & Prénom :</strong> {props.prenom} {props.nom}
      </p>
      <p>
        <strong>Email :</strong> {props.email}
      </p>
      <p>
        <strong>Téléphone :</strong> {props.telephone}
      </p>
      <p>
        <strong>Filière :</strong> {props.filiere}
      </p>
      <p>
        <strong>Année d'étude :</strong> {props.anneeEtude}
      </p>
      <p>
        <strong>Groupe :</strong> {props.groupe}
      </p>
      <p>
        <strong>Ville :</strong> {ville}
      </p>

        <div className="card-buttons">
        {/* Texte du bouton avec un ternaire */}
        <button onClick={basculerCoordonnees}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>


  <Link className="btn" to={`/etudiants/${props.id}`}>
        Détails
        </Link>

  <button onClick={props.onModifier}>Modifier</button>
        <button className="danger" onClick={props.onSupprimer}>
          Supprimer
        </button>
      </div>
    </div>
);
}
export default StudentCard;