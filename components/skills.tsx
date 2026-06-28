'use client'

import { motion } from 'framer-motion'
import { 
  SiPython, SiFastapi, SiReact, SiNextdotjs, SiTensorflow,
  SiMysql, SiGit, SiDocker, SiPostman, SiLinux,
  SiJavascript, SiTypescript, SiTailwindcss, SiHtml5,
  SiDjango, SiScikitlearn, SiJupyter, SiGithub,
} from 'react-icons/si'
import { Brain, Database, Globe, Server, Sparkles, Terminal } from 'lucide-react'

const skillCategories = [
  {
    title: 'Backend Development',
    icon: Server,
    color: 'from-blue-500 to-blue-700',
    glowColor: 'rgba(59, 130, 246, 0.15)',
    skills: [
      { name: 'Python', level: 90, icon: SiPython },
      { name: 'REST APIs', level: 88, icon: Globe },
      { name: 'FastAPI', level: 85, icon: SiFastapi },
      { name: 'Django', level: 85, icon: SiDjango },
      { name: 'JWT Authentication', level: 82, icon: Terminal },
    ],
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    color: 'from-cyan-500 to-cyan-700',
    glowColor: 'rgba(6, 182, 212, 0.15)',
    skills: [
      { name: 'Tailwind CSS', level: 85, icon: SiTailwindcss },
      { name: 'React', level: 80, icon: SiReact },
      { name: 'JavaScript', level: 78, icon: SiJavascript },
      { name: 'HTML', level: 77, icon: SiHtml5 },
      { name: 'Next.js', level: 75, icon: SiNextdotjs },
    ],
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    color: 'from-violet-500 to-violet-700',
    glowColor: 'rgba(139, 92, 246, 0.15)',
    skills: [
      { name: 'AI Integration', level: 80, icon: Sparkles },
      { name: 'Machine Learning', level: 75, icon: SiTensorflow },
      { name: 'Deep Learning', level: 65, icon: Brain },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: Terminal,
    color: 'from-emerald-500 to-emerald-700',
    glowColor: 'rgba(16, 185, 129, 0.15)',
    skills: [
      { name: 'Git', level: 85, icon: SiGit },
      { name: 'MySQL', level: 82, icon: SiMysql },
      { name: 'Docker', level: 75, icon: SiDocker },
      { name: 'Linux', level: 60, icon: SiLinux },
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 overflow-hidden">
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
            Skills
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space-grotesk font-bold mb-4">
            <span className="text-gradient">Technical</span>
            <span className="text-white"> Arsenal</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Technologies and tools I leverage to build exceptional software
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: categoryIndex * 0.1 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-6 lg:p-8 hover:bg-white/[0.06] transition-all duration-300"
              style={{ boxShadow: `0 0 30px ${category.glowColor}` }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-space-grotesk font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    {category.skills.length} technologies
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-4 h-4 text-muted group-hover:text-white transition-colors" />
                        <span className="text-sm font-medium text-white">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-muted">{skill.level}%</span>
                    </div>
                    
                    <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1, 
                          delay: categoryIndex * 0.1 + skillIndex * 0.15,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                      >
                        <div className="absolute inset-0 bg-white/20 blur-sm" />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technology Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 lg:mt-20 text-center"
        >
          <p className="text-sm text-muted mb-6">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: SiPython, label: 'Python' },
              { icon: SiFastapi, label: 'FastAPI' },
              { icon: SiDjango, label: 'Django' },
              { icon: SiReact, label: 'React' },
              { icon: SiNextdotjs, label: 'Next.js' },
              { icon: SiTensorflow, label: 'TensorFlow' },
              { icon: SiScikitlearn, label: 'Scikit-learn' },
              { icon: SiMysql, label: 'MySQL' },
              { icon: SiGit, label: 'Git' },
              { icon: SiGithub, label: 'GitHub' },
              { icon: SiDocker, label: 'Docker' },
              { icon: SiPostman, label: 'Postman' },
              { icon: SiJavascript, label: 'JavaScript' },
              { icon: SiTypescript, label: 'TypeScript' },
              { icon: SiTailwindcss, label: 'Tailwind CSS' },
              { icon: SiHtml5, label: 'HTML5' },
              { icon: SiJupyter, label: 'Jupyter' },
              { icon: SiLinux, label: 'Linux' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.05 }}
                whileHover={{ scale: 1.2, y: -4 }}
                className="p-3 glass rounded-xl hover:bg-white/[0.08] transition-all cursor-default"
                title={tech.label}
              >
                <tech.icon className="w-6 h-6 text-muted hover:text-white transition-colors" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}