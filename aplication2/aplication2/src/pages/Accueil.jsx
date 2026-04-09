import React from "react";

export default function Accueil() {
  return (
    <div className="accueil-bg about-container">
      <div className="about-left">
        <h1>Que Sommes Nous ?</h1>
        <p>
        Fondée en 2015, Cime Concept s’est affirmée comme l’un des ateliers de référence
         dans la fabrication d’enseignes publicitaires et la communication visuelle. Grâce
       à une équipe créative et aux technologies les plus récentes, nous concevons et 
       installons des enseignes lumineuses, panneaux publicitaires et habillages reflétant
        l’identité de chaque marque.
        </p>
        <p>
      Avec plus de 1000 réalisations au Maroc — de Fès à Casablanca, Nador, Sefrou et 
      Marrakech — ainsi qu’à l’international, avec des projets en France et en Italie,
       nous accompagnons des entreprises de tous secteurs. Notre engagement : qualité, 
       innovation et professionnalisme, ce qui fait de nous un partenaire incontournable
        de l’industrie publicitaire
        </p>
      </div>
      <div className="about-right">
        <h2>Horaires d'ouverture</h2>
        <ul>
          <li>Lundi-vendredi: 09:00 - 18:00</li>
          <li>Samedi: 10:00 - 16:00</li>
          <li>Dimanche: Fermé</li>
        </ul>
      </div>
    </div>
  );
}