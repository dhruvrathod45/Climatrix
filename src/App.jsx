import { useState } from "react";
import axios from "axios";
import "./styles/App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Please enter a city");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=a8f9b9893fc04c4d87185322262805&q=${city}&days=5`
      );

      setWeather(response.data);

    } catch (error) {
      setError("City not found");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div className="container">
      <h1 className="title">
        ClimatriX
      </h1>

      <SearchBar
        city={city}
        setCity={setCity}
        getWeather={getWeather}
        handleKeyPress={handleKeyPress}
      />

      {loading && (
        <h3 className="loading">
          Loading...
        </h3>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {weather && (
        <>
          <WeatherCard weather={weather} />

          <div className="forecast-container">
            {weather.forecast.forecastday.map((day) => (
              <ForecastCard
                key={day.date}
                day={day}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;