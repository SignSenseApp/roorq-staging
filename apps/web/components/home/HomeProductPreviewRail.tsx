'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ShopProductCard from '@/components/product/ShopProductCard'

type ProductPreview = {
  id: string
  slug?: string | null
  name: string
  title?: string | null
  brand?: string | null
  images?: string[] | null
  image_url?: string | null
  category?: string | null
  size?: string | null
  price: number | null
  is_sold?: boolean | null
  reserved_quantity?: number | null
  stock_quantity?: number | null
}

type HomeProductPreviewRailProps = {
  products: ProductPreview[]
}

export default function HomeProductPreviewRail({ products }: HomeProductPreviewRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null)

  const scrollByCards = (direction: 1 | -1) => {
    const node = railRef.current
    if (!node) return
    node.scrollBy({ left: direction * Math.max(node.clientWidth * 0.8, 320), behavior: 'smooth' })
  }

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-stone-500">Products</p>
          <h2 className="mt-2 text-[26px] font-black tracking-[-0.03em] text-slate-950 sm:text-[32px]">
            Freshly listed
          </h2>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            aria-label="Scroll products left"
            onClick={() => scrollByCards(-1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-900 transition hover:bg-stone-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll products right"
            onClick={() => scrollByCards(1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-900 transition hover:bg-stone-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="mt-6 grid auto-cols-[minmax(190px,1fr)] grid-flow-col gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product, index) => (
          <div key={product.id} className="snap-start">
            <ShopProductCard product={product} priority={index < 2} />
          </div>
        ))}
      </div>
    </section>
  )
}
