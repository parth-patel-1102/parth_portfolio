'use client'

import { useState, useEffect } from 'react'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

const Experience = () => {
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

    const element = document.getElementById('experience')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      id: 1,
      company: 'MindsMaven IT Solutions',
      role: 'Software Development Engineer Intern',
      period: 'Jan 2025 – May 2025',
      location: 'Remote',
      type: 'Internship',
      description: 'Developing scalable backend systems and implementing modern software architecture patterns.',
      responsibilities: [
        'Built REST endpoints using Node.js and Express framework',
        'Implemented CQRS pattern for improved system scalability',
        'Optimized PostgreSQL queries using Knex.js ORM',
        'Set up log-based monitoring and alerting systems'
      ],
      technologies: ['Node.js', 'PostgreSQL', 'Knex.js', 'REST APIs', 'CQRS'],
      current: true
    },
    {
      id: 2,
      company: 'InnoBrain Technologies',
      role: 'Frontend Web Developer',
      period: 'Apr 2024 – Jun 2024',
      location: 'Remote',
      type: 'Contract',
      description: 'Focused on creating responsive user interfaces and integrating modern frontend technologies.',
      responsibilities: [
        'Developed responsive React components and user interfaces',
        'Integrated GraphQL APIs for efficient data fetching',
        'Collaborated with design team for pixel-perfect implementations',
        'Optimized application performance and user experience'
      ],
      technologies: ['React', 'GraphQL', 'JavaScript', 'CSS3', 'HTML5'],
      current: false
    }
  ]

  const skills = {
    'Languages & Frameworks': ['Java', 'Python', 'Node.js', 'React', 'SQL', 'HTML/CSS', 'TypeScript'],
    'Cloud & DevOps': ['AWS (EC2, S3, CloudWatch, RDS, SQS)', 'CI/CD (GitHub Actions)', 'Docker'],
    'Core Concepts': ['Data Structures & Algorithms', 'Database Management', 'Operating Systems', 'Object-Oriented Programming']
  }

  const certifications = [
    {
      name: 'AWS Solutions Architect Associate (SAA-C03)',
      issuer: 'Amazon Web Services',
      date: '2025',
      credentialId: 'AWS-SAA-C03-2025',
      verifyLink: 'https://www.credly.com/badges/5794432c-0bd8-44c3-b494-3cb51a007246/public_url'
    },
    {
      name: 'Machine Learning with Python',
      issuer: 'IBM',
      date: '2024',
      credentialId: 'IBM-ML-PY-2024',
      verifyLink: 'https://www.coursera.org/account/accomplishments/verify/GJFGJ8FLDQ92'
    },
    {
      name: 'Java Programming Specialization',
      issuer: 'Coursera',
      date: '2023',
      credentialId: 'COURSERA-JAVA-2023',
      verifyLink: 'https://www.coursera.org/account/accomplishments/specialization/3LBN8S4BBADL'
    },
    {
      name: 'SQL for Data Science',
      issuer: 'Coursera',
      date: '2023',
      credentialId: 'COURSERA-SQL-2023',
      verifyLink: 'https://www.coursera.org/account/accomplishments/verify/9CDFSA7AYYZ7'
    }
  ]

  return (
    <section id="experience" className="py-20 lg:py-32 bg-neutral-50 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 dark:text-white mb-6">
              Experience & Skills
            </h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Experience Timeline */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-8">
                Professional Experience
              </h3>
              
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gold-400/30"></div>
                
                <div className="space-y-12">
                  {experiences.map((exp, index) => (
                    <div
                      key={exp.id}
                      className={`relative pl-12 ${
                        isVisible ? 'animate-slide-up' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-2 w-4 h-4 rounded-full border-4 ${
                        exp.current 
                          ? 'bg-gold-400 border-gold-400' 
                          : 'bg-white dark:bg-navy-950 border-gold-400'
                      }`}></div>
                      
                      {/* Experience card */}
                      <div className="bg-white dark:bg-navy-950 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-wrap items-start justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-navy-900 dark:text-white mb-1">
                              {exp.role}
                            </h4>
                            <p className="text-lg font-semibold text-gold-400 mb-2">
                              {exp.company}
                            </p>
                          </div>
                          {exp.current && (
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {exp.period}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {exp.location}
                          </div>
                          <span className="px-2 py-1 bg-neutral-100 dark:bg-navy-900 rounded text-xs">
                            {exp.type}
                          </span>
                        </div>
                        
                        <p className="text-neutral-600 dark:text-neutral-300 mb-4">
                          {exp.description}
                        </p>
                        
                        <div className="space-y-2 mb-4">
                          {exp.responsibilities.map((resp, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-gold-400 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-neutral-600 dark:text-neutral-300">
                                {resp}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-gold-400/10 text-gold-400 text-xs rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills & Certifications */}
            <div className="space-y-8">
              {/* Skills */}
              <div>
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-6">
                  Technical Skills
                </h3>
                <div className="space-y-6">
                  {Object.entries(skills).map(([category, skillList]) => (
                    <div key={category} className="bg-white dark:bg-navy-950 rounded-xl p-4">
                      <h4 className="font-semibold text-navy-900 dark:text-white mb-3 text-sm">
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skillList.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-neutral-100 dark:bg-navy-900 text-neutral-700 dark:text-neutral-300 text-xs rounded"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-6">
                  Certifications
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div
                      key={cert.credentialId}
                      className={`bg-white dark:bg-navy-950 rounded-xl p-4 hover:bg-gold-400/5 dark:hover:bg-gold-400/5 transition-colors ${
                        isVisible ? 'animate-slide-up' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-navy-900 dark:text-white text-sm leading-tight">
                          {cert.name}
                        </h4>
                        <a
                          href={cert.verifyLink}
                          className="text-gold-400 hover:text-gold-500 transition-colors focus-visible:focus"
                          aria-label="Verify certification"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-400 text-xs mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-neutral-500 dark:text-neutral-500 text-xs">
                        {cert.date} • ID: {cert.credentialId}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience