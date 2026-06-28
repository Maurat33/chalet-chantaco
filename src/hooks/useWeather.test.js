import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import useWeather from './useWeather'

describe('useWeather', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('returns temperature from Open-Meteo', async () => {
    global.fetch.mockResolvedValue({
      json: () => Promise.resolve({
        current: { temperature_2m: 24.5 }
      })
    })
    const { result } = renderHook(() => useWeather())
    await waitFor(() => expect(result.current.temp).toBe(25))
  })

  it('returns null when fetch fails', async () => {
    global.fetch.mockRejectedValue(new Error('network error'))
    const { result } = renderHook(() => useWeather())
    await waitFor(() => expect(result.current.temp).toBeNull())
  })
})
