import React from "react";
import qr from "../images/QR Instagram.jpeg";
export default function Contact() {
  return (
    <div className="page">
      <h3>Pour plus d'information Contactez-nous:</h3>
      <p>
  📞 
  <a 
    href="https://wa.me/212663827208" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    +212 663 82 72 08
  </a>
</p>
      <p>
  📍 
  <a 
    href="https://www.google.com/maps/search/?api=1&query=AV+DES+FAR+DOKARAT,+Fès" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    AV DES FAR DOKARAT, Fès
  </a>
</p>
      <p>
  📩 
  <a 
    href="mailto:cimeconcept@gmail.com" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    cimeconcept@gmail.com
  </a>
</p>
      <h3>Instagram</h3>
      <img src={qr} alt="QR Instagram" className="qr" />
    </div>
  );
}