'use client'

import { motion } from 'framer-motion'
import { Heart, Mail, ArrowUp } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-6">
          
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-space-grotesk font-bold"
          >
            <span className="text-gradient">TPK</span>
          </motion.div>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
            {['About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://github.com/Thummutukuri-Pavan-Kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <FiGithub size={16} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={16} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="mailto:pavankumarthummutukuri@gmail.com"
              className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
              aria-label="Send Email"
            >
              <Mail size={16} />
            </motion.a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted space-y-1">
            <p>
              Designed & Developed with{' '}
              <Heart size={14} className="inline text-red-500 fill-red-500 animate-pulse" />{' '}
              by{' '}
              <span className="text-white font-medium">Thummutukuri Pavan Kumar</span>
            </p>
            <p>
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Back to Top Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="p-3 glass rounded-full text-muted hover:text-white transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}