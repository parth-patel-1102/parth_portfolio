'use client'

import { useState, useEffect } from 'react'
import { Github, ExternalLink, Code, Database, Cloud, Zap } from 'lucide-react'

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('projects')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      id: 1,
      title: 'AI Interview Taker',
      description: 'Intelligent interview simulation platform with automated question generation and real-time response evaluation using advanced AI models.',
      icon: <Code className="w-8 h-8" />,
      tech: ['Node.js', 'TypeScript', 'Firebase', 'OpenAI API', 'Gemini API'],
      highlights: [
        'Automated interview question generation',
        'Real-time response evaluation & feedback',
        'Multi-model AI integration (OpenAI + Gemini)',
        'Scalable Firebase backend architecture'
      ],
      github: 'https://github.com/parth-patel-1102/MOCK-AI',
      demo: 'https://github.com/parth-patel-1102/MOCK-AI',
      status: 'Live'
    },
    {
      id: 2,
      title: 'Laptop Price Predictor',
      description: 'Machine learning model for accurate laptop price prediction with high accuracy and fast response times deployed on AWS infrastructure.',
      icon: <Database className="w-8 h-8" />,
      tech: ['Python', 'Scikit-learn', 'Flask', 'AWS EC2', 'Pandas'],
      highlights: [
        'R² score of ~0.91 accuracy',
        '1,300+ training records processed',
        'Deployed on AWS EC2 for scalability',
        '<200ms average response time'
      ],
      github: 'https://github.com/parth-patel-1102/Laptop_price_predictor',
      demo: 'https://github.com/parth-patel-1102/Laptop_price_predictor',
      status: 'Live'
    },
    {
      id: 3,
      title: 'Evently - Ticket Booking System',
      description: 'Enterprise-grade scalable ticket booking platform handling high concurrent loads with advanced monitoring and CQRS architecture.',
      icon: <Cloud className="w-8 h-8" />,
      tech: ['AWS', 'Node.js', 'PostgreSQL', 'Redis', 'SQS', 'React'],
      highlights: [
        '10K+ concurrent requests handled',
        '<150ms average latency',
        'CQRS API architecture implementation',
        'GitHub Actions CI/CD + CloudWatch monitoring'
      ],
      github: 'https://github.com/parth-patel-1102/evently-ticketing-app',
      demo: 'https://github.com/parth-patel-1102/evently-ticketing-app',
      status: 'Live'
    }
  ]

  return (
    <section id="projects" className="py-20 lg:py-32 bg-white dark:bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 dark:text-white mb-6">
              Software Projects
            </h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto mb-8"></div>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
              Full-stack applications showcasing modern development practices and scalable architecture
            </p>
          </div>

          {/* Projects grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`group relative bg-neutral-50 dark:bg-navy-900 rounded-3xl p-8 lg:p-12 hover:bg-gold-400/5 dark:hover:bg-gold-400/5 transition-all duration-500 transform hover:scale-[1.02] ${
                  isVisible ? 'animate-slide-up' : ''
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                  {/* Project icon and basic info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="flex-shrink-0 p-4 bg-gold-400/10 rounded-2xl text-gold-400 group-hover:bg-gold-400 group-hover:text-navy-900 transition-colors">
                        {project.icon}
                      </div>
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-2xl font-bold text-navy-900 dark:text-white group-hover:text-gold-400 transition-colors">
                            {project.title}
                          </h3>
                          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium rounded-full">
                            {project.status}
                          </span>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-navy-900 dark:bg-white text-white dark:text-navy-900 hover:bg-gold-400 hover:text-navy-900 dark:hover:bg-gold-400 dark:hover:text-navy-900 font-medium rounded-lg transition-colors focus-visible:focus"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 font-medium rounded-lg transition-colors focus-visible:focus"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </div>
                  </div>

                  {/* Tech stack and highlights */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Tech stack */}
                    <div>
                      <h4 className="text-lg font-semibold text-navy-900 dark:text-white mb-4">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-white dark:bg-navy-950 text-neutral-700 dark:text-neutral-300 text-sm font-medium rounded-lg border border-neutral-200 dark:border-navy-800 hover:border-gold-400 dark:hover:border-gold-400 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key highlights */}
                    <div>
                      <h4 className="text-lg font-semibold text-navy-900 dark:text-white mb-4">
                        Key Achievements
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {project.highlights.map((highlight, idx) => (
                          <div
                            key={idx}
                            className="flex items-start space-x-3 p-3 bg-white dark:bg-navy-950 rounded-lg"
                          >
                            <div className="flex-shrink-0 w-2 h-2 bg-gold-400 rounded-full mt-2"></div>
                            <span className="text-sm text-neutral-600 dark:text-neutral-300">
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Zap className="w-16 h-16 text-gold-400" />
                </div>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center mt-16">
            <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-6">
              Interested in seeing more projects or discussing a collaboration?
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center px-8 py-4 bg-gold-400 hover:bg-gold-500 text-navy-900 font-semibold rounded-lg transition-colors focus-visible:focus"
            >
              Let's Work Together
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects