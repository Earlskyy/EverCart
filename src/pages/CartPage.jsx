import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function CartPage({ cart, updateQty, removeFromCart }) {
  const navigate = useNavigate()
  const subtotal = cart.reduce((s, p) => {
    const final = p.price * (1 - (p.discountPercentage || 0) / 100)
    return s + final * (p.qty || 0)
  }, 0)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cart Items */}
      <div className="lg:col-span-2 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>

        {cart.length === 0 && (
          <div>
            Your cart is empty — <Link to="/" className="text-blue-600 hover:underline">browse products</Link>
          </div>
        )}

        {cart.map(item => {
          const final = (item.price * (1 - (item.discountPercentage || 0) / 100)).toFixed(2)
          return (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 border-b py-4"
            >
              {/* Thumbnail */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-24 h-24 object-cover rounded"
              />

              {/* Details */}
              <div className="flex-1">
                <div className="font-semibold">{item.title}</div>
                <div className="text-sm text-gray-500">${final} each</div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    value={item.qty}
                    min={1}
                    max={item.stock}
                    onChange={e => updateQty(item.id, Number(e.target.value))}
                    className="w-20 p-1 border rounded"
                  />
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="font-bold text-right sm:min-w-[80px]">
                ${(final * item.qty).toFixed(2)}
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <aside className="bg-white p-4 rounded shadow h-fit">
        <div className="text-lg">
          Subtotal: <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <div className="mt-4">
          <button
            onClick={() => navigate('/checkout')}
            disabled={cart.length === 0}
            className="w-full px-3 py-2 bg-green-600 text-white rounded disabled:opacity-50"
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  )
}
