import { describe, it, expect } from 'vitest'
import { formatSalary, formatRelativeDate, formatDate } from '../../app/utils/format'

describe('formatSalary', () => {
  it('formats USD salary in compact notation', () => {
    const result = formatSalary(120000, 'USD', 'en-US')
    expect(result).toBe('$120K')
  })

  it('formats EUR salary', () => {
    const result = formatSalary(85000, 'EUR', 'de-DE')
    expect(result).toContain('85')
  })

  it('formats GBP salary', () => {
    const result = formatSalary(70000, 'GBP', 'en-US')
    expect(result).toContain('70K')
  })

  it('handles zero', () => {
    const result = formatSalary(0, 'USD', 'en-US')
    expect(result).toBe('$0')
  })
})

describe('formatDate', () => {
  it('formats ISO date to readable string', () => {
    const result = formatDate('2026-04-15T10:00:00.000Z', 'en-US')
    expect(result).toContain('April')
    expect(result).toContain('15')
    expect(result).toContain('2026')
  })

  it('formats date in German', () => {
    const result = formatDate('2026-04-15T10:00:00.000Z', 'de-DE')
    expect(result).toContain('April')
    expect(result).toContain('2026')
  })
})

describe('formatRelativeDate', () => {
  it('returns a string for a recent date', () => {
    const now = new Date()
    const result = formatRelativeDate(now.toISOString(), 'en-US')
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(0)
  })
})
