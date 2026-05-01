import Link from 'next/link'
import { getCollections, getPhotos, getTestimonials } from '@/lib/cosmic'
import CollectionCard from '@/components/CollectionCard'
import PhotoCard from '@/components/PhotoCard'
import TestimonialCard from '@/components/TestimonialCard'

export default async function HomePage() {
  const [collections, photos, testimonials] = await Promise.all([
    getCollections(),
    getPhotos(),
    getTestimonials(),
  ])

  const featuredCollections = collections.slice(0, 3)
  const featuredPhotos = photos.slice(0, 6)
  const featuredTestimonials = testimonials.slice(0, 2)

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block animate-pixel-float mb-6">
          <h1 className="font-pixel text-2xl md:text-4xl text-pixel-pink mb-4">
            ★ MY GALLERY ★
          </h1>
        </div>
        <p className="font-retro text-2xl md:text-3xl text-pixel-green mb-8">
          &gt; PRESS START TO EXPLORE<span className="animate-blink">_</span>
        </p>
        <p className="font-retro text-xl text-pixel-cream/80 max-w-2xl mx-auto mb-8">
          Welcome to my pixel-perfect photography portfolio. Browse collections, view photos, and read what clients say.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/collections" className="pixel-btn">
            COLLECTIONS
          </Link>
          <Link href="/photos" className="pixel-btn bg-pixel-blue">
            VIEW PHOTOS
          </Link>
        </div>
      </section>

      {/* Collections */}
      {featuredCollections.length > 0 && (
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="font-pixel text-lg md:text-xl text-pixel-yellow">
              ▣ COLLECTIONS
            </h2>
            <Link href="/collections" className="font-pixel text-xs text-pixel-green hover:text-pixel-pink">
              [SEE ALL &gt;]
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCollections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </section>
      )}

      {/* Photos */}
      {featuredPhotos.length > 0 && (
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="font-pixel text-lg md:text-xl text-pixel-blue">
              ▣ RECENT_PHOTOS
            </h2>
            <Link href="/photos" className="font-pixel text-xs text-pixel-green hover:text-pixel-pink">
              [SEE ALL &gt;]
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredPhotos.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {featuredTestimonials.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="font-pixel text-lg md:text-xl text-pixel-pink">
              ▣ PLAYER_REVIEWS
            </h2>
            <Link href="/testimonials" className="font-pixel text-xs text-pixel-green hover:text-pixel-pink">
              [SEE ALL &gt;]
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}