"use client"

import { useState, useEffect } from "react"

export default function Hero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [videoSrc, setVideoSrc] = useState("")
  const [animateContent, setAnimateContent] = useState(false)

  useEffect(() => {
    // Always reload video with cache-busting query
    setVideoSrc(
      `https://cdn.pixabay.com/video/2023/11/21/190002-887067381_tiny.mp4?cb=${Date.now()}`
    )

    // Trigger entrance animation after a small delay
    const timer = setTimeout(() => setAnimateContent(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      {videoSrc && (
        <video
          key={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 z-0 ${
            isVideoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Fallback gradient while video loads */}
      {!isVideoLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 z-0 animate-pulse" />
      )}

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content */}
      <div
        className={`relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto transition-all duration-1000 ${
          animateContent
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 shadow-lg border border-white/20 transition-all duration-700 delay-200">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-xs font-semibold text-white">
              J
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white flex items-center justify-center text-xs font-semibold text-white">
              S
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-xs font-semibold text-white">
              M
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white flex items-center justify-center text-xs font-semibold text-white">
              A
            </div>
          </div>
          <span className="text-sm font-medium text-gray-100">
            Trusted by 10k+ people
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight transition-all duration-700 delay-300">
          Turning imagination into{" "}
          <span className="text-cyan-300 font-extrabold">digital</span> impact.
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-400">
          Creating meaningful connections and turning big ideas into interactive
          digital experiences.
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-xl animate-pulse hidden lg:block z-10" />
      <div className="absolute bottom-32 left-16 w-24 h-24 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-lg animate-pulse hidden lg:block z-10" />
    </section>
  )
}
