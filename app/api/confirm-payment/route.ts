import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
})

export async function POST(request: NextRequest) {
  try {
    const { paymentIntentId, items, customerInfo } = await request.json()

    if (!paymentIntentId) {
      return NextResponse.json({ error: "Payment intent ID required" }, { status: 400 })
    }

    // Retrieve payment intent to check status
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    console.log("[v0] Payment intent status:", paymentIntent.status)

    if (paymentIntent.status === "succeeded") {
      // Generate order ID
      const orderId = `PLA-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

      // <CHANGE> Create Printful order after successful payment
      let printfulOrderId = null
      try {
        if (items && customerInfo) {
          const printfulResponse = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/printful/create-order`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              items,
              customerInfo,
              paymentIntentId,
            }),
          })

          const printfulResult = await printfulResponse.json()
          
          if (printfulResult.success) {
            printfulOrderId = printfulResult.printfulOrderId
            console.log("[v0] Printful order created:", printfulOrderId)
          } else {
            console.error("[v0] Printful order failed:", printfulResult.error)
            // Continue with order confirmation even if Printful fails
          }
        }
      } catch (printfulError) {
        console.error("[v0] Printful integration error:", printfulError)
        // Continue with order confirmation even if Printful fails
      }

      return NextResponse.json({
        success: true,
        orderId,
        printfulOrderId,
        paymentStatus: paymentIntent.status,
      })
    } else {
      return NextResponse.json({
        success: false,
        paymentStatus: paymentIntent.status,
      })
    }
  } catch (error) {
    console.error("[v0] Payment confirmation failed:", error)
    return NextResponse.json({ error: "Failed to confirm payment" }, { status: 500 })
  }
}
