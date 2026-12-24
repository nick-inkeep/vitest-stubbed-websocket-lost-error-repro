import { test, vi } from 'vitest'

test('leaves WebSocket stubbed', () => {
  vi.stubGlobal('WebSocket', class {})
})
