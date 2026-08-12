import { education, achievements } from "../data/portfolioData"

export default function Education() {
  return (
    <section id="education" className="max-w-content mx-auto px-6 py-20 border-t border-line">
      <div className="grid md:grid-cols-2 gap-14">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink mb-6">Education</h2>
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.degree}>
                <div className="font-medium text-ink text-[15px]">{e.degree}</div>
                <div className="text-muted text-sm mt-0.5">{e.school}</div>
                <div className="font-mono text-xs text-navy mt-1">{e.period} · {e.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display font-semibold text-2xl text-ink mb-6">Achievements</h2>
          <ul className="space-y-4">
            {achievements.map((a, i) => (
              <li key={i} className="text-ink/85 text-[14.5px] leading-relaxed pl-4 relative">
                <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-navy" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
