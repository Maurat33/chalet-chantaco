import BackButton from '../components/BackButton'
import histoire from '../data/histoire.json'
import './Histoire.css'

export default function Histoire() {
  return (
    <div className="app-shell">
      <div className="page-hero histoire-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Notre histoire</h1>
        </div>
      </div>

      <div className="histoire-content">

        <div className="histoire-host-card">
          <div className="histoire-host-photo">
            {histoire.photo
              ? <img src={histoire.photo} alt={histoire.prenom} />
              : <span className="histoire-host-initials">{histoire.prenom[0]}</span>
            }
          </div>
          <div className="histoire-host-info">
            <h2 className="histoire-host-name">{histoire.prenom}</h2>
            <p className="histoire-host-label">Votre hôte</p>
          </div>
        </div>

        <div className="histoire-card">
          <p className="histoire-texte">{histoire.texte}</p>
        </div>

        <div className="histoire-card">
          <h3 className="histoire-section-title">Nous contacter</h3>
          <div className="histoire-contact-list">
            <a href={`tel:${histoire.telephone.replace(/\s/g, '')}`} className="histoire-contact-item">
              <span className="histoire-contact-icon">📞</span>
              <span>{histoire.telephone}</span>
            </a>
            <a href={`mailto:${histoire.email}`} className="histoire-contact-item">
              <span className="histoire-contact-icon">✉️</span>
              <span>{histoire.email}</span>
            </a>
            <div className="histoire-contact-item">
              <span className="histoire-contact-icon">📸</span>
              <span>{histoire.instagram}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
