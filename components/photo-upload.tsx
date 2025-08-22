"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { LineDrawingGenerator } from "./line-drawing-generator"
import { ProductCustomization } from "./product-customization"
import { useCart } from "@/contexts/cart-context"

export function PhotoUpload() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [showGenerator, setShowGenerator] = useState(false)
  const [showCustomization, setShowCustomization] = useState(false)
  const [generatedLineArt, setGeneratedLineArt] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const { toast } = useToast()
  const { addItem, openCart } = useCart()

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }, [])

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, etc.)",
        variant: "destructive",
      })
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      // 10MB limit
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive",
      })
      return
    }

    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setUploadedImage(result.url)
        toast({
          title: "Photo uploaded!",
          description: "Your pet's photo has been uploaded successfully.",
        })
      } else {
        throw new Error(result.error || "Upload failed")
      }
    } catch (error) {
      console.error("Upload error:", error)
      toast({
        title: "Upload failed",
        description: "There was an error uploading your photo. Please try again.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  const processImage = async () => {
    if (!uploadedImage) return
    setShowGenerator(true)
  }

  const handleGeneratorComplete = (lineDrawing: string) => {
    setGeneratedLineArt(lineDrawing)
    setShowGenerator(false)
    setShowCustomization(true)
    toast({
      title: "Line drawing created!",
      description: "Your pet's minimalist portrait is ready. Choose a product to customize.",
    })
  }

  const handleGeneratorBack = () => {
    setShowGenerator(false)
    setUploadedImage(null)
  }

  const handleAddToCart = (product: any, customization: any) => {
    addItem(product, customization)
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    })
    openCart()
  }

  const handleCustomizationBack = () => {
    setShowCustomization(false)
    setShowGenerator(true)
  }

  if (showCustomization && generatedLineArt && uploadedImage) {
    return (
      <ProductCustomization
        lineDrawing={generatedLineArt}
        originalImage={uploadedImage}
        onAddToCart={handleAddToCart}
        onBack={handleCustomizationBack}
      />
    )
  }

  if (showGenerator && uploadedImage) {
    return (
      <LineDrawingGenerator
        originalImage={uploadedImage}
        onComplete={handleGeneratorComplete}
        onBack={handleGeneratorBack}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-8 bg-white/80 backdrop-blur-sm border-orange-100">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Pet's Photo</h3>
          <p className="text-gray-600">Drag and drop or click to select a clear photo of your pet</p>
        </div>

        {!uploadedImage ? (
          <div
            className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              dragActive
                ? "border-orange-400 bg-orange-50"
                : "border-gray-300 hover:border-orange-300 hover:bg-orange-50/50"
            } ${uploading ? "pointer-events-none opacity-50" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploading}
            />
            <div className="space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                {uploading ? (
                  <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900">
                  {uploading ? "Uploading..." : "Drop your photo here"}
                </p>
                <p className="text-gray-500">{uploading ? "Please wait..." : "or click to browse files"}</p>
              </div>
              <p className="text-sm text-gray-400">Supports JPG, PNG up to 10MB</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative">
              <img
                src={uploadedImage || "/placeholder.svg"}
                alt="Uploaded pet photo"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg"
              />
              <Button
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                onClick={() => setUploadedImage(null)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </div>

            <div className="text-center">
              <Button onClick={processImage} className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg">
                Create Line Drawing
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Tips Section */}
      <Card className="p-6 bg-amber-50/80 backdrop-blur-sm border-amber-200">
        <h4 className="font-semibold text-amber-900 mb-3">Tips for Best Results</h4>
        <ul className="space-y-2 text-sm text-amber-800">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            Use a clear, well-lit photo with good contrast
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            Make sure your pet is the main subject of the photo
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            Avoid busy backgrounds for cleaner line art results
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            Front-facing or profile shots work best for portraits
          </li>
        </ul>
      </Card>
    </div>
  )
}
