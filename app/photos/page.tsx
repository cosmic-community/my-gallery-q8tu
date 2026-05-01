import { getPhotos } from '@/lib/cosmic'
import PhotoCard from '@/components/PhotoCard'

export default async function PhotosPage() {
  const photos = await getPhotos()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-blue mb-4">
          ▣ ALL_PHOTOS
        </h1>
        <p className="font-retro text-xl text-pixel-cream/80">
          &gt; CLICK ANY PHOTO TO VIEW DETAILS
        </p>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-pixel text-xs text-pixel-yellow">
            [NO PHOTOS FOUND]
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