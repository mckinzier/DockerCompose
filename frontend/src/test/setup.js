import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

expect.extend(matchers)

afterEach(() => {
  cleanup()
})

global.fetch = vi.fn()

export const createFetchResponse = (data) => {
  return {
    ok: true,
    json: () => new Promise((resolve) => resolve(data))
  }
}