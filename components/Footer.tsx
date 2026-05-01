export default function Footer() {
  return (
    <footer className="bg-pixel-dark border-t-4 border-pixel-blue mt-12 relative z-20">
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="font-pixel text-xs text-pixel-cream mb-2">
          ★ MY_GALLERY ★
        </p>
        <p className="font-retro text-xl text-pixel-green">
          GAME OVER - INSERT COIN TO CONTINUE <span className="animate-blink">_</span>
        </p>
        <p className="font-retro text-base text-pixel-cream/60 mt-4">
          © {new Date().getFullYear()} - PRESS START TO BEGIN
        </p>
      </div>
    </footer>
  )
}