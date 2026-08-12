import { projects } from "../data/portfolioData"

export default function Projects() {
  return (
    <section id="projects" className="max-w-content mx-auto px-6 py-20 border-t border-line">
      <div className="mb-10">
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">Things I've shipped on my own</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p.name}
            className="border border-line rounded-2xl p-6 md:p-7 bg-white/40 hover:border-navy/40 transition-colors"
          >
            <h3 className="font-display font-semibold text-lg text-ink">{p.name}</h3>
            <p className="text-muted text-sm leading-relaxed mt-3">{p.description}</p>

            <ul className="mt-4 space-y-2">
              {p.highlights.map((h, i) => (
                <li key={i} className="text-[13.5px] text-ink/85 leading-relaxed pl-4 relative">
                  <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-navy" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[11px] text-navy bg-navy/5 border border-navy/15 rounded-full px-2.5 py-1"
                >
                  {s}
                </span>
              ))}
            </div>

            {p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noreferrer"
                className="inline-block font-mono text-xs text-ink border-b border-ink/30 mt-5 hover:border-ink"
              >
                View source →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
