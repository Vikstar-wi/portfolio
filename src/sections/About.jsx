import { motion } from 'framer-motion'
import { Code2, Cpu, Rocket, GraduationCap } from 'lucide-react'
import SectionWrapper, { SectionLabel } from '../layouts/SectionWrapper'
import { personalInfo, education, certifications } from '../data/portfolio'

const stats = [
  { value: '8+', label: 'Months experience', icon: Code2, color: 'indigo' },
  { value: '3', label: 'Deployed projects', icon: Rocket, color: 'purple' },
  { value: 'React', label: 'Primary stack', icon: Cpu, color: 'cyan' },
  { value: 'AI', label: 'Learning next', icon: GraduationCap, color: 'violet' },
]

const colorMap = {
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionLabel label="Background" title="About Me" />

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Text */}
        <div>
          <p className="text-slate-300 text-base leading-relaxed mb-5">
            I'm a <span className="text-white font-medium">Full Stack Developer</span> based in Pune with hands-on experience shipping React applications with Python backends. My path started in Mechanical Engineering — but what I actually loved was the systems thinking: breaking complex problems into clean, logical solutions.
          </p>
          <p className="text-slate-400 text-base leading-relaxed mb-5">
            That analytical mindset is now what I bring to code. I build with <span className="text-indigo-300 font-medium">React 19, TypeScript, Zustand, and Tailwind CSS</span> on the frontend, and <span className="text-purple-300 font-medium">Django, FastAPI, and Firebase</span> on the backend.
          </p>
          <p className="text-slate-400 text-base leading-relaxed mb-8">
            I'm currently expanding into <span className="text-cyan-300 font-medium">AI-powered application development</span> — building full-stack apps that combine React frontends with LLM backends using Python and LangChain.
          </p>

          {/* Education */}
          <div className="border-t border-white/5 pt-6">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-4">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="mb-3">
                <p className="text-sm font-medium text-slate-200">{edu.degree}</p>
                <p className="text-xs text-slate-500 mt-0.5">{edu.institution} · {edu.period}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats + certs */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass rounded-xl p-5 glass-hover"
                >
                  <div className={`inline-flex p-2 rounded-lg border mb-3 ${colorMap[stat.color]}`}>
                    <Icon size={18} />
                  </div>
                  <p className={`font-display text-2xl font-bold mb-1 ${colorMap[stat.color].split(' ')[0]}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Certifications */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-4">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
