import Link from 'next/link'
import { Photo } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PhotoCard({ photo }: { photo: Photo }) {
  if (!photo) return null

  const title = getMetafieldValue(photo.metadata?.title) || photo.title
  const image = photo.metadata?.image

  return (
    <Link href={`/photos/${photo.slug}`} className="block group">
      <div className="pixel-card hover:transform hover:-translate-y-1 transition-transform">
        {image && (
          <div className="border-4 border-pixel-cream overflow-hidden mb-3">
            <img
              src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full aspect-square object-cover pixel-img group-hover:scale-105 transition-transform duration-300"
              width={400}
              height={400}
            />
          </div>
        )}
        <h4 className="font-pixel text-xs text-pixel-yellow truncate">
          ★ {title}
        </h4>
      </div>
    </Link>
  )
}