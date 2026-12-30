export interface TextPart {
  text: string
  match: boolean
}

export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase()
}

/** Splits text into matching / non-matching parts (case-insensitive, literal). */
export function splitByQuery(text: string, query: string): TextPart[] {
  const q = query.trim()
  if (!q) return [{ text, match: false }]
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text
    .split(new RegExp(`(${escaped})`, 'gi'))
    .map((part, i) => ({ text: part, match: i % 2 === 1 }))
    .filter((part) => part.text !== '')
}

/** Returns an excerpt around the first match, or null when there is none. */
export function getMatchExcerpt(text: string, query: string, radius = 60): string | null {
  const q = normalizeQuery(query)
  const index = q ? text.toLowerCase().indexOf(q) : -1
  if (index === -1) return null

  let start = Math.max(0, index - radius)
  let end = Math.min(text.length, index + q.length + radius)
  // Avoid cutting words, without ever cutting into the match
  if (start > 0) {
    const space = text.indexOf(' ', start)
    if (space !== -1 && space < index) start = space + 1
  }
  if (end < text.length) {
    const space = text.lastIndexOf(' ', end)
    if (space >= index + q.length) end = space
  }
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
}
