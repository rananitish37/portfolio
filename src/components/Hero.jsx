import { Github, Linkedin, ArrowRight } from "lucide-react"
import { profile } from "../data/portfolioData"

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* decorative background */}
      <div className="absolute inset-0 -z-10 dot-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_30%_20%,black,transparent)]" />
      <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-navy/[0.07] blur-3xl -z-10" />
      <div className="absolute top-40 -left-24 w-[320px] h-[320px] rounded-full bg-amber/[0.08] blur-3xl -z-10" />

      <div className="max-w-content mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-live border border-live/30 bg-live/5 rounded-full px-3 py-1.5 mb-8">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-live"></span>
          </span>
          {profile.status}
        </div>

        <h1 className="font-display font-bold text-[2.75rem] leading-[1.08] md:text-7xl md:leading-[1.03] tracking-tight text-ink max-w-3xl">
          {profile.name}
        </h1>

        <p className="font-mono text-sm md:text-base text-navy mt-5">
          {profile.role} <span className="text-muted">— 2 Years Experience</span>
        </p>

        <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mt-6">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-navy text-paper font-medium text-sm px-5 py-3 rounded-lg hover:bg-navy-deep transition-colors shadow-[0_8px_20px_rgba(27,58,92,0.18)]"
          >
            Get in touch <ArrowRight size={15} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-line bg-white text-ink font-medium text-sm px-5 py-3 rounded-lg hover:border-ink transition-colors"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-line bg-white text-ink font-medium text-sm px-5 py-3 rounded-lg hover:border-ink transition-colors"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}