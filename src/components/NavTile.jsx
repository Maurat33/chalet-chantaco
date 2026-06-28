import { useNavigate } from 'react-router-dom'
import './NavTile.css'

export default function NavTile({ icon, label, to }) {
  const navigate = useNavigate()
  return (
    <button className="nav-tile" onClick={() => navigate(to)}>
      <span className="nav-tile-icon">{icon}</span>
      <span className="nav-tile-label">{label}</span>
    </button>
  )
}
