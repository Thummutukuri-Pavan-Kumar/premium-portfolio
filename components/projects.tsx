'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ExternalLink, X, Leaf, Brain, Cloud, 
  MessageSquare, LayoutDashboard, Shield, Database,
  ChevronRight, Sparkles, Code2, Building2
} from 'lucide-react'
import { FiGithub } from 'react-icons/fi'

interface Project {
  title: string
  description: string
  longDescription: string
  problem: string
  solution: string
  features: string[]
  challenges: string[]
  impact: string
  technologies: string[]
  githubUrl: string
  liveUrl: string
  icon: any
  color: string
  highlights: { label: string; value: string }[]
}

const projects: Project[] = [
  {
    title: 'AgriOS AI',
    description: 'AI-powered farm intelligence platform helping farmers make informed agricultural decisions through intelligent recommendations and real-time insights',
    longDescription: 'AgriOS AI is an AI-powered farm intelligence platform designed to help farmers make informed agricultural decisions through intelligent recommendations and real-time insights. The platform combines crop recommendation, plant disease detection, weather information, AI-assisted guidance, and modern dashboard analytics into a unified application. Built with Python, FastAPI, React, and PostgreSQL, it demonstrates full-stack development, backend API design, authentication, and AI integration while focusing on scalable and user-friendly software architecture.',
    problem: 'Farmers often lack access to timely, data-driven agricultural advice, leading to inefficient crop selection, delayed disease detection, and reduced yields. Traditional farming methods lack integration with modern AI and weather intelligence.',
    solution: 'Built an integrated AI platform combining crop recommendation algorithms, deep learning-based disease detection, real-time weather data, and an AI assistant to provide actionable farming insights through a modern, responsive web interface with secure JWT authentication.',
    features: [
      'AI-powered Crop Recommendation engine',
      'Plant Disease Detection using Deep Learning',
      'Real-Time Weather Integration',
      'AI Assistant for Agricultural Guidance',
      'Interactive Farmer Dashboard with analytics',
      'JWT Authentication & Secure REST APIs',
      'Responsive React Frontend',
      'FastAPI-powered Backend Architecture',
      'PostgreSQL Database with optimized queries',
      'Docker-Ready containerized deployment',
    ],
    challenges: [
      'Designing a scalable backend architecture with FastAPI',
      'Integrating multiple AI modules into a single platform',
      'Building secure authentication and authorization with JWT',
      'Managing communication between React frontend and FastAPI backend',
      'Structuring the project for maintainability and future expansion',
    ],
    impact: 'AgriOS AI demonstrates how Artificial Intelligence and modern web technologies can support smarter farming by providing data-driven recommendations and improving access to agricultural insights. It showcases practical full-stack engineering skills, AI integration, and scalable backend development while addressing real-world agricultural challenges.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Machine Learning', 'TensorFlow', 'Scikit-learn', 'JWT', 'REST APIs', 'Docker', 'Git'],
    githubUrl: 'https://github.com/Thummutukuri-Pavan-Kumar/AgriOS-AI',
    liveUrl: 'https://agri-os-ai-snowy.vercel.app',
    icon: Leaf,
    color: 'from-green-500 to-emerald-600',
    highlights: [
      { label: 'ML Models', value: '4' },
      { label: 'API Endpoints', value: '20+' },
      { label: 'Tech Stack', value: '12 Tools' },
    ],
  },
  {
    title: 'AI Code Visualization Platform',
    description: 'AI-powered platform that transforms source code into visual representations and beginner-friendly explanations to improve program understanding',
    longDescription: 'Developed an interactive web platform that analyzes Python source code using AST techniques and generates flowcharts, UML diagrams, execution visualizations, and AI-based explanations. The system helps students and developers understand program structure, logic, and execution flow more effectively through visual and interactive learning.',
    problem: 'Understanding program logic by reading source code alone is difficult for students and beginner programmers. Existing tools mainly focus on code writing and execution but do not provide clear visualization, execution understanding, or beginner-friendly explanations.',
    solution: 'The platform automatically analyzes source code and generates flowcharts, UML diagrams, execution insights, and AI-generated explanations, providing an interactive and visual approach to learning programming concepts.',
    features: [
      'AST-based static code analysis',
      'Automatic flowchart generation from code',
      'UML diagram generation (Class, Sequence, Activity)',
      'AI-powered line-by-line code explanation',
      'Program summary generation using AI',
      'Interactive execution flow visualization',
      'API-based frontend and backend architecture',
    ],
    challenges: [
      'Integrating AST analysis with visualization modules',
      'Automatically generating UML diagrams from source code',
      'Managing communication between React frontend and FastAPI backend',
      'Handling different code structures and edge cases during analysis',
      'Designing an intuitive and beginner-friendly user interface',
    ],
    impact: 'The platform simplifies program understanding and reduces the learning curve for beginners by combining visualization, UML generation, and AI-based explanations into a single interactive learning environment.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Python', 'FastAPI', 'Uvicorn', 'Python AST', 'React Flow', 'REST APIs', 'Git'],
    githubUrl: 'https://github.com/Thummutukuri-Pavan-Kumar/code-visualization-platform',
    liveUrl: '#',
    icon: Code2,
    color: 'from-blue-500 to-indigo-600',
    highlights: [
      { label: 'Analysis Type', value: 'AST-Based' },
      { label: 'Diagram Types', value: '4' },
      { label: 'Tech Stack', value: '10 Tools' },
    ],
  },
  {
    title: 'Hostel Management System',
    description: 'A web-based management system designed to automate hostel operations such as room allocation, student records, and fee management',
    longDescription: 'Developed a centralized Hostel Management System to simplify hostel administration and reduce manual paperwork. The system manages student registrations, room allocation, fee tracking, and complaint management through an efficient and user-friendly interface.',
    problem: 'Traditional hostel management relies heavily on manual record keeping, making room allocation, fee tracking, and student management time-consuming and error-prone.',
    solution: 'The Hostel Management System digitizes hostel operations by providing a centralized platform for managing student information, room assignments, fees, and complaints efficiently.',
    features: [
      'Student registration and profile management',
      'Room allocation and vacancy tracking',
      'Fee payment and payment history management',
      'Complaint and maintenance request management',
      'Admin dashboard with hostel statistics',
      'Search and filtering of student records',
      'Secure login and role-based access control',
    ],
    challenges: [
      'Designing an efficient database schema for students and rooms',
      'Managing room availability dynamically',
      'Implementing secure authentication and authorization',
      'Maintaining data consistency across multiple modules',
      'Creating an intuitive user interface for administrators',
    ],
    impact: 'The system reduces paperwork, improves administrative efficiency, minimizes errors in room allocation and fee management, and provides faster access to hostel information.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'MySQL', 'Git'],
    githubUrl: 'https://github.com/Thummutukuri-Pavan-Kumar/Hostel_Management_System',
    liveUrl: '#',
    icon: Building2,
    color: 'from-orange-500 to-red-600',
    highlights: [
      { label: 'Modules', value: '5' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Framework', value: 'Django' },
    ],
  },
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden">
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
            Projects
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">Featured</span>
            <span className="text-white"> Work</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Showcasing technical expertise through impactful, real-world projects
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.2 }}
              className="group glass rounded-3xl p-6 lg:p-10 hover:bg-white/[0.06] transition-all duration-300 cursor-pointer border border-white/[0.05] hover:border-white/[0.15]"
              onClick={() => setSelectedProject(project)}
            >
              <div className="grid lg:grid-cols-5 gap-8">
                <div className="lg:col-span-1">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.color} p-0.5 shadow-lg`}
                  >
                    <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                      <project.icon className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                </div>

                <div className="lg:col-span-3 space-y-4">
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-space-grotesk font-bold text-white group-hover:text-gradient transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted leading-relaxed mt-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 8).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs font-medium rounded-full glass text-muted hover:text-white hover:bg-white/[0.08] transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 8 && (
                      <span className="px-3 py-1 text-xs font-medium rounded-full glass text-muted">
                        +{project.technologies.length - 8} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-primary group-hover:text-white transition-colors">
                    <span>View Case Study</span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="lg:col-span-1 grid grid-cols-3 lg:grid-cols-1 gap-3">
                  {project.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="glass rounded-xl p-3 text-center hover:bg-white/[0.08] transition-all">
                      <div className="text-lg font-space-grotesk font-bold text-gradient">
                        {highlight.value}
                      </div>
                      <div className="text-xs text-muted">{highlight.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/[0.05]">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-white hover:bg-white/10 transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiGithub size={16} />
                  View Code
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg text-sm text-white hover:from-primary/30 hover:to-accent/30 transition-all"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProject(project)
                  }}
                >
                  <Sparkles size={16} />
                  Case Study
                </motion.button>
                {project.liveUrl !== '#' && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-white hover:bg-white/10 transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-card rounded-3xl p-6 lg:p-10 max-w-4xl max-h-[85vh] overflow-y-auto border border-white/[0.08] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 glass rounded-lg hover:bg-white/20 transition-all z-10"
              >
                <X size={20} />
              </button>

              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${selectedProject.color} shadow-lg`}>
                      <selectedProject.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-space-grotesk font-bold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <p className="text-muted leading-relaxed">{selectedProject.longDescription}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass rounded-2xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-red-400">●</span> Problem
                    </h4>
                    <p className="text-muted leading-relaxed text-sm">{selectedProject.problem}</p>
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-green-400">●</span> Solution
                    </h4>
                    <p className="text-muted leading-relaxed text-sm">{selectedProject.solution}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 glass rounded-xl p-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Challenges Overcome</h4>
                  <div className="space-y-3">
                    {selectedProject.challenges.map((challenge, i) => (
                      <div key={i} className="flex items-start gap-3 glass rounded-xl p-4">
                        <span className="text-primary font-mono text-sm flex-shrink-0">0{i + 1}</span>
                        <p className="text-sm text-muted">{challenge}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Impact & Results</h4>
                  <div className="glass rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                    <p className="text-white text-center leading-relaxed">{selectedProject.impact}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span key={i} className="px-4 py-2 glass rounded-full text-sm text-white">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 glass rounded-xl text-white hover:bg-white/10 transition-all"
                  >
                    <FiGithub size={20} />
                    View Source Code
                  </motion.a>
                  {selectedProject.liveUrl !== '#' && (
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-xl text-white"
                    >
                      <ExternalLink size={20} />
                      View Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}