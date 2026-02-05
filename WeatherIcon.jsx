import React from "react";

import sun from "../assets/sun.png";
import cloud from "../assets/cloud_icon.png";
import rain from "../assets/rain_icon.png";
import snow from "../assets/snow_icon.png";

const WeatherIcon = ({ temp }) => {
  let icon;

  if (temp >= 30) icon = sun;
  else if (temp >= 15) icon = cloud;
  else if (temp >= 10) icon = rain;
  else icon = snow;

  return (
    <img 
      src={icon}
      alt="weather icon"
      width="100"
      style={{ filter: "drop-shadow(0px 0px 5px white)" }}
    />
  );
};

export default WeatherIcon;
