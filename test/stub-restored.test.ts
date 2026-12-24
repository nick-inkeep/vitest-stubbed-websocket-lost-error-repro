import { test, vi } from 'vitest'

test('throws while WebSocket is stubbed, then restores it', async () => {
  vi.stubGlobal('WebSocket', class {})
  setTimeout(() => {
    throw new Error('boom')
  }, 0)
  await new Promise((resolve) => setTimeout(resolve, 200))
  vi.unstubAllGlobals()
})
