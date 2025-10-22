// Payment validation and processing utilities
export interface PaymentData {
  email: string
  cardName: string
  cardNumber: string
  expiryDate: string
  cvv: string
}

export interface ShippingData {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface PaymentResponse {
  success: boolean
  transactionId?: string
  message: string
  errors?: Record<string, string>
}

// Validate card number using Luhn algorithm
function validateCardNumber(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "")
  if (digits.length < 13 || digits.length > 19) return false

  let sum = 0
  let isEven = false

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(digits[i], 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

// Validate expiry date format (MM/YY)
function validateExpiryDate(expiryDate: string): boolean {
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/
  if (!regex.test(expiryDate)) return false

  const [month, year] = expiryDate.split("/")
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear() % 100
  const currentMonth = currentDate.getMonth() + 1

  const expYear = Number.parseInt(year, 10)
  const expMonth = Number.parseInt(month, 10)

  if (expYear < currentYear) return false
  if (expYear === currentYear && expMonth < currentMonth) return false

  return true
}

// Validate CVV
function validateCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv)
}

// Validate email
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Validate payment data
export function validatePaymentData(data: PaymentData): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  if (!validateEmail(data.email)) {
    errors.email = "Invalid email address"
  }

  if (!data.cardName || data.cardName.trim().length < 3) {
    errors.cardName = "Cardholder name must be at least 3 characters"
  }

  if (!validateCardNumber(data.cardNumber)) {
    errors.cardNumber = "Invalid card number"
  }

  if (!validateExpiryDate(data.expiryDate)) {
    errors.expiryDate = "Invalid expiry date (use MM/YY format)"
  }

  if (!validateCVV(data.cvv)) {
    errors.cvv = "Invalid CVV (3-4 digits)"
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

// Validate shipping data
export function validateShippingData(data: ShippingData): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  if (!validateEmail(data.email)) {
    errors.email = "Invalid email address"
  }

  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.firstName = "First name must be at least 2 characters"
  }

  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.lastName = "Last name must be at least 2 characters"
  }

  if (!data.address || data.address.trim().length < 5) {
    errors.address = "Address must be at least 5 characters"
  }

  if (!data.city || data.city.trim().length < 2) {
    errors.city = "City must be at least 2 characters"
  }

  if (!data.state || data.state.trim().length < 2) {
    errors.state = "State must be at least 2 characters"
  }

  if (!data.zipCode || data.zipCode.trim().length < 3) {
    errors.zipCode = "Zip code must be at least 3 characters"
  }

  if (!data.country || data.country.trim().length < 2) {
    errors.country = "Country must be at least 2 characters"
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

// Generate transaction ID
export function generateTransactionId(): string {
  return `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
}

// Process payment (simulated)
export async function processPayment(paymentData: PaymentData): Promise<PaymentResponse> {
  // Validate payment data
  const validation = validatePaymentData(paymentData)
  if (!validation.valid) {
    return {
      success: false,
      message: "Payment validation failed",
      errors: validation.errors,
    }
  }

  // Simulate payment processing delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Simulate occasional payment failures (10% chance)
  if (Math.random() < 0.1) {
    return {
      success: false,
      message: "Payment declined. Please check your card details and try again.",
    }
  }

  // Generate transaction ID
  const transactionId = generateTransactionId()

  return {
    success: true,
    transactionId,
    message: "Payment processed successfully",
  }
}
