// Safe way to read text from a request body.
export function readString(
  value: unknown,
  max: number,
  label: string,
  options: { trim?: boolean } = {},
): string {
  if (value === undefined || value === null || value === '') return ''
  if (typeof value !== 'string') {
    throw createError({ statusCode: 400, statusMessage: `${label} is not valid.` })
  }
  const text = options.trim === false ? value : value.trim()
  if (text.length > max) {
    throw createError({ statusCode: 400, statusMessage: `${label} is too long.` })
  }
  return text
}