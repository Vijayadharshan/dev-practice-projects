export function WeatherCard({ cityData, weatherData }) {
  function WeatherCode(weatherCode) {
    if (weatherCode === 0) return("Clear Sky");
    else if (weatherCode === 1) return("Mainly Clear");
    else if (weatherCode === 2) return("Partly Cloudy");
    else if (weatherCode === 3) return("Overcast");
    else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55)
      return("Drizzle");
    else if (weatherCode === 45 || weatherCode === 48) return("Fog");
    else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65)
      return("Rain");
    else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75)
      return("Snow");
    else if (weatherCode === 95) return("Thunderstorm");
  }

  
  return (
    <section className="weather-card" id="weatherCard">
      <div className="location">
        <h2 id="cityName">{}</h2>
        <p id="countryName">{cityData?.results?.[0].name ?? "--"}</p>
      </div>

      <div className="temperature">
        <h1>{weatherData?.current?.temperature_2m ?? "--"}°C</h1>
        <p id="weatherCondition">{WeatherCode(weatherData?.current?.weather_code)}</p>
      </div>

      <div className="weather-details">
        <div className="detail">
          <span>Feels Like</span>
          <h3 id="feelsLike">
            {weatherData?.current?.apparent_temperature ?? "--"}°C
          </h3>
        </div>

        <div className="detail">
          <span>Humidity</span>
          <h3 id="humidity">
            {weatherData?.current?.relative_humidity_2m ?? "--"}%
          </h3>
        </div>

        <div className="detail">
          <span>Wind Speed</span>
          <h3 id="windSpeed">
            {weatherData?.current?.wind_speed_10m ?? "--"} km/h
          </h3>
        </div>
      </div>
    </section>
  );
}