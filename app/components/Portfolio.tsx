'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, Eye } from 'lucide-react'
import Image from 'next/image'

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('portfolio')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const filters = ['All', 'Branding', 'UI/UX', 'Web', 'Mobile']

  const projects = [
    {
      id: 1,
      title: 'Modern E-commerce Platform',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      description: 'Complete redesign of e-commerce platform with focus on conversion optimization',
      tags: ['UI Design', 'UX Research', 'Prototyping']
    },
    {
      id: 2,
      title: 'Tech Startup Branding',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      description: 'Complete brand identity for AI-powered fintech startup',
      tags: ['Logo Design', 'Brand Guidelines', 'Marketing Materials']
    },
    {
      id: 3,
      title: 'SaaS Dashboard Interface',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      description: 'Clean, data-driven dashboard for project management SaaS',
      tags: ['Web Design', 'Data Visualization', 'User Interface']
    },
    {
      id: 4,
      title: 'Mobile Banking App',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
      description: 'Intuitive mobile banking experience with advanced security features',
      tags: ['Mobile Design', 'UX Design', 'Financial Services']
    },
    {
      id: 5,
      title: 'Creative Agency Website',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      description: 'Award-winning website for creative agency with stunning animations',
      tags: ['Web Design', 'Animation', 'Creative Direction']
    },
    {
      id: 6,
      title: 'Fitness App Redesign',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      description: 'Complete UX overhaul for fitness tracking mobile application',
      tags: ['Mobile Design', 'Health Tech', 'User Research']
    }
  ]

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-neutral-50 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 dark:text-white mb-6">
              Design Portfolio
            </h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto mb-8"></div>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
              A curated selection of design work spanning branding, UI/UX, and digital experiences
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 focus-visible:focus ${
                  activeFilter === filter
                    ? 'bg-gold-400 text-navy-900'
                    : 'bg-white dark:bg-navy-950 text-neutral-600 dark:text-neutral-300 hover:bg-gold-400/10 dark:hover:bg-gold-400/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group bg-white dark:bg-navy-950 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${
                  isVisible ? 'animate-slide-up' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-gold-400 hover:text-navy-900 transition-colors focus-visible:focus"
                        aria-label="View project details"
                      >
                        <Eye size={20} />
                      </button>
                      <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-gold-400 hover:text-navy-900 transition-colors focus-visible:focus">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Project info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-gold-400/10 text-gold-400 text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-navy-900 dark:text-white mb-2 group-hover:text-gold-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-neutral-100 dark:bg-navy-900 text-neutral-600 dark:text-neutral-400 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for project details */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-navy-950 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                width={800}
                height={400}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-gold-400 hover:text-navy-900 transition-colors focus-visible:focus"
              >
                ×
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-300 mb-6">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gold-400/10 text-gold-400 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Portfolio