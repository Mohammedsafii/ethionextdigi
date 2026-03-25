import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ETHIONEX Digital Services — Innovating the Digital Future' },
      { name: 'description', content: 'ETHIONEX Digital Services covers digital innovation, AI, software, startups, and emerging technologies with an Africa-focused global outlook.' },
      { name: 'keywords', content: 'Ethiopia technology, digital innovation, AI Africa, software startups, ETHIONEX' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
