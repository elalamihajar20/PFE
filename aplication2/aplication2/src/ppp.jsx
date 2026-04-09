import { useState } from "react";

function App() {

  const [produits, setProduits] = useState([
    {
      id: 2,
      title: "PC Portable Gamer",
      price: "2190 DH",
      thumbnail: "HP1424U3EA.jpg"
    },
    {
      id: 3,
      title: "PC Portable Chromebook Acer",
      price: "3640 DH",
      thumbnail: "NXATHE002.jpg"
    },
    {
      id: 4,
      title: "PC Portable - HUAWEI",
      price: "1270 DH",
      thumbnail: "HUA690144342959.jpg"
    }
  ]);

  return (
    <div>
      <h1>Boutique</h1>
    </div>
  );
}

export default App;
