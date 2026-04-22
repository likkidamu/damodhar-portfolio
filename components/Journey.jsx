'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { RiCodeSSlashLine, RiGraduationCapLine, RiBrainLine, RiRobotLine } from 'react-icons/ri'
import AnimatedHeading from './AnimatedHeading'

const timeline = [
  {
    year: '2019',
    label: 'The Beginning',
    role: 'Full Stack Engineer',
    company: 'Broadridge Financial Solutions',
    location: 'Hyderabad, India',
    period: 'Apr 2019 – Nov 2022',
    icon: RiCodeSSlashLine,
    color: '#00d4ff',
    description:
      'Started as a backend engineer writing Java Spring Boot APIs, then grew into full stack. Built the foundation — scalable systems, CI/CD pipelines, Python automation. Reduced regression bugs by 40%.',
    tags: ['Java', 'Spring Boot', 'Python', 'REST APIs', 'GitHub CI/CD'],
  },
  {
    year: '2022',
    label: 'The Pivot',
    role: 'MS Information Systems',
    company: 'University of Memphis',
    location: 'Memphis, USA',
    period: 'Dec 2022 – Apr 2024',
    icon: RiGraduationCapLine,
    color: '#8b5cf6',
    description:
      'Left a stable engineering career to go all-in on AI. CGPA 3.8. Deep-dived into machine learning, NLP, and intelligent systems — the pivot that changed everything.',
    tags: ['AI/ML', 'NLP', 'Information Systems', 'CGPA: 3.8'],
  },
  {
    year: '2024',
    label: 'Into AI',
    role: 'Full Stack Engineer (AI)',
    company: 'Discover Financial Services',
    location: 'Chicago, USA',
    period: 'Mar 2024 – Jan 2025',
    icon: RiBrainLine,
    color: '#00d4ff',
    description:
      'Applied AI to real finance problems. Built AI workflows for fraud detection, processing 10M+ events daily with Kafka and RabbitMQ. Kubernetes, Terraform, reduced cloud costs by 30%.',
    tags: ['LLMs', 'Kafka', 'Kubernetes', 'Terraform', 'Fraud Detection'],
  },
  {
    year: '2025',
    label: 'The Future',
    role: 'Full Stack Engineer (AI)',
    company: 'Linq',
    location: 'Alabama, USA',
    period: 'Jan 2025 – Present',
    icon: RiRobotLine,
    color: '#8b5cf6',
    description:
      'Building the next frontier — autonomous agents that replace BDR workflows entirely, and intelligent post-onboarding systems that continuously monitor user behavior. 99.9% uptime. MCP + Vector DBs + Knowledge Graphs.',
    tags: ['Agentic AI', 'LLMs', 'MCP', 'Vector DBs', 'Knowledge Graphs'],
  },
]

function TimelineCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0
  const Icon = item.icon

  return (
    <div ref={ref} className={`relative flex items-center mb-16 ${isLeft ? 'justify-start' : 'justify-end'} md:flex-row`}>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`w-full md:w-[45%] glass rounded-2xl p-6 hover:border-white/20 transition-all duration-300 group ${
          isLeft ? 'md:mr-auto' : 'md:ml-auto'
        }`}
        style={{ borderColor: `${item.color}22` }}
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${item.color}22`, color: item.color }}
          >
            <Icon size={20} />
          </div>
          <span className="text-xs text-muted font-mono">{item.period}</span>
        </div>

        <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: item.color }}>
          {item.label}
        </p>
        <h3 className="text-lg font-bold text-white mb-0.5">{item.role}</h3>
        <p className="text-sm text-muted mb-3">{item.company} · {item.location}</p>
        <p className="text-sm text-white/70 leading-relaxed mb-4">{item.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Center node on the timeline line */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center z-10"
      >
        <div
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
          style={{ borderColor: item.color, background: '#050510', boxShadow: `0 0 16px ${item.color}66` }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
        </div>
        <span className="text-xs font-bold mt-2" style={{ color: item.color }}>{item.year}</span>
      </motion.div>
    </div>
  )
}

export default function Journey() {
  return (
    <section id="journey" className="py-24 px-6 relative">
      {/* Section header */}
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">Career Arc</p>
          <AnimatedHeading text="The Journey" className="text-4xl md:text-5xl font-black text-white mb-4" />
          <p className="text-muted text-base max-w-xl mx-auto">
            From writing Java APIs to building autonomous AI systems. Every step was intentional.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

          {timeline.map((item, index) => (
            <TimelineCard key={item.year} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
