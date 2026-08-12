import { useEffect, useState } from "react"
import { profile } from "../data/portfolioData"

const links = [
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled ? "bg-paper/90 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-content mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display font-bold text-lg tracking-tight text-ink">
          NR<span className="text-amber">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7 font-mono text-[13px] text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-navy transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={profile.resumeUrl}
          download
          className="font-mono text-xs border border-ink text-ink px-3.5 py-2 rounded-md hover:bg-ink hover:text-paper transition-colors"
        >
          Resume ↓
        </a>
      </nav>
    </header>
  )
}
