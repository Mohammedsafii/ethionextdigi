import { Link } from '@tanstack/react-router'
import { type Post } from 'content-collections'
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

function PostCard({ post }: { post: Post }) {
  const readingTime = estimateReadingTime(post.content)
  const primaryCategory = post.categories[0] ?? 'General'

  return (
    <Link to={`/posts/${post.slug}`} className="block group">
      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden card-hover h-full flex flex-col">
        {/* Image placeholder */}
        <div className="h-48 bg-gradient-to-br from-blue-600 to-green-500 relative overflow-hidden">
          {post.image && post.image !== 'placeholder.png' ? (
            <img src={`/${post.image}`} alt={post.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-white/20 text-6xl font-bold select-none">
                {post.title.charAt(0)}
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
              <Tag className="w-3 h-3" />{primaryCategory}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h2 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2">
            {post.title}
          </h2>
          <p className="text-slate-500 text-sm mb-4 flex-1 line-clamp-3">{post.summary}</p>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {readingTime} min read
              </span>
            </div>
            <span className="text-blue-600 flex items-center gap-1 font-medium group-hover:gap-2 transition-all">
              Read <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default function BlogPosts({
  title,
  posts,
}: {
  title: string
  posts: Post[]
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-2">{title}</h1>
      <div className="w-16 h-1 bg-green-500 mb-8 rounded-full" />
      {posts.length === 0 ? (
        <p className="text-slate-500 text-center py-16">No posts found in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post._meta.path} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
