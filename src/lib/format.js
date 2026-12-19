export const egp = (n) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(n)

export const DELIVERY_FEE = 25
export const FREE_DELIVERY_OVER = 300

export function cartTotals(items) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE
  return { subtotal, delivery, total: subtotal + delivery }
}

export function ageLabel(months) {
  if (months < 24) return `${months} month${months === 1 ? "" : "s"}`
  const years = Math.floor(months / 12)
  return `${years} year${years === 1 ? "" : "s"}`
}
