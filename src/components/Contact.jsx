import { useState } from "react"
import emailjs from "@emailjs/browser"
import { Mail, Phone, MessageSquareText } from "lucide-react"
import { profile } from "../data/portfolioData"

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState("idle") // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()

    // If EmailJS isn't configured yet, fall back to opening the user's mail client.
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      window.location.href = `mailto:${profile.email}?subject=Portfolio contact from ${encodeURIComponent(
        form.name || "your site"
      )}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`
      return
    }

    setStatus("sending")
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        { publicKey: PUBLIC_KEY }
      )
      setStatus("sent")
      setForm({ name: "", email: "", message: "" })
    } catch (err) {
      console.error(err)
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="bg-white/60 border-y border-line">
      <div className="max-w-content mx-auto px-6 py-20">
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-14">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <MessageSquareText size={18} className="text-navy" />
            <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">Let's talk</h2>
          </div>
          <p className="text-muted text-[15px] leading-relaxed max-w-sm">
            Open to backend and full stack roles. Fastest way to reach me is email — I usually reply within a day.
          </p>

          <div className="mt-8 space-y-3">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 font-mono text-sm text-ink hover:text-navy transition-colors">
              <Mail size={15} className="text-amber" /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 font-mono text-sm text-muted hover:text-navy transition-colors">
              <Phone size={15} className="text-amber" /> {profile.phone}
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-paper border border-line rounded-2xl p-6 md:p-7 card-lift">
          <div>
            <label htmlFor="name" className="font-mono text-xs text-muted block mb-1.5">
              name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full bg-white border border-line rounded-lg px-4 py-3 text-sm text-ink focus:border-navy outline-none transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-mono text-xs text-muted block mb-1.5">
              email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full bg-white border border-line rounded-lg px-4 py-3 text-sm text-ink focus:border-navy outline-none transition-colors"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-mono text-xs text-muted block mb-1.5">
              message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full bg-white border border-line rounded-lg px-4 py-3 text-sm text-ink focus:border-navy outline-none transition-colors resize-none"
              placeholder="What are you working on?"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-navy text-paper font-medium text-sm px-5 py-3 rounded-lg hover:bg-navy-deep transition-colors disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "sent" && (
            <p className="font-mono text-xs text-live">200 OK — message sent, thanks!</p>
          )}
          {status === "error" && (
            <p className="font-mono text-xs text-red-500">
              Send failed — email me directly at {profile.email}
            </p>
          )}
        </form>
      </div>
      </div>
    </section>
  )
}