import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../services/api'

export default function ProductDetails({ addToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [mainImage, setMainImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState(false) // ✅ track button state

  useEffect(() => {
    setLoading(true)
    fetchProductById(id)
      .then(p => {
        setProduct(p)
        setMainImage(p.thumbnail || p.images?.[0] || null)
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center py-10">Loading product...</div>
  if (!product) return <div className="text-center py-10">Product not found</div>

  const finalPrice = (product.price * (1 - (product.discountPercentage || 0) / 100)).toFixed(2)

  function handleAdd() {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500) // reset after 1.5s
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Left: Images */}
      <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">
        <div className="w-full h-96 bg-gray-100 rounded-lg overflow-hidden mb-4">
          {mainImage ? (
            <img
              src={mainImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : null}
        </div>

        <div className="grid grid-cols-4 gap-3">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setMainImage(img)}
              className={`h-20 rounded-lg overflow-hidden border-2 transition ${
                mainImage === img ? 'border-blue-500' : 'border-transparent'
              }`}
            >
              <img
                src={img}
                alt={`img-${i}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <h1 className="text-3xl mt-6 font-bold text-gray-900">{product.title}</h1>
        <p className="mt-3 text-gray-700 leading-relaxed">{product.description}</p>

        <div className="mt-4 text-sm text-gray-600">
          <span className="font-medium">Brand:</span> {product.brand} •{' '}
          <span className="font-medium">Category:</span> {product.category}
        </div>
        <div className="mt-2 text-sm text-yellow-600">⭐ {product.rating}</div>
      </div>

      {/* Right: Purchase Info */}
      <aside className="bg-white p-6 rounded-xl shadow flex flex-col justify-between">
        <div>
          <div className="text-2xl font-bold text-blue-600">${finalPrice}</div>
          {product.discountPercentage ? (
            <div className="text-sm text-gray-400 line-through">
              ${product.price}
            </div>
          ) : null}

          <div className="mt-5 flex items-center gap-3">
            <input
              type="number"
              value={qty}
              min={1}
              max={product.stock}
              onChange={e => setQty(Math.max(1, Number(e.target.value)))}
              className="w-20 p-2 border rounded-lg text-center"
            />
            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`flex-1 px-4 py-2 rounded-lg text-white font-medium transition ${
                added
                  ? 'bg-green-500'
                  : product.stock === 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {added ? 'Added ✓' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>

          <div className="mt-6 text-sm space-y-1">
            <div>
              <span className="font-medium">Discount:</span>{' '}
              {product.discountPercentage || 0}%
            </div>
            <div>
              <span className="font-medium">Delivery:</span> Free Delivery Voucher
            </div>
            <div
              className={`${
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
      </aside>
    </div>
  )
}
