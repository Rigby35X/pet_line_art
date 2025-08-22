import { ProductGallery } from "@/components/product-gallery"
import { CartIcon } from "@/components/cart-icon"

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-500"></div>
              <a href="/" className="text-xl font-semibold text-gray-900">
                PetLine Art
              </a>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/gallery" className="text-orange-600 font-medium">
                Gallery
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                Products
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                About
              </a>
              <CartIcon />
            </nav>
          </div>
        </div>
      </header>

      <ProductGallery />
    </div>
  )
}
