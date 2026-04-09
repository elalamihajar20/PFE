// Publicité.jsx
import React, { useState } from "react";
import enseigneImg from "../images/photo3.jpeg"; 
import totemImg from "../images/photo4.jpeg";     

export default function Publicité() {
  // ===== Hover states =====
  const [hoverEnseigne, setHoverEnseigne] = useState(false);
  const [hoverTotem, setHoverTotem] = useState(false);

  return (
    <div style={styles.pageContainer}>
      <div style={styles.section}>
        <div style={styles.textContainer}>
          <h1> Impression Numérique</h1>
          <p>
          L'impression numérique offre une solution rapide et efficace pour tous vos supports de communication. 
          Que ce soit pour des affiches, flyers, cartes de visite ou panneaux, nous garantissons une qualité d'impression exceptionnelle et un rendu professionnel. 
          Notre plus: personnalisation complète selon vos besoins et respect des délais.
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
          <h1>Impression Offset</h1>
          <p>
            L’impression offset est parfaite pour les grands tirages nécessitant une qualité d’image irréprochable. 
            Adaptée aux catalogues, brochures, magazines et dépliants, elle garantit des couleurs précises et homogènes sur chaque exemplaire. 
            Notre plus : une maîtrise technique et un excellent rapport qualité/prix pour tous vos projets professionnels.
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