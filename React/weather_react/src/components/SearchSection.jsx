import { useState } from "react";
import axios from "axios";

export function SearchSection({ setCityData, setMessage, setWeatherData }) {
  const [inputCity, setInputCity] = useState("");

  function saveInputText(event) {
    setInputCity(event.target.value);
  }

  function GetWeather() {
    if (!inputCity.trim()) {
      setMessage("Search for a city to see its weather.");
      return;
    }
    axios
      .get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(inputCity)}&count=1&language=en&format=json`,
      )
      .then((response) => {
        const results = response.data.results;
        if (!results?.length) {
          setCityData(null);
          setMessage(`No Results found for ${inputCity.trim()}`);
          setWeatherData(null)
          return;
        }

        setCityData(response.data);
        setMessage(`Weather Data for ${inputCity.trim()}`)
        
      });
  }

  return (
    <section className="search-section">
      <input
        type="text"
        id="cityInput"
        placeholder="Enter city name..."
        onChange={saveInputText}
        value={inputCity}
      />
      <button id="searchBtn" onClick={GetWeather}>
        Search
      </button>
    </section>
  );
}