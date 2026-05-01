// app/photos/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPhoto, getMetafieldValue } from '@/lib/cosmic'
import { Collection } from '@/types'

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const photo = await getPhoto(slug)

  if (!photo) {
    notFound()
  }

  const title = getMetafieldValue(photo.metadata?.title) || photo.title
  const description = getMetafieldValue(photo.metadata?.description)
  const image = photo.metadata?.image
  const collection = photo.metadata?.collection as Collection | undefined

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/photos" className="font-pixel text-xs text-pixel-green hover:text-pixel-pink mb-8 inline-block">
        [&lt; BACK TO PHOTOS]
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {image && (
          <div className="border-4 border-pixel-cream overflow-hidden" style={{ boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)' }}>
            <img
              src={`${image.imgix_url}?w=1600&h=1600&fit=max&auto=format,compress`}
              alt={title}
              className="w-full h-auto pixel-img"
              width={800}
              height={800}
            />
          </div>
        )}
        <div className="space-y-6">
          <h1 className="font-pixel text-xl md:text-2xl text-pixel-yellow">
            ★ {title}
          </h1>
          {collection && typeof collection === 'object' && (
            <div>
              <p className="font-pixel text-xs text-pixel-green mb-2">
                ▸ COLLECTION:
              </p>
              <Link
                href={`/collections/${collection.slug}`}
                className="font-retro text-2xl text-pixel-pink hover:text-pixel-blue transition-colors"
              >
                [{getMetafieldValue(collection.metadata?.name) || collection.title}]
              </Link>
            </div>
          )}
          {description && (
            <div className="pixel-card">
              <p className="font-retro text-xl text-pixel-cream/90 leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}