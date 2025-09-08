"use client"

import { useState, useEffect, useRef } from "react"

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Mobile app marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
      image: "https://agency4ai.in/assets/work_mobile_app-C3Sz8-bL.png",
      video: "https://www.w3schools.com/html/mov_bbb.mp4", // sample video
    },
    {
      id: 2,
      title: "Dashboard management",
      description: "We help you execute your plan and deliver results.",
      image: "https://agency4ai.in/assets/work_dashboard_management-B95Y9g_p.png",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: 3,
      title: "Fitness app promotion",
      description: "We help you create a marketing strategy that drives results.",
      image: "https://agency4ai.in/assets/work_fitness_app-DbcNwP80.png",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ]

  const cardRefs = useRef([])
  const [visible, setVisible] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, projects.length)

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
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our latest work
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From strategy to execution, we craft digital solutions that move your
            business forward.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isVisible = visible.includes(index)
            return (
              <div
                key={project.id}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                onClick={() => setSelectedProject(project)} // click => open popup
                className={`group cursor-pointer transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                } hover:scale-105`}
              >
                {/* Project Image */}
                <div className="relative mb-6 overflow-hidden rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Info */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Modal / Popup */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-gray-700 dark:text-gray-200 hover:text-red-500"
            >
              ✕
            </button>

            {/* Video */}
            <div className="w-full aspect-video mb-4">
              <video
                src={selectedProject.video}
                controls
                autoPlay
                className="w-full h-full rounded-lg"
              />
            </div>

            {/* Info */}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {selectedProject.description}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
