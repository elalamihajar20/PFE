import React, { useState } from "react";
export default function Services() {
  const [activeImage, setActiveImage] = useState(null);
  const services = [
    { img: require("../images/poster1.jpeg") },
    { img: require("../images/poster2.jpeg") },
    { img: require("../images/poster3.jpeg") },
    { img: require("../images/poster4.jpeg") },
    { img: require("../images/poster5.jpeg") },
    { img: require("../images/poster6.jpeg") },
    { img: require("../images/poster7.jpeg") },
    { img: require("../images/poster8.jpeg") },
    { img: require("../images/poster10.jpeg") },
    { img: require("../images/poster11.jpeg") },
    { img: require("../images/poster12.jpeg") },
    { img: require("../images/poster13.jpeg") },
    { img: require("../images/poster14.jpeg") },
    { img: require("../images/poster16.jpeg") }
  ];
  const handleClick = (img) => {
    if (activeImage === img) {
      setActiveImage(null); 
    } else {
      setActiveImage(img);
    }
  };
  return (
    <div className="page services-page">

      <div className="grid">
        {services.map((s, index) => (
          <div key={index} className="card">
            <img 
              src={s.img} 
              alt="" 
              onClick={() => handleClick(s.img)}
            />
          </div>
        ))}
      </div>

      {activeImage && (
        <div className="popup" onClick={() => setActiveImage(null)}>
          <img src={activeImage} alt="" />
        </div>
      )}

    </div>
  );
}