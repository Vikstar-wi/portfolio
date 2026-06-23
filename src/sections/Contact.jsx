import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "../components/Icons"
import SectionWrapper, { SectionLabel } from '../layouts/SectionWrapper'
import { personalInfo } from '../data/portfolio'

const links = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: 'indigo' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/vikasgunjal', href: personalInfo.linkedin, color: 'blue' },
  { icon: GithubIcon, label: 'GitHub', value: 'github.com/Vikstar-wi', href: personalInfo.github, color: 'purple' },
  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: 'cyan' },
]

const colorMap = {
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
}

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionLabel label="Let's talk" title="Get in Touch" />

      <div className="max-w-3xl mx-auto">
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-12 text-center mb-8 relative overflow-hidden"
        >
          {/* bg glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-indigo-600/10 blur-3xl" />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-emerald-400 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to opportunities
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
              Let's build something together
            </h3>
            <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg mx-auto">
              I'm open to full-time roles, internships, and freelance projects. If you're building
              something interesting or just want to connect, my inbox is always open.
            </p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/25 group"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            >
              <Mail size={16} />
              Say Hello
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Contact links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {links.map((link, i) => {
            const Icon = link.icon
            const cls = colorMap[link.color]
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-4 glass-hover flex flex-col items-center gap-2 text-center group"
              >
                <div className={`p-2.5 rounded-lg border ${cls}`}>
                  <Icon size={18} />
                </div>
                <p className="text-xs font-medium text-slate-300">{link.label}</p>
                <p className="text-[10px] text-slate-600 truncate w-full text-center">{link.value}</p>
              </motion.a>
            )
          })}
        </div>

        {/* Location */}
        <div className="flex justify-center items-center gap-2 mt-6 text-sm text-slate-600">
          <MapPin size={14} />
          <span>Pune, Maharashtra, India</span>
        </div>
      </div>
    </SectionWrapper>
  )
}
