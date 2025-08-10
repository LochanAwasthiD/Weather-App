import React from "react";
import SearchBox from "./searchBox.jsx";
import InfoBox from "./infoBox.jsx";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    country: "IN",
    description: "haze",
    humidity: 62,
    temperature: 32.05,
    windSpeed: 5.66,
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div>
      <h1>Weather Application</h1>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
