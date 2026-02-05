import React from "react";
import WeatherIcon from "./WeatherIcon";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="weather-card">
      <h2>{weather.city}, {weather.country}</h2>

      <WeatherIcon temp={weather.temp} />

      <h1>{weather.temp}°C</h1>

      <p style={{ fontSize: "20px", textTransform: "capitalize" }}>
        {weather.description}
      </p>

      <div className="details">
        <p>Humidity: {weather.humidity}%</p>
        <p>Wind: {weather.wind} km/h</p>
      </div>
    </div>
  );
};

export default WeatherCard;
