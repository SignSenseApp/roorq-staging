/**
 * Generates lightweight card + detail variants from full-size product WebPs.
 * Run: node scripts/optimize-product-images.mjs
 */
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.join(process.cwd(), 'public', 'products', 'prod-24')
const CARD_DIR = path.join(ROOT, 'card')
const DETAIL_DIR = path.join(ROOT, 'detail')

const CARD_WIDTH = 640
const DETAIL_WIDTH = 1200
const CARD_QUALITY = 72
const DETAIL_QUALITY = 78

const optimize = async () => {
  await mkdir(CARD_DIR, { recursive: true })
  await mkdir(DETAIL_DIR, { recursive: true })

  const files = (await readdir(ROOT)).filter((file) => file.endsWith('.webp'))
  let cardBytes = 0
  let detailBytes = 0

  for (const file of files) {
    const input = path.join(ROOT, file)
    const cardOut = path.join(CARD_DIR, file)
    const detailOut = path.join(DETAIL_DIR, file)

    const cardBuffer = await sharp(input)
      .rotate()
      .resize({ width: CARD_WIDTH, withoutEnlargement: true })
      .webp({ quality: CARD_QUALITY, effort: 4 })
      .toBuffer()

    const detailBuffer = await sharp(input)
      .rotate()
      .resize({ width: DETAIL_WIDTH, withoutEnlargement: true })
      .webp({ quality: DETAIL_QUALITY, effort: 4 })
      .toBuffer()

    await sharp(cardBuffer).toFile(cardOut)
    await sharp(detailBuffer).toFile(detailOut)

    cardBytes += cardBuffer.length
    detailBytes += detailBuffer.length
    console.log(`optimized ${file}`)
  }

  console.log(
    `\nDone: ${files.length} files -> card ~${(cardBytes / 1024 / 1024).toFixed(1)}MB, detail ~${(detailBytes / 1024 / 1024).toFixed(1)}MB`
  )
}

optimize().catch((error) => {
  console.error(error)
  process.exit(1)
})
