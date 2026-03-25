import { createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'
import BlogPosts from '@/components/blog-posts'

export const Route = createFileRoute('/category/$category')({
  loader: async ({ params }) => {
    const category = params.category
    const posts = allPosts.filter((post) => post.categories.includes(category))
    return { category, posts }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { category, posts } = Route.useLoaderData()
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-200 text-sm mb-1">Category</p>
          <h1 className="text-3xl font-bold">{category}</h1>
          <p className="text-blue-200 text-sm mt-1">{posts.length} article{posts.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <BlogPosts title="" posts={posts} />
    </div>
  )
}
