import { createFileRoute } from '@tanstack/react-router'
import { Lightbulb, Eye, Heart, Globe } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const VALUES = [
  { icon: Lightbulb, title: 'Innovation', desc: 'We champion creative thinking and cutting-edge solutions that push boundaries.' },
  { icon: Heart, title: 'Integrity', desc: 'We uphold honesty and transparency in everything we share and do.' },
  { icon: Globe, title: 'Knowledge Sharing', desc: 'We believe that accessible knowledge accelerates growth for everyone.' },
  { icon: Eye, title: 'Growth', desc: 'We are committed to continuous learning, improvement, and community development.' },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="hero-gradient text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold mb-4">About ETHIONEX Digital Services</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            A technology insight platform rooted in Ethiopia, aspiring to be a trusted voice in Africa and beyond.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-14 space-y-14">

        {/* Overview */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Company Overview</h2>
          <div className="w-14 h-1 bg-green-500 rounded-full mb-5" />
          <p className="text-slate-600 leading-relaxed mb-4">
            ETHIONEX Digital Services is a technology-focused company headquartered in Jimma City, Oromia Regional State, Ethiopia. We are dedicated to bridging the digital knowledge gap by delivering high-quality, accessible content on digital innovation, software development, artificial intelligence, startups, and emerging global technologies.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Our work is aligned with Ethiopia's 2030 Digital Agenda — supporting the country's ambition to become a leading digital economy in Africa. Through our blog and digital platform, we create a space where ideas meet action, and where knowledge fuels growth.
          </p>
          <p className="text-slate-600 leading-relaxed">
            From Jimma to the world, we bring technology closer to communities, entrepreneurs, developers, and decision-makers who are shaping tomorrow.
          </p>
        </section>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-7">
            <h3 className="text-xl font-bold text-blue-800 mb-3">Our Mission</h3>
            <p className="text-blue-700 leading-relaxed">
              To empower innovation through technology and knowledge — providing our audience with insightful, accurate, and forward-looking digital content that inspires action and drives progress.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-7">
            <h3 className="text-xl font-bold text-green-800 mb-3">Our Vision</h3>
            <p className="text-green-700 leading-relaxed">
              To become a trusted technology insight platform in Africa and globally — a go-to resource for anyone seeking to understand, navigate, and contribute to the digital future.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Core Values</h2>
          <div className="w-14 h-1 bg-green-500 rounded-full mb-8" />
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 bg-white border border-slate-200 rounded-xl p-6">
                <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ethiopian Digital Agenda */}
        <section className="bg-slate-900 text-white rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-3">Aligned with Ethiopia's 2030 Digital Agenda</h2>
          <p className="text-slate-300 leading-relaxed text-sm">
            ETHIONEX Digital Services actively supports Ethiopia's national digital transformation strategy. We promote awareness and adoption of digital technologies, support the growth of the local tech ecosystem, and contribute to building a skilled digital workforce — consistent with the goals of Digital Ethiopia 2025 and beyond.
          </p>
        </section>

      </div>
    </div>
  )
}
