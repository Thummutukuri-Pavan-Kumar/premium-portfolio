'use client'

import { motion } from 'framer-motion'
import { Code2, Brain, Server, Lightbulb, Sparkles, Coffee } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code Advocate',
    description: 'I write readable, maintainable, and well-structured code with a focus on simplicity, scalability, and long-term maintainability.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Passionate about building intelligent applications using machine learning and AI to solve practical, real-world challenges.',
  },
  {
    icon: Server,
    title: 'Python Backend',
    description: 'Experienced in developing scalable backend applications, REST APIs, and modern web services using Python and FastAPI.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'I enjoy analyzing complex challenges, breaking them into manageable solutions, and building efficient software with attention to detail.',
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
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
            About Me
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">Engineering</span>
            <span className="text-white"> with Purpose</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A passionate developer focused on creating impactful software solutions
            that solve real-world problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              {/* Who I Am Card */}
              <div className="glass rounded-2xl p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Coffee className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Who I Am</h3>
                </div>
                <p className="text-muted leading-relaxed">
                  Hello! I&apos;m <span className="text-white font-semibold">Thummutukuri Pavan Kumar</span>, 
                  a recent <span className="text-white font-semibold">Master of Computer Applications (MCA)</span> graduate 
                  with a strong passion for backend engineering, Artificial Intelligence, and modern software development. 
                  I enjoy transforming complex ideas into scalable, user-focused applications using{' '}
                  <span className="text-white font-semibold">Python, FastAPI, React, and Machine Learning</span>.
                </p>
                <p className="text-muted leading-relaxed mt-3">
                  Through hands-on projects, I&apos;ve strengthened my problem-solving abilities and developed 
                  a solid foundation in building clean, maintainable, and production-ready software. 
                  I&apos;m eager to contribute to innovative teams, continuously expand my skills, and create 
                  technology that delivers real-world value.
                </p>
              </div>

              {/* What I Do Card */}
              <div className="glass rounded-2xl p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <Sparkles className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">What I Do</h3>
                </div>
                <p className="text-muted leading-relaxed">
                  I specialize in <span className="text-white font-semibold">Python backend development</span>, 
                  API design, and AI-powered application development. My primary technology stack includes{' '}
                  <span className="text-white font-semibold">Python, FastAPI, React, SQL, Django, and Machine Learning</span>, 
                  enabling me to build scalable full-stack solutions with modern development practices.
                </p>
                <p className="text-muted leading-relaxed mt-3">
                  I enjoy designing efficient backend systems, integrating AI capabilities into applications, 
                  and writing clean, maintainable code that follows industry standards. My goal is to build 
                  reliable software that solves practical problems while continuously learning new technologies 
                  and improving as a software engineer.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Projects Built', value: '3+' },
                { label: 'Technologies', value: '6+' },
                { label: 'Certifications', value: '3+' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass rounded-xl p-4 text-center group cursor-default"
                >
                  <div className="text-2xl lg:text-3xl font-space-grotesk font-bold text-gradient mb-1 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="group glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                    <item.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}