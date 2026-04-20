'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { RiRobotLine, RiEyeLine, RiRadioButtonLine } from 'react-icons/ri'
import AnimatedHeading from './AnimatedHeading'

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const numeric = parseFloat(target)
    if (isNaN(numeric)) { setCount(target); return }
    let start = 0
    const step = numeric / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= numeric) { setCount(numeric); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const projects = [
  {
    icon: RiRobotLine,
    title: 'BDR Agent System',
    status: 'In Production',
    statusColor: '#22c55e',
    color: '#00d4ff',
    description:
      'Replacing traditional Business Development Rep workflows with fully autonomous AI agents. These agents prospect, qualify, engage, and follow up — end to end — without human intervention.',
    impact: '40% improvement in automation throughput',
    tags: ['LLMs', 'Agentic AI', 'MCP', 'Python', 'Java', 'OAuth2'],
  },
  {
    icon: RiEyeLine,
    title: 'User Behavior Monitor',
    status: 'Active Development',
    statusColor: '#f59e0b',
    color: '#8b5cf6',
    description:
      'Post-onboarding AI system that continuously monitors, analyzes, and acts on user behavior patterns. Detects anomalies, predicts churn signals, and triggers intelligent interventions.',
    impact: 'Continuous real-time behavioral intelligence',
    tags: ['AI', 'Behavioral Analytics', 'Knowledge Graphs', 'Vector DBs', 'NLP'],
  },
]

export default function Building() {
  return (
    <section id="building" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">Linq · 2025</p>
          <AnimatedHeading text="Currently Building" className="text-4xl md:text-5xl font-black text-white mb-4" />
          <p className="text-muted text-base max-w-xl mx-auto">
            Two systems that push the frontier of what autonomous AI can do in production environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ borderColor: `${project.color}50`, boxShadow: `0 0 30px ${project.color}18` }}
                className="glass rounded-2xl p-8 transition-all duration-300 group cursor-default"
                style={{ borderColor: `${project.color}20` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: `${project.color}18`, color: project.color }}
                  >
                    <Icon size={28} />
                  </div>
                  <div className="flex items-center gap-2">
                    <RiRadioButtonLine size={12} style={{ color: project.statusColor }} className="animate-pulse" />
                    <span className="text-xs font-semibold" style={{ color: project.statusColor }}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-5">{project.description}</p>

                {/* Impact metric */}
                <div
                  className="text-xs font-semibold px-3 py-2 rounded-lg mb-5 inline-block"
                  style={{ background: `${project.color}12`, color: project.color }}
                >
                  ↑ {project.impact}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        color: '#94a3b8',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: '99.9', suffix: '%', label: 'Uptime' },
            { value: '10', suffix: 'M+', label: 'Events/Day' },
            { value: '40', suffix: '%', label: 'Throughput Gain' },
            { value: '6', suffix: '+', label: 'Years Engineering' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-black text-gradient mb-1">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-muted uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
