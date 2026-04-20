'use client'

import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { RiLinkedinFill, RiGithubFill, RiArrowDownLine } from 'react-icons/ri'

const ParticleBlob = dynamic(() => import('./three/ParticleBlob'), { ssr: false })

const TITLES = ['AI Engineer', 'Agentic Systems Builder', 'LLM Architect']

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = TITLES[titleIndex]

    if (!isDeleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1))
      }, 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setTitleIndex((i) => (i + 1) % TITLES.length)
    }

    return () => clearTimeout(timeoutRef.current)
  }, [displayed, isDeleting, titleIndex])

  return (
    <section id="hero" className="relative w-full h-screen flex items-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <ParticleBlob />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/60 to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-4">
            Hello, I'm
          </p>
          <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
            Damodhar{' '}
            <span className="text-gradient">Likki</span>
          </h1>

          {/* Typing title */}
          <div className="flex items-center gap-2 mb-6 h-10">
            <span className="text-xl md:text-2xl font-semibold text-white/90">
              {displayed}
            </span>
            <span className="w-0.5 h-7 bg-accent animate-pulse" />
          </div>

          <p className="text-muted text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            Building autonomous agents that think, learn, and act. From fraud detection
            pipelines to full agentic systems replacing human workflows.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="#journey"
              className="px-6 py-3 bg-accent text-bg font-semibold rounded-full hover:bg-accent/90 transition-all duration-200 hover:shadow-lg hover:shadow-accent/30 text-sm"
            >
              View My Journey
            </a>
            <a
              href="#building"
              className="px-6 py-3 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-200 text-sm border border-white/10"
            >
              What I'm Building
            </a>

            {/* Social icons */}
            <div className="flex items-center gap-3 ml-2">
              <a
                href="https://www.linkedin.com/in/damoderraddi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
              >
                <RiLinkedinFill size={18} />
              </a>
              <a
                href="https://github.com/likkidamu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
              >
                <RiGithubFill size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <RiArrowDownLine size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
