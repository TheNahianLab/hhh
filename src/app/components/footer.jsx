"use client"

import { useState } from "react"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  const [email, setEmail] = useState("")

  const handleSubscribe = (e) => {
    e.preventDefault()
    console.log("Newsletter subscription:", email)
    setEmail("") // clear input after submit
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left side - Logo, description, nav */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded transform rotate-12 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm transform -rotate-12"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                agency<span className="text-blue-500">.ai</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 max-w-md leading-relaxed">
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Services
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Our Work
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact Us
              </a>
            </nav>
          </div>

          {/* Right side - Newsletter */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Subscribe to our newsletter</h3>
            <p className="text-gray-600">The latest news, articles, and resources, sent to your inbox weekly.</p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom - Copyright & Social */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2025 GreatStack. All rights reserved.</p>

          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 hover:text-gray-900 transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 hover:text-gray-900 transition-colors"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 hover:text-gray-900 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 hover:text-gray-900 transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
