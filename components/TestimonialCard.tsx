import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  if (!testimonial) return null

  const clientName = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const role = getMetafieldValue(testimonial.metadata?.role)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const photo = testimonial.metadata?.client_photo

  return (
    <div className="pixel-card">
      <div className="flex items-start gap-4 mb-4">
        {photo && (
          <div className="border-4 border-pixel-pink overflow-hidden flex-shrink-0">
            <img
              src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
              alt={clientName}
              className="w-16 h-16 object-cover pixel-img"
              width={64}
              height={64}
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h4 className="font-pixel text-xs text-pixel-pink mb-2 truncate">
            ★ {clientName}
          </h4>
          {role && (
            <p className="font-retro text-base text-pixel-green truncate">
              [{role}]
            </p>
          )}
        </div>
      </div>
      {quote && (
        <p className="font-retro text-lg text-pixel-cream/90 leading-relaxed border-l-4 border-pixel-yellow pl-4">
          "{quote}"
        </p>
      )}
    </div>
  )
}