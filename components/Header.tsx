import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-pixel-dark border-b-4 border-pixel-pink relative z-20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-pixel text-pixel-pink text-lg md:text-xl hover:text-pixel-yellow transition-colors">
            ▶ MY_GALLERY
          </Link>
          <nav className="flex flex-wrap gap-3 md:gap-6 font-pixel text-xs">
            <Link href="/" className="text-pixel-cream hover:text-pixel-green transition-colors">
              HOME
            </Link>
            <Link href="/collections" className="text-pixel-cream hover:text-pixel-green transition-colors">
              COLLECTIONS
            </Link>
            <Link href="/photos" className="text-pixel-cream hover:text-pixel-green transition-colors">
              PHOTOS
            </Link>
            <Link href="/about" className="text-pixel-cream hover:text-pixel-green transition-colors">
              ABOUT
            </Link>
            <Link href="/testimonials" className="text-pixel-cream hover:text-pixel-green transition-colors">
              REVIEWS
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}