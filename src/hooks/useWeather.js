import { useState, useEffect } from 'react'

const URL = 'https://api.open-meteo.com/v1/forecast?latitude=44.6369&longitude=-1.0666&current=temperature_2m'

export default function useWeather() {
  const [temp, setTemp] = useState(null)

  useEffect(() => {
    fetch(URL)
      .then(r => r.json())
      .then(data => setTemp(Math.round(data.current.temperature_2m)))
      .catch(() => setTemp(null))
  }, [])

  return { temp }
}
