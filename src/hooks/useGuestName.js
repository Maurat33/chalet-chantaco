import { useState } from 'react'

const STORAGE_KEY = 'guestName'

export default function useGuestName() {
  const [guestName, setGuestNameState] = useState(
    () => localStorage.getItem(STORAGE_KEY)
  )

  function setGuestName(name) {
    localStorage.setItem(STORAGE_KEY, name)
    setGuestNameState(name)
  }

  return { guestName, setGuestName }
}
