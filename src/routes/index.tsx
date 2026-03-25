import { createFileRoute, Link } from '@tanstack/react-router'
import { allPosts } from 'content-collections'
import { ArrowRight, Cpu, BrainCircuit, Code2, TrendingUp, BookOpen, Building2, Search } from 'lucide-react'
import BlogPosts from '@/components/blog-posts'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const FOCUS_AREAS = [
  { icon: Cpu, title: 'Technology News', desc: 'Latest developments in global and African tech', href: '/category/Technology News', color: 'bg-blue-50 text-blue-700' },
  { icon: BrainCircuit, title: 'AI & Digital Innovation', desc: 'Artificial intelligence and digital transformation', href: '/category/AI & Digital Innovation', color: 'bg-purple-50 text-purple-700' },
  { icon: Code2, title: 'Software & Applications', desc: 'Software development, tools, and apps', href: '/category/Software & Applications', color: 'bg-green-50 text-green-700' },
  { icon: TrendingUp, title: 'Business & Startups', desc: 'Startup ecosystem, entrepreneurship, and growth', href: '/category/Business & Startups', color: 'bg-orange-50 text-orange-700' },
  { icon: BookOpen, title: 'Tutorials & Guides', desc: 'Step-by-step practical tech guides', href: '/category/Tutorials & Guides', color: 'bg-teal-50 text-teal-700' },
  { icon: Building2, title: 'Company Updates', desc: 'News and milestones from ETHIONEX', href: '/category/Company Updates', color: 'bg-slate-50 text-slate-700' },
]

function HeroSection() {
  return (
    <section className="hero-gradient text-white py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
            Jimma City, Ethiopia 🇪🇹
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Innovating the Digital Future with ETHIONEX Digital Services
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-xl">
            Your trusted platform for technology insights, AI innovation, and digital knowledge — empowering Africa and the world, one post at a time.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#featured" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2">
              Read Blog <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/contact" className="border-2 border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-full transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
        {/* Decorative abstract tech shape */}
        <div className="flex-1 flex justify-center opacity-80 pointer-events-none select-none">
          <svg width="320" height="220" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="160" cy="110" r="90" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <circle cx="160" cy="110" r="60" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
            <circle cx="160" cy="110" r="30" fill="rgba(255,255,255,0.15)" />
            <line x1="70" y1="110" x2="250" y2="110" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="160" y1="20" x2="160" y2="200" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <circle cx="160" cy="20" r="5" fill="rgba(255,255,255,0.4)" />
            <circle cx="160" cy="200" r="5" fill="rgba(255,255,255,0.4)" />
            <circle cx="70" cy="110" r="5" fill="rgba(255,255,255,0.4)" />
            <circle cx="250" cy="110" r="5" fill="rgba(255,255,255,0.4)" />
            <circle cx="96" cy="46" r="4" fill="rgba(22,163,74,0.7)" />
            <circle cx="224" cy="174" r="4" fill="rgba(22,163,74,0.7)" />
            <line x1="96" y1="46" x2="160" y2="110" stroke="rgba(22,163,74,0.4)" strokeWidth="1.5" />
            <line x1="224" y1="174" x2="160" y2="110" stroke="rgba(22,163,74,0.4)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </section>
  )
}

function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof allPosts>([])
  const [searched, setSearched] = useState(false)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.toLowerCase().trim()
    if (!q) return
    const found = allPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    )
    setResults(found)
    setSearched(true)
  }

  return (
    <section className="bg-slate-50 border-b border-slate-200 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSearched(false) }}
              placeholder="Search articles, topics, categories..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Search
          </button>
        </form>
        {searched && (
          <div className="mt-4">
            {results.length === 0 ? (
              <p className="text-slate-500 text-sm">No articles found for "{query}".</p>
            ) : (
              <div className="space-y-2">
                {results.map((post) => (
                  <Link
                    key={post._meta.path}
                    to={`/posts/${post.slug}`}
                    className="block p-3 bg-white border border-slate-200 rounded-lg hover:border-blue-400 transition-colors"
                  >
                    <p className="font-semibold text-slate-800 text-sm">{post.title}</p>
                    <p className="text-slate-400 text-xs">{post.categories.join(', ')} · {post.date}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function FocusAreas() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Key Focus Areas</h2>
        <div className="w-16 h-1 bg-green-500 mx-auto mt-3 rounded-full" />
        <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm">
          Explore our coverage across technology, innovation, and digital transformation — aligned with the Ethiopian 2030 Digital Agenda.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        {FOCUS_AREAS.map(({ icon: Icon, title, desc, href, color }) => (
          <Link
            key={title}
            to={href}
            className="group flex flex-col items-start gap-3 p-5 rounded-xl border border-slate-200 bg-white card-hover"
          >
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-sm group-hover:text-blue-700 transition-colors">{title}</h3>
              <p className="text-slate-400 text-xs mt-1 leading-snug">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function HomePage() {
  const featured = allPosts.slice(0, 6)

  return (
    <>
      <HeroSection />
      <SearchBar />
      <FocusAreas />

      <section id="featured" className="bg-slate-50 py-4 px-0">
        <BlogPosts title="Latest Articles" posts={featured} />
      </section>

      {/* CTA Banner */}
      <section className="bg-green-600 text-white py-14 px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Explore the Digital Future?</h2>
        <p className="text-green-100 mb-7 max-w-lg mx-auto">
          Stay informed, stay inspired. Join thousands of readers discovering tech insights from Ethiopia to the world.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#featured" className="bg-white text-green-700 hover:bg-green-50 font-semibold px-7 py-3 rounded-full transition-colors">
            Read Blog
          </a>
          <Link to="/contact" className="border-2 border-white text-white hover:bg-white/10 font-semibold px-7 py-3 rounded-full transition-colors">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
