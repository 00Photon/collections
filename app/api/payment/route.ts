import { validatePaymentData, processPayment, type PaymentData } from "@/lib/payment-service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const paymentData: PaymentData = body

    // Validate payment data
    const validation = validatePaymentData(paymentData)
    if (!validation.valid) {
      return Response.json(
        {
          success: false,
          message: "Payment validation failed",
          errors: validation.errors,
        },
        { status: 400 },
      )
    }

    // Process payment
    const result = await processPayment(paymentData)

    if (!result.success) {
      return Response.json(
        {
          success: false,
          message: result.message,
          errors: result.errors,
        },
        { status: 400 },
      )
    }

    return Response.json(
      {
        success: true,
        transactionId: result.transactionId,
        message: result.message,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Payment processing error:", error)
    return Response.json(
      {
        success: false,
        message: "An error occurred while processing your payment. Please try again.",
      },
      { status: 500 },
    )
  }
}
