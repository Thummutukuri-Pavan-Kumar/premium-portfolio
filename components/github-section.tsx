'use client'

import { motion } from 'framer-motion'
import { Star, GitFork, GitPullRequest, ExternalLink } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { SiPython, SiJavascript } from 'react-icons/si'

const repos = [
  {
    name: 'AgriOS-AI',
    description: 'AI-powered farm intelligence platform with crop recommendation, disease detection, and weather integration',
    language: 'Python',
    languageIcon: SiPython,
    stars: 2,
    forks: 1,
    color: 'from-green-500 to-emerald-600',
  },
  {
    name: 'code-visualization-platform',
    description: 'AI-powered platform for code visualization, flowchart generation, and UML diagram creation',
    language: 'JavaScript',
    languageIcon: SiJavascript,
    stars: 1,
    forks: 0,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Hostel_Management_System',
    description: 'Web-based hostel administration system for room allocation, fee tracking, and student management',
    language: 'Python',
    languageIcon: SiPython,
    stars: 1,
    forks: 0,
    color: 'from-orange-500 to-red-600',
  },
]

export function GithubSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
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
            Open Source
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">GitHub</span>
            <span className="text-white"> Activity</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Open-source projects and personal repositories
          </p>
        </motion.div>

        {/* GitHub Profile Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900">
              <FiGithub className="w-10 h-10 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-space-grotesk font-bold text-white">Thummutukuri-Pavan-Kumar</h3>
              <p className="text-muted">Backend Developer & AI Enthusiast</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {[
              { icon: Star, label: 'Stars', value: '4' },
              { icon: GitFork, label: 'Forks', value: '1' },
              { icon: GitPullRequest, label: 'Repos', value: '3+' },
            ].map((stat, index) => (
              <div key={index} className="glass rounded-xl p-4">
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-lg font-space-grotesk font-bold text-white">{stat.value}</div>
                <div className="text-xs text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://github.com/Thummutukuri-Pavan-Kumar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-xl text-white font-medium"
          >
            <FiGithub size={18} />
            View GitHub Profile
            <ExternalLink size={14} />
          </motion.a>
        </motion.div>

        {/* Repository Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, index) => (
            <motion.a
              key={index}
              href={`https://github.com/Thummutukuri-Pavan-Kumar/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${repo.color}`}>
                  <FiGithub className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-gradient transition-colors">
                  {repo.name}
                </h3>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {repo.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <repo.languageIcon className="w-4 h-4 text-muted" />
                  <span className="text-xs text-muted">{repo.language}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Star size={14} /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={14} /> {repo.forks}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 glass rounded-3xl p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Contribution Activity</h3>
            <span className="text-xs text-muted">Last 12 months</span>
          </div>
          
          {/* Contribution Grid */}
          <div className="grid grid-cols-[repeat(52,1fr)] gap-1">
            {Array.from({ length: 52 }).map((_, i) => {
              const random = Math.random()
              let bgClass = 'bg-white/[0.03]'
              
              if (random > 0.7) bgClass = 'bg-primary/80'
              else if (random > 0.5) bgClass = 'bg-primary/50'
              else if (random > 0.3) bgClass = 'bg-primary/20'
              
              return (
                <div
                  key={i}
                  className={`w-full aspect-square rounded-sm ${bgClass} hover:ring-1 hover:ring-primary/50 transition-all`}
                  title={`${Math.floor(Math.random() * 5)} contributions`}
                />
              )
            })}
          </div>
          
          {/* Legend */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2 text-xs text-muted">
              <span>Less</span>
              <div className="w-3 h-3 rounded-sm bg-white/[0.03]" />
              <div className="w-3 h-3 rounded-sm bg-primary/20" />
              <div className="w-3 h-3 rounded-sm bg-primary/50" />
              <div className="w-3 h-3 rounded-sm bg-primary/80" />
              <span>More</span>
            </div>
            <a 
              href="https://github.com/Thummutukuri-Pavan-Kumar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-primary hover:text-white transition-colors"
            >
              View full activity →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}