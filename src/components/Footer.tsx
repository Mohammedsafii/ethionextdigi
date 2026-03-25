import { Link } from '@tanstack/react-router'
import { Globe, Linkedin, Twitter, Facebook, Instagram, Mail, Phone } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Newsletter */}
      <div className="bg-blue-700 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-xl font-bold">Stay Updated with ETHIONEX</h3>
            <p className="text-blue-200 text-sm mt-1">Get the latest tech insights, AI news, and digital innovation stories.</p>
          </div>
          {subscribed ? (
            <p className="text-green-300 font-semibold">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 md:w-64 px-4 py-2 rounded-lg text-slate-900 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-base block leading-tight">ETHIONEX</span>
              <span className="text-xs text-slate-400 block leading-tight">Digital Services</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mb-4">
            Empowering innovation through technology and knowledge. Based in Jimma City, Ethiopia.
          </p>
          <div className="flex gap-3">
            <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-blue-400 transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/category/Technology News" className="text-slate-400 hover:text-white transition-colors">Technology News</Link></li>
            <li><Link to="/category/AI & Digital Innovation" className="text-slate-400 hover:text-white transition-colors">AI & Digital Innovation</Link></li>
            <li><Link to="/category/Software & Applications" className="text-slate-400 hover:text-white transition-colors">Software & Applications</Link></li>
            <li><Link to="/category/Business & Startups" className="text-slate-400 hover:text-white transition-colors">Business & Startups</Link></li>
            <li><Link to="/category/Tutorials & Guides" className="text-slate-400 hover:text-white transition-colors">Tutorials & Guides</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-slate-400">
              <Mail className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" />
              <span>info@ethionex.et</span>
            </li>
            <li className="flex items-start gap-2 text-slate-400">
              <Phone className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" />
              <span>+251 47 000 0000</span>
            </li>
            <li className="flex items-start gap-2 text-slate-400">
              <Globe className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" />
              <span>Jimma City, Oromia,<br />Ethiopia</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ETHIONEX Digital Services. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
