import { profile } from "../data/portfolioData"

export default function Hero() {
  return (
    <section id="top" className="max-w-content mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="inline-flex items-center gap-2 font-mono text-xs text-live border border-live/30 bg-live/5 rounded-full px-3 py-1.5 mb-8">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-live"></span>
        </span>
        {profile.status}
      </div>

      <h1 className="font-display font-bold text-[2.6rem] leading-[1.08] md:text-6xl md:leading-[1.05] tracking-tight text-ink max-w-2xl">
        {profile.name}
      </h1>

      <p className="font-mono text-sm md:text-base text-navy mt-4">{profile.role} — 2 Years Experience</p>

      <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mt-6">
        {profile.tagline}
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-9">
        <a
          href="#contact"
          className="bg-navy text-paper font-medium text-sm px-5 py-3 rounded-lg hover:bg-navy-deep transition-colors"
        >
          Get in touch
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="border border-line text-ink font-medium text-sm px-5 py-3 rounded-lg hover:border-ink transition-colors"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="border border-line text-ink font-medium text-sm px-5 py-3 rounded-lg hover:border-ink transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
