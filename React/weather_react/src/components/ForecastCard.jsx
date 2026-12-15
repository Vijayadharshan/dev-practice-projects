export function ForecastCard({ date, code, tempMax, tempMin }) {
  return (
    <div className="forecast-card">
      <p className="date">{date}</p>
      <p className="code">{code}</p>
      <p className="maxtemp">{tempMax}</p>
      <p className="mintemp">{tempMin}</p>
    </div>
  );
}