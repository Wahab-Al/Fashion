const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const apiOrigin = new URL(
  configuredApiUrl,
  globalThis.location?.origin ?? 'http://localhost'
).origin

const normalizeImage = (image) => {
  const source = typeof image === 'string'
    ? image
    : image?.url ?? image?.src ?? image?.secure_url ?? ''

  // Product media is hosted by Fashion-API, not by the Vite storefront.
  return source.startsWith('/') && !source.startsWith('//')
    ? `${apiOrigin}${source}`
    : source
}

const parseImageList = (value) => {
  if (Array.isArray(value)) return value.map(normalizeImage).filter(Boolean)
  if (typeof value !== 'string' || !value.trim()) return []

  try {
    const parsed = JSON.parse(value)
    if (Array.isArray(parsed)) return parsed.map(normalizeImage).filter(Boolean)
  } catch {
    // Older product records may store a single secondary image URL as plain text.
  }

  return [value.trim()]
}

/** Product view model that maps the Fashion-API IProduct fields to storefront fields. */
export default class Product {
  constructor({ id, uuid, title, main, price, oldPrice, rating, subs, slug, description, numberInStock, source }) {
    this.id = id
    this.uuid = uuid
    this.title = title
    this.main = main
    this.price = price
    this.oldPrice = oldPrice
    this.rating = rating
    this.subs = subs
    this.slug = slug
    this.description = description
    this.number_in_stock = numberInStock
    this.source = source
  }

  static fromApi(product, index = 0) {
    const record = product && typeof product === 'object' ? product : {}
    const gallery = parseImageList(record.subs ?? record.sub_img_url ?? record.images)
    const main = normalizeImage(
      record.main
      ?? record.image
      ?? record.imageUrl
      ?? record.image_url
      ?? record.img_url
      ?? record.thumbnail
      ?? record.thumbnailUrl
      ?? record.images?.[0]
    )
    const secondaryImages = gallery.length ? gallery : [main]
    while (secondaryImages.length < 3) secondaryImages.push(secondaryImages.at(-1) ?? main)

    return new Product({
      id: record.id ?? record._id ?? record.uuid ?? record.slug ?? `product-${index}`,
      uuid: record.uuid,
      title: record.title ?? record.name ?? record.productName ?? '',
      main,
      price: Number(record.price ?? record.salePrice ?? 0),
      oldPrice: Number(record.oldPrice ?? record.old_price ?? 0),
      rating: Number(record.rating ?? 0),
      subs: secondaryImages,
      slug: record.slug ?? record.id ?? record._id ?? record.uuid ?? '',
      description: record.description ?? '',
      numberInStock: Number(record.number_in_stock ?? record.numberInStock ?? 0),
      source: record
    })
  }

  matches(query) {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return `${this.title} ${this.description}`.toLocaleLowerCase().includes(normalizedQuery)
  }
}
