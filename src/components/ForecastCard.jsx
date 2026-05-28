function ForecastCard({ day }) {
  return (
    <div className="forecast-card">
      <h3>
        {day.date}
      </h3>

      <img
        src={day.day.condition.icon}
        alt="forecast icon"
      />

      <h2>
        {day.day.avgtemp_c}°C
      </h2>

      <p>
        {day.day.condition.text}
      </p>
    </div>
  );
}

export default ForecastCard;