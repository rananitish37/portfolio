import { skills } from "../data/portfolioData"

export default function Skills() {
  return (
    <section id="skills" className="max-w-content mx-auto px-6 py-20 border-t border-line">
      <div className="mb-10">
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">What I work with</h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
        {skills.map((group) => (
          <div key={group.category}>
            <div className="font-mono text-xs text-muted uppercase tracking-wide mb-3">{group.category}</div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-sm text-ink border border-line rounded-lg px-3 py-1.5 bg-white/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
