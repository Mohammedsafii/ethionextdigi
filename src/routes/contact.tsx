import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Send, CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

const SUBJECTS = [
  'General Inquiry',
  'Partnership & Collaboration',
  'Advertising',
  'Editorial / Content',
  'Technical Support',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero */}
      <div className="hero-gradient text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold mb-4">Get In Touch</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Have a question, partnership idea, or story tip? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-12">

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Send Us a Message</h2>
          <div className="w-14 h-1 bg-green-500 rounded-full mb-7" />

          {submitted ? (
            <div className="flex flex-col items-center justify-center bg-green-50 border border-green-200 rounded-xl p-12 text-center">
              <CheckCircle className="w-14 h-14 text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
              <p className="text-green-700 text-sm">Thank you for reaching out. We'll get back to you shortly.</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                className="mt-6 text-green-700 underline text-sm"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select a subject</option>
                  {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Contact Information</h2>
          <div className="w-14 h-1 bg-green-500 rounded-full mb-7" />

          <div className="space-y-5 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Email</p>
                <a href="mailto:info@ethionex.et" className="text-blue-600 hover:underline text-sm">info@ethionex.et</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Phone</p>
                <a href="tel:+251470000000" className="text-blue-600 hover:underline text-sm">+251 47 000 0000</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Address</p>
                <p className="text-slate-500 text-sm">Jimma City, Oromia Regional State, Ethiopia</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <h3 className="font-bold text-slate-700 mb-3 text-sm uppercase tracking-wider">Follow Us</h3>
          <div className="flex gap-3 mb-8">
            {[
              { Icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-blue-700' },
              { Icon: Twitter, label: 'Twitter', color: 'hover:bg-sky-500' },
              { Icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-600' },
              { Icon: Instagram, label: 'Instagram', color: 'hover:bg-pink-600' },
            ].map(({ Icon, label, color }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className={`w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-colors ${color}`}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-52 flex flex-col items-center justify-center text-slate-400">
            <MapPin className="w-8 h-8 mb-2 text-blue-400" />
            <p className="text-sm font-medium text-slate-600">Jimma City, Oromia, Ethiopia</p>
            <p className="text-xs mt-1">Map placeholder — embed Google Maps here</p>
          </div>
        </div>

      </div>
    </div>
  )
}
