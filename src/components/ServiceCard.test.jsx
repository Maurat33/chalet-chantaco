import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ServiceCard from './ServiceCard'

const service = {
  id: 'test',
  name: 'Plateau test',
  description: 'Description test',
  price: '30€',
  delivery: 'Livraison matin',
  persons: '2 pers.',
  badge: null,
  emoji: '🦪',
  image: null,
}

describe('ServiceCard', () => {
  it('renders service name and price', () => {
    render(<ServiceCard service={service} guestName="Sophie" whatsappNumber="33600000000" />)
    expect(screen.getByText('Plateau test')).toBeInTheDocument()
    expect(screen.getByText('30€')).toBeInTheDocument()
  })

  it('WhatsApp link contains guest name and service name', () => {
    render(<ServiceCard service={service} guestName="Sophie" whatsappNumber="33600000000" />)
    const link = screen.getByRole('link')
    expect(link.href).toContain('wa.me/33600000000')
    expect(link.href).toContain('Sophie')
    expect(link.href).toContain('Plateau%20test')
  })

  it('shows badge when provided', () => {
    render(<ServiceCard service={{ ...service, badge: 'LE PRÉFÉRÉ' }} guestName="Sophie" whatsappNumber="33600000000" />)
    expect(screen.getByText('LE PRÉFÉRÉ')).toBeInTheDocument()
  })
})
