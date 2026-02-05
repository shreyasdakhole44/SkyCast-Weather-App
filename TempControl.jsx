// src/components/TempControl.jsx

// Correct imports (match your file names exactly)
import hot from "../assets/hot.jpeg";
import cold from "../assets/cold.jpg";
import rain from "../assets/rain.jpeg";
import cloud from "../assets/cloud.jpg";
import clear from "../assets/clear.jpeg";
import normal from "../assets/normal.jpg";

import sunIcon from "../assets/sun.png";
import cloudIcon from "../assets/cloud_icon.png";
import rainIcon from "../assets/rain_icon.png";
import snowIcon from "../assets/snow_icon.png";

const TempControl = (temp, type) => {
  let bg = normal;

  // WEATHER TYPE
  if (type === "Rain") bg = rain;
  else if (type === "Clouds") bg = cloud;
  else if (type === "Clear") bg = clear;

  // TEMP BASED
  if (temp > 30) bg = hot;
  else if (temp < 20) bg = cold;

  let icon = sunIcon;

  if (type === "Clouds") icon = cloudIcon;
  if (type === "Rain") icon = rainIcon;
  if (type === "Snow") icon = snowIcon;

  return { bg, icon };
};

export default TempControl;
