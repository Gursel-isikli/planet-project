

import { useState } from "react";
import { planetenDaten } from "./data/planeten";
import PlanetenTabelle from "./components/PlanetenTabelle";
import PlanetenFormular from "./components/PlanetenFormular";
import './index.css';

function App() {
  const [planeten, setPlaneten] = useState(planetenDaten);

  const planetHinzufuegen = (neuerPlanet) => {
    setPlaneten([...planeten, neuerPlanet]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Planeten Liste</h1>

      <PlanetenTabelle planeten={planeten} />

      <h2>Neuen Planeten hinzufügen</h2>
      <PlanetenFormular planetHinzufuegen={planetHinzufuegen} />
    </div>
  );
}

export default App;

