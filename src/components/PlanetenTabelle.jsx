
import { useState } from "react";

function PlanetenTabelle({ planeten }) {
  const [sortierFeld, setSortierFeld] = useState(null);
  const [aufsteigend, setAufsteigend] = useState(true);

  const sortierenNach = (feld) => {
    setSortierFeld(feld);
    setAufsteigend(!aufsteigend);
  };

  const sortiertePlaneten = [...planeten].sort((a, b) => {
    if (!sortierFeld) return 0;

    if (a[sortierFeld] > b[sortierFeld])
      return aufsteigend ? 1 : -1;

    if (a[sortierFeld] < b[sortierFeld])
      return aufsteigend ? -1 : 1;

    return 0;
  });

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th onClick={() => sortierenNach("name")}>Name</th>
          <th onClick={() => sortierenNach("durchmesser")}>
            Durchmesser (km)
          </th>
          <th onClick={() => sortierenNach("gravitation")}>
            Gravitation
          </th>
          <th onClick={() => sortierenNach("terrain")}>
            Terrain
          </th>
          <th onClick={() => sortierenNach("bevoelkerung")}>
            Bevölkerung
          </th>
        </tr>
      </thead>

      <tbody>
        {sortiertePlaneten.map((planet, index) => (
          <tr key={index}>
            <td>{planet.name}</td>
            <td>{planet.durchmesser}</td>
            <td>{planet.gravitation}</td>
            <td>{planet.terrain}</td>
            <td>{planet.bevoelkerung}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PlanetenTabelle;
