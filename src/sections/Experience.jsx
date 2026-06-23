import { motion } from 'framer-motion'
import { Briefcase, Code2, ChevronRight } from 'lucide-react'
import SectionWrapper, { SectionLabel } from '../layouts/SectionWrapper'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionLabel label="Where I've worked" title="Experience" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent hidden md:block" />

        <div className="space-y-6">
          {experience.map((exp, i) => {
            const Icon = exp.type === 'dev' ? Code2 : Briefcase
            const color = exp.type === 'dev'
              ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30'
              : 'text-purple-400 bg-purple-500/10 border-purple-500/30'

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 top-6 hidden md:flex w-12 h-12 rounded-xl items-center justify-center border ${color}`}>
                  <Icon size={20} />
                </div>

                <div className="glass rounded-2xl p-6 glass-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                    <h3 className="font-display font-bold text-white text-lg leading-tight">
                      {exp.role}
                    </h3>
                    <span className="shrink-0 text-xs text-slate-500 font-mono bg-white/5 border border-white/5 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <p className={`text-sm font-medium mb-1 ${color.split(' ')[0]}`}>
                    {exp.company}
                  </p>
                  {exp.note && (
                    <p className="text-xs text-slate-600 italic mb-4">{exp.note}</p>
                  )}

                  <ul className="space-y-2">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                        <ChevronRight size={14} className="mt-0.5 shrink-0 text-indigo-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
