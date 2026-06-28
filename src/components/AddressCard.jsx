import './AddressCard.css'

export default function AddressCard({ item }) {
  return (
    <div className="address-card">
      {item.emoji && <span className="address-card-emoji">{item.emoji}</span>}
      <div className="address-card-content">
        <h3 className="address-card-name">{item.name}</h3>
        {item.address && <p className="address-card-address">📍 {item.address}</p>}
        {item.distance && <p className="address-card-distance">🗺️ {item.distance}</p>}
        {item.hours && <p className="address-card-hours">🕐 {item.hours}</p>}
        {item.description && <p className="address-card-desc">{item.description}</p>}
        <div className="address-card-actions">
          {item.phone && (
            <a href={`tel:${item.phone.replace(/\s/g, '')}`} className="address-card-link">
              📞 {item.phone}
            </a>
          )}
          {item.website && (
            <a href={`https://${item.website}`} target="_blank" rel="noopener noreferrer" className="address-card-link">
              🌐 {item.website}
            </a>
          )}
          {item.delivery && <span className="address-card-tag">🛵 Livraison</span>}
        </div>
      </div>
    </div>
  )
}
