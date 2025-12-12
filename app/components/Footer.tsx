'use client'

import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/parth-patel-1102',
      icon: <Github className="w-5 h-5" />
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/parth-patel-880662230/',
      icon: <Linkedin className="w-5 h-5" />
    },
    {
      name: 'Email',
      href: 'mailto:pparth110222@gmail.com',
      icon: <Mail className="w-5 h-5" />
    }
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy-950 dark:bg-navy-950 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Brand section */}
          <div className="md:col-span-2">
            <button 
              onClick={scrollToTop}
              className="text-2xl font-bold text-white hover:text-gold-400 transition-colors mb-4 focus-visible:focus"
            >
              Parth
            </button>
            <p className="text-neutral-400 mb-6 max-w-md leading-relaxed">
              Full-stack developer and designer crafting premium digital experiences 
              with modern technologies and thoughtful design principles.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-navy-900 rounded-lg text-neutral-400 hover:bg-gold-400 hover:text-navy-900 transition-colors focus-visible:focus"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-neutral-400 hover:text-gold-400 transition-colors text-sm focus-visible:focus"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-2 text-sm">
              <p className="text-neutral-400">
                <span className="text-neutral-300">Email:</span><br />
                <a 
                  href="mailto:your.email@example.com" 
                  className="text-gold-400 hover:text-gold-300 transition-colors"
                >
                  pparth110222@gmail.com
                </a>
              </p>
              <p className="text-neutral-400">
                <span className="text-neutral-300">Location:</span><br />
                Dallas, Texas, USA
              </p>
              <div className="pt-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-xs font-medium">Available for work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-navy-800 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2 text-neutral-400 text-sm">
            <span>© {currentYear} Parth. Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>and lots of coffee.</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <button
              onClick={scrollToTop}
              className="text-neutral-400 hover:text-gold-400 transition-colors focus-visible:focus"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer