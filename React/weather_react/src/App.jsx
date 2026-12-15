import { useEffect, useState } from "react";
import "./App.css";
import { HeaderContainer } from "./components/HeaderContainer";
import { SearchSection } from "./components/SearchSection";
import { WeatherCard } from "./components/WeatherCard";
import axios from "axios";
import { Forecast } from "./components/Forecast";


function App() {
  const [cityData, setCityData] = useState(null);
  const [message, setMessage] = useState(
    "Search for a city to see its weather.",
  );
  const [weatherData, setWeatherData] = useState(null);
  useEffect(() => {
    const city = cityData?.results?.[0];
    if (!city) return;
    axios
      .get(
        `https://api.open-meteo.com/v1/forecast?latitude=${cityData.results[0].latitude}&longitude=${cityData.results[0].longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`,
      )
      .then((response) => {
        setWeatherData(response.data);
      });
  }, [cityData]);
  return (
    <div className="container">
      <HeaderContainer />
      <SearchSection setCityData={setCityData} setMessage={setMessage} setWeatherData={setWeatherData}/>
      <p id="message" value={message}>
        {message}
      </p>
      <WeatherCard cityData={cityData} weatherData={weatherData} />
      <Forecast weatherData={weatherData} />
    </div>
  );
}

export default App;
