"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Copy, Check } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  image: string
  rating: number
  reviews: number
}

interface ProductDetailModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const [copied, setCopied] = useState(false)

  const generateQRCode = (productId: number) => {
    // Using a placeholder QR code image - in production, you'd generate this dynamically
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=bitcoin:bc1qxy2kgydgjrsqtz2n0yrf2493p83kkfjhx0wlh?amount=${product?.price || 0}`
  }

  const walletAddress = "bc1qxy2kgydgjrsqtz2n0yrf2493p83kkfjhx0wlh"

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isOpen || !product) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Complete Your Purchase</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Product Info */}
          <div>
            <p className="text-gray-600 text-sm mb-2">You're purchasing: {product.name}</p>
            <p className="text-4xl font-bold text-teal-900">${product.price}</p>
          </div>

          {/* Instructions */}
          <p className="text-gray-700 text-sm">Scan the QR code or copy the wallet address to make your payment</p>

          {/* QR Code */}
          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
              <img src={generateQRCode(product.id) || "/placeholder.svg"} alt="Bitcoin QR Code" className="w-48 h-48" />
            </div>
          </div>

          {/* Bitcoin Address */}
          <div>
            <label className="block text-sm font-semibold text-teal-900 mb-3">Bitcoin Wallet Address:</label>
            <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <code className="text-xs text-gray-700 flex-1 break-all font-mono">{walletAddress}</code>
              <button
                onClick={handleCopyAddress}
                className="p-2 hover:bg-gray-200 rounded transition-colors flex-shrink-0"
                aria-label="Copy wallet address"
              >
                {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5 text-gray-600" />}
              </button>
            </div>
          </div>

          {/* Payment Instructions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment Instructions:</h3>
            <ol className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-3">
                <span className="font-semibold text-teal-900 flex-shrink-0">1.</span>
                <span>Send exactly ${product.price} to the address above</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-teal-900 flex-shrink-0">2.</span>
                <span>Your purchase will be confirmed within 1-3 confirmations</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-teal-900 flex-shrink-0">3.</span>
                <span>You'll receive your digital pass/membership via email</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-teal-900 flex-shrink-0">4.</span>
                <span>Keep your transaction ID for reference</span>
              </li>
            </ol>
          </div>

          {/* Action Button */}
          <Button
            onClick={onClose}
            className="w-full bg-teal-900 hover:bg-teal-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            I've Made the Payment
          </Button>
        </div>
      </div>
    </div>
  )
}
