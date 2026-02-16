import { describe, expect, it } from 'vitest'
import { translateToHindi } from '../lib/translator'

describe('translator', () => {
  it('returns exact translation for known phrases', () => {
    const result = translateToHindi('Good morning')
    expect(result.text).toContain('सुप्रभात')
    expect(result.quality).toBe('Exact')
  })

  it('returns approximate translation for unknown phrases', () => {
    const result = translateToHindi('I like tea')
    expect(result.text.length).toBeGreaterThan(0)
    expect(result.quality).toBe('Approx')
  })
})
