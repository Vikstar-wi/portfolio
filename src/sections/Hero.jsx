import { motion } from 'framer-motion'
import { ArrowDown, Mail, MapPin, Sparkles } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "../components/Icons"
import { personalInfo } from '../data/portfolio'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-cyan-600/8 blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full pt-28 pb-16">
        {/* Availability badge */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-emerald-500/30 text-emerald-400 bg-emerald-500/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.div {...fadeUp(0.1)}>
          <p className="text-slate-400 text-lg font-mono mb-2 tracking-wide">
            Hi, I'm
          </p>
          <h1 className="font-display font-bold text-white leading-none tracking-tight mb-2" style={{ fontSize: 'clamp(56px, 9vw, 100px)' }}>
            Vikas
          </h1>
          <h1 className="font-display font-bold leading-none tracking-tight mb-6 gradient-text" style={{ fontSize: 'clamp(56px, 9vw, 100px)' }}>
            Gunjal.
          </h1>
        </motion.div>

        {/* Role */}
        <motion.p {...fadeUp(0.2)} className="text-xl md:text-2xl font-medium text-slate-300 mb-4">
          Full Stack Developer
          <span className="text-indigo-400"> · </span>
          React
          <span className="text-purple-400"> · </span>
          Python
          <span className="text-cyan-400"> · </span>
          Firebase
        </motion.p>

        {/* Bio */}
        <motion.p {...fadeUp(0.3)} className="text-slate-400 max-w-2xl text-base md:text-lg leading-relaxed mb-10">
          {personalInfo.bioShort} Transitioned from Mechanical Engineering —
          I bring <span className="text-slate-200 font-medium">structured analytical thinking</span> to every codebase.
          Currently exploring <span className="text-indigo-300 font-medium">AI-powered applications</span>.
        </motion.p>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 mb-12">
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
          >
            <Sparkles size={16} />
            View My Work
          </button>
          <a
            href="mailto:vikasgunjal619@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white border border-white/10 glass hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Mail size={16} />
            Get in Touch
          </a>
        </motion.div>

        {/* Social + location */}
        <motion.div {...fadeUp(0.5)} className="flex flex-wrap items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
          >
            <GithubIcon size={18} className="group-hover:text-indigo-400 transition-colors" />
            <span>Vikstar-wi</span>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
          >
            <LinkedinIcon size={18} className="group-hover:text-indigo-400 transition-colors" />
            <span>vikasgunjal</span>
          </a>
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} />
            Pune, India
          </span>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
