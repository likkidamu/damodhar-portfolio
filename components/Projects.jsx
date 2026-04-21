'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'
import AnimatedHeading from './AnimatedHeading'
import { RiExternalLinkLine, RiGithubFill, RiHeartPulseLine, RiStore2Line, RiRobotLine, RiSmartphoneLine, RiRadioButtonLine } from 'react-icons/ri'

const projects = [
  {
    icon: RiHeartPulseLine,
    title: 'AI Gym Tracker',
    type: 'AI Application',
    color: '#00d4ff',
    gradient: 'from-cyan-500/20 to-blue-600/10',
    description:
      'An AI-powered gym tracking application that intelligently logs workouts, tracks progress over time, and provides smart recommendations. Built with a clean auth flow and real-time data updates.',
    tags: ['AI', 'React', 'Next.js', 'Authentication', 'Real-time'],
    live: 'https://gymtracker-sand.vercel.app/login',
    github: 'https://github.com/likkidamu',
    status: 'Live',
    statusColor: '#22c55e',
  },
  {
    icon: RiStore2Line,
    title: 'Full Stack E-Commerce',
    type: 'Full Stack Web App',
    color: '#8b5cf6',
    gradient: 'from-purple-500/20 to-pink-600/10',
    description:
      'A complete full-stack e-commerce platform with product catalog, cart management, user authentication, and checkout flow. End-to-end implementation from UI to backend APIs.',
    tags: ['React', 'Node.js', 'REST APIs', 'Full Stack', 'E-Commerce'],
    live: 'https://damodhar-ecommerce-fullstack.netlify.app/',
    github: 'https://github.com/likkidamu',
    status: 'Live',
    statusColor: '#22c55e',
  },
  {
    icon: RiRobotLine,
    title: 'GitHub Repo Analyzer',
    type: 'AI Agent · Gemini',
    color: '#00d4ff',
    gradient: 'from-cyan-500/20 to-teal-600/10',
    description:
      'Paste any GitHub repo URL and get an instant AI-powered analysis — tech stack, activity level, strengths, improvement suggestions, and a score out of 10. Powered by Gemini 2.5 Flash.',
    tags: ['Gemini 2.5', 'Next.js', 'AI Agent', 'GitHub API'],
    live: 'https://git-repo-analyzer-adk-agent.netlify.app/',
    github: 'https://github.com/likkidamu/repo-analyzer',
    status: 'Live',
    statusColor: '#22c55e',
  },
  {
    icon: RiSmartphoneLine,
    title: 'SDHS BG Program',
    type: 'React Native · Mobile',
    color: '#8b5cf6',
    gradient: 'from-purple-500/20 to-indigo-600/10',
    description:
      'A React Native mobile application built for a volunteering program. Provides a clean, cross-platform mobile experience for managing and participating in community service activities.',
    tags: ['React Native', 'TypeScript', 'Mobile', 'Volunteering'],
    live: null,
    github: 'https://github.com/likkidamu/SDHS-BG-Frontend',
    status: 'Open Source',
    statusColor: '#00d4ff',
  },
]

function ProjectCard({ project, index }) {
  const Icon = project.icon
  const cardRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 })

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', borderColor: `${project.color}18` }}
      whileHover={{ borderColor: `${project.color}50`, boxShadow: `0 8px 40px ${project.color}25` }}
      className="glass rounded-2xl overflow-hidden transition-[border-color,box-shadow] duration-300 group flex flex-col"
    >
      {/* Card top banner */}
      <div className={`h-28 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${project.color}33 1px, transparent 1px), linear-gradient(90deg, ${project.color}33 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10"
          style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}30` }}
        >
          <Icon size={30} />
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: project.color }}>
            {project.type}
          </p>
          <div className="flex items-center gap-1.5">
            <RiRadioButtonLine size={11} style={{ color: project.statusColor }} className="animate-pulse" />
            <span className="text-xs font-medium" style={{ color: project.statusColor }}>
              {project.status}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-3">{project.title}</h3>
        <p className="text-sm text-white/65 leading-relaxed mb-5 flex-1">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: `${project.color}12`,
                color: project.color,
                border: `1px solid ${project.color}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90"
              style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}35` }}
            >
              <RiExternalLinkLine size={14} />
              Live Demo
            </a>
          ) : (
            <span className="text-xs text-muted italic">Proprietary · Internal</span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-muted hover:text-white transition-colors duration-200 px-3 py-2 glass rounded-full"
            >
              <RiGithubFill size={15} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">Work</p>
          <AnimatedHeading text="Projects" className="text-4xl md:text-5xl font-black text-white mb-4" />
          <p className="text-muted text-base max-w-xl mx-auto">
            From personal side projects to production AI systems powering real businesses.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
