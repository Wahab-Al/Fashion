import axiosInstance from './axiosInstance'

export const getProductRecords = (data) => {
  if (Array.isArray(data)) return data

  const possibleLists = [
    data?.products,
    data?.results,
    data?.items,
    data?.data?.products,
    data?.data?.results,
    data?.data?.items,
    data?.data
  ]

  return possibleLists.find(Array.isArray) ?? []
}

export const getProductRecord = (data) => {
  const record = data?.data ?? data
  return Array.isArray(record) ? record[0] ?? null : record ?? null
}

export const getProducts = ({ signal } = {}) =>
  axiosInstance.get('/products', { signal })

export const searchProducts = (query, { signal } = {}) =>
  axiosInstance.get('/products', {
    params: { search: query },
    signal
  })

export const getProductBySlug = (slug, { signal } = {}) =>
  axiosInstance.get(`/products/slug/${encodeURIComponent(slug)}`, { signal })
