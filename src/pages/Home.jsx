import { useState } from 'react'
import useGuestName from '../hooks/useGuestName'
import GuestNameModal from '../components/GuestNameModal'
import WeatherWidget from '../components/WeatherWidget'
import NavTile from '../components/NavTile'
import general from '../data/general.json'
import './Home.css'

const TILES = [
  { icon: '🏠', label: 'Votre séjour', to: '/sejour' },
  { icon: '📍', label: 'Nos adresses', to: '/adresses' },
  { icon: '⭐', label: 'Services à la carte', to: '/services' },
  { icon: '❤️', label: 'Notre histoire', to: '/histoire' },
]

export default function Home() {
  const { guestName, setGuestName } = useGuestName()
  const [showModal, setShowModal] = useState(!guestName)

  function handleSave(name) {
    setGuestName(name)
    setShowModal(false)
  }

  return (
    <div className="app-shell">
      {showModal && <GuestNameModal onSave={handleSave} />}

      <div className="home-hero" style={{ backgroundImage: `url(${general.hero_image})` }}>
        <div className="home-hero-overlay" />

        <div className="home-hero-top">
          <div className="home-lang-toggle">
            <span className="lang-active">FR</span>
            <span className="lang-inactive">EN</span>
          </div>
          <WeatherWidget />
        </div>

        <div className="home-hero-bottom">
          <p className="home-subtitle">BIENVENUE AU {general.chalet_name.toUpperCase()}</p>
          {guestName && <h1 className="home-guest-name">{guestName.toUpperCase()}</h1>}
        </div>
      </div>

      <div className="home-tiles">
        {TILES.map(tile => (
          <NavTile key={tile.to} icon={tile.icon} label={tile.label} to={tile.to} />
        ))}
      </div>
    </div>
  )
}
