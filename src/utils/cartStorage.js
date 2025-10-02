export function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('cart')
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

export function saveCartToStorage(cart) {
  try {
    localStorage.setItem('cart', JSON.stringify(cart))
  } catch (e) {
    // ignore
  }
}
