'use client'

import { motion } from 'framer-motion'

export default function AnimatedHeading({ text, className = '', highlight = '' }) {
  const words = text.split(' ')

  return (
    <h2 className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-3">
          <motion.span
            className={`inline-block ${word === highlight ? 'text-gradient' : ''}`}
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}
