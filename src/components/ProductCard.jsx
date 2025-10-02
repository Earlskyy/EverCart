import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function formatFinalPrice(product) {
  const discount = product.discountPercentage || 0
  const final = product.price * (1 - discount / 100)
  return final.toFixed(2)
}

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false)
  const image = product.thumbnail || (product.images && product.images[0]) || ''
  const finalPrice = formatFinalPrice(product)

  function handleAdd() {
    onAdd(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500) // reset after 1.5s
  }

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition flex flex-col overflow-hidden">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative group">
        <div className="w-full h-48 bg-gray-100 overflow-hidden">
          <img
            src={image}
            alt={product.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-gray-900 line-clamp-1 hover:text-blue-600 transition">
              {product.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        </div>

        {/* Price & Action */}
        <div className="mt-3 flex items-end justify-between">
          {/* Price + Discount + Rating */}
          <div>
            <div className="text-lg font-bold text-blue-600">${finalPrice}</div>
            {product.discountPercentage ? (
              <div className="text-xs text-gray-400 line-through">${product.price}</div>
            ) : null}
            <div className="text-xs text-yellow-600">⭐ {product.rating}</div>
          </div>

          {/* Add Button + Stock */}
          <div className="flex flex-col items-end gap-1">
            <button
              onClick={handleAdd}
              disabled={added || product.stock === 0}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                added
                  ? 'bg-green-500 text-white'
                  : product.stock === 0
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {added ? 'Added ✓' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            <div
              className={`text-xs ${
                product.stock > 10
                  ? 'text-green-600'
                  : product.stock > 0
                  ? 'text-orange-500'
                  : 'text-red-600'
              }`}
            >
              {product.stock > 10
                ? `${product.stock} in stock`
                : product.stock > 0
                ? `Low stock: ${product.stock}`
                : 'Out of stock'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
