export const CHECKOUT_TAX_RATE = 0.02

export function getCheckoutTotal(subtotalGhs: number) {
  return Math.round(subtotalGhs * (1 + CHECKOUT_TAX_RATE) * 100) / 100
}

export function getCheckoutTax(subtotalGhs: number) {
  return Math.round((getCheckoutTotal(subtotalGhs) - subtotalGhs) * 100) / 100
}