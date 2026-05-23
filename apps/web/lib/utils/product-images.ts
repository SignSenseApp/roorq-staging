const PROD24_PREFIX = '/products/prod-24/'
const PROD24_CARD_PREFIX = '/products/prod-24/card/'
const PROD24_DETAIL_PREFIX = '/products/prod-24/detail/'

export const toProductCardImage = (url: string) => {
  if (!url.includes(PROD24_PREFIX) || url.includes('/card/') || url.includes('/detail/')) {
    return url
  }
  return url.replace(PROD24_PREFIX, PROD24_CARD_PREFIX)
}

export const toProductDetailImage = (url: string) => {
  if (!url.includes(PROD24_PREFIX) || url.includes('/card/') || url.includes('/detail/')) {
    return url
  }
  return url.replace(PROD24_PREFIX, PROD24_DETAIL_PREFIX)
}

export const toProductDetailImages = (images: string[]) => images.map(toProductDetailImage)
