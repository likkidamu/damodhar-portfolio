'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedHeading from './AnimatedHeading'

const skillGroups = [
  {
    category: 'AI & LLMs',
    color: '#00d4ff',
    skills: [
      'Large Language Models',
      'Agentic Workflows',
      'Model Context Protocols',
      'Vector Databases',
      'Knowledge Graphs',
      'Embedding Pipelines',
      'NLP',
      'AI Integration',
    ],
  },
  {
    category: 'Backend & APIs',
    color: '#8b5cf6',
    skills: [
      'Java',
      'Spring Boot',
      'Python',
      'REST APIs',
      'OAuth2',
      'OpenID Connect',
      'JWT',
      'Kafka',
      'RabbitMQ',
    ],
  },
  {
    category: 'Infrastructure',
    color: '#00d4ff',
    skills: [
      'Kubernetes',
      'Terraform',
      'Docker',
      'GitHub Actions',
      'CI/CD',
      'Git',
      'Unit Testing',
      'Debugging',
    ],
  },
  {
    category: 'Languages',
    color: '#8b5cf6',
    skills: ['Python', 'Java', 'Go', 'Rust', 'C++', 'C#'],
  },
]

function SkillCard({ skill, color, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.08, boxShadow: `0 0 18px ${color}44` }}
      className="inline-block text-sm px-4 py-2 rounded-full font-medium cursor-default transition-colors duration-200"
      style={{
        background: `${color}12`,
        color: color,
        border: `1px solid ${color}30`,
      }}
    >
      {skill}
    </motion.span>
  )
}

export default function Skills() {
  const ref = useRef(null)

  return (
    <section id="skills" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">Expertise</p>
          <AnimatedHeading text="Tech Arsenal" className="text-4xl md:text-5xl font-black text-white mb-4" />
          <p className="text-muted text-base max-w-xl mx-auto">
            6+ years of stacking tools, patterns, and systems — from APIs to autonomous agents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6"
              style={{ borderColor: `${group.color}20` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-6 rounded-full"
                  style={{ background: group.color }}
                />
                <h3 className="text-base font-bold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <SkillCard
                    key={skill}
                    skill={skill}
                    color={group.color}
                    delay={si * 0.04}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
