import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import CartPage from './pages/CartPage'
import Checkout from './pages/Checkout'
import { loadCartFromStorage, saveCartToStorage } from './utils/cartStorage'

export default function App() {
  const [cart, setCart] = useState([])

  // load cart once
  useEffect(() => {
    const saved = loadCartFromStorage()
    if (saved) setCart(saved)
  }, [])

  // helpers
  function addToCart(product, qty = 1) {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id)
      let next
      if (exists) {
        next = prev.map(p =>
          p.id === product.id
            ? { ...p, qty: Math.min((p.qty || 0) + qty, product.stock || 9999) }
            : p
        )
      } else {
        next = [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            discountPercentage: product.discountPercentage || 0,
            thumbnail: product.thumbnail || product.images?.[0],
            qty: qty,
            stock: product.stock || 9999
          }
        ]
      }
      saveCartToStorage(next)
      return next
    })
  }

  function updateQty(productId, qty) {
    setCart(prev => {
      const next = prev.map(p =>
        p.id === productId ? { ...p, qty: Math.max(1, qty) } : p
      )
      saveCartToStorage(next)
      return next
    })
  }

  function removeFromCart(productId) {
    setCart(prev => {
      const next = prev.filter(p => p.id !== productId)
      saveCartToStorage(next)
      return next
    })
  }

  function clearCart() {
    setCart([])
    saveCartToStorage([])
  }

  const totalItems = cart.reduce((s, p) => s + (p.qty || 0), 0)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
          <img
            src="/EverCartLogo.png"
            alt="EverCart Logo"
            className="w-8 h-8 object-contain rounded"
          />
          <span className="text-2xl font-extrabold tracking-tight text-white hover:text-yellow-300 transition">
            EverCart
          </span>
        </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-white hover:text-yellow-300 transition"
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="relative text-sm font-medium text-white hover:text-yellow-300 transition"
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full shadow">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route
            path="/product/:id"
            element={<ProductDetails addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                updateQty={updateQty}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} clearCart={clearCart} />}
          />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 mt-12">
        <div className="container mx-auto px-6 py-8 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} <span className="font-semibold text-white">EverCart</span>. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
