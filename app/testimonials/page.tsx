import { getTestimonials } from '@/lib/cosmic'
import TestimonialCard from '@/components/TestimonialCard'

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-pixel text-xl md:text-3xl text-pixel-pink mb-4">
          ▣ PLAYER_REVIEWS
        </h1>
        <p className="font-retro text-xl text-pixel-cream/80">
          &gt; HIGH SCORES FROM HAPPY CLIENTS
        </p>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-pixel text-xs text-pixel-yellow">
            [NO REVIEWS FOUND]
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      )}
    </div>
  )
}