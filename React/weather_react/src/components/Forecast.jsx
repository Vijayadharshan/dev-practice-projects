import { useEffect, useState } from "react";
import { ForecastCard } from "./ForecastCard";

export function Forecast({ weatherData }) {
  function WeatherIcon(weatherCode) {
    if (weatherCode === 0) return("Clear Sky");
    else if (weatherCode === 1) return("☁️");
    else if (weatherCode === 2) return("☁️");
    else if (weatherCode === 3) return("☁️");
    else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55)
      return("🌦️");
    else if (weatherCode === 45 || weatherCode === 48) return("🌫️");
    else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65)
      return("🌧️");
    else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75)
      return("❄️");
    else if (weatherCode === 95) return("⛈️");
  }

  const [forecastCard, setForecastCard] = useState([]);
  useEffect(() => {
    const daily = weatherData?.daily;
    if (!daily?.time) return;

    const cards = Array.from({ length: 5 }, (_, i) => ({
      date: daily.time[i],
      code: WeatherIcon(daily.weather_code[i]),
      tempMax: daily.temperature_2m_max[i],
      tempMin: daily.temperature_2m_min[i],
    }));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForecastCard(cards);
  }, [weatherData]);

  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>
      <div id="forecastContainer" className="forecast-container">
        {forecastCard.map((forecast) => {
          return (
            <ForecastCard
              date={forecast.date}
              code={forecast.code}
              tempMax={forecast.tempMax}
              tempMin={forecast.tempMin}
            />
          );
        })}
      </div>
    </section>
  );
}