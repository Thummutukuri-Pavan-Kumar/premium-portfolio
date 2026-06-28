// 'use client'

// import { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { Menu, X, Mail, FileText } from 'lucide-react'
// import { FiGithub, FiLinkedin } from 'react-icons/fi'
// import Link from 'next/link'

// const navItems = [
//   { label: 'About', href: '#about' },
//   { label: 'Skills', href: '#skills' },
//   { label: 'Projects', href: '#projects' },
//   { label: 'Education', href: '#education' },
//   { label: 'Contact', href: '#contact' },
// ]

// export function Navigation() {
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//   const [activeSection, setActiveSection] = useState('')

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)

//       const sections = navItems.map(item => item.href.replace('#', ''))
//       for (const section of [...sections].reverse()) {
//         const element = document.getElementById(section)
//         if (element) {
//           const rect = element.getBoundingClientRect()
//           if (rect.top <= 120) {
//             setActiveSection(section)
//             break
//           }
//         }
//       }
//     }

//     window.addEventListener('scroll', handleScroll, { passive: true })
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const scrollToSection = (href: string) => {
//     const element = document.querySelector(href)
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' })
//     }
//     setIsMobileMenuOpen(false)
//   }

//   return (
//     <motion.nav
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 2.2 }}
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//         isScrolled
//           ? 'bg-background/80 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20'
//           : 'bg-transparent'
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16 lg:h-20">
//           <Link 
//             href="/" 
//             className="flex items-center space-x-2 group"
//             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           >
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="relative"
//             >
//               <div className="text-xl lg:text-2xl font-space-grotesk font-bold">
//                 <span className="text-gradient">TPK</span>
//               </div>
//               <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
//             </motion.div>
//           </Link>

//           <div className="hidden lg:flex items-center space-x-1">
//             {navItems.map((item) => (
//               <button
//                 key={item.href}
//                 onClick={() => scrollToSection(item.href)}
//                 className="relative px-4 py-2 group"
//               >
//                 <span className={`text-sm font-medium transition-colors duration-200 ${
//                   activeSection === item.href.replace('#', '')
//                     ? 'text-white'
//                     : 'text-muted hover:text-white'
//                 }`}>
//                   {item.label}
//                 </span>
//                 {activeSection === item.href.replace('#', '') && (
//                   <motion.div
//                     layoutId="activeSection"
//                     className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full"
//                     transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                   />
//                 )}
//               </button>
//             ))}
//           </div>

//           <div className="hidden lg:flex items-center space-x-3">
//             <div className="flex items-center space-x-2 pr-3 border-r border-white/[0.08]">
//               <motion.a
//                 whileHover={{ scale: 1.15, y: -2 }}
//                 whileTap={{ scale: 0.95 }}
//                 href="https://github.com/Thummutukuri-Pavan-Kumar"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
//                 aria-label="GitHub"
//               >
//                 <FiGithub size={16} />
//               </motion.a>
//               <motion.a
//                 whileHover={{ scale: 1.15, y: -2 }}
//                 whileTap={{ scale: 0.95 }}
//                 href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
//                 aria-label="LinkedIn"
//               >
//                 <FiLinkedin size={16} />
//               </motion.a>
//               <motion.a
//                 whileHover={{ scale: 1.15, y: -2 }}
//                 whileTap={{ scale: 0.95 }}
//                 href="mailto:pavankumarthummutukuri@gmail.com"
//                 className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
//                 aria-label="Email"
//               >
//                 <Mail size={16} />
//               </motion.a>
//             </div>
            
//             <motion.a
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               href="/resume.pdf"
//               download
//               className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-sm font-medium text-white shadow-lg hover:shadow-primary/25 transition-shadow"
//             >
//               <FileText size={14} />
//               Resume
//             </motion.a>
//           </div>

//           <button
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             className="lg:hidden p-2 glass rounded-lg text-white"
//             aria-label="Toggle menu"
//           >
//             {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>
//       </div>

//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//             className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-white/[0.08]"
//           >
//             <div className="px-4 py-6 space-y-2">
//               {navItems.map((item) => (
//                 <button
//                   key={item.href}
//                   onClick={() => scrollToSection(item.href)}
//                   className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
//                     activeSection === item.href.replace('#', '')
//                       ? 'bg-primary/20 text-white'
//                       : 'text-muted hover:text-white hover:bg-white/5'
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               ))}
              
//               <div className="pt-4 mt-4 border-t border-white/[0.08] space-y-2">
//                 <a
//                   href="/resume.pdf"
//                   download
//                   className="block w-full px-4 py-3 bg-gradient-to-r from-primary to-accent rounded-xl text-sm font-medium text-white text-center"
//                 >
//                   Download Resume
//                 </a>
//                 <div className="flex justify-center space-x-4 pt-2">
//                   <a href="https://github.com/Thummutukuri-Pavan-Kumar" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg text-muted">
//                     <FiGithub size={16} />
//                   </a>
//                   <a href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg text-muted">
//                     <FiLinkedin size={16} />
//                   </a>
//                   <a href="mailto:pavankumarthummutukuri@gmail.com" className="p-2 glass rounded-lg text-muted">
//                     <Mail size={16} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>
//   )
// }

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mail, FileText } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import Link from 'next/link'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = navItems.map(item => item.href.replace('#', ''))
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 2.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="text-xl lg:text-2xl font-space-grotesk font-bold">
                <span className="text-gradient">TPK</span>
              </div>
              <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="relative px-4 py-2 group"
              >
                <span className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.href.replace('#', '')
                    ? 'text-white'
                    : 'text-muted hover:text-white'
                }`}>
                  {item.label}
                </span>
                {activeSection === item.href.replace('#', '') && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Social Icons */}
            <div className="flex items-center space-x-2 pr-3 border-r border-white/[0.08]">
              <motion.a
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Thummutukuri-Pavan-Kumar"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:pavankumarthummutukuri@gmail.com"
                className="p-2 glass rounded-lg text-muted hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </motion.a>
            </div>
            
            {/* Resume Button - Fixed with motion.div wrapper + regular <a> */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="/resume.pdf"
                download="Thummutukuri_Pavan_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-sm font-medium text-white shadow-lg hover:shadow-primary/25 transition-shadow"
              >
                <FileText size={14} />
                Resume
              </a>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 glass rounded-lg text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-white/[0.08]"
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.href.replace('#', '')
                      ? 'bg-primary/20 text-white'
                      : 'text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 mt-4 border-t border-white/[0.08] space-y-2">
                <a
                  href="/resume.pdf"
                  download="Thummutukuri_Pavan_Kumar_Resume.pdf"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-primary to-accent rounded-xl text-sm font-medium text-white text-center"
                >
                  <FileText size={14} className="inline mr-2" />
                  Download Resume
                </a>
                <div className="flex justify-center space-x-4 pt-2">
                  <a href="https://github.com/Thummutukuri-Pavan-Kumar" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg text-muted">
                    <FiGithub size={16} />
                  </a>
                  <a href="https://linkedin.com/in/thummutukuri-pavan-kumar-2a097b2b6" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg text-muted">
                    <FiLinkedin size={16} />
                  </a>
                  <a href="mailto:pavankumarthummutukuri@gmail.com" className="p-2 glass rounded-lg text-muted">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}