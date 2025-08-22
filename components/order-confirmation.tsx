"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface OrderConfirmationProps {
  orderId: string
  onStartNew: () => void
}

export function OrderConfirmation({ orderId, onStartNew }: OrderConfirmationProps) {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <div className="space-y-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Order Confirmed!</h1>
        <p className="text-lg text-gray-600">
          Thank you for your order. Your pet's custom products are now in production.
        </p>
      </div>

      <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-gray-600">Order Number:</span>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800 font-mono">
              {orderId}
            </Badge>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="font-semibold text-gray-900 mb-1">Production</div>
              <div className="text-gray-600">2-3 business days</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="font-semibold text-gray-900 mb-1">Shipping</div>
              <div className="text-gray-600">3-7 business days</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="font-semibold text-gray-900 mb-1">Tracking</div>
              <div className="text-gray-600">Email notification</div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-amber-50/80 backdrop-blur-sm border-amber-200">
        <h3 className="font-semibold text-amber-900 mb-3">What Happens Next?</h3>
        <div className="space-y-3 text-sm text-amber-800 text-left">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-semibold">1</span>
            </div>
            <div>
              <div className="font-medium">Order Processing</div>
              <div>Your order is being prepared for production with your custom line art</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-semibold">2</span>
            </div>
            <div>
              <div className="font-medium">Production</div>
              <div>High-quality printing and manufacturing of your custom products</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-semibold">3</span>
            </div>
            <div>
              <div className="font-medium">Shipping</div>
              <div>Products are carefully packaged and shipped to your address</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-semibold">4</span>
            </div>
            <div>
              <div className="font-medium">Delivery</div>
              <div>Enjoy your beautiful custom pet art products!</div>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <p className="text-gray-600">You'll receive email updates about your order status and tracking information.</p>
        <Button onClick={onStartNew} className="bg-orange-600 hover:bg-orange-700 text-white px-8">
          Create Another Pet Portrait
        </Button>
      </div>
    </div>
  )
}
