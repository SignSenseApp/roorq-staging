'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { toProductDetailImage, toProductDetailImages } from '@/lib/utils/product-images'

type ProductImageGalleryProps = {
  images: string[]
  productName: string
}

export default function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const normalizedImages = useMemo(() => toProductDetailImages(images.filter(Boolean)), [images])
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const activeImage = normalizedImages[activeIndex]

  const goToIndex = (index: number) => {
    if (normalizedImages.length === 0) return
    const bounded = (index + normalizedImages.length) % normalizedImages.length
    setActiveIndex(bounded)
  }

  const goNext = () => goToIndex(activeIndex + 1)
  const goPrev = () => goToIndex(activeIndex - 1)

  if (!activeImage) {
    return (
      <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center text-gray-400 font-mono text-sm uppercase tracking-widest">
        No image available
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div
        className="relative aspect-[3/4] overflow-hidden border border-gray-100 bg-gray-50 group"
        onTouchStart={(event) => setTouchStartX(event.changedTouches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          if (touchStartX === null) return
          const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX
          const delta = touchStartX - touchEndX
          if (Math.abs(delta) > 40) {
            if (delta > 0) goNext()
            else goPrev()
          }
          setTouchStartX(null)
        }}
      >
        <Image
          key={activeImage}
          src={activeImage}
          alt={productName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={78}
          priority
        />

        {normalizedImages.length > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur transition hover:bg-black/55"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur transition hover:bg-black/55"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2 py-1 backdrop-blur">
              {normalizedImages.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type="button"
                  aria-label={`Go to image ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    activeIndex === index ? 'bg-white' : 'bg-white/45'
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      {normalizedImages.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {normalizedImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative aspect-square overflow-hidden border transition-colors ${
                activeIndex === index ? 'border-black' : 'border-gray-100 hover:border-gray-300'
              }`}
              aria-label={`Show ${productName} image ${index + 1}`}
            >
              <Image
                src={toProductDetailImage(image)}
                alt={`${productName} ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 20vw, 10vw"
                quality={60}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
