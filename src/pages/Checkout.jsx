import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Checkout({ cart, clearCart }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const subtotal = cart.reduce((s, p) => s + (p.price * (1 - (p.discountPercentage || 0) / 100)) * (p.qty || 0), 0)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    // simulate API call
    setTimeout(() => {
      setLoading(false)
      clearCart()
      navigate('/', { replace: true })
      alert(`Thanks ${name || 'customer'} — your order of $${subtotal.toFixed(2)} is placed.`)
    }, 900)
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      <form onSubmit={submit} className="grid grid-cols-1 gap-3">
        <input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="p-2 border rounded" />
        <input required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" className="p-2 border rounded" />
        <textarea required value={address} onChange={e => setAddress(e.target.value)} placeholder="Shipping address" className="p-2 border rounded" rows={4} />

        <div className="mt-4">
          <div>Order total: <strong>${subtotal.toFixed(2)}</strong></div>
        </div>

        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={loading || cart.length === 0} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">
            {loading ? 'Placing order…' : 'Place Order'}
          </button>
          <button type="button" onClick={() => navigate('/cart')} className="px-4 py-2 border rounded">Back to cart</button>
        </div>
      </form>
    </div>
  )
}
