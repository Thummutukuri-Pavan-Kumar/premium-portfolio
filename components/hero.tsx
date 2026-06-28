'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Eye, Mail, MapPin } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import Image from 'next/image'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 2.5,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08),transparent_70%)]" />
      
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Availability Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-muted">Open to opportunities</span>
            </span>
          </motion.div>

          {/* Profile Picture */}
          <motion.div variants={itemVariants} className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-75 blur-sm animate-gradient" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-gradient" />
              
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-background bg-card">
                <Image
                  src="/images/profile.jpg"
                  alt="Thummutukuri Pavan Kumar"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 112px, 128px"
                />
              </div>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-space-grotesk font-bold tracking-tight">
              <span className="block text-white mb-2">Thummutukuri</span>
              <span className="block text-gradient">Pavan Kumar</span>
            </h1>
          </motion.div>

          {/* Role */}
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl lg:text-3xl text-muted font-light mb-4 max-w-3xl mx-auto"
          >
            Aspiring AI Engineer & Backend Developer
          </motion.p>
          
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted font-light mb-4 max-w-3xl mx-auto"
          >
            Frontend Developer
          </motion.p>

          {/* Location */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 text-muted mb-8">
            <MapPin size={16} />
            <span className="text-sm">Bengaluru, Karnataka, India</span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-muted mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Building intelligent software with Python, AI, and modern web technologies—creating 
            scalable solutions for real-world problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            {/* Download Resume - Using regular <a> tag for reliable download */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="/resume.pdf"
                download="Thummutukuri_Pavan_Kumar_Resume.pdf"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-xl text-white font-medium overflow-hidden transition-all hover:shadow-2xl hover:shadow-primary/25 inline-flex items-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Download size={20} />
                  Download Resume
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
              </a>
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 glass rounded-xl text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Eye size={20} />
              View Projects
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4 mb-16"
          >
            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/Thummutukuri-Pavan-Kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-primary/50 transition-all"
            >
              <FiGithub size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-primary/50 transition-all"
            >
              <FiLinkedin size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:pavankumarthummutukuri@gmail.com"
              className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-primary/50 transition-all"
            >
              <Mail size={20} />
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-muted"
            >
              <ArrowDown size={20} />
            </motion.div>
            <span className="text-xs text-muted tracking-wider uppercase">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}