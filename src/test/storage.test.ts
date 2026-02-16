import { describe, expect, it } from 'vitest'
import { defaultState, migrateState, validateState } from '../lib/storage'

describe('storage validation', () => {
  it('accepts default state', () => {
    expect(validateState(defaultState)).toBe(true)
  })

  it('migrates older state by adding defaults', () => {
    const older = { ...defaultState, version: 0 }
    const migrated = migrateState(older)
    expect(migrated.version).toBe(defaultState.version)
    expect(migrated.settings).toBeDefined()
  })
})
