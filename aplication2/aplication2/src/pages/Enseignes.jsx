// Publicité.jsx
import React, { useState } from "react";
import enseigneImg from "../images/enseigne.jpeg"; 
import totemImg from "../images/cime.jpeg";       

export default function Publicité() {
  // ===== Hover states =====
  const [hoverEnseigne, setHoverEnseigne] = useState(false);
  const [hoverTotem, setHoverTotem] = useState(false);
  return (
    <div style={styles.pageContainer}>
      <div style={styles.section}>
        <div style={styles.textContainer}>
          <h1>Enseignes Non Lumineuses</h1>
          <p>
            Nos enseignes non lumineuses sont conçues pour résister aux intempéries et durer dans le temps. Élégantes et entièrement personnalisables, elles mettent en valeur l’identité visuelle de votre entreprise. Notre plus : design soigné et adaptation sur-mesure à vos besoins professionnels.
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
          <h1>Drapeaux Lumineux</h1>
          <p>
            Nos drapeaux lumineux renforcent la visibilité de votre marque. Parfaits pour les rues et centres commerciaux, ils attirent l'attention grâce à un éclairage puissant. Notre plus : installation sur-mesure et durabilité pour un impact constant.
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