'use client'

import { useEffect, useState } from 'react'
import { Code, Zap, Users, Award, Database, Cloud } from 'lucide-react'

const About = () => {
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

    const element = document.getElementById('about')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      icon: <Code className="w-8 h-8" />,
      number: "49+",
      label: "Problems Solved",
      description: "Complex technical challenges"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      number: "10K+",
      label: "Requests Handled",
      description: "High-performance systems"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "<150ms",
      label: "Latency",
      description: "Lightning-fast responses"
    }
  ]

  const tools = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'AWS', icon: '☁️' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'Tailwind', icon: '🎨' },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 bg-white dark:bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 dark:text-white mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Bio content */}
            <div className="space-y-6">
              <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
                I'm a passionate full-stack developer and creative designer who believes in the power of 
                clean code and thoughtful design. With expertise spanning modern web technologies and 
                cloud infrastructure, I craft digital experiences that are both beautiful and performant.
              </p>
              
              <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
                My approach combines technical excellence with user-centered design principles, ensuring 
                every project delivers measurable results. I thrive on solving complex problems and 
                turning ambitious ideas into reality.
              </p>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-navy-900 dark:text-white mb-4">
                  Tools I Use
                </h3>
                <div className="flex flex-wrap gap-3">
                  {tools.map((tool, index) => (
                    <div
                      key={tool.name}
                      className="flex items-center space-x-2 px-4 py-2 bg-neutral-100 dark:bg-navy-900 rounded-lg hover:bg-gold-400/10 transition-colors"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="text-lg">{tool.icon}</span>
                      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`group p-6 bg-neutral-50 dark:bg-navy-900 rounded-2xl hover:bg-gold-400/5 dark:hover:bg-gold-400/5 transition-all duration-300 transform hover:scale-105 ${
                    isVisible ? 'animate-slide-up' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-3 bg-gold-400/10 rounded-xl text-gold-400 group-hover:bg-gold-400 group-hover:text-navy-900 transition-colors">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-navy-900 dark:text-white mb-1">
                        {stat.number}
                      </div>
                      <div className="text-lg font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        {stat.label}
                      </div>
                      <div className="text-sm text-neutral-500 dark:text-neutral-400">
                        {stat.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About