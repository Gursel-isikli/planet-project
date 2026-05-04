import { useState } from "react";

function PlanetenFormular({ planetHinzufuegen }) {
  const [formular, setFormular] = useState({
    name: "",
    durchmesser: "",
    gravitation: "",
    terrain: "",
    bevoelkerung: ""
  });

  const eingabeAendern = (e) => {
    setFormular({
      ...formular,
      [e.target.name]: e.target.value
    });
  };

  const formularAbsenden = (e) => {
    e.preventDefault();

    const neuerPlanet = {
      ...formular,
      durchmesser: Number(formular.durchmesser),
      gravitation: Number(formular.gravitation),
      bevoelkerung: Number(formular.bevoelkerung),
      bewohner: []
    };

    planetHinzufuegen(neuerPlanet);

    setFormular({
      name: "",
      durchmesser: "",
      gravitation: "",
      terrain: "",
      bevoelkerung: ""
    });
    
  };

  return (
    <form onSubmit={formularAbsenden}>
      <input
        name="name"
        placeholder="Name"
        value={formular.name}
        onChange={eingabeAendern}
      />

      <input
        name="durchmesser"
        placeholder="Durchmesser"
        value={formular.durchmesser}
        onChange={eingabeAendern}
      />

      <input
        name="gravitation"
        placeholder="Gravitation"
        value={formular.gravitation}
        onChange={eingabeAendern}
      />

      <input
        name="terrain"
        placeholder="Terrain"
        value={formular.terrain}
        onChange={eingabeAendern}
      />

      <input
        name="bevoelkerung"
        placeholder="Bevölkerung"
        value={formular.bevoelkerung}
        onChange={eingabeAendern}
      />

      <button type="submit">
        Planet hinzufügen
      </button>
    </form>
  );
}

export default PlanetenFormular;
