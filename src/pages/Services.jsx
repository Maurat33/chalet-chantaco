import BackButton from '../components/BackButton'
import ServiceCard from '../components/ServiceCard'
import useGuestName from '../hooks/useGuestName'
import services from '../data/services.json'
import general from '../data/general.json'
import './Services.css'

export default function Services() {
  const { guestName } = useGuestName()

  return (
    <div className="app-shell">
      <div className="page-hero services-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Services à la carte</h1>
        </div>
      </div>
      <div className="services-list">
        {services.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            guestName={guestName || 'Invité'}
            whatsappNumber={general.whatsapp_number}
          />
        ))}
      </div>
    </div>
  )
}
