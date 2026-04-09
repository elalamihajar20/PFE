import React, { useState } from "react";
import axios from "axios";
import '../styles.css'

export default function Portfolio() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    text: "",
    couleur: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/commandes",
        form
      );

      alert(response.data.message); 
      console.log(response.data);

      // reset form
      setForm({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        text: "",
        couleur: "",
        message: ""
      });

    } catch (error) {
      console.error("Erreur :", error);
      if (error.response) {
        alert("Erreur serveur: " + error.response.data.message || error.response.status);
      } else {
        alert("Impossible de joindre le serveur.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-box">

      <input
        name="nom"
        placeholder="Nom"
        value={form.nom}
        onChange={handleChange}
        required
      />

      <input
        name="prenom"
        placeholder="Prénom"
        value={form.prenom}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="telephone"
        placeholder="Téléphone"
        value={form.telephone}
        onChange={handleChange}
        required
      />

      <input
        name="text"
        placeholder="Texte immprimé"
        value={form.text}
        onChange={handleChange}
        required
      />

      <input
        name="couleur"
        placeholder="Couleur"
        value={form.couleur}
        onChange={handleChange}
        required
      />

      <textarea
      type="text"
        name="message"
        placeholder="Message"
        value={form.message}
        onChange={handleChange}
        required
      />

      <button type="submit">Envoyer</button>

    </form>
  );
} 