import padStart from '../_internal/padStart'
import isDate from '../lang/isDate'
import isNumber from '../lang/isNumber'
import isString from '../lang/isString'

const dateFormat = (date: number | string | Date, format?: string, isUTC?: boolean): string => {
  if (!isNumber(date) && !isString(date) && !isDate(date)) {
    throw new Error(
      'The first parameter should be a number, a parsable date string or a Date object',
    )
  }

  let d: Date

  if (isNumber(date) || isString(date)) {
    d = new Date(date)
  } else {
    d = date as Date
  }

  if (!isString(format)) {
    return d.toString()
  }

  const year = isUTC ? d.getUTCFullYear() : d.getFullYear()
  const month = isUTC ? d.getUTCMonth() : d.getMonth()
  const day = isUTC ? d.getUTCDate() : d.getDate()
  const hour = isUTC ? d.getUTCHours() : d.getHours()
  const hour12 = hour % 12 || 12
  const amOrPm = hour < 12 ? 'AM' : 'PM'
  const minute = isUTC ? d.getUTCMinutes() : d.getMinutes()
  const second = isUTC ? d.getUTCSeconds() : d.getSeconds()
  const millisecond = isUTC ? d.getUTCMilliseconds() : d.getMilliseconds()

  // Replace all tokens in one pass, so that the output of a token isn't taken for another token
  return (format as string).replace(/Y+|M+|D+|H+|h+|A+|a+|m+|s+|S+/g, (token) => {
    switch (token) {
      case 'YYYY':
        return String(year)
      case 'YY':
        return String(year).slice(-2)
      case 'MM':
        return padStart(month + 1, 2, '0')
      case 'M':
        return String(month + 1)
      case 'DD':
        return padStart(day, 2, '0')
      case 'D':
        return String(day)
      case 'HH':
        return padStart(hour, 2, '0')
      case 'H':
        return String(hour)
      case 'hh':
        return padStart(hour12, 2, '0')
      case 'h':
        return String(hour12)
      case 'A':
        return amOrPm
      case 'a':
        return amOrPm.toLowerCase()
      case 'mm':
        return padStart(minute, 2, '0')
      case 'm':
        return String(minute)
      case 'ss':
        return padStart(second, 2, '0')
      case 's':
        return String(second)
      default:
        // One or more S: fractional seconds. Any other length is left as it is.
        return token[0] === 'S'
          ? padStart(millisecond, 3, '0').padEnd(token.length, '0').slice(0, token.length)
          : token
    }
  })
}

export default dateFormat
