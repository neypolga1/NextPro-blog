'use client'

import React from 'react'
import { Star, MessageSquare, ArrowUpRight, Calendar, User, Sparkles } from 'lucide-react'

// --- SVGs for Article Covers ---

const TechBlogCover = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full bg-[#0a0a0f]" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="160" fill="#0a0a0f" />
    <circle cx="160" cy="80" r="100" fill="none" stroke="#312e81" strokeWidth="1" strokeDasharray="5 5" />
    <circle cx="160" cy="80" r="70" fill="none" stroke="#4c1d95" strokeWidth="1" />
    {/* Coding Blocks */}
    <rect x="30" y="30" width="70" height="40" rx="4" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1" opacity="0.6" />
    <rect x="40" y="40" width="40" height="4" rx="1" fill="#818cf8" />
    <rect x="40" y="50" width="50" height="4" rx="1" fill="#4b5563" />

    <rect x="220" y="90" width="70" height="40" rx="4" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1" opacity="0.6" />
    <rect x="230" y="100" width="50" height="4" rx="1" fill="#c084fc" />
    <rect x="230" y="110" width="35" height="4" rx="1" fill="#4b5563" />

    {/* Glowing Center */}
    <circle cx="160" cy="80" r="25" fill="#8b5cf6" opacity="0.15" />
    <circle cx="160" cy="80" r="10" fill="#c084fc" />
    <path d="M 160,50 L 160,110 M 130,80 L 190,80" stroke="#a78bfa" strokeWidth="0.8" opacity="0.4" />
  </svg>
)

const SEOBlogCover = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full bg-[#0a0a0f]" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="160" fill="#0a0a0f" />
    {/* Graph lines */}
    <path d="M 20,130 C 60,130 90,80 130,90 C 170,100 200,40 250,50 C 270,55 290,20 300,25" fill="none" stroke="#c084fc" strokeWidth="2.5" />
    <path d="M 20,130 C 60,130 90,80 130,90 C 170,100 200,40 250,50 C 270,55 290,20 300,25 L 300,160 L 20,160 Z" fill="url(#seoGrad)" opacity="0.15" />
    
    <defs>
      <linearGradient id="seoGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c084fc" />
        <stop offset="100%" stopColor="#0a0a0f" />
      </linearGradient>
    </defs>
    {/* Grid */}
    <line x1="0" y1="40" x2="320" y2="40" stroke="#1f1f2e" strokeWidth="0.5" />
    <line x1="0" y1="80" x2="320" y2="80" stroke="#1f1f2e" strokeWidth="0.5" />
    <line x1="0" y1="120" x2="320" y2="120" stroke="#1f1f2e" strokeWidth="0.5" />

    {/* Metrics Card */}
    <rect x="30" y="20" width="80" height="30" rx="4" fill="#111" stroke="#222" strokeWidth="1" />
    <circle cx="42" cy="35" r="4" fill="#22c55e" />
    <rect x="52" y="33" width="48" height="4" rx="1" fill="#9ca3af" />
  </svg>
)

const MigrationBlogCover = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full bg-[#0a0a0f]" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="160" fill="#0a0a0f" />
    {/* Migrating Documents flow */}
    <g transform="translate(40, 40)">
      <rect x="0" y="0" width="50" height="65" rx="4" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
      <line x1="10" y1="20" x2="40" y2="20" stroke="#3f3f56" strokeWidth="2" />
      <line x1="10" y1="35" x2="35" y2="35" stroke="#3f3f56" strokeWidth="2" />
      <line x1="10" y1="50" x2="25" y2="50" stroke="#3f3f56" strokeWidth="2" />
    </g>

    <g transform="translate(220, 50)">
      <rect x="0" y="0" width="55" height="70" rx="6" fill="#1b1b2d" stroke="#8b5cf6" strokeWidth="1.5" />
      <line x1="10" y1="20" x2="45" y2="20" stroke="#a78bfa" strokeWidth="2" />
      <line x1="10" y1="35" x2="40" y2="35" stroke="#c084fc" strokeWidth="2" />
      <line x1="10" y1="50" x2="30" y2="50" stroke="#4b5563" strokeWidth="2" />
      <circle cx="45" cy="55" r="5" fill="#22c55e" />
    </g>

    {/* Connecting Flow Arrow */}
    <path d="M 115,75 C 145,55 175,55 200,70" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 4" />
    <polygon points="205,73 197,71 199,66" fill="#a78bfa" />
  </svg>
)

const CommunityBlogCover = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full bg-[#0a0a0f]" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="160" fill="#0a0a0f" />
    {/* Group Circles */}
    <circle cx="100" cy="80" r="30" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1" />
    <circle cx="160" cy="80" r="38" fill="#2e1065" stroke="#c084fc" strokeWidth="1.5" />
    <circle cx="220" cy="80" r="30" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1" />

    {/* Avatars Representation inside */}
    <circle cx="100" cy="75" r="8" fill="#818cf8" />
    <circle cx="160" cy="72" r="10" fill="#c084fc" />
    <circle cx="220" cy="75" r="8" fill="#818cf8" />

    {/* Thread connection path */}
    <path d="M 115,80 Q 137,95 160,82 Q 183,95 205,80" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    
    {/* Hearts/Spark */}
    <path d="M 160,40 L 162,45 L 167,45 L 163,48 L 165,53 L 160,50 L 155,53 L 157,48 L 153,45 L 158,45 Z" fill="#e11d48" />
  </svg>
)

// --- End SVGs for Article Covers ---

interface ReviewArticle {
  id: string
  cover: React.ReactNode
  category: string
  readTime: string
  date: string
  title: string
  content: string
  rating: number
  author: {
    name: string
    role: string
    avatarChar: string
    avatarBg: string
  }
  slug: string
}

export default function ReviewsSection() {
  const reviews: ReviewArticle[] = [
    {
      id: 'review-1',
      cover: <TechBlogCover />,
      category: 'Case Study',
      readTime: '3 min read',
      date: 'June 18, 2026',
      title: 'How NextPro Cut My Technical Writing Workflow in Half',
      content: 'The AI-driven ideation tools are a game changer. I outline, draft, and optimize my code-snippets and metadata in one seamless markdown interface. It is the publishing experience developers deserve.',
      rating: 5,
      author: {
        name: 'Sarah Jenkins',
        role: 'Tech Blogger',
        avatarChar: 'S',
        avatarBg: 'bg-purple-600'
      },
      slug: '#workflow'
    },
    {
      id: 'review-2',
      cover: <SEOBlogCover />,
      category: 'SEO & Growth',
      readTime: '4 min read',
      date: 'June 15, 2026',
      title: 'From Ghost Town to 50K Views: Our NextPro SEO Journey',
      content: "With built-in metadata optimization, server-side speed, and automated indexing, our posts rank on search engines almost instantly. We've seen a 300% lift in search engine visibility without changing our writers' habits.",
      rating: 5,
      author: {
        name: 'Alex River',
        role: 'DevRel Lead',
        avatarChar: 'A',
        avatarBg: 'bg-indigo-600'
      },
      slug: '#seo-growth'
    },
    {
      id: 'review-3',
      cover: <MigrationBlogCover />,
      category: 'Indie Publishing',
      readTime: '5 min read',
      date: 'June 10, 2026',
      title: 'Why I Migrated My Entire Content Catalog Overnight',
      content: 'The absolute clean UI, distraction-free drafting environment, and community-owned commenting system won me over. My readers love the interaction layout, and I have complete ownership of my subscriber lists.',
      rating: 5,
      author: {
        name: 'Marc Dubois',
        role: 'Indie Author',
        avatarChar: 'M',
        avatarBg: 'bg-teal-600'
      },
      slug: '#migration'
    },
    {
      id: 'review-4',
      cover: <CommunityBlogCover />,
      category: 'Engagement',
      readTime: '4 min read',
      date: 'June 08, 2026',
      title: 'Keeping Our Readers Close with Real-time Presence Feed',
      content: 'Integrating user feedback discussions and reader presence metrics has turned our static changelog into an active, community-driven space. Our readers feel like partners in our roadmap.',
      rating: 5,
      author: {
        name: 'Elena Vance',
        role: 'Product Marketing',
        avatarChar: 'E',
        avatarBg: 'bg-pink-600'
      },
      slug: '#presence'
    }
  ]

  return (
    <section 
      id="reviews-section"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-white dark:bg-[#09090b] transition-colors duration-300 border-t border-zinc-100 dark:border-zinc-900"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 dark:bg-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-300 backdrop-blur-md mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
            Loved by creators,{' '}
            <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 dark:from-purple-400 dark:via-violet-300 dark:to-indigo-300 bg-clip-text text-transparent">
              backed by readers
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            See how writers and developers are scaling their audience, improving workflows, and cultivating real communities with NextPro.
          </p>
        </div>

        {/* Responsive Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((article) => (
            <article
              key={article.id}
              className="group relative flex flex-col h-full bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-white/10 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-purple-500/5 hover:border-purple-500/30 dark:hover:border-purple-500/30 hover:-translate-y-2 transition-all duration-300 ease-out"
            >
              {/* Cover Graphic / Image container */}
              <div className="w-full aspect-[2/1] overflow-hidden bg-zinc-950 border-b border-zinc-100 dark:border-white/5">
                <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out">
                  {article.cover}
                </div>
              </div>

              {/* Card Main Body */}
              <div className="flex-1 p-6 flex flex-col">
                {/* Meta details: Category & Read Time */}
                <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                  <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/5 text-purple-600 dark:text-purple-300">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 opacity-60" />
                    <span>{article.date}</span>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex gap-0.5 mb-3" aria-label={`Rating: ${article.rating} stars`}>
                  {Array.from({ length: article.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400 dark:fill-purple-400 dark:stroke-purple-400" />
                  ))}
                </div>

                {/* Article/Review Title */}
                <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors duration-200 line-clamp-2 mb-3">
                  <span className="flex items-start gap-1">
                    {article.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 text-purple-500" />
                  </span>
                </h3>

                {/* Real Review Paragraph */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-5 mb-6 flex-1">
                  "{article.content}"
                </p>

                {/* Divider */}
                <div className="border-t border-zinc-100 dark:border-white/5 pt-4 mt-auto flex items-center gap-3">
                  {/* Author profile avatar */}
                  <div className={`w-8 h-8 rounded-full ${article.author.avatarBg} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                    {article.author.avatarChar}
                  </div>
                  {/* Author bio details */}
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate">
                      {article.author.name}
                    </h4>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                      {article.author.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Glow Indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
