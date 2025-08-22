"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  sizes?: string[]
  colors?: string[]
}

interface ProductCustomizationProps {
  lineDrawing: string
  originalImage: string
  onAddToCart: (product: Product, customization: any) => void
  onBack: () => void
}

const products: Product[] = [
  {
    id: "tshirt",
    name: "Premium T-Shirt",
    category: "apparel",
    price: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "Soft cotton blend t-shirt with your pet's line art",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Gray", "Navy"],
  },
  {
    id: "mug",
    name: "Ceramic Mug",
    category: "home",
    price: 16.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "11oz ceramic mug perfect for your morning coffee",
    colors: ["White", "Black"],
  },
  {
    id: "journal",
    name: "Hardcover Journal",
    category: "stationery",
    price: 19.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "120-page lined journal with your pet's portrait on the cover",
  },
  {
    id: "poster",
    name: "Art Print Poster",
    category: "art",
    price: 12.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "High-quality print on premium paper",
    sizes: ["8x10", "11x14", "16x20", "18x24"],
  },
  {
    id: "tote",
    name: "Canvas Tote Bag",
    category: "accessories",
    price: 18.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "Durable canvas tote bag for everyday use",
    colors: ["Natural", "Black"],
  },
  {
    id: "phone-case",
    name: "Phone Case",
    category: "accessories",
    price: 22.99,
    image: "/placeholder.svg?height=300&width=300",
    description: "Protective case with your pet's line art",
    sizes: ["iPhone 14", "iPhone 15", "Samsung Galaxy S24"],
  },
]

export function ProductCustomization({ lineDrawing, originalImage, onAddToCart, onBack }: ProductCustomizationProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0])
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const categories = [
    { id: "all", name: "All Products" },
    { id: "apparel", name: "Apparel" },
    { id: "home", name: "Home & Kitchen" },
    { id: "stationery", name: "Stationery" },
    { id: "art", name: "Wall Art" },
    { id: "accessories", name: "Accessories" },
  ]

  const filteredProducts = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory)

  const handleAddToCart = () => {
    const customization = {
      size: selectedSize,
      color: selectedColor,
      lineDrawing,
      originalImage,
    }
    onAddToCart(selectedProduct, customization)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Products</h2>
        <p className="text-gray-600">See how your pet's line art looks on our premium products</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Product Preview */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100 sticky top-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>

            {/* Product Mockup */}
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-4 relative">
              <img
                src={selectedProduct.image || "/placeholder.svg"}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              {/* Overlay line art on product */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 opacity-80">
                  <img
                    src={lineDrawing || "/placeholder.svg"}
                    alt="Line art overlay"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900">{selectedProduct.name}</h4>
                <p className="text-2xl font-bold text-orange-600">${selectedProduct.price}</p>
                <p className="text-sm text-gray-600 mt-2">{selectedProduct.description}</p>
              </div>

              {/* Size Selection */}
              {selectedProduct.sizes && (
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSize(size)}
                        className={selectedSize === size ? "bg-orange-600 hover:bg-orange-700" : ""}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {selectedProduct.colors && (
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((color) => (
                      <Button
                        key={color}
                        variant={selectedColor === color ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedColor(color)}
                        className={selectedColor === color ? "bg-orange-600 hover:bg-orange-700" : ""}
                      >
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                  disabled={(selectedProduct.sizes && !selectedSize) || (selectedProduct.colors && !selectedColor)}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-2">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="space-y-6">
            <TabsList className="grid grid-cols-3 lg:grid-cols-6 w-full">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                    selectedProduct.id === product.id
                      ? "ring-2 ring-orange-500 bg-orange-50/50"
                      : "bg-white/80 backdrop-blur-sm border-orange-100"
                  }`}
                  onClick={() => {
                    setSelectedProduct(product)
                    setSelectedSize(product.sizes?.[0] || "")
                    setSelectedColor(product.colors?.[0] || "")
                  }}
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-3 relative">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Small line art preview */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 opacity-60">
                        <img
                          src={lineDrawing || "/placeholder.svg"}
                          alt="Line art preview"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        ${product.price}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Tabs>
        </div>
      </div>

      {/* Your Line Art Section */}
      <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Pet's Line Art</h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Original Photo</h4>
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
              <img
                src={originalImage || "/placeholder.svg"}
                alt="Original pet photo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Generated Line Art</h4>
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
              <img
                src={lineDrawing || "/placeholder.svg"}
                alt="Generated line art"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
