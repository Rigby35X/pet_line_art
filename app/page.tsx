import { PhotoUpload } from "@/components/photo-upload"
import { Card } from "@/components/ui/card"
import { CartIcon } from "@/components/cart-icon"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-500"></div>
              <h1 className="text-xl font-semibold text-gray-900">PetLine Art</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/gallery" className="text-gray-600 hover:text-orange-600 transition-colors">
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transform Your Pet Into
            <span className="text-orange-600"> Minimalist Art</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Upload a photo of your beloved pet and watch it become a beautiful, minimalist line drawing. Perfect for
            custom products like journals, t-shirts, mugs, and wall art.
          </p>
        </div>

        {/* Example Gallery */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Original Photo</h3>
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
              <img src="/images/example-original.png" alt="Original pet photo" className="w-full h-full object-cover" />
            </div>
          </Card>
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Line Art Result</h3>
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
              <img
                src="/images/example-lineart.png"
                alt="Minimalist line drawing result"
                className="w-full h-full object-contain"
              />
            </div>
          </Card>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto">
          <PhotoUpload />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/60 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">Why Choose PetLine Art?</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">AI-Powered Art</h4>
              <p className="text-gray-600">
                Advanced AI transforms your pet photos into elegant minimalist line drawings
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Custom Products</h4>
              <p className="text-gray-600">Apply your art to journals, t-shirts, mugs, posters, and more</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Fast Delivery</h4>
              <p className="text-gray-600">High-quality print-on-demand products shipped directly to you</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
