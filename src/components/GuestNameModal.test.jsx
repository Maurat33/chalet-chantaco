import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import GuestNameModal from './GuestNameModal'

describe('GuestNameModal', () => {
  it('renders the welcome prompt', () => {
    render(<GuestNameModal onSave={vi.fn()} />)
    expect(screen.getByText(/quel est votre prénom/i)).toBeInTheDocument()
  })

  it('calls onSave with trimmed name on submit', async () => {
    const onSave = vi.fn()
    render(<GuestNameModal onSave={onSave} />)
    await userEvent.type(screen.getByRole('textbox'), '  Sophie  ')
    await userEvent.click(screen.getByRole('button', { name: /confirmer/i }))
    expect(onSave).toHaveBeenCalledWith('Sophie')
  })

  it('does not call onSave when name is empty', async () => {
    const onSave = vi.fn()
    render(<GuestNameModal onSave={onSave} />)
    await userEvent.click(screen.getByRole('button', { name: /confirmer/i }))
    expect(onSave).not.toHaveBeenCalled()
  })
})
