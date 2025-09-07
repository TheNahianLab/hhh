"use client";

import { useState, useEffect, useRef } from "react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import ProjectCard from "@/app/components/project-card";
import ProjectModal from "@/app/components/project-modal";

// Sample project data
const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    description: "A modern e-commerce platform built with Next.js and Stripe integration.",
    thumbnail: "/ecommerce-website-mockup.png",
    preview: "/ecommerce-website-full-preview.jpg",
    fullDescription:
      "A comprehensive e-commerce solution featuring user authentication, product catalog, shopping cart functionality, and secure payment processing through Stripe. Built with Next.js, TypeScript, and Tailwind CSS for optimal performance and user experience.",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates.",
    thumbnail: "/task-management-app.png",
    preview: "/task-management-dashboard.png",
    fullDescription:
      "A full-featured task management application that enables teams to collaborate effectively. Features include real-time updates, drag-and-drop task organization, deadline tracking, and team member assignments. Built with React, Node.js, and Socket.io.",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with location-based forecasts.",
    thumbnail: "/weather-dashboard-interface.png",
    youtubeId: "dQw4w9WgXcQ",
    fullDescription:
      "An intuitive weather dashboard that provides detailed weather information based on user location. Features include 7-day forecasts, interactive maps, weather alerts, and beautiful data visualizations. Integrates with multiple weather APIs for accurate data.",
  },
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardRefs = useRef([]);
  const [visibleCards, setVisibleCards] = useState([]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, projects.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) => {
              if (!prev.includes(index)) return [...prev, index];
              return prev;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore my portfolio of web applications, mobile apps, and creative projects. Click on any project to see
            more details and live previews.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => {
            const isVisible = visibleCards.includes(index);
            return (
              <div
                key={project.id}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <ProjectCard project={project} onClick={() => handleProjectClick(project)} />
              </div>
            );
          })}
        </div>
      </div>

      <Footer />

      {/* Modal */}
      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={handleCloseModal} />
    </main>
  );
}
