import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/supabase/server'
import BlogManager from './BlogManager'

export const metadata: Metadata = { title: 'Blog', robots: { index: false, follow: false } }

export default async function DashboardBlogPage() {
  const posts = await getAllPosts()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Blog</h1>
      <BlogManager posts={posts} />
    </div>
  )
}
