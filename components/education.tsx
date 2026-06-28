'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Award, Code2, Briefcase } from 'lucide-react'

const timelineItems = [
  {
    year: '2026',
    title: 'Master of Computer Applications (MCA)',
    institution: 'MADANAPALLE INSTITUTE OF TECHNOLOGY & SCIENCE, Madanapalle, AP',
    description: 'Pursuing advanced studies in computer science with focus on AI/ML and backend development',
    icon: GraduationCap,
    highlights: ['Percentage: 81%', 'Specialization: AI & Software Engineering', 'Duration: 2024-2026'],
  },
  {
    year: '2026',
    title: 'AgriOS AI - Major Project',
    institution: 'Personal Project',
    description: 'Built full-stack AI agriculture platform with ML models, crop recommendation, and disease detection',
    icon: Code2,
    highlights: ['Python, FastAPI, React, MySQL', '4 ML Models', '20+ API Endpoints'],
  },
  {
    year: '2026',
    title: 'Hostel Management System',
    institution: 'Academic Project',
    description: 'Developed a comprehensive hostel management solution for streamlining student accommodation operations',
    icon: Code2,
    highlights: ['Full-Stack Development', 'Database Management', 'User Authentication'],
  },
  {
    year: '2025',
    title: 'AI-Powered Code Visualization & Explanation System',
    institution: 'Academic Project',
    description: 'Built an intelligent system that visualizes and explains code structures using AI for better learning and debugging',
    icon: Code2,
    highlights: ['AI Integration', 'Code Analysis', 'Interactive Visualization'],
  },
  {
    year: '2025',
    title: 'Python Full Stack Internship',
    institution: 'Pentagon Space, Bengaluru',
    description: 'Hands-on experience in full-stack development using Python, building scalable web applications',
    icon: Briefcase,
    highlights: ['Python Development', 'Full-Stack Applications', 'Industry Experience'],
  },
  {
    year: '2024',
    title: 'Bachelor of Science (B.Sc) - Computer Science',
    institution: 'SRI SRINIVASA DEGREE COLLEGE, MPL, AP',
    description: 'Foundation in computer science, programming fundamentals, and software development',
    icon: BookOpen,
    highlights: ['Percentage: 77%', 'Major: Computer Science', 'Duration: 2021-2024'],
  },
  {
    year: '2023',
    title: 'Machine Learning Certification',
    institution: 'Online Learning Platform',
    description: 'Deep dive into ML algorithms, supervised and unsupervised learning techniques',
    icon: Award,
    highlights: ['Supervised & Unsupervised Learning', 'Neural Networks Basics', 'Practical Implementation'],
  },
]

export function Education() {
  return (
    <section id="education" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 glass rounded-full text-sm text-primary mb-4"
          >
            Journey
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">Education</span>
            <span className="text-white"> & Timeline</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            My learning journey, projects, and key milestones in software development
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30 md:-translate-x-px" />

          <div className="space-y-8">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15 }}
                className={`relative flex items-start gap-6 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/25 z-10">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-25" />
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-xs font-mono text-primary">{item.year}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-primary mb-3">{item.institution}</p>
                    <p className="text-sm text-muted leading-relaxed mb-4">{item.description}</p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {item.highlights.map((highlight, hIndex) => (
                        <div key={hIndex} className="flex items-center gap-2 text-xs text-muted">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}