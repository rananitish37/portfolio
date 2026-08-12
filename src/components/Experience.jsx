import { Briefcase } from "lucide-react"
import { experience } from "../data/portfolioData"

export default function Experience() {
  return (
    <section id="experience" className="bg-white/60 border-y border-line">
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="flex items-center gap-2.5 mb-10">
          <Briefcase size={18} className="text-navy" />
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">Experience</h2>
        </div>

        {experience.map((job) => (
          <div
            key={job.company}
            className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-10 bg-paper/70 border border-line rounded-2xl p-6 md:p-8 card-lift"
          >
            <div>
              <div className="font-display font-semibold text-lg text-ink">{job.role}</div>
              <div className="text-muted text-sm mt-1">{job.company}</div>
              <div className="text-muted text-sm">{job.project}</div>
              <div className="font-mono text-xs text-navy mt-3">{job.period}</div>
              <div className="text-muted text-xs mt-1">{job.location}</div>
            </div>

            <ul className="border-l-2 border-line pl-6 space-y-6">
              {job.points.map((p, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-navy" />
                  <p className="text-ink text-[15px] leading-relaxed">{p.text}</p>
                  {p.metric && (
                    <span className="inline-block font-mono text-[11px] text-amber bg-amber/10 border border-amber/25 rounded-full px-2.5 py-1 mt-2">
                      {p.metric}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}