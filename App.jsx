import { useState } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";
import TempBackground from "./components/TempBackground";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "4ccba63ccc845501dcc869ef130a4e99";

  const fetchWeather = async () => {
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        alert("City not found");
        return;
      }

      setWeather({
        temp: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        description: data.weather[0].description,
        city: data.name,
        country: data.sys.country
      });

      setCity("");
    } catch (err) {
      console.log(err);
    }
  };

  const bgImage = TempBackground(weather?.temp, weather?.description);

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <Search city={city} setCity={setCity} fetchWeather={fetchWeather} />

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
