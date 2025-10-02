import React, { useEffect, useState } from 'react'
import { fetchCategories } from '../services/api'

export default function SearchFilters({ onSearch, defaultValues = {} }) {
  const [q, setQ] = useState(defaultValues.q || '')
  const [category, setCategory] = useState(defaultValues.category || '')
  const [sort, setSort] = useState(defaultValues.sort || '')
  const [minPrice, setMinPrice] = useState(defaultValues.minPrice || '')
  const [maxPrice, setMaxPrice] = useState(defaultValues.maxPrice || '')

  const [categories, setCategories] = useState([])
  const [loadingCats, setLoadingCats] = useState(false)

  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)

  // Fetch categories once
  useEffect(() => {
    setLoadingCats(true)
    fetchCategories()
      .then(list => {
        const safeCats = Array.isArray(list)
          ? list.map(c => (typeof c === 'string' ? c : c.name || JSON.stringify(c)))
          : []
        setCategories(safeCats)
      })
      .catch(() => setCategories([]))
      .finally(() => setLoadingCats(false))
  }, [])

  // Run search
  function apply() {
    onSearch({
      q: q.trim(),
      category,
      sort,
      minPrice: minPrice === '' ? null : Number(minPrice),
      maxPrice: maxPrice === '' ? null : Number(maxPrice)
    })
    setShowSuggestions(false)
  }

  // Reset filters
  function reset() {
    setQ('')
    setCategory('')
    setSort('')
    setMinPrice('')
    setMaxPrice('')
    setSuggestions([])
    onSearch({})
  }

  // Fetch live product suggestions from DummyJSON
  async function handleSearchInput(value) {
    setQ(value)

    if (value.length > 1) {
      setLoadingSuggestions(true)
      try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${value}`)
        const data = await res.json()
        const products = (data.products || []).map(p => ({
          id: p.id,
          label: p.title
        }))
        setSuggestions(products.slice(0, 8)) // show up to 8
        setShowSuggestions(true)
      } catch (e) {
        setSuggestions([])
      } finally {
        setLoadingSuggestions(false)
      }
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  // Select suggestion (fills input and applies search immediately)
  function selectSuggestion(s) {
    setQ(s)
    setShowSuggestions(false)
    onSearch({
      q: s,
      category,
      sort,
      minPrice: minPrice === '' ? null : Number(minPrice),
      maxPrice: maxPrice === '' ? null : Number(maxPrice)
    })
  }

  return (
    <div className="bg-white p-4 rounded shadow space-y-3 relative">
      {/* Search input with live suggestions */}
      <div className="relative">
        <input
          value={q}
          onChange={e => handleSearchInput(e.target.value)}
          onFocus={() => q && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder="Search products..."
          className="w-full p-2 border rounded"
        />

        {showSuggestions && (
          <ul className="absolute z-10 bg-white border rounded shadow mt-1 w-full max-h-48 overflow-y-auto">
            {loadingSuggestions ? (
              <li className="p-2 text-gray-500">Searching...</li>
            ) : suggestions.length > 0 ? (
              suggestions.map(s => (
                <li
                  key={s.id}
                  onClick={() => selectSuggestion(s.label)}
                  className="p-2 hover:bg-blue-100 cursor-pointer"
                >
                  {s.label}
                </li>
              ))
            ) : (
              <li className="p-2 text-gray-500">No results</li>
            )}
          </ul>
        )}
      </div>

      {/* Category + sort filters */}
      <div className="grid grid-cols-2 gap-2">
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All categories</option>
          {loadingCats ? (
            <option>Loading...</option>
          ) : (
            categories.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))
          )}
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Sort</option>
          <option value="price-asc">Price: low → high</option>
          <option value="price-desc">Price: high → low</option>
          <option value="rating-desc">Rating: high → low</option>
        </select>
      </div>

      {/* Price range */}
      <div className="flex gap-2">
        <input
          value={minPrice}
          onChange={e => setMinPrice(e.target.value)}
          placeholder="Min"
          className="p-2 border rounded w-1/2"
        />
        <input
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
          placeholder="Max"
          className="p-2 border rounded w-1/2"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 justify-between">
        <button onClick={reset} className="px-3 py-1 border rounded">
          Reset
        </button>
        <button onClick={apply} className="px-3 py-1 bg-blue-600 text-white rounded">
          Apply
        </button>
      </div>
    </div>
  )
}
