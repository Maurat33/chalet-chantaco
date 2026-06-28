import './ServiceCard.css'

export default function ServiceCard({ service, guestName, whatsappNumber }) {
  const message = encodeURIComponent(
    `Bonjour Jonathan, je suis ${guestName} au Chalet Chantaco. Je souhaite commander : ${service.name}`
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <div className="service-card">
      <div className="service-card-image">
        {service.image
          ? <img src={service.image} alt={service.name} />
          : <span className="service-card-emoji">{service.emoji}</span>
        }
        {service.badge && <span className="service-card-badge">{service.badge}</span>}
      </div>
      <div className="service-card-body">
        <h3 className="service-card-name">{service.name}</h3>
        <p className="service-card-desc">{service.description}</p>
        <div className="service-card-meta">
          {service.delivery && <span>⏱ {service.delivery}</span>}
          {service.persons && <span>👥 {service.persons}</span>}
        </div>
        <div className="service-card-footer">
          <span className="service-card-price">{service.price}</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="service-card-button"
          >
            💬 Demander
          </a>
        </div>
      </div>
    </div>
  )
}
