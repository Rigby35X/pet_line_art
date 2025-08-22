"use client"

import { useCart } from "@/contexts/cart-context"
import { Checkout } from "./checkout"
import { OrderConfirmation } from "./order-confirmation"

export function CheckoutManager() {
  const { state, hideCheckout, showOrderConfirmation, hideOrderConfirmation } = useCart()

  if (state.showOrderConfirmation && state.orderId) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 to-amber-50 z-50 overflow-y-auto">
        <div className="container mx-auto px-4 py-16">
          <OrderConfirmation orderId={state.orderId} onStartNew={hideOrderConfirmation} />
        </div>
      </div>
    )
  }

  if (state.showCheckout) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 to-amber-50 z-50 overflow-y-auto">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Checkout</h1>
            <p className="text-gray-600">Complete your order for custom pet line art products</p>
          </div>
          <Checkout onBack={hideCheckout} onOrderComplete={showOrderConfirmation} />
        </div>
      </div>
    )
  }

  return null
}
