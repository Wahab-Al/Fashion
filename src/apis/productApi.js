import axiosInstance from './axiosInstance'

export const searchProducts = (query, { signal } = {}) =>
  axiosInstance.get('/products', {
    params: { search: query },
    signal
  })
