// Publicité.jsx
import React, { useState } from "react";
import enseigneImg from "../images/photo5.jpeg"; 
import totemImg from "../images/photo6.jpeg";       
export default function Publicité() {
  const [hoverEnseigne, setHoverEnseigne] = useState(false);
  const [hoverTotem, setHoverTotem] = useState(false);
  return (
    <div style={styles.pageContainer}>
      <div style={styles.section}>
        <div style={styles.textContainer}>
          <h1>  Décoration Murale</h1>
          <p>
        Transformez vos murs en véritables œuvres d’art grâce à nos solutions de décoration murale. 
        Notre expertise : matériaux haut de gamme (panneaux composites, vinyles HD, impressions grand format) 
        et finitions soignées pour apporter élégance et modernité à vos espaces intérieurs et professionnels.
          </p>
        </div>
        <div style={styles.imageContainer}>
          <img
            src={enseigneImg}
            alt="Enseigne"
            style={{
              ...styles.image,
              transform: hoverEnseigne ? "scale(1.1)" : "scale(1)",
            }}
            onMouseEnter={() => setHoverEnseigne(true)}
            onMouseLeave={() => setHoverEnseigne(false)}
          />
        </div>
      </div>
      <div style={styles.section}>
        <div style={styles.imageContainer}>
          <img
            src={totemImg}
            alt="Totem Publicitaire"
            style={{
              ...styles.imageTotem, 
              transform: hoverTotem ? "scale(1.1)" : "scale(1)",
            }}
            onMouseEnter={() => setHoverTotem(true)}
            onMouseLeave={() => setHoverTotem(false)}
          />
        </div>
        <div style={styles.textContainer}>
          <h1>Vinyle Sablé</h1>
          <p>
            Le vinyle sablage est parfait pour vitrines, bureaux et espaces privés. 
            Il permet de préserver l’intimité tout en laissant passer la lumière et apporte une touche moderne et élégante.
            Notre plus : découpe précise et finitions professionnelles pour un rendu esthétique et durable. 
          </p>
        </div>
      </div>

    </div>
  );
}

//css
const styles = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "80px",
    padding: "40px",
  },
  section: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },
  textContainer: {
    flex: "1 1 600px",
    maxWidth: "600px",
  },
  imageContainer: {
    flex: "1 1 300px",
    display: "flex",
    justifyContent: "center",
  },
  image: {
    maxWidth: "100%",
    height: "auto",
    borderRadius: "10px",
    transition: "transform 0.3s ease", 
  },
  imageTotem: {
    maxWidth: "100%",
    height: "auto",
    borderRadius: "10px",
    transition: "transform 0.3s ease", 
  },
};