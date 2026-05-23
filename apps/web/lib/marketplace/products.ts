type ProductCondition = 'like_new' | 'good' | 'fair' | 'well_loved'

export type CuratedProduct = {
  id: string
  slug: string
  name: string
  title: string
  brand: string
  price: number
  originalPrice: number
  retail_price: number
  images: string[]
  image_url: string
  category: string
  size: string
  condition: ProductCondition
  description: string
  available: boolean
  is_active: boolean
  approval_status: 'approved'
  stock_quantity: number
  reserved_quantity: number
  is_sold: boolean
  material: string
  color: string
  vendor_id: null
}

const PRODUCT_NAMES = [
  'Stone Vintage Tee',
  'Electric Panel Top',
  'Wine Knit Crew',
  'Floral Mesh Blouse',
  'Striped Linen Shirt',
  'Olive Cami Top',
  'Graphite Relaxed Tee',
  'Blush Flutter Top',
  'Aqua Everyday Tee',
  'Hot Pink Sleeveless Top',
  'Plaid Mini Dress',
  'Candy Bow Top',
  'Retro Stripe Tee',
  'Ivory Soft Top',
  'Bloom Print Tee',
  'Midnight Basic Tee',
  'Noir Tailored Top',
  'Ink V-Neck Tee',
  'Classic Navy Layer',
  'Chocolate Minimal Top',
  'Moss Casual Top',
  'Maroon Urban Tee',
  'Sage Core Tee',
  'Rose Street Top',
  'Charcoal Daily Tee',
  'Soft Grey Lounge Top',
  'Deep Plum Tee',
  'Cream Everyday Layer',
]

const BRANDS = ['Roorq Archive', 'Vintage Club', 'Street Story', 'Studio Thrift']
const CATEGORIES = ['t-shirt', 'tops', 'dress', 'knitwear']
const SIZES = ['XS', 'S', 'M', 'L']
const CONDITIONS: ProductCondition[] = ['like_new', 'good', 'good', 'fair']

const productNumber = (index: number) => String(index).padStart(2, '0')

const detailBase = (index: number) => {
  const number = productNumber(index)
  return `/products/prod-24/detail/prod-${number}`
}

const cardBase = (index: number) => {
  const number = productNumber(index)
  return `/products/prod-24/card/prod-${number}`
}

const getProductImages = (index: number): string[] => {
  const base = detailBase(index)
  const images = [`${base}-front.webp`, `${base}-back.webp`]

  if (index !== 7) {
    images.push(`${base}-closeup.webp`)
  }

  if (index === 26) {
    images.push(`${base}.webp`)
  } else if (index !== 20 && index !== 25) {
    images.push(`${base}-tag.webp`)
  }

  return images
}

export const getProductCardImage = (index: number) => `${cardBase(index)}-front.webp`

const buildCuratedProduct = (index: number): CuratedProduct => {
  const number = productNumber(index)
  const images = getProductImages(index)
  const price = 1199 + index * 90

  return {
    id: `curated-prod-${number}`,
    slug: `prod-${number}`,
    name: PRODUCT_NAMES[index - 1] ?? `Curated Product ${number}`,
    title: PRODUCT_NAMES[index - 1] ?? `Curated Product ${number}`,
    brand: BRANDS[(index - 1) % BRANDS.length],
    price,
    originalPrice: price + 700,
    retail_price: price + 700,
    images,
    image_url: getProductCardImage(index),
    category: CATEGORIES[(index - 1) % CATEGORIES.length],
    size: SIZES[(index - 1) % SIZES.length],
    condition: CONDITIONS[(index - 1) % CONDITIONS.length],
    description:
      'Curated vintage piece from the Roorq drop. Includes front, back, close-up, and tag shots where available for confident buying.',
    available: true,
    is_active: true,
    approval_status: 'approved',
    stock_quantity: 1,
    reserved_quantity: 0,
    is_sold: false,
    material: 'Not specified',
    color: 'Mixed',
    vendor_id: null,
  }
}

export const curatedProducts: CuratedProduct[] = Array.from({ length: 28 }, (_, idx) =>
  buildCuratedProduct(idx + 1)
)

export const ACTIVE_LISTING_COUNT = curatedProducts.length

export const findCuratedProductBySlugOrId = (idOrSlug: string) =>
  curatedProducts.find((product) => product.id === idOrSlug || product.slug === idOrSlug) ?? null

export type CuratedProductFilters = {
  category?: string
  brand?: string
  search?: string
  size?: string
  condition?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  sort?: string
}

export const filterCuratedProducts = (
  products: CuratedProduct[],
  filters: CuratedProductFilters
): CuratedProduct[] => {
  const search = filters.search?.trim().toLowerCase() ?? ''
  let result = products.filter((product) => {
    if (filters.category && filters.category !== 'sale' && product.category !== filters.category) {
      return false
    }
    if (filters.category === 'sale' && product.originalPrice <= product.price) {
      return false
    }
    if (filters.brand && !product.brand.toLowerCase().includes(filters.brand.toLowerCase())) {
      return false
    }
    if (filters.size && product.size !== filters.size) {
      return false
    }
    if (filters.condition && product.condition !== filters.condition) {
      return false
    }
    if (filters.minPrice && filters.minPrice > 0 && product.price < filters.minPrice) {
      return false
    }
    if (filters.maxPrice && filters.maxPrice > 0 && product.price > filters.maxPrice) {
      return false
    }
    if (filters.inStockOnly && product.stock_quantity - product.reserved_quantity <= 0) {
      return false
    }
    if (search) {
      const haystack = `${product.name} ${product.title} ${product.brand} ${product.description}`.toLowerCase()
      if (!haystack.includes(search)) {
        return false
      }
    }
    return true
  })

  switch (filters.sort) {
    case 'price_asc':
      result = [...result].sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      result = [...result].sort((a, b) => b.price - a.price)
      break
    case 'bestsellers':
    case 'newest':
    default:
      result = [...result].sort((a, b) => b.slug.localeCompare(a.slug))
      break
  }

  return result
}

export const paginateCuratedProducts = <T>(products: T[], page: number, pageSize: number) => {
  const totalResults = products.length
  const totalPages = Math.max(1, Math.ceil(totalResults / pageSize))
  const safePage = Math.min(Math.max(page, 1), totalPages)
  const from = (safePage - 1) * pageSize

  return {
    items: products.slice(from, from + pageSize),
    totalResults,
    totalPages,
    currentPage: safePage,
  }
}
