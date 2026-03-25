import { createFileRoute } from '@tanstack/react-router'
import { marked } from 'marked'
import { allPosts } from 'content-collections'
import { Link } from '@tanstack/react-router'
import { Calendar, Clock, Tag, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    const post = allPosts.find((post) => post.slug === params.slug)
    if (!post) throw new Error('Post not found')
    return post
  },
  component: RouteComponent,
})

function estimateReadingTime(content: string): number {
  return Math.max(1, Math.round(content.trim().split(/\s+/).length / 200))
}

function RouteComponent() {
  const post = Route.useLoaderData()
  const readingTime = estimateReadingTime(post.content)

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-800 text-sm font-medium mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      {/* Category badge */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.categories.map((cat) => (
          <Link
            key={cat}
            to={`/category/${cat}`}
            className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
          >
            <Tag className="w-3 h-3" />{cat}
          </Link>
        ))}
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">{post.title}</h1>

      <div className="flex items-center gap-4 text-slate-400 text-sm mb-6">
        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.date}</span>
        <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{readingTime} min read</span>
      </div>

      <p className="text-lg text-slate-500 mb-8 border-l-4 border-blue-500 pl-4 italic">{post.summary}</p>

      <div
        className="prose prose-lg max-w-none prose-headings:text-slate-800 prose-a:text-blue-600"
        dangerouslySetInnerHTML={{ __html: marked(post.content) }}
      />

      {/* Back link */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        <Link to="/" className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to All Articles
        </Link>
      </div>
    </div>
  )
}
