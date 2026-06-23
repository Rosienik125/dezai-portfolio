import { useState, useEffect } from 'react'

function Day3() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=21.17&longitude=72.83&current_weather=true')
      .then(response => response.json())
      .then(data => {
        setWeather(data.current_weather)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
      <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '20px' }}>
        DAY 3 — Side Effects & API Integration
      </h2>
      <h1>Live Weather Dashboard</h1>
      {loading ? (
        <p>Loading weather data...</p>
      ) : (
        <div>
          <h2>Surat, Gujarat</h2>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  )
}

export default Day3