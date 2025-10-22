"use client"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Users, Ticket, Shield, ChevronDown } from "lucide-react"
import { Header } from "@/components/header"
import { useState } from "react"

const categories = [
  {
    id: "membership",
    title: "Membership Cards",
    description: "Join the official community",
    icon: Users,
    color: "from-blue-50 to-cyan-50",
    count: 4,
  },
  {
    id: "permits",
    title: "Meet & Greet Permits",
    description: "Get up close and personal",
    icon: Ticket,
    color: "from-amber-50 to-orange-50",
    count: 5,
  },
  {
    id: "exclusive",
    title: "Exclusive Collectibles",
    description: "Limited edition items",
    icon: Star,
    color: "from-purple-50 to-pink-50",
    count: 8,
  },
  {
    id: "vip",
    title: "VIP Experiences",
    description: "Premium access packages",
    icon: Shield,
    color: "from-emerald-50 to-teal-50",
    count: 6,
  },
]

const faqs = [
  {
    question: "How do I purchase celebrity cards?",
    answer:
      "Browse our categories, select a card, and click 'Proceed' to complete your purchase via Bitcoin. You'll receive a QR code and wallet address for payment.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We currently accept Bitcoin payments. Scan the QR code or copy the wallet address provided during checkout to complete your transaction.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Digital cards and memberships are delivered instantly via email. Physical collectibles are shipped within 5-7 business days.",
  },
  {
    question: "Can I return or exchange items?",
    answer:
      "Digital products are non-refundable. Physical items can be returned within 30 days in original condition for a full refund.",
  },
  {
    question: "Are these items authentic?",
    answer:
      "Yes, all items are officially licensed and authenticated. Each purchase comes with a certificate of authenticity.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer: "Yes! Contact our sales team for bulk orders and special pricing on multiple purchases.",
  },
]

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
      >
        <span className="font-semibold text-foreground">{question}</span>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="px-6 py-4 bg-muted/30 border-t border-border">
          <p className="text-muted-foreground">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const [openFAQ, setOpenFAQ] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <section className="relative w-full h-screen sm:h-[700px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        </div>
        <div className="relative h-full flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 text-balance">
                Justin Bieber Exclusive Collection
              </h1>
              <p className="text-xl text-gray-100 mb-8 text-balance">
                Own a piece of music history with exclusive cards, meet & greet permits, and VIP experiences
              </p>
              <Link href="/category/permits">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
                  Explore Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">About Celebrity Cards</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Welcome to the ultimate destination for celebrity collectibles and exclusive experiences. We bring fans
              closer to their favorite celebrities through authenticated merchandise, premium memberships, and
              unforgettable meet & greet opportunities.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Each item in our collection is carefully curated and officially licensed, ensuring authenticity and
              quality. Whether you're a dedicated fan or a collector, we have something special for everyone.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent/20 rounded-lg p-4">
                <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="bg-accent/20 rounded-lg p-4">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <p className="text-sm text-muted-foreground">Exclusive Items</p>
              </div>
            </div>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop"
              alt="Celebrity Cards Collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Exclusive Celebrity Cards & Experiences
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover premium collectibles, memberships, and unforgettable experiences with your favorite celebrities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.id} href={`/category/${category.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 group">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                    <CardDescription className="text-base">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        {category.count} items available
                      </span>
                      <span className="text-primary font-semibold">Browse →</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our products and services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQ === index}
              onToggle={() => setOpenFAQ(openFAQ === index ? -1 : index)}
            />
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-card/50 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Shipping Info
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>© 2025 Celebrity Cards. All rights reserved. | Officially Licensed & Authenticated</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
