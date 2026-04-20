'use client'

import { motion } from 'framer-motion'
import { RiLinkedinFill, RiGithubFill, RiMailLine, RiArrowRightLine } from 'react-icons/ri'

const socials = [
  {
    icon: RiLinkedinFill,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/damoderraddi/',
    color: '#0077b5',
  },
  {
    icon: RiGithubFill,
    label: 'GitHub',
    href: 'https://github.com/likkidamu',
    color: '#ffffff',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">Let's Connect</h2>
          <p className="text-muted text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Building the future of autonomous systems.{' '}
            <span className="text-white">Let's talk.</span>
          </p>

          {/* Email button */}
          <motion.a
            href="mailto:dattadamodhar8@gmail.com"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,212,255,0.35)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-bg font-bold rounded-full text-base mb-10 transition-all duration-200"
          >
            <RiMailLine size={20} />
            dattadamodhar8@gmail.com
            <RiArrowRightLine size={18} />
          </motion.a>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 mb-16">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, borderColor: `${s.color}80` }}
                  className="flex items-center gap-2 px-5 py-3 glass rounded-full text-sm font-medium text-muted hover:text-white transition-all duration-200"
                >
                  <Icon size={16} style={{ color: s.color }} />
                  {s.label}
                </motion.a>
              )
            })}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Damodhar Likki. Built with Next.js + Three.js.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
