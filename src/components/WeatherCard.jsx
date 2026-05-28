import { motion } from "framer-motion";

function WeatherCard({ weather }) {
  return (
    <motion.div
      className="weather-card"

      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}

      transition={{
        duration: 0.6,
      }}

      whileHover={{
        scale: 1.03,
      }}
    >
      <h2>{weather.location.name}</h2>

      <motion.img
        src={weather.current.condition.icon}
        alt="weather icon"

        animate={{
          y: [0, -8, 0],
        }}

        transition={{
          repeat: Infinity,
          duration: 2,
        }}
      />

      <h1>{weather.current.temp_c}°C</h1>

      <p className="description">
        {weather.current.condition.text}
      </p>

      <div className="details">
        <div className="detail-box">
          <h4>Humidity</h4>
          <p>{weather.current.humidity}%</p>
        </div>

        <div className="detail-box">
          <h4>Wind</h4>
          <p>{weather.current.wind_kph} km/h</p>
        </div>
      </div>
    </motion.div>
  );
}

export default WeatherCard;