import useWeather from '../hooks/useWeather'
import './WeatherWidget.css'

function useTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

export default function WeatherWidget() {
  const { temp } = useWeather()
  const time = useTime()

  return (
    <div className="weather-widget">
      {temp !== null && <span className="weather-temp">{temp}°</span>}
      <span className="weather-time">{time}</span>
    </div>
  )
}
