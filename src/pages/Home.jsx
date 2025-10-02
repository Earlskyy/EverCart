import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api'
import ProductCard from '../components/ProductCard'
import SearchFilters from '../components/SearchFilters'
import Pagination from '../components/Pagination'

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(0)
  const [limit] = useState(12)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filters])

  async function load() {
    setLoading(true)
    try {
      const skip = page * limit
      const data = await fetchProducts({ limit, skip, q: filters.q || '', category: filters.category || '' })
      let list = data.products || []

      // client-side filters
      if (filters.minPrice != null) list = list.filter(p => p.price >= filters.minPrice)
      if (filters.maxPrice != null) list = list.filter(p => p.price <= filters.maxPrice)

      // sorting
      if (filters.sort === 'price-asc') list = list.sort((a, b) => a.price - b.price)
      if (filters.sort === 'price-desc') list = list.sort((a, b) => b.price - a.price)
      if (filters.sort === 'rating-desc') list = list.sort((a, b) => b.rating - a.rating)

      setProducts(list)
      setTotal(data.total ?? list.length)
    } catch (err) {
      console.error(err)
      setProducts([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  function onSearch(newFilters) {
    setFilters(newFilters)
    setPage(0)
  }

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Filters */}
      <aside className="w-full md:w-1/4">
        <SearchFilters onSearch={onSearch} defaultValues={filters} />
      </aside>

      {/* Products */}
      <section className="flex-1">
        <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h2 className="text-2xl font-bold">Products</h2>
          <div className="text-sm text-gray-500">
            Showing {products.length} of ~{total}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-4 bg-white rounded shadow h-56 animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white p-6 rounded shadow">No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map(p => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          page={page}
          total={total}
          limit={limit}
          onPrev={() => setPage(p => Math.max(0, p - 1))}
          onNext={() => setPage(p => p + 1)}
          onFirst={() => setPage(0)}
          onLast={() => setPage(Math.max(0, Math.ceil(total / limit) - 1))}
          disablePrev={page === 0}
          disableNext={products.length < limit}
        />
      </section>
    </div>
  )
}
