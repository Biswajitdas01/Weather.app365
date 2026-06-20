export default function WeatherCard({ weather }) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="card">

      {/* Current Weather */}
      <div className="current">
        <div className="city-name">
          {weather.city}, {weather.country}
        </div>

        <div className="weather-icon">{weather.condition.icon}</div>
        <div className="temp">{weather.temp}°C</div>
        <div className="condition-label">{weather.condition.label}</div>

        <div className="details">
          <div className="detail-item">
            <span className="detail-icon">🌡️</span>
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{weather.feels}°C</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💧</span>
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{weather.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💨</span>
            <span className="detail-label">Wind</span>
            <span className="detail-value">{weather.wind} km/h</span>
          </div>
        </div>
      </div>

      {/* 4-Day Forecast */}
      <div className="forecast">
        <h3 className="forecast-title">4-Day Forecast</h3>
        <div className="forecast-grid">
          {weather.forecast.map((day, i) => {
            const date    = new Date(day.date)
            const dayName = i === 0 ? 'Tomorrow' : days[date.getDay()]
            return (
              <div key={day.date} className="forecast-item">
                <p className="forecast-day">{dayName}</p>
                <p className="forecast-icon">{day.condition.icon}</p>
                <p className="forecast-label">{day.condition.label}</p>
                <p className="forecast-temps">
                  <span className="high">{day.high}°</span>
                  <span className="low">{day.low}°</span>
                </p>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
