import React, { useEffect, useState } from "react";
import { getWeather } from "../services/weatherService";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await getWeather();
        setWeather(data);
      } catch (err) {
        setError("Failed to fetch weather");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Weather Details</h2>
      <p>🌡 Temperature: {weather.temperature}°C</p>
      <p>💨 Wind Speed: {weather.windspeed} km/h</p>
      <p>🧭 Wind Direction: {weather.winddirection}°</p>
    </div>
  );
}

export default Weather;