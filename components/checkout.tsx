"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import { StripeCheckoutForm } from "./stripe-checkout-form"

interface CheckoutProps {
  onBack: () => void
  onOrderComplete: (orderId: string, printfulOrderId?: string) => void
}

interface CustomerInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export function Checkout({ onBack, onOrderComplete }: CheckoutProps) {
  const { state, getTotalPrice, clearCart } = useCart()
  const { toast } = useToast()
  const [showPayment, setShowPayment] = useState(false)
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  })

  const handleInputChange = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }))
  }

  const validateForm = () => {
    const required = ["firstName", "lastName", "email", "address", "city", "state", "zipCode"]
    return required.every((field) => customerInfo[field as keyof CustomerInfo].trim() !== "")
  }

  const handleContinueToPayment = () => {
    if (!validateForm()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }
    setShowPayment(true)
  }

  const handlePaymentSuccess = (orderId: string, printfulOrderId?: string) => {
    clearCart()
    onOrderComplete(orderId, printfulOrderId)
    
    const description = printfulOrderId 
      ? `Your order ${orderId} has been submitted for production. Printful order: ${printfulOrderId}`
      : `Your order ${orderId} has been submitted for production.`
    
    toast({
      title: "Order Placed Successfully!",
      description,
    })
  }

  const handlePaymentError = (error: string) => {
    console.error("Payment error:", error)
  }

  const subtotal = getTotalPrice()
  const shipping = 4.99
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  return (
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
      {/* Order Summary */}
      <div className="space-y-6">
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

          <div className="space-y-4 mb-6">
            {state.items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0 relative">
                  <img
                    src={item.product.image || "/placeholder.svg"}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 opacity-70">
                      <img
                        src={item.customization.lineDrawing || "/placeholder.svg"}
                        alt="Line art"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    {item.customization.size && (
                      <Badge variant="secondary" className="text-xs">
                        {item.customization.size}
                      </Badge>
                    )}
                    {item.customization.color && (
                      <Badge variant="secondary" className="text-xs">
                        {item.customization.color}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                    <span className="font-semibold text-orange-600">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg pt-2 border-t">
              <span>Total:</span>
              <span className="text-orange-600">${total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-amber-50/80 backdrop-blur-sm border-amber-200">
          <h3 className="font-semibold text-amber-900 mb-3">Production & Shipping Info</h3>
          <ul className="space-y-2 text-sm text-amber-800">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              Production time: 2-3 business days
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              Shipping time: 3-7 business days
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              High-quality materials and printing
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              Tracking information provided via email
            </li>
          </ul>
        </Card>
      </div>

      {/* Customer Information & Payment */}
      <div className="space-y-6">
        {!showPayment ? (
          <>
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-orange-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Information</h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={customerInfo.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={customerInfo.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Street Address *</Label>
                  <Input
                    id="address"
                    value={customerInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={customerInfo.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      value={customerInfo.state}
                      onChange={(e) => handleInputChange("state", e.target.value)}
                      placeholder="NY"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      value={customerInfo.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      placeholder="10001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={customerInfo.country}
                      onChange={(e) => handleInputChange("country", e.target.value)}
                      placeholder="United States"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
                Back to Cart
              </Button>
              <Button
                onClick={handleContinueToPayment}
                disabled={!validateForm()}
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
              >
                Continue to Payment
              </Button>
            </div>
          </>
        ) : (
          <>
            <StripeCheckoutForm
              amount={total}
              customerInfo={customerInfo}
              items={state.items}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setShowPayment(false)} className="flex-1 bg-transparent">
                Back to Shipping
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
