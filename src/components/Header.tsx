import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X, Globe } from 'lucide-react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-blue-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-white no-underline">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
            <Globe className="w-5 h-5 text-blue-700" />
          </div>
          <div>
            <span className="font-bold text-lg leading-tight block">ETHIONEX</span>
            <span className="text-xs text-blue-200 leading-tight block">Digital Services</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-blue-100 hover:text-white transition-colors">Home</Link>
          <Link to="/category/Technology News" className="text-blue-100 hover:text-white transition-colors">Technology</Link>
          <Link to="/category/AI & Digital Innovation" className="text-blue-100 hover:text-white transition-colors">AI & Innovation</Link>
          <Link to="/category/Tutorials & Guides" className="text-blue-100 hover:text-white transition-colors">Tutorials</Link>
          <Link to="/about" className="text-blue-100 hover:text-white transition-colors">About</Link>
          <Link to="/contact" className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-full transition-colors">Contact Us</Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-blue-800 px-4 pb-4">
          <nav className="flex flex-col gap-3 text-sm font-medium pt-2">
            <Link to="/" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/category/Technology News" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>Technology</Link>
            <Link to="/category/AI & Digital Innovation" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>AI & Innovation</Link>
            <Link to="/category/Software & Applications" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>Software</Link>
            <Link to="/category/Business & Startups" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>Business & Startups</Link>
            <Link to="/category/Tutorials & Guides" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>Tutorials</Link>
            <Link to="/about" className="text-blue-100 hover:text-white" onClick={() => setMobileOpen(false)}>About</Link>
            <Link to="/contact" className="text-green-400 hover:text-green-300 font-semibold" onClick={() => setMobileOpen(false)}>Contact Us</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
