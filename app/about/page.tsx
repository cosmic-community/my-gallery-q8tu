import { getAbout, getMetafieldValue } from '@/lib/cosmic'

export default async function AboutPage() {
  const about = await getAbout()

  if (!about) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-pink mb-4">
          ▣ ABOUT
        </h1>
        <p className="font-pixel text-xs text-pixel-yellow">
          [NO ABOUT INFO FOUND]
        </p>
      </div>
    )
  }

  const name = getMetafieldValue(about.metadata?.name) || about.title
  const bio = getMetafieldValue(about.metadata?.bio)
  const email = getMetafieldValue(about.metadata?.email)
  const profilePhoto = about.metadata?.profile_photo

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-pink mb-12 text-center">
          ▣ ABOUT_ME
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {profilePhoto && (
            <div className="md:col-span-1">
              <div className="border-4 border-pixel-pink overflow-hidden" style={{ boxShadow: '8px 8px 0px 0px #ff006e' }}>
                <img
                  src={`${profilePhoto.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                  alt={name}
                  className="w-full aspect-square object-cover pixel-img"
                  width={300}
                  height={300}
                />
              </div>
            </div>
          )}
          <div className={profilePhoto ? 'md:col-span-2' : 'md:col-span-3'}>
            <h2 className="font-pixel text-base md:text-lg text-pixel-yellow mb-6">
              ★ {name}
            </h2>
            {bio && (
              <div className="pixel-card mb-6">
                <p className="font-retro text-xl text-pixel-cream/90 leading-relaxed whitespace-pre-line">
                  {bio}
                </p>
              </div>
            )}
            {email && (
              <div className="mt-8">
                <p className="font-pixel text-xs text-pixel-green mb-2">
                  ▸ CONTACT:
                </p>
                <a
                  href={`mailto:${email}`}
                  className="font-retro text-2xl text-pixel-blue hover:text-pixel-pink transition-colors break-all"
                >
                  [{email}]
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}