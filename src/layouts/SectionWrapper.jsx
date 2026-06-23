import { motion } from 'framer-motion'

export default function SectionWrapper({ id, children, className = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={`max-w-6xl mx-auto px-6 py-24 ${className}`}
    >
      {children}
    </motion.section>
  )
}

export function SectionLabel({ label, title }) {
  return (
    <div className="mb-14">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-400 mb-2">
        {label}
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
    </div>
  )
}
