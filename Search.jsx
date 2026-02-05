import React from "react";

const Search = ({ city, setCity, fetchWeather }) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="search-container">
      <h1>Search City</h1>
      <div style={{ display: "flex", marginTop: "10px", gap: "10px" }}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter city..."
        />
        <button onClick={fetchWeather}>Search</button>
      </div>
    </div>
  );
};

export default Search;
