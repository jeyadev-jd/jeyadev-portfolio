const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "2026-10-18" -> "18 Oct 2026". Fixed format, no locale: same output on server and client.
export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return d ? `${d} ${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${y}`
}

export const year = (iso) => iso.slice(0, 4)

// Minutes to read an article at about 220 words a minute.
export function readTime(a) {
  const text = JSON.stringify([a.sections, a.faq ?? []])
  return Math.max(1, Math.round(text.split(/\s+/).length / 220))
}

// "3:25" + "18:24" ... -> total minutes.
export function totalMinutes(lengths) {
  const secs = lengths.reduce((s, l) => {
    const parts = l.split(':').map(Number)
    return s + parts.reduce((acc, n) => acc * 60 + n, 0)
  }, 0)
  return Math.round(secs / 60)
}

// Section heading -> anchor id.
export const anchor = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
