import hot from "../assets/hot.jpeg";
import cold from "../assets/cold.jpg";
import rain from "../assets/rain.jpeg";
import cloud from "../assets/cloud.jpg";
import clear from "../assets/clear.jpeg";
import normal from "../assets/normal.jpg";

const TempBackground = (temp, description = "") => {
  
  if (temp === null || temp === undefined) {
    return normal;
  }

  const desc = description.toLowerCase();


  if (desc.includes("rain")) return rain;
  if (desc.includes("drizzle")) return rain;
  if (desc.includes("storm")) return rain;

  
  if (desc.includes("cloud")) return cloud;

  
  if (desc.includes("clear")) return clear;

  if (desc.includes("overcast")) return clear;
  if (desc.includes("haze")) return clear;
  if (desc.includes("mist")) return clear;
  if (desc.includes("sunny")) return clear;

 
  if (temp >= 32) return hot;
  if (temp >= 20 && temp < 32) return normal;
  if (temp >= 10 && temp < 20) return cloud;
  if (temp < 10) return cold;

  return normal; 
};

export default TempBackground;
