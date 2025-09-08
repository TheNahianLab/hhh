"use client"

import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left side - Logo, description, nav */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded transform rotate-12 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm transform -rotate-12"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                editivpro
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 max-w-md leading-relaxed">
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-6">
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                Services
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                Our Work
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                Contact Us
              </a>
            </nav>
          </div>

          {/* Right side - Payment Methods & Partners */}
          <div className="space-y-8">
            {/* Payment Methods */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Payment Methods
              </h3>
              <div className="flex flex-wrap gap-4 mt-4 items-center">
                <img src="/images/payment/visa.png" alt="Visa" className="h-8" />
                <img src="/images/payment/mastercard.png" alt="Mastercard" className="h-8" />
                <img src="/images/payment/amex.png" alt="American Express" className="h-8" />
                <img src="/images/payment/applepay.png" alt="Apple Pay" className="h-8" />
                <img src="/images/payment/paypal.png" alt="PayPal" className="h-8" />
              </div>
            </div>

            {/* Our Partners */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Our Partners
              </h3>
              <div className="flex flex-wrap gap-6 mt-4 items-center">
                <img src="/images/partners/google.png" alt="Google" className="h-6" />
                <img src="/images/partners/tripadvisor.png" alt="Tripadvisor" className="h-6" />
                <img src="/images/partners/partner1.png" alt="Partner 1" className="h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom - Copyright & Social */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © 2025 editivpro. All rights reserved.
          </p>

          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
