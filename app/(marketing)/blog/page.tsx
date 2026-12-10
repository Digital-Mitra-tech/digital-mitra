import { createClient } from "@/lib/supabase/server"
import { ogImages } from "@/lib/seo"
import { BlogListingClient } from "@/components/pages/blog-listing-client"

export const metadata = {
  title: "Blog — Digital Growth Insights | Digital Mitra",
  description: "Guides and tips on websites, SEO, digital marketing and business automation for businesses in Kerala and across India.",
  keywords: [
    "digital marketing blog Kerala",
    "SEO tips Kerala",
    "web development blog India",
    "business growth tips Kerala",
    "entrepreneur blog Kerala",
    "AI automation business India",
    "digital business tips Kerala",
  ],
  openGraph: {
    title: "Blog | Digital Marketing & SEO Tips for Kerala Businesses",
    description: "Expert articles on digital marketing, SEO, web development, and business growth for Kerala entrepreneurs.",
    url: "https://digitalmitra.co/blog",
    images: ogImages("Digital Growth Insights"),
  },
  alternates: { canonical: "https://digitalmitra.co/blog" },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Digital Marketing & SEO Tips for Kerala Businesses",
    description: "Expert articles on digital marketing, SEO, web development, and business growth for Kerala entrepreneurs.",
    images: ogImages("Digital Growth Insights"),
  },
}

export default async function BlogPage() {
  const supabase = await createClient()
  
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) console.error('[blog/page] Supabase error:', error)

  return <BlogListingClient initialPosts={posts || []} />
}
