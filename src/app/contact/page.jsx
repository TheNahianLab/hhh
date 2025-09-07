"use client"

import { useState, useEffect } from "react"
import { Send } from "lucide-react"
import Header from "@/app/components/header"
import Footer from "@/app/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isClient, setIsClient] = useState(false)
  const [animate, setAnimate] = useState(false) // animation trigger

  useEffect(() => {
    setIsClient(true)
    // Trigger animation shortly after mount
    const timer = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isClient) return

    const phone = "966500324068"
    const text = `Hello, my name is ${formData.name}.
Email: ${formData.email}
Message: ${formData.message}`

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")
  }

  if (!isClient) return null

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Header />

      <section className="flex-1 flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className={`text-center max-w-2xl mb-10 transition-all duration-700 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at velit maximus, molestie est a, tempor magna.
          </p>
        </div>

        {/* Contact Form */}
        <div
          className={`w-full max-w-md bg-card rounded-2xl shadow-xl border border-border p-8 lg:p-10 transition-all duration-700 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full bg-input border border-border rounded-lg px-4 py-3 text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className="w-full bg-input border border-border rounded-lg px-4 py-3 text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                placeholder="Tell us about your project or how we can help you..."
                className="w-full bg-input border border-border rounded-lg px-4 py-3 text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Send className="w-5 h-5" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
