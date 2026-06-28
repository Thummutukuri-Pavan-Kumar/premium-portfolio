'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink, Calendar, Building2, Trophy, BookOpen } from 'lucide-react'

const certifications = [
  {
    title: 'Python Full Stack Development',
    organization: 'Pentagon Space, Bengaluru',
    year: '2026',
    duration: '6 Months Internship',
    description: 'Completed intensive full-stack development training with hands-on experience in Python, web frameworks, and building scalable applications in a professional environment.',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-600',
    skills: ['Python', 'Full-Stack Development', 'Web Frameworks', 'Industry Experience'],
    type: 'Internship',
  },
  {
    title: 'NPTEL - Management Information System (MIS)',
    organization: 'NPTEL (IIT)',
    year: '2025',
    score: '72%',
    description: 'Successfully completed the NPTEL certification in Management Information Systems, covering enterprise systems, data management, and IT infrastructure for business operations.',
    icon: BookOpen,
    color: 'from-blue-500 to-cyan-600',
    skills: ['MIS', 'Enterprise Systems', 'Data Management', 'IT Infrastructure'],
    type: 'Certification',
  },
  {
    title: 'Acquiring Data - Level 1 (AI Fundamentals)',
    organization: 'Nasscom & FutureSkills Prime',
    year: '2025',
    description: 'Completed AI Fundamentals certification through Accenture\'s AIASCEND program, covering data acquisition techniques and foundational AI concepts.',
    icon: Award,
    color: 'from-violet-500 to-purple-600',
    skills: ['AI Fundamentals', 'Data Acquisition', 'Accenture AIASCEND'],
    type: 'Certification',
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 lg:py-32 overflow-hidden">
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
            Credentials
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">Certifications</span>
            <span className="text-white"> & Training</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Professional certifications and industry training that validate my technical expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group glass rounded-2xl p-6 lg:p-8 hover:bg-white/[0.06] transition-all duration-300 flex flex-col"
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  cert.type === 'Internship' 
                    ? 'bg-yellow-500/20 text-yellow-400' 
                    : 'bg-primary/20 text-primary'
                }`}>
                  {cert.type}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl font-space-grotesk font-bold text-white group-hover:text-gradient transition-colors mb-2">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Building2 size={14} />
                    <span>{cert.organization}</span>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {cert.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-muted">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{cert.year}</span>
                  </div>
                  {cert.score && (
                    <div className="flex items-center gap-1">
                      <Trophy size={12} />
                      <span>Score: {cert.score}</span>
                    </div>
                  )}
                  {cert.duration && (
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{cert.duration}</span>
                    </div>
                  )}
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {cert.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 text-xs rounded-full glass text-muted group-hover:bg-white/[0.08] transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Gradient Line */}
              <div className={`h-1 rounded-full bg-gradient-to-r ${cert.color} mt-6 opacity-50 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted">
            Continuously learning and pursuing new certifications to stay at the forefront of technology
          </p>
        </motion.div>
      </div>
    </section>
  )
}