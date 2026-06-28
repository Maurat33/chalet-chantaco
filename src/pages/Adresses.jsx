import { useState } from 'react'
import BackButton from '../components/BackButton'
import AddressCard from '../components/AddressCard'
import adresses from '../data/adresses.json'
import './Adresses.css'

const CATEGORIES = [
  { key: 'restaurants', label: '🍽️ Restaurants' },
  { key: 'drink_chill', label: '🥂 Drink & Chill' },
  { key: 'shopping', label: '🛒 Shopping' },
  { key: 'activites', label: '🏖️ Activités' },
]

export default function Adresses() {
  const [activeTab, setActiveTab] = useState('restaurants')

  return (
    <div className="app-shell">
      <div className="page-hero adresses-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Nos adresses</h1>
        </div>
      </div>

      <div className="adresses-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            className={`adresses-tab ${activeTab === cat.key ? 'active' : ''}`}
            onClick={() => setActiveTab(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="adresses-list">
        {adresses[activeTab].map(item => (
          <AddressCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
