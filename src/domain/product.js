import { env } from '@/config/env'

const normalizeImage = (image) => {
  const source = typeof image === 'string'
    ? image
    : (image?.url ?? image?.src ?? image?.secure_url ?? '')

  // Product media is hosted by Fashion-API, not by the Vite storefront.
  return source.startsWith('/') && !source.startsWith('//') ? `${env.apiOrigin}${source}` : source
}

const parseImageList = (value) => {
  if (Array.isArray(value)) return value.map(normalizeImage).filter(Boolean)
  if (typeof value !== 'string' || !value.trim()) return []

  try {
    const parsed = JSON.parse(value)
    if (Array.isArray(parsed)) return parsed.map(normalizeImage).filter(Boolean)
  } catch {
    // Older product records may store a single secondary image as plain text.
  }
  return [value.trim()]
}

/**
 * Product view-model: maps the Fashion-API product fields to the fields
 * the storefront renders. A plain factory instead of a class - the UI
 * only ever reads properties, it never needs behaviour on the object.
 */
export function toProduct(raw, index = 0) {
  const record = raw && typeof raw === 'object' ? raw : {}
  const gallery = parseImageList(record.subs ?? record.sub_img_url ?? record.images)
  const main = normalizeImage(
    record.main ?? record.image ?? record.imageUrl ?? record.image_url
    ?? record.img_url ?? record.thumbnail ?? record.thumbnailUrl ?? record.images?.[0],
  )
  const subs = gallery.length ? [...gallery] : [main]
  while (subs.length < 3) subs.push(subs.at(-1) ?? main)

  return {
    id: record.id ?? record._id ?? record.uuid ?? record.slug ?? `product-${index}`,
    uuid: record.uuid,
    title: record.title ?? record.name ?? record.productName ?? '',
    main,
    price: Number(record.price ?? record.salePrice ?? 0),
    oldPrice: Number(record.oldPrice ?? record.old_price ?? 0),
    rating: Number(record.rating ?? 0),
    subs,
    slug: String(record.slug ?? record.id ?? record._id ?? record.uuid ?? ''),
    description: record.description ?? '',
    numberInStock: Number(record.number_in_stock ?? record.numberInStock ?? 0),
  }
}

export function productMatches(product, query) {
  const normalized = query.trim().toLocaleLowerCase()
  if (!normalized) return true
  return `${product.title} ${product.description}`.toLocaleLowerCase().includes(normalized)
}
