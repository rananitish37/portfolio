import { profile } from "../data/portfolioData"

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-content mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} {profile.name} · nrana.in</p>
        <div className="flex gap-5 font-mono text-xs text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-navy transition-colors">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-navy transition-colors">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="hover:text-navy transition-colors">Email</a>
        </div>
      </div>
    </footer>
  )
}
