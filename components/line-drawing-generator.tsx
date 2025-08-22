"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface LineDrawingGeneratorProps {
  originalImage: string
  onComplete: (lineDrawing: string) => void
  onBack: () => void
}

export function LineDrawingGenerator({ originalImage, onComplete, onBack }: LineDrawingGeneratorProps) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("Analyzing image...")
  const [isComplete, setIsComplete] = useState(false)
  const [lineDrawing, setLineDrawing] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const steps = [
    "Analyzing image composition...",
    "Detecting pet features...",
    "Extracting key contours...",
    "Generating line paths...",
    "Optimizing stroke weight...",
    "Finalizing minimalist design...",
  ]

  useEffect(() => {
    const generateLineDrawing = async () => {
      try {
        setError(null)

        // Simulate progress through steps
        for (let i = 0; i < steps.length - 1; i++) {
          setCurrentStep(steps[i])
          setProgress((i / steps.length) * 100)
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }

        setCurrentStep("Generating with AI...")
        setProgress(90)

        const response = await fetch("/api/generate-line-art", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imageUrl: originalImage }),
        })

        const result = await response.json()

        if (!result.success) {
          throw new Error(result.error || "Failed to generate line art")
        }

        // Set final progress and show result
        setProgress(100)
        setCurrentStep("Complete!")
        setLineDrawing(result.lineArtUrl)
        setIsComplete(true)
      } catch (error) {
        console.error("Line art generation failed:", error)
        setError(error instanceof Error ? error.message : "Failed to generate line art")
        setProgress(0)
        setCurrentStep("Generation failed")
      }
    }

    generateLineDrawing()
  }, [originalImage])

  const handleContinue = () => {
    if (lineDrawing) {
      onComplete(lineDrawing)
    }
  }

  const handleRetry = () => {
    setError(null)
    setProgress(0)
    setCurrentStep("Analyzing image...")
    setIsComplete(false)
    setLineDrawing(null)

    // Restart the generation process
    const generateLineDrawing = async () => {
      try {
        for (let i = 0; i < steps.length - 1; i++) {
          setCurrentStep(steps[i])
          setProgress((i / steps.length) * 100)
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }

        setCurrentStep("Generating with AI...")
        setProgress(90)

        const response = await fetch("/api/generate-line-art", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imageUrl: originalImage }),
        })

        const result = await response.json()

        if (!result.success) {
          throw new Error(result.error || "Failed to generate line art")
        }

        setProgress(100)
        setCurrentStep("Complete!")
        setLineDrawing(result.lineArtUrl)
        setIsComplete(true)
      } catch (error) {
        console.error("Line art generation failed:", error)
        setError(error instanceof Error ? error.message : "Failed to generate line art")
        setProgress(0)
        setCurrentStep("Generation failed")
      }
    }

    generateLineDrawing()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Creating Your Pet's Line Art</h2>
        <p className="text-gray-600">Our AI is transforming your photo into a beautiful minimalist drawing</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Original Image */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Original Photo</h3>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <img
              src={originalImage || "/placeholder.svg"}
              alt="Original pet photo"
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        {/* Generated Line Drawing */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Line Art Result</h3>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
            {error ? (
              <div className="text-center space-y-4 p-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-red-600 font-medium">Generation Failed</p>
                  <p className="text-red-500 text-sm mt-1">{error}</p>
                </div>
              </div>
            ) : !isComplete ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
                <p className="text-gray-600">Processing...</p>
              </div>
            ) : (
              <img
                src={lineDrawing || "/placeholder.svg"}
                alt="Generated line drawing"
                className="w-full h-full object-contain"
              />
            )}
          </div>
        </Card>
      </div>

      {/* Progress Section */}
      <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">{currentStep}</span>
            <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {error && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button variant="outline" onClick={onBack} className="px-6 bg-transparent">
              Upload Different Photo
            </Button>
            <Button onClick={handleRetry} className="bg-orange-600 hover:bg-orange-700 text-white px-8">
              Try Again
            </Button>
          </div>
        )}

        {isComplete && !error && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button variant="outline" onClick={onBack} className="px-6 bg-transparent">
              Upload Different Photo
            </Button>
            <Button onClick={handleContinue} className="bg-orange-600 hover:bg-orange-700 text-white px-8">
              Choose Products
            </Button>
          </div>
        )}
      </Card>

      {/* AI Process Info */}
      {!isComplete && !error && (
        <Card className="p-6 bg-amber-50/80 backdrop-blur-sm border-amber-200">
          <h4 className="font-semibold text-amber-900 mb-3">How Our AI Works</h4>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-amber-800">
            <div>
              <h5 className="font-medium mb-1">1. Image Analysis</h5>
              <p>AI identifies your pet's key features and proportions</p>
            </div>
            <div>
              <h5 className="font-medium mb-1">2. Contour Detection</h5>
              <p>Extracts the most important lines and shapes</p>
            </div>
            <div>
              <h5 className="font-medium mb-1">3. Minimalist Design</h5>
              <p>Creates clean, elegant line art perfect for products</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
