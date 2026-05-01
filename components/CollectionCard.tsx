import Link from 'next/link'
import { Collection } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CollectionCard({ collection }: { collection: Collection }) {
  if (!collection) return null

  const name = getMetafieldValue(collection.metadata?.name) || collection.title
  const description = getMetafieldValue(collection.metadata?.description)
  const coverImage = collection.metadata?.cover_image

  return (
    <Link href={`/collections/${collection.slug}`} className="block group">
      <div className="pixel-card hover:transform hover:-translate-y-1 transition-transform">
        {coverImage && (
          <div className="mb-4 border-4 border-pixel-cream overflow-hidden">
            <img
              src={`${coverImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-48 object-cover pixel-img group-hover:scale-105 transition-transform duration-300"
              width={400}
              height={300}
            />
          </div>
        )}
        <h3 className="font-pixel text-sm text-pixel-pink mb-3">
          ▸ {name}
        </h3>
        {description && (
          <p className="font-retro text-lg text-pixel-cream/80 line-clamp-2">
            {description}
          </p>
        )}
        <div className="mt-4 font-pixel text-xs text-pixel-green">
          [VIEW &gt;&gt;]
        </div>
      </div>
    </Link>
  )
}