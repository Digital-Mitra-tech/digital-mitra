import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { BlogDetailClient } from "@/components/pages/blog-detail-client"
import { ogImages } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: post } = await supabase
    .from('posts')
    .select('title, excerpt, category, published_at, featured_image')
    .eq('slug', slug)
    .single()

  if (!post) return { title: 'Post Not Found | Digital Mitra' }

  const url = `https://digitalmitra.co/blog/${slug}`
  // Keep titles near Google's ~60-character display limit: add the brand only when it fits.
  const title = post.title.length <= 46 ? `${post.title} | Digital Mitra` : post.title
  const images = post.featured_image
    ? [{ url: post.featured_image, alt: post.title }]
    : ogImages(post.title, post.category || "Digital Mitra Blog")

  return {
    title,
    description: post.excerpt,
    keywords: [
      post.category,
      "digital marketing Kerala",
      "SEO tips Kerala",
      "web development Kerala",
      "Digital Mitra blog",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.published_at,
      authors: ["Digital Mitra Team"],
      tags: [post.category, "Kerala", "Digital Marketing"],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()
  
  // Fetch post first
  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!post) {
    notFound()
  }

  // Fetch author profile separately to avoid join issues with auth schema
  let author = null
  if (post.author_id) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, avatar_url')
      .eq('id', post.author_id)
      .single()
    author = profile
  }

  // Fetch related posts — same category, exclude current
  const { data: relatedPosts } = await supabase
    .from('posts')
    .select('slug, title, excerpt, featured_image, category, published_at')
    .eq('status', 'published')
    .eq('category', post.category)
    .neq('slug', slug)
    .order('published_at', { ascending: false })
    .limit(3)

  return <BlogDetailClient post={{ ...post, author }} relatedPosts={relatedPosts || []} />
}
