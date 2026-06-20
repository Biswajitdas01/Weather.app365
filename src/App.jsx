import { useState } from 'react'
import WeatherCard from './components/WeatherCard.jsx'
import './App.css'

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

const WMO_CODES = {
  0:  { label: 'Clear Sky',        icon: '☀️' },
  1:  { label: 'Mainly Clear',     icon: '🌤️' },
  2:  { label: 'Partly Cloudy',    icon: '⛅' },
  3:  { label: 'Overcast',         icon: '☁️' },
  45: { label: 'Foggy',            icon: '🌫️' },
  48: { label: 'Icy Fog',          icon: '🌫️' },
  51: { label: 'Light Drizzle',    icon: '🌦️' },
  53: { label: 'Drizzle',          icon: '🌦️' },
  55: { label: 'Heavy Drizzle',    icon: '🌧️' },
  61: { label: 'Light Rain',       icon: '🌧️' },
  63: { label: 'Rain',             icon: '🌧️' },
  65: { label: 'Heavy Rain',       icon: '🌧️' },
  71: { label: 'Light Snow',       icon: '🌨️' },
  73: { label: 'Snow',             icon: '❄️' },
  75: { label: 'Heavy Snow',       icon: '❄️' },
  80: { label: 'Rain Showers',     icon: '🌦️' },
  95: { label: 'Thunderstorm',     icon: '⛈️' },
}

function getCondition(code) {
  return WMO_CODES[code] || { label: 'Unknown', icon: '🌡️' }
}

export default function App() {
  const [city, setCity]       = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  async function handleSearch(e) {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setWeather(null)

    try {
      // Step 1: get lat/lon from city name
      const geoRes = await fetch(`${GEOCODE_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
      const geoData = await geoRes.json()

      if (!geoData.results || geoData.results.length === 0) {
        setError('City not found. Please try another name.')
        setLoading(false)
        return
      }

      const { latitude, longitude, name, country } = geoData.results[0]

      // Step 2: get weather from coordinates
      const params = new URLSearchParams({
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
        timezone: 'auto',
        forecast_days: 5,
      })

      const weatherRes = await fetch(`${WEATHER_URL}?${params}`)
      const weatherData = await weatherRes.json()

      const current = weatherData.current
      const daily   = weatherData.daily

      setWeather({
        city: name,
        country,
        temp:       Math.round(current.temperature_2m),
        feels:      Math.round(current.apparent_temperature),
        humidity:   current.relative_humidity_2m,
        wind:       Math.round(current.wind_speed_10m),
        condition:  getCondition(current.weather_code),
        forecast: daily.time.slice(1).map((date, i) => ({
          date,
          high: Math.round(daily.temperature_2m_max[i + 1]),
          low:  Math.round(daily.temperature_2m_min[i + 1]),
          condition: getCondition(daily.weather_code[i + 1]),
        })),
      })
    } catch {
      setError('Something went wrong. Please try again.')
    }

    setLoading(false)
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🌤️ Weather App</h1>
        <p className="subtitle">Search any city in the world</p>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="search-input"
            type="text"
            placeholder="Enter city name e.g. Dhaka..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="search-btn" type="submit" disabled={loading}>
            {loading ? '...' : 'Search'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Fetching weather...</p>
          </div>
        )}

        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  )
}
