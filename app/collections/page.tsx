import { getCollections } from '@/lib/cosmic'
import CollectionCard from '@/components/CollectionCard'

export default async function CollectionsPage() {
  const collections = await getCollections()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-pink mb-4">
          ▣ ALL_COLLECTIONS
        </h1>
        <p className="font-retro text-xl text-pixel-cream/80">
          &gt; SELECT A COLLECTION TO EXPLORE
        </p>
      </div>

      {collections.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-pixel text-xs text-pixel-yellow">
            [NO COLLECTIONS FOUND]
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      )}
    </div>
  )
}