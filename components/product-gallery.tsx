"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface GalleryItem {
  id: string
  petName: string
  petType: string
  originalImage: string
  lineArt: string
  products: {
    type: string
    image: string
    price: number
  }[]
  testimonial?: {
    text: string
    author: string
  }
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    petName: "Cinco",
    petType: "Dog",
    originalImage: "/images/example-original.png",
    lineArt: "/images/example-lineart.png",
    products: [
      { type: "T-Shirt", image: "/placeholder.svg?height=200&width=200", price: 24.99 },
      { type: "Mug", image: "/placeholder.svg?height=200&width=200", price: 16.99 },
      { type: "Poster", image: "/placeholder.svg?height=200&width=200", price: 12.99 },
    ],
    testimonial: {
      text: "The line art of Cinco turned out absolutely beautiful! I ordered it on a mug and it's perfect for my morning coffee.",
      author: "Sarah M.",
    },
  },
  {
    id: "2",
    petName: "Luna",
    petType: "Cat",
    originalImage: "/placeholder.svg?height=300&width=300",
    lineArt: "/placeholder.svg?height=300&width=300",
    products: [
      { type: "Journal", image: "/placeholder.svg?height=200&width=200", price: 19.99 },
      { type: "Tote Bag", image: "/placeholder.svg?height=200&width=200", price: 18.99 },
    ],
    testimonial: {
      text: "I love how elegant and simple the line art looks. The journal is now my favorite for daily writing!",
      author: "Mike R.",
    },
  },
  {
    id: "3",
    petName: "Max",
    petType: "Dog",
    originalImage: "/placeholder.svg?height=300&width=300",
    lineArt: "/placeholder.svg?height=300&width=300",
    products: [
      { type: "Phone Case", image: "/placeholder.svg?height=200&width=200", price: 22.99 },
      { type: "Poster", image: "/placeholder.svg?height=200&width=200", price: 12.99 },
    ],
  },
  {
    id: "4",
    petName: "Bella",
    petType: "Cat",
    originalImage: "/placeholder.svg?height=300&width=300",
    lineArt: "/placeholder.svg?height=300&width=300",
    products: [
      { type: "T-Shirt", image: "/placeholder.svg?height=200&width=200", price: 24.99 },
      { type: "Mug", image: "/placeholder.svg?height=200&width=200", price: 16.99 },
    ],
    testimonial: {
      text: "The AI captured Bella's personality perfectly in the line art. Such a unique way to celebrate our pets!",
      author: "Emma L.",
    },
  },
  {
    id: "5",
    petName: "Charlie",
    petType: "Dog",
    originalImage: "/placeholder.svg?height=300&width=300",
    lineArt: "/placeholder.svg?height=300&width=300",
    products: [
      { type: "Poster", image: "/placeholder.svg?height=200&width=200", price: 12.99 },
      { type: "Tote Bag", image: "/placeholder.svg?height=200&width=200", price: 18.99 },
    ],
  },
  {
    id: "6",
    petName: "Whiskers",
    petType: "Cat",
    originalImage: "/placeholder.svg?height=300&width=300",
    lineArt: "/placeholder.svg?height=300&width=300",
    products: [
      { type: "Journal", image: "/placeholder.svg?height=200&width=200", price: 19.99 },
      { type: "Phone Case", image: "/placeholder.svg?height=200&width=200", price: 22.99 },
    ],
  },
]

export function ProductGallery() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const filteredItems =
    selectedFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.petType.toLowerCase() === selectedFilter)

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Pet Portrait <span className="text-orange-600">Gallery</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          See how our AI transforms beloved pets into beautiful minimalist line art, then brings them to life on premium
          products.
        </p>
      </div>

      {/* Filter Tabs */}
      <Tabs value={selectedFilter} onValueChange={setSelectedFilter} className="mb-12">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
          <TabsTrigger value="all">All Pets</TabsTrigger>
          <TabsTrigger value="dog">Dogs</TabsTrigger>
          <TabsTrigger value="cat">Cats</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Gallery Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="p-6 bg-white/80 backdrop-blur-sm border-orange-100 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => setSelectedItem(item)}
          >
            <div className="space-y-4">
              {/* Before/After Images */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <h4 className="text-xs font-medium text-gray-500 mb-2">Original</h4>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={item.originalImage || "/placeholder.svg"}
                      alt={`${item.petName} original photo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-500 mb-2">Line Art</h4>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
                    <img
                      src={item.lineArt || "/placeholder.svg"}
                      alt={`${item.petName} line art`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Pet Info */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{item.petName}</h3>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800 text-xs">
                    {item.petType}
                  </Badge>
                </div>
                <span className="text-sm text-gray-500">{item.products.length} products</span>
              </div>

              {/* Product Preview */}
              <div className="flex gap-2 overflow-x-auto">
                {item.products.slice(0, 3).map((product, idx) => (
                  <div key={idx} className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.type}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1 text-center">${product.price}</p>
                  </div>
                ))}
              </div>

              {/* Testimonial Preview */}
              {item.testimonial && (
                <div className="bg-amber-50 rounded-lg p-3">
                  <p className="text-sm text-amber-800 italic line-clamp-2">"{item.testimonial.text}"</p>
                  <p className="text-xs text-amber-700 mt-1">- {item.testimonial.author}</p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <Card className="p-8 bg-white/80 backdrop-blur-sm border-orange-100 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Create Your Pet's Line Art?</h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Join hundreds of pet parents who have transformed their beloved companions into beautiful minimalist art.
          Upload your pet's photo and see the magic happen in minutes.
        </p>
        <Button
          className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg"
          onClick={() => (window.location.href = "/")}
        >
          Start Creating
        </Button>
      </Card>

      {/* Detailed View Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedItem.petName}'s Gallery</h2>
                <Button variant="outline" size="sm" onClick={() => setSelectedItem(null)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>

              {/* Large Before/After */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Original Photo</h3>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={selectedItem.originalImage || "/placeholder.svg"}
                      alt={`${selectedItem.petName} original`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Line Art Result</h3>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
                    <img
                      src={selectedItem.lineArt || "/placeholder.svg"}
                      alt={`${selectedItem.petName} line art`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Products</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedItem.products.map((product, idx) => (
                    <div key={idx} className="text-center">
                      <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-2">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.type}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-medium text-gray-900">{product.type}</h4>
                      <p className="text-orange-600 font-semibold">${product.price}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              {selectedItem.testimonial && (
                <Card className="p-6 bg-amber-50 border-amber-200">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">Customer Review</h3>
                  <p className="text-amber-800 italic mb-2">"{selectedItem.testimonial.text}"</p>
                  <p className="text-amber-700 font-medium">- {selectedItem.testimonial.author}</p>
                </Card>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
