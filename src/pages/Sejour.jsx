import { useState } from 'react'
import BackButton from '../components/BackButton'
import sejour from '../data/sejour.json'
import './Sejour.css'

function Accordion({ title, icon, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`accordion ${open ? 'open' : ''}`}>
      <button className="accordion-header" onClick={() => setOpen(!open)}>
        <span>{icon} {title}</span>
        <span className="accordion-chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  )
}

export default function Sejour() {
  return (
    <div className="app-shell">
      <div className="page-hero sejour-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Votre séjour</h1>
        </div>
      </div>

      <div className="sejour-content">

        <Accordion title="Check-in" icon="🔑">
          <p className="sejour-text"><strong>Arrivée :</strong> {sejour.checkin.heure}</p>
          <p className="sejour-text">{sejour.checkin.acces}</p>
          <p className="sejour-text">{sejour.checkin.cle_info}</p>
          <p className="sejour-text">🚗 {sejour.checkin.parking}</p>
        </Accordion>

        <Accordion title="WiFi" icon="📶">
          <div className="wifi-box">
            <div className="wifi-row">
              <span className="wifi-label">Réseau</span>
              <span className="wifi-value">{sejour.wifi.reseau}</span>
            </div>
            <div className="wifi-row">
              <span className="wifi-label">Mot de passe</span>
              <span className="wifi-value wifi-password">{sejour.wifi.mdp}</span>
            </div>
          </div>
        </Accordion>

        <Accordion title="Équipements" icon="🛋️">
          {sejour.equipements.map(cat => (
            <div key={cat.categorie} className="equip-category">
              <h4 className="equip-category-title">{cat.categorie}</h4>
              <ul className="equip-list">
                {cat.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Accordion>

        <Accordion title="Règles" icon="📋">
          <ol className="rules-list">
            {sejour.regles.map((rule, i) => (
              <li key={i}>{rule}</li>
            ))}
          </ol>
        </Accordion>

        <Accordion title="Check-out" icon="🚪">
          <p className="sejour-text"><strong>Départ :</strong> {sejour.checkout.heure}</p>
          <ul className="checkout-list">
            {sejour.checkout.checklist.map((item, i) => (
              <li key={i}>☐ {item}</li>
            ))}
          </ul>
        </Accordion>

        <Accordion title="Transports" icon="🚌">
          <p className="sejour-text">🚴 {sejour.transports.velo}</p>
          <p className="sejour-text">🚌 {sejour.transports.bus}</p>
          <p className="sejour-text">🚆 {sejour.transports.gare}</p>
          <p className="sejour-text">✈️ {sejour.transports.aeroport}</p>
        </Accordion>

        <Accordion title="Urgences" icon="🚨">
          <div className="urgences-grid">
            <div className="urgence-item"><span className="urgence-num">15</span><span>SAMU</span></div>
            <div className="urgence-item"><span className="urgence-num">17</span><span>Police</span></div>
            <div className="urgence-item"><span className="urgence-num">18</span><span>Pompiers</span></div>
          </div>
          <p className="sejour-text">🏥 Hôpital : {sejour.urgences.hopital}</p>
          <p className="sejour-text">💊 Pharmacie : {sejour.urgences.pharmacie}</p>
          <p className="sejour-text">🚖 {sejour.urgences.taxi}</p>
        </Accordion>

      </div>
    </div>
  )
}
