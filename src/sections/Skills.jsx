import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper, { SectionLabel } from '../layouts/SectionWrapper'
import { skills } from '../data/portfolio'

const colorMap = {
  indigo: { bar: 'from-indigo-600 to-indigo-400', badge: 'text-indigo-400 bg-indigo-500/10 border border-indigo-500/20' },
  purple: { bar: 'from-purple-600 to-purple-400', badge: 'text-purple-400 bg-purple-500/10 border border-purple-500/20' },
  cyan: { bar: 'from-cyan-600 to-cyan-400', badge: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20' },
  violet: { bar: 'from-violet-600 to-violet-400', badge: 'text-violet-400 bg-violet-500/10 border border-violet-500/20' },
}

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const { bar } = colorMap[color]
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-slate-500 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${bar}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionLabel label="What I work with" title="Technical Skills" />

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((group, gi) => {
          const { badge } = colorMap[group.color]
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6 glass-hover"
            >
              <span className={`inline-block text-xs font-semibold tracking-[0.12em] uppercase px-3 py-1 rounded-full mb-5 ${badge}`}>
                {group.category}
              </span>
              {group.items.map((item, ii) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  level={item.level}
                  color={group.color}
                  delay={ii * 0.07}
                />
              ))}
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
