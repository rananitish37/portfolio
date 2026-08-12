import { GraduationCap, Award } from "lucide-react"
import { education, achievements } from "../data/portfolioData"

export default function Education() {
  return (
    <section id="education" className="max-w-content mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-14">
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap size={18} className="text-navy" />
            <h2 className="font-display font-semibold text-2xl text-ink">Education</h2>
          </div>
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.degree} className="border-l-2 border-line pl-5">
                <div className="font-medium text-ink text-[15px]">{e.degree}</div>
                <div className="text-muted text-sm mt-0.5">{e.school}</div>
                <div className="font-mono text-xs text-navy mt-1">{e.period} · {e.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Award size={18} className="text-navy" />
            <h2 className="font-display font-semibold text-2xl text-ink">Achievements</h2>
          </div>
          <ul className="space-y-4">
            {achievements.map((a, i) => (
              <li key={i} className="text-ink/85 text-[14.5px] leading-relaxed pl-4 relative">
                <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-amber" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}