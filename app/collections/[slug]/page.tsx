// app/collections/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCollection, getPhotosByCollection, getMetafieldValue } from '@/lib/cosmic'
import PhotoCard from '@/components/PhotoCard'

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const collection = await getCollection(slug)

  if (!collection) {
    notFound()
  }

  const photos = await getPhotosByCollection(collection.id)
  const name = getMetafieldValue(collection.metadata?.name) || collection.title
  const description = getMetafieldValue(collection.metadata?.description)
  const coverImage = collection.metadata?.cover_image

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/collections" className="font-pixel text-xs text-pixel-green hover:text-pixel-pink mb-8 inline-block">
        [&lt; BACK TO COLLECTIONS]
      </Link>

      <div className="mb-12">
        {coverImage && (
          <div className="border-4 border-pixel-pink mb-8 overflow-hidden" style={{ boxShadow: '8px 8px 0px 0px #ff006e' }}>
            <img
              src={`${coverImage.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-64 md:h-96 object-cover pixel-img"
              width={1600}
              height={800}
            />
          </div>
        )}
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-pink mb-4">
          ★ {name}
        </h1>
        {description && (
          <p className="font-retro text-xl text-pixel-cream/80 max-w-3xl">
            {description}
          </p>
        )}
      </div>

      <div className="mb-8">
        <h2 className="font-pixel text-base md:text-lg text-pixel-yellow mb-6">
          ▣ PHOTOS [{photos.length}]
        </h2>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-pixel text-xs text-pixel-yellow">
            [NO PHOTOS IN THIS COLLECTION]
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </div>
  )
}