import { useEffect, useState } from "react";
import { getWeather } from "../../api/weatherApi";
import "./WeatherWidget.css";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      setLoading(true);

      const data = await getWeather();

      setWeather(data);
      setError("");
    } catch (err) {
      setError("Failed to load weather data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="weather-card">
        <h2>Weather</h2>
        <p>Loading weather...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card">
        <h2>Weather</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <h2>Weather</h2>

      <div className="weather-details">
        <h1>{Math.round(weather.main.temp)}°C</h1>

        <p>{weather.weather[0].main}</p>

        <div className="extra">
          <div>
            <h3>Humidity</h3>
            <p>{weather.main.humidity}%</p>
          </div>

          <div>
            <h3>Wind</h3>
            <p>{weather.wind.speed} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherWidget;