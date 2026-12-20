const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

/** Prices were rendered as `12€`, `$12` and `12` depending on the page. */
export const formatPrice = (value) => euro.format(Number(value) || 0)
