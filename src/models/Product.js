/**
 * Product view model used by the search results page.
 * It normalizes the API's product fields into the names used by the UI.
 */
export default class Product {
  constructor({ id, title, image, price, slug, description, source }) {
    this.id = id
    this.title = title
    this.main = image
    this.price = price
    this.slug = slug
    this.description = description
    this.source = source
  }

  static fromApi(product, index = 0) {
    product = product && typeof product === 'object' ? product : {}
    const images = Array.isArray(product.images) ? product.images : []
    const image = product.main
      ?? product.image
      ?? product.imageUrl
      ?? product.image_url
      ?? product.img_url
      ?? product.thumbnail
      ?? product.thumbnailUrl
      ?? images[0]
      ?? ''
    const id = product.id ?? product._id ?? product.slug ?? `search-result-${index}`

    return new Product({
      id,
      title: product.title ?? product.name ?? product.productName ?? '',
      image: typeof image === 'string' ? image : image?.url ?? image?.src ?? image?.secure_url ?? '',
      price: product.price ?? product.salePrice ?? 0,
      slug: product.slug ?? product.id ?? product._id ?? '',
      description: product.description ?? '',
      source: product
    })
  }

  matches(query) {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    const searchableText = `${this.title} ${this.description}`.toLocaleLowerCase()
    return searchableText.includes(normalizedQuery)
  }
}
