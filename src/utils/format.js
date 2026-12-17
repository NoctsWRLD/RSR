export function formatPrice(price) {
  return `${Number(price).toLocaleString('sl-SI')} €`
}

export function formatDuration(minutes) {
  return `${minutes} min`
}
