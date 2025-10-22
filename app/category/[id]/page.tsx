"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Star, Users, Crown, Briefcase, Shield, Calendar, Zap } from "lucide-react"
import { useState } from "react"
import { ProductDetailModal } from "@/components/product-detail-modal"
import { Header } from "@/components/header"

const productsByCategory = {
  membership: [
    {
      id: 1,
      name: "Official Fan Club Membership",
      description: "Join the official community",
      price: 50,
      icon: Users,
      features: ["Member ID card", "Early ticket access", "Monthly newsletter", "Exclusive content"],
      isPopular: false,
    },
    {
      id: 2,
      name: "VIP/Platinum Membership",
      description: "Premium tier with exclusive perks",
      price: 250,
      icon: Crown,
      features: ["All fan club benefits", "Backstage access", "Autographed merchandise", "Priority support"],
      isPopular: true,
    },
    {
      id: 3,
      name: "Digital Membership",
      description: "Mobile-first membership experience",
      price: 40,
      icon: Zap,
      features: ["Digital ID card", "App-based voting", "Online community access", "Digital perks"],
      isPopular: false,
    },
    {
      id: 4,
      name: "Lifetime Membership",
      description: "One-time payment for lifetime access",
      price: 1000,
      icon: Shield,
      features: ["All premium benefits", "Lifetime validity", "Collector's physical card", "VIP status"],
      isPopular: false,
    },
  ],
  permits: [
    {
      id: 5,
      name: "Backstage Pass",
      description: "Access behind-the-scenes areas",
      price: 400,
      icon: Briefcase,
      features: ["Backstage access", "Sound check viewing", "Crew area access", "Photo opportunities"],
      isPopular: false,
    },
    {
      id: 6,
      name: "Meet & Greet Pass",
      description: "Personal interaction with celebrity",
      price: 750,
      icon: Users,
      features: ["15-minute meet & greet", "Professional photo", "Autograph session", "Personal message"],
      isPopular: true,
    },
    {
      id: 7,
      name: "All-Access Pass",
      description: "Ultimate VIP experience",
      price: 1250,
      icon: Crown,
      features: ["All areas access", "Extended meet & greet", "Exclusive merchandise", "Private reception"],
      isPopular: false,
    },
    {
      id: 8,
      name: "Press/Media Pass",
      description: "Professional coverage access",
      price: 600,
      icon: Calendar,
      features: ["Media area access", "Interview opportunity", "Photo permissions", "Press kit"],
      isPopular: false,
    },
    {
      id: 9,
      name: "Charity/Private Event Pass",
      description: "Special fundraiser event access",
      price: 900,
      icon: Shield,
      features: ["Private event access", "Charity auction participation", "Exclusive networking", "Tax receipt"],
      isPopular: false,
    },
  ],
  exclusive: [
    {
      id: 10,
      name: "Limited Edition #001",
      description: "Rare collectible item",
      price: 299.99,
      icon: Crown,
      features: ["Certificate of authenticity", "Limited to 100 pieces", "Display case included", "Lifetime warranty"],
      isPopular: false,
    },
    {
      id: 11,
      name: "Signed Memorabilia",
      description: "Officially signed collectible",
      price: 399.99,
      icon: Star,
      features: ["Hand-signed by celebrity", "Authentication included", "Premium framing", "Insurance coverage"],
      isPopular: false,
    },
    {
      id: 12,
      name: "Holographic Card",
      description: "Special holographic edition",
      price: 249.99,
      icon: Zap,
      features: ["3D holographic effect", "Rare variant", "Protective sleeve", "Grading eligible"],
      isPopular: false,
    },
    {
      id: 13,
      name: "First Edition Print",
      description: "Original print release",
      price: 349.99,
      icon: Calendar,
      features: ["First print run", "Numbered edition", "Artist signature", "Museum quality"],
      isPopular: false,
    },
  ],
  vip: [
    {
      id: 14,
      name: "Exclusive Dinner",
      description: "Private dining experience",
      price: 599.99,
      icon: Users,
      features: ["Private venue", "5-course meal", "Wine pairing", "Personal chef"],
      isPopular: false,
    },
    {
      id: 15,
      name: "Private Event Access",
      description: "Exclusive private gathering",
      price: 799.99,
      icon: Crown,
      features: ["Invitation only", "Premium seating", "Gourmet catering", "VIP lounge access"],
      isPopular: false,
    },
    {
      id: 16,
      name: "Luxury Package",
      description: "Ultimate premium experience",
      price: 1299.99,
      icon: Shield,
      features: ["All VIP benefits", "Concierge service", "Luxury transportation", "5-star accommodation"],
      isPopular: true,
    },
  ],
}

const categoryInfo = {
  membership: { title: "Membership Cards", description: "Join the official community" },
  permits: { title: "Meet & Greet Permits", description: "Get up close and personal" },
  exclusive: { title: "Exclusive Collectibles", description: "Limited edition items for collectors" },
  vip: { title: "VIP Experiences", description: "Premium access packages" },
}

export default function CategoryPage({ params }: { params: { id: string } }) {
  const [selectedProduct, setSelectedProduct] = useState<(typeof productsByCategory.membership)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const categoryId = params.id as keyof typeof productsByCategory
  const products = productsByCategory[categoryId] || []
  const info = categoryInfo[categoryId] || { title: "Products", description: "Browse our collection" }

  const handleProductClick = (product: (typeof productsByCategory.membership)[0]) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Category Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{info.title}</h2>
          <p className="text-lg text-muted-foreground">{info.description}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const IconComponent = product.icon
            return (
              <div
                key={product.id}
                onClick={() => handleProductClick(product)}
                className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-300 flex flex-col ${
                  product.isPopular
                    ? "bg-blue-50 border-2 border-amber-500 shadow-lg"
                    : "bg-blue-50 border-2 border-blue-100 shadow-md hover:shadow-lg"
                }`}
              >
                {/* Popular Badge */}
                {product.isPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="mb-4">
                  <IconComponent className="w-8 h-8 text-foreground" />
                </div>

                {/* Title and Description */}
                <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>

                {/* Price */}
                <div className="text-3xl font-bold text-foreground mb-4">${product.price}</div>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-grow">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-amber-500 font-bold mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Proceed Button */}
                <Button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleProductClick(product)
                  }}
                  className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-2 rounded-lg"
                >
                  Proceed
                </Button>
              </div>
            )
          })}
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity mt-12 text-primary"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Categories</span>
        </Link>
      </section>

      <ProductDetailModal product={selectedProduct} isOpen={isModalOpen} onClose={handleCloseModal} />

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-muted-foreground text-sm">
            <p>© 2025 Celebrity Cards. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
