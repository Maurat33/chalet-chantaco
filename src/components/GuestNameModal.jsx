import { useState } from 'react'
import './GuestNameModal.css'

export default function GuestNameModal({ onSave }) {
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSave(trimmed)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-emoji">👋</div>
        <h2 className="modal-title">Bienvenue !</h2>
        <p className="modal-subtitle">Quel est votre prénom ?</p>
        <form onSubmit={handleSubmit}>
          <input
            className="modal-input"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Votre prénom..."
            autoFocus
          />
          <button type="submit" className="modal-button">
            Confirmer
          </button>
        </form>
      </div>
    </div>
  )
}
