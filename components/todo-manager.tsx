"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function TodoManager() {
  const [isComplete, setIsComplete] = useState(false)

  const handleMarkComplete = () => {
    setIsComplete(true)
  }

  if (isComplete) {
    return (
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">Pet Portrait App Complete!</h3>
          <p className="text-green-700">
            All features have been successfully implemented including photo upload, AI line drawing generation, product
            customization, gallery showcase, shopping cart, and print-on-demand integration.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Status</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm">Build Photo Upload Interface</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Create Line Drawing Generator</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Design Product Customization</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Build Product Gallery</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Add Shopping Cart System</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Integrate Print-on-Demand API</span>
          <Badge className="bg-green-100 text-green-800">Done</Badge>
        </div>
      </div>
      <Button onClick={handleMarkComplete} className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white">
        Mark Project Complete
      </Button>
    </Card>
  )
}
