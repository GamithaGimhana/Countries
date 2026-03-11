import React from "react";

function CountryModal({ country, onClose }) {

  if(!country) return null;

  return (
    <div className="modal">
      <h2>{country.name}</h2>
      <img src={country.flag} width="100"/>

      <p>Capital: {country.capital}</p>
      <p>Region: {country.region}</p>
      <p>Population: {country.population}</p>

      <button onClick={onClose}>Close</button>
    </div>
  );
}

export default CountryModal;