import React, { useEffect, useState } from "react";
import { getCountries, searchCountries } from "./services/api";

import CountryTable from "./components/CountryTable";
import SearchBar from "./components/SearchBar";
import CountryModal from "./components/CountryModal";

function App() {

  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    try {
      const res = await getCountries();
      setCountries(res.data);
    } catch (error) {
      console.error("Error loading countries:", error);
    }
  };

  const handleSearch = async (name) => {
    try {
      if (!name || name.trim() === "") {
        loadCountries();
        return;
      }

      const res = await searchCountries(name);
      setCountries(res.data);
    } catch (error) {
      console.error("Error searching countries:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Countries</h1>

      <SearchBar onSearch={handleSearch} />

      <CountryTable
        countries={countries}
        onSelect={setSelected}
      />

      <CountryModal
        country={selected}
        onClose={() => setSelected(null)}
      />

    </div>
  );
}

export default App;