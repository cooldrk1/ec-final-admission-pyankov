export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatPrice(n) {
  return n.toLocaleString('ru-RU')
}

export const phoneRe = /^\+?[0-9\s()-]{9,16}$/
export const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
