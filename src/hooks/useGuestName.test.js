import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import useGuestName from './useGuestName'

describe('useGuestName', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns null when no name stored', () => {
    const { result } = renderHook(() => useGuestName())
    expect(result.current.guestName).toBeNull()
  })

  it('returns stored name from localStorage', () => {
    localStorage.setItem('guestName', 'Sophie')
    const { result } = renderHook(() => useGuestName())
    expect(result.current.guestName).toBe('Sophie')
  })

  it('setGuestName saves to localStorage and updates state', () => {
    const { result } = renderHook(() => useGuestName())
    act(() => {
      result.current.setGuestName('Marie')
    })
    expect(result.current.guestName).toBe('Marie')
    expect(localStorage.getItem('guestName')).toBe('Marie')
  })
})
