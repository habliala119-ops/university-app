import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import { getStudents } from "../services/studentService";
import "./Home.css";

function Home() {
  const { etudiants, setEtudiants } = useContext(StudentContext);

  // Si la liste est vide, on la charge depuis le backend
  useEffect(() => {
    if (etudiants.length === 0) {
      getStudents()
        .then((data) => setEtudiants(data))
        .catch((error) => console.log(error.message));
    }
  }, [etudiants.length, setEtudiants]);

  return (
    <section className="panel home">
      <h1>Bienvenue à l'ISIMA</h1>
      <h2>Application de gestion des étudiants</h2>
      <p>Cette application permet de gérer les informations des étudiants.</p>
      <p>
        Consultez la liste des étudiants, ajoutez de nouveaux étudiants et
        modifiez leurs informations.
      </p>

      <div className="home-stat">
        <span>{etudiants.length}</span> étudiants inscrits
      </div>

      <Link className="btn-link" to="/etudiants">
        Voir les étudiants
      </Link>
    </section>
  );
}

export default Home;