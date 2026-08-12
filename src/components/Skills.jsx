import { Sparkles, Braces, Server, MonitorSmartphone, Database, Wrench } from "lucide-react"
import { skills } from "../data/portfolioData"

const icons = {
  Languages: Braces,
  Backend: Server,
  Frontend: MonitorSmartphone,
  "Data & Testing": Database,
  "Tooling & Cloud": Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="bg-white/60 border-y border-line">
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="flex items-center gap-2.5 mb-10">
          <Sparkles size={18} className="text-navy" />
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">What I work with</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {skills.map((group) => {
            const Icon = icons[group.category] || Sparkles
            return (
              <div key={group.category}>
                <div className="flex items-center gap-2 mb-3.5">
                  <Icon size={14} className="text-amber" />
                  <div className="font-mono text-xs text-muted uppercase tracking-wide">{group.category}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm text-ink border border-line rounded-lg px-3 py-1.5 bg-paper hover:border-navy/40 hover:text-navy transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}