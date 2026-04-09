import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Realisation from "./pages/Réalisation";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Enseignes from "./pages/Enseignes";
import Facades from "./pages/Facades";
import Impression from "./pages/Impression";
import Vitrine from "./pages/Vitrine";
import Accueil from "./pages/Accueil";
import "./styles.css";
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="navbar">
        <h2>𝑪î𝒎𝒆 𝑪𝒐𝒏𝒄𝒆𝒑𝒕</h2>
        <ul>
          <li><Link to="/">Accueil</Link></li>
          <li className="dropdown">
            <span onClick={()=>setOpen(!open)}>Service ▾</span>
            {open && (
              <div className="dropdown-menu">
                <Link to="/enseignes">Enseignes</Link>
                <Link to="/facades">Habillage Façades</Link>
                <Link to="/impression">Impression Numérique</Link>
                <Link to="/Vitrine">Habillage Vitrine</Link>
              </div>
            )}
          </li>
          <li><Link to="/realisation">Réalisation</Link></li>
          <li><Link to="/portfolio">Portfolio</Link></li>

          <li><Link to="/contact">Contact</Link></li>
          
          

        </ul>
      </nav>


      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/realisation" element={<Realisation />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Vitrine" element={<Vitrine />} />
        <Route path="/enseignes" element={<Enseignes />} />
        <Route path="/facades" element={<Facades />} />
        <Route path="/impression" element={<Impression />} />
        
        
      </Routes>
    </>
  );
}