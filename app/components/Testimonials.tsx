'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('testimonials')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'TechCorp Inc.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'Working with this developer was an absolute pleasure. The attention to detail and technical expertise delivered results that exceeded our expectations. The project was completed on time and within budget.',
      rating: 5,
      project: 'E-commerce Platform Redesign'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO',
      company: 'StartupXYZ',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'The scalability and performance optimizations implemented were game-changing for our platform. We saw a 40% improvement in load times and can now handle 10x more concurrent users.',
      rating: 5,
      project: 'Backend Infrastructure Overhaul'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Design Director',
      company: 'Creative Agency',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'The collaboration between design and development was seamless. Every pixel was perfectly implemented, and the animations brought our vision to life beautifully.',
      rating: 5,
      project: 'Brand Website Development'
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Founder',
      company: 'FinTech Solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'Security and compliance were handled expertly. The implementation of our payment system was flawless, and we passed all security audits on the first try.',
      rating: 5,
      project: 'Secure Payment Platform'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'VP of Engineering',
      company: 'Enterprise Corp',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
      content: 'The code quality and documentation were exceptional. The entire team was able to understand and maintain the codebase immediately. A true professional.',
      rating: 5,
      project: 'Enterprise Dashboard System'
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Marketing Director',
      company: 'Growth Agency',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      content: 'The website performance improvements led to a 60% increase in conversions. The technical SEO optimizations were particularly impressive.',
      rating: 5,
      project: 'Performance Optimization'
    }
  ]

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white dark:bg-navy-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 dark:text-white mb-6">
              Client Testimonials
            </h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto mb-8"></div>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
              What clients say about working with me and the results we've achieved together
            </p>
          </div>

          {/* Testimonials carousel */}
          <div className="relative max-w-4xl mx-auto">
            {/* Main testimonial card */}
            <div className="relative bg-neutral-50 dark:bg-navy-900 rounded-3xl p-8 lg:p-12 shadow-2xl">
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-gold-400/20">
                <Quote className="w-16 h-16" />
              </div>

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial content */}
                <blockquote className="text-xl lg:text-2xl text-navy-900 dark:text-white font-medium leading-relaxed mb-8">
                  "{testimonials[currentIndex].content}"
                </blockquote>

                {/* Project info */}
                <div className="mb-6">
                  <p className="text-gold-400 font-semibold">
                    Project: {testimonials[currentIndex].project}
                  </p>
                </div>

                {/* Author info */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-navy-900 dark:text-white">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white dark:bg-navy-900 rounded-full shadow-lg hover:bg-gold-400 hover:text-navy-900 dark:hover:bg-gold-400 dark:hover:text-navy-900 text-neutral-600 dark:text-neutral-300 transition-colors focus-visible:focus"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white dark:bg-navy-900 rounded-full shadow-lg hover:bg-gold-400 hover:text-navy-900 dark:hover:bg-gold-400 dark:hover:text-navy-900 text-neutral-600 dark:text-neutral-300 transition-colors focus-visible:focus"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors focus-visible:focus ${
                    index === currentIndex
                      ? 'bg-gold-400'
                      : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-gold-400/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Testimonial grid preview */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`bg-neutral-100 dark:bg-navy-900 rounded-xl p-6 cursor-pointer hover:bg-gold-400/5 dark:hover:bg-gold-400/5 transition-colors ${
                  isVisible ? 'animate-slide-up' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => goToTestimonial(index)}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-navy-900 dark:text-white text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-neutral-600 dark:text-neutral-400 text-xs">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
                <p className="text-neutral-600 dark:text-neutral-300 text-sm line-clamp-3">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials