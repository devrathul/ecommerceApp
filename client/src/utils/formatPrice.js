const formatPrice = (price) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: import.meta.env.VITE_CURRENCY || 'USD',
  }).format(price || 0)

export default formatPrice
