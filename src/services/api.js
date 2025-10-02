import axios from 'axios'

const API = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000
})

export async function fetchProducts({ limit = 12, skip = 0, q = '', category = '' } = {}) {
  try {
    if (q) {
      const res = await API.get('/products/search', { params: { q, limit, skip } })
      return res.data
    }
    if (category) {
      const res = await API.get(`/products/category/${encodeURIComponent(category)}`, { params: { limit, skip } })
      return res.data
    }
    const res = await API.get('/products', { params: { limit, skip } })
    return res.data
  } catch (err) {
    throw err
  }
}

export async function fetchProductById(id) {
  const res = await API.get(`/products/${id}`)
  return res.data
}

export async function fetchCategories() {
  const res = await API.get('/products/categories')
  return res.data
}
