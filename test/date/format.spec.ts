import { describe, expect, it } from 'vitest'
import format from '../../src/date/format'
import padStart from '../../src/_internal/padStart'

describe('date/format', () => {
  it('should throw error if the first parameter is not one of number or string or Date object', () => {
    expect(() => {
      // @ts-ignore
      format()
    }).to.throw()
  })

  it('should return date.toString if the second parameter is not passed', () => {
    const now = new Date()
    expect(format(now)).to.equal(now.toString())
  })

  it('should be as the timestamp value if the first parameter is a number', () => {
    const value = 0
    const date = new Date(value)
    const hours = padStart(date.getHours(), 2, '0')
    const minutes = padStart(date.getMinutes(), 2, '0')
    expect(format(0, 'YYYY-MM-DDTHH:mm:ss.SSSZ')).to.equal(`1970-01-01T${hours}:${minutes}:00.000Z`)
  })

  it('should be as the timestamp value if the first parameter is a parsable date string', () => {
    const values = ['1970-01-01', 'January 1, 1970 00:00:00']
    for (const value of values) {
      const date = new Date(value)
      expect(format(value, 'YYYY-MM-DDTHH:mm:ss.SSSZ', true)).to.equal(date.toISOString())
    }
  })

  it('should return the expected format string if the first parameter is a Date object', () => {
    const date = new Date('1970-01-01T00:00:00.000Z')
    const hours = padStart(date.getHours(), 2, '0')
    const minutes = padStart(date.getMinutes(), 2, '0')
    expect(format(date, 'YYYY-MM-DDTHH:mm:ss.SSSZ')).to.equal(
      `1970-01-01T${hours}:${minutes}:00.000Z`,
    )
  })

  it('should return the UTC format string if the third paramter is truth value', () => {
    const date = new Date('1970-01-01T00:00:00.000Z')
    expect(format(date, 'YYYY-MM-DDTHH:mm:ss.SSSZ', true)).to.equal('1970-01-01T00:00:00.000Z')
  })

  it('should start the month from 1', () => {
    expect(format(new Date(1970, 0, 1, 13, 1, 1), 'YYYY-M-D h:m:s')).to.equal('1970-1-1 1:1:1')
    expect(format(new Date(2026, 11, 24), 'M/D/YY')).to.equal('12/24/26')
  })

  it('should use 12 for noon and midnight in the 12-hour clock', () => {
    expect(format(new Date(2026, 0, 1, 0, 5), 'h:mm A')).to.equal('12:05 AM')
    expect(format(new Date(2026, 0, 1, 12, 5), 'hh:mm A')).to.equal('12:05 PM')
  })

  it('should not replace the letters of am and pm', () => {
    expect(format(new Date(2026, 0, 1, 9, 5), 'h:mm a')).to.equal('9:05 am')
    expect(format(new Date(2026, 0, 1, 21, 5), 'h:mm a')).to.equal('9:05 pm')
  })

  it('should cut or fill the fractional seconds', () => {
    const date = new Date(2026, 0, 1, 0, 0, 7, 89)
    expect(format(date, 's.S s.SS s.SSS s.SSSS')).to.equal('7.0 7.08 7.089 7.0890')
  })
})
