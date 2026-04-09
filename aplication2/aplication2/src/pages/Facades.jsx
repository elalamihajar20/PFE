// Publicité.jsx
import React, { useState } from "react";
import enseigneImg from "../images/photo1.jpeg"; 
import totemImg from "../images/photo2.jpeg";     

export default function Publicité() {
  const [hoverEnseigne, setHoverEnseigne] = useState(false);
  const [hoverTotem, setHoverTotem] = useState(false);

  return (
    <div style={styles.pageContainer}>
      <div style={styles.section}>
        <div style={styles.textContainer}>
          <h1> FAÇADE EN ALUCOBOND</h1>
          <p>
           Le Alucobond est reconnu pour sa robustesse, sa modernité et son rendu haut de gamme. 
           Nous sélectionnons uniquement des plaques premium et travaillons avec des finitions précises pour garantir une durabilité exceptionnelle face aux intempéries.
           Notre expertise : souci du détail et fixations invisibles pour une façade élégante et durable.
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
          <h1>FAÇADE EN BOIS</h1>
          <p>
           Le bois apporte chaleur, élégance et authenticité à vos façades. Nous utilisons des essences traitées contre l'humidité et les UV pour garantir une longévité optimale. 
           Notre savoir-faire : pose minutieuse et traitement écologique qui préserve l'esthétique naturelle tout en offrant une résistance maximale aux conditions extérieures.
          </p>
        </div>
      </div>

    </div>
  );
}

// css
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