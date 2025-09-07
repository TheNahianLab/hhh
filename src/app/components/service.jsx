"use client"

import { useState, useEffect, useRef } from "react"
import { Megaphone, FileText, PenTool, Twitter } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Megaphone,
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
    },
    {
      icon: FileText,
      title: "Content marketing",
      description: "We help you execute your plan and deliver results.",
    },
    {
      icon: PenTool,
      title: "Content writing",
      description: "We help you create a marketing strategy that drives results.",
    },
    {
      icon: Twitter,
      title: "Social media",
      description:
        "We help you build a strong social media presence and engage with your audience.",
    },
  ]

  const cardRefs = useRef([])
  const [visible, setVisible] = useState([])

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, services.length)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setVisible((prev) => {
              if (!prev.includes(index)) return [...prev, index]
              return prev
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100" />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.8)_1px,transparent_0)]"
        style={{ backgroundSize: "20px 20px" }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
            How can we help?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
            From strategy to execution, we craft digital solutions that move your
            business forward.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            const isVisible = visible.includes(index)

            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/50 shadow-sm transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                } hover:shadow-lg hover:scale-[1.02] hover:bg-white/90`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
