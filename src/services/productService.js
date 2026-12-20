import { httpClient } from './httpClient'
import { toProduct } from '@/domain/product'

/**
 * The API is not consistent about its envelope, so unwrap defensively
 * in exactly one place instead of at every call site.
 */
export function unwrapList(data) {
  if (Array.isArray(data)) return data
  const candidates = [
    data?.products, data?.results, data?.items,
    data?.data?.products, data?.data?.results, data?.data?.items, data?.data,
  ]
  return candidates.find(Array.isArray) ?? []
}

export function unwrapOne(data) {
  const record = data?.data ?? data
  return Array.isArray(record) ? (record[0] ?? null) : (record ?? null)
}

export async function fetchProducts({ signal } = {}) {
  const { data } = await httpClient.get('/products', { signal })
  return unwrapList(data).map((raw, index) => toProduct(raw, index))
}

export async function searchProducts(query, { signal } = {}) {
  const { data } = await httpClient.get('/products', { params: { search: query }, signal })
  return unwrapList(data).map((raw, index) => toProduct(raw, index))
}

export async function fetchProductBySlug(slug, { signal } = {}) {
  const { data } = await httpClient.get(`/products/slug/${encodeURIComponent(slug)}`, { signal })
  const record = unwrapOne(data)
  return record ? toProduct(record) : null
}
