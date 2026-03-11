import React from "react";

function CountryTable({ countries, onSelect }) {

  return (
    <table>
      <thead>
        <tr>
          <th>Flag</th>
          <th>Name</th>
          <th>Capital</th>
          <th>Region</th>
          <th>Population</th>
        </tr>
      </thead>

      <tbody>
        {countries.map((c, i) => (
          <tr key={i} onClick={() => onSelect(c)}>
            <td><img src={c.flag} width="40"/></td>
            <td>{c.name}</td>
            <td>{c.capital}</td>
            <td>{c.region}</td>
            <td>{c.population}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CountryTable;