'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button, buttonVariants } from '../ui/button'
import { cn } from '@/lib/utils'
import { useConvexAuth } from 'convex/react'
import {
  ArrowRight,
  Search,
  ChevronRight,
  Sparkles,
  FileText,
  Settings,
  Plus,
  Globe,
  Lock,
  ChevronDown,
  Inbox,
  Layers,
  Play,
  CheckCircle2,
  Trash2,
  FileEdit,
  Send,
  BarChart3,
  MessageSquare,
  Sparkle,
  TrendingUp,
  Users
} from 'lucide-react'

// Define Article Interface
interface MockArticle {
  id: string
  title: string
  excerpt: string
  meta: string
  category: string
  readTime: string
  date: string
  aiInsights: {
    score: number
    suggestion: string
    improvement: string
    checklist: { id: string; text: string; completed: boolean }[]
  }
}

export default function HeroSection() {
  const { isAuthenticated, isLoading } = useConvexAuth()

  // Active Article State
  const [activeArticleId, setActiveArticleId] = useState<string>('1')

  // Pre-configured rich blogging content
  const articlesData: Record<string, MockArticle> = {
    '1': {
      id: '1',
      title: 'Harnessing AI for Enhanced Blog Post Ideation',
      excerpt: 'Using advanced vector embeddings for semantic recall to discover unique angles and connect related concepts.',
      meta: 'AI Tools • 5 min read • June 16, 2026',
      category: 'AI Tools',
      readTime: '5 min read',
      date: 'June 16, 2026',
      aiInsights: {
        score: 92,
        suggestion: 'SEO potential is high. Add 2 internal links to tech articles.',
        improvement: 'Using vector embeddings is explained clearly, but adding a practical code example would increase read-through rate by estimated 18%.',
        checklist: [
          { id: '1-1', text: 'Add concrete code block for semantic search query', completed: true },
          { id: '1-2', text: 'Link to Next.js metadata guidelines post', completed: false },
          { id: '1-3', text: 'Optimize meta description length (currently 115 chars)', completed: false },
        ]
      }
    },
    '2': {
      id: '2',
      title: 'SEO Best Practices for Next.js Developers',
      excerpt: 'A deep-dive into metadata optimization, server-side rendering benefits, and image components for faster indexation.',
      meta: 'Development • 8 min read • June 15, 2026',
      category: 'Development',
      readTime: '8 min read',
      date: 'June 15, 2026',
      aiInsights: {
        score: 95,
        suggestion: 'Excellent keyword density for "Next.js SEO".',
        improvement: 'Include a comparison table comparing App Router vs Pages Router SEO APIs to capture search intent for migration queries.',
        checklist: [
          { id: '2-1', text: 'Add open-graph image dynamic generation config', completed: true },
          { id: '2-2', text: 'Define canonical URL tags in metadata export', completed: true },
          { id: '2-3', text: 'Compress high-resolution demo GIFs in body', completed: false },
        ]
      }
    },
    '3': {
      id: '3',
      title: 'Community-Driven Content: The value of open-source blog platforms',
      excerpt: 'Why modern technical blogs are shifting toward open ecosystems to foster authentic user engagement.',
      meta: 'Strategy • 4 min read • June 14, 2026',
      category: 'Strategy',
      readTime: '4 min read',
      date: 'June 14, 2026',
      aiInsights: {
        score: 87,
        suggestion: 'Enhance engagement hook. Add a closing discussion prompt.',
        improvement: 'Prompt readers to share their thoughts on comments moderation. This strategy typically raises comment volume by 40%.',
        checklist: [
          { id: '3-1', text: 'Add call-to-action asking users to fork the blog template', completed: true },
          { id: '3-2', text: 'Incorporate user quotes from recent Github discussions', completed: false },
          { id: '3-3', text: 'Schedule newsletter notification broadcast', completed: false },
        ]
      }
    }
  }

  // Toggle Checklist items state
  const [articlesState, setArticlesState] = useState<Record<string, MockArticle>>(articlesData)

  const toggleChecklistItem = (articleId: string, itemId: string) => {
    setArticlesState(prev => {
      const article = prev[articleId]
      const updatedChecklist = article.aiInsights.checklist.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
      return {
        ...prev,
        [articleId]: {
          ...article,
          aiInsights: {
            ...article.aiInsights,
            checklist: updatedChecklist
          }
        }
      }
    })
  }

  const activeArticle = articlesState[activeArticleId]

  return (
    <section className="relative bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white overflow-hidden py-20 lg:py-32 flex flex-col items-center justify-center w-full z-10">

      {/* Glow Effect / Black-hole Wormhole Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 select-none">

        {/* Soft Background Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.06)_0%,rgba(79,70,229,0.02)_40%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.15)_0%,rgba(79,70,229,0.05)_40%,transparent_70%)] blur-[80px]" />

        {/* Sharp Center Accent Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[600px] h-[150px] sm:h-[250px] bg-gradient-to-r from-purple-200/40 via-indigo-100/20 to-transparent dark:from-purple-600/25 dark:via-indigo-900/35 dark:to-violet-600/25 blur-[90px] rounded-full" />

        {/* Glowing Light Refraction Arc Line */}
        <div className="absolute bottom-[-50px] sm:bottom-[-100px] left-1/2 -translate-x-1/2 w-[110%] sm:w-[130%] h-[300px] opacity-80">
          <svg viewBox="0 0 1200 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Diffuse glow beam */}
            <path
              d="M-100 150 C 300 300, 900 300, 1300 150"
              stroke="url(#glowing-beam)"
              strokeWidth="8"
              strokeLinecap="round"
              className="opacity-45"
            />
            {/* Brighter inner beam */}
            <path
              d="M-100 150 C 300 300, 900 300, 1300 150"
              stroke="url(#glowing-beam-bright)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="glowing-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                <stop offset="25%" stopColor="#A78BFA" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#C084FC" stopOpacity="1" />
                <stop offset="75%" stopColor="#818CF8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="glowing-beam-bright" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0" />
                <stop offset="40%" stopColor="#E9D5FF" stopOpacity="0.75" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="60%" stopColor="#E9D5FF" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10 flex flex-col items-center">

        {/* Top Feature Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 bg-zinc-100/80 text-xs text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 backdrop-blur-md hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-200 dark:hover:bg-white/10 transition-all duration-300 cursor-pointer">
          <span className="flex h-1.5 w-1.5 rounded-full bg-purple-600 dark:bg-purple-400 animate-pulse" />
          <span>✨ New: Real-time community insights just landed</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-60 text-zinc-600 dark:text-zinc-400" />
        </div>

        {/* H1 Main Headline */}
        <h1 className="mt-8 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1] max-w-4xl mx-auto">
          Think better with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-500 dark:from-purple-400 dark:via-violet-300 dark:to-indigo-300 bg-clip-text text-transparent">
            NextPro
          </span>
        </h1>

        {/* Paragraph Subtitle */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-zinc-650 dark:text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
          Discover insights, master new skills, and connect with a community of writers. Create your own personalized blog knowledge repository linked by real-time intelligence.
        </p>

        {/* Call to Actions (CTAs) */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto min-h-12">
          {isLoading ? (
            <div className="h-12 w-48 bg-zinc-200 dark:bg-zinc-900/40 border border-zinc-300 dark:border-white/5 animate-pulse rounded-xl" />
          ) : isAuthenticated ? (
            <Link
              href="/create"
              className={cn(
                buttonVariants({ size: 'lg' }),
                "relative overflow-hidden bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium px-8 py-5 h-auto rounded-xl shadow-[0_0_30px_rgba(147,51,234,0.2)] dark:shadow-[0_0_30px_rgba(147,51,234,0.4)] group transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto"
              )}
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                Start Writing Your First Post
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-350" />
              </span>
              <span className="absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          ) : (
            <>
              <Link
                href="/auth/sign-up"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  "relative overflow-hidden bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium px-8 py-5 h-auto rounded-xl shadow-[0_0_30px_rgba(147,51,234,0.2)] dark:shadow-[0_0_30px_rgba(147,51,234,0.4)] group transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto"
                )}
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                  Get Started Now!
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-350" />
                </span>
                <span className="absolute inset-0 bg-linear-to-r from-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              <Link
                href="/create"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  "border-zinc-300 bg-white/60 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white px-8 py-5 h-auto rounded-xl backdrop-blur-sm transition-all duration-300 hover:border-zinc-400 dark:hover:border-zinc-700 w-full sm:w-auto"
                )}
              >
                <span className="flex items-center justify-center gap-2 text-sm">
                  Start Writing Your First Pos
                </span>
              </Link>
            </>
          )}
        </div>

        {/* Product Preview Mockup Container */}
        <div className="relative mt-20 sm:mt-24 mx-auto max-w-5xl w-full rounded-2xl bg-white/70 shadow-xl dark:bg-white/5 backdrop-blur-md overflow-hidden transition-all duration-700 hover:shadow-2xl dark:hover:shadow-[0_0_75px_rgba(139,92,246,0.25)]">

          {/* macOS window chrome top-bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-zinc-50/50 dark:border-b-white/5 dark:bg-zinc-950/40 select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]/80 hover:bg-[#ff5f56] transition-colors cursor-pointer" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/80 hover:bg-[#ffbd2e] transition-colors cursor-pointer" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]/80 hover:bg-[#27c93f] transition-colors cursor-pointer" />
            </div>
            <div className="text-[10.5px] text-zinc-500 font-medium flex items-center gap-1.5">
              <Lock className="w-3 h-3 opacity-60" />
              <span className="tracking-wide">nextpro.app/alex/dashboard</span>
            </div>
            <div className="w-12" /> {/* alignment balancer */}
          </div>

          {/* Main Workspace Frame */}
          <div className="flex h-[380px] sm:h-[460px] text-left">

            {/* Sidebar Navigation (Column 1) */}
            <aside className="w-44 sm:w-52 border-r border-zinc-200 bg-zinc-100/80 dark:border-white/5 dark:bg-zinc-900/40 flex flex-col shrink-0 hidden sm:flex">
              {/* Profile Block */}
              <div className="flex items-center gap-2 p-3.5 border-b border-zinc-200 dark:border-white/5 select-none">
                <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">NP</div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 leading-tight font-sans">NextPro Blog</span>
                  <span className="text-[9px] text-zinc-500 dark:text-zinc-400">Alex's Editorial</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 ml-auto" />
              </div>

              {/* Quick Search */}
              <div className="px-2.5 py-2">
                <div className="flex items-center gap-1.5 px-2 py-1.5 bg-zinc-200/50 border border-zinc-300 dark:bg-zinc-950/50 dark:border-white/5 rounded-md text-zinc-650 dark:text-zinc-400 text-[10px] cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-800 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors">
                  <Search className="w-3 h-3 text-zinc-500 dark:text-zinc-400" />
                  <span>Search posts...</span>
                  <span className="ml-auto text-[8px] bg-zinc-300 dark:bg-zinc-900 border border-zinc-400 dark:border-white/5 text-zinc-600 dark:text-zinc-400 px-1 rounded">⌘K</span>
                </div>
              </div>

              {/* General Navigation */}
              <nav className="px-2 py-1 space-y-0.5 select-none">
                <div
                  onClick={() => setActiveArticleId('1')}
                  className={cn(
                    "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] cursor-pointer transition-colors",
                    activeArticleId === '1' || activeArticleId === '2' || activeArticleId === '3'
                      ? "bg-purple-100/60 text-purple-700 border-l-2 border-purple-500 rounded-r-md font-medium dark:bg-white/5 dark:text-purple-300"
                      : "text-slate-600 hover:bg-zinc-200/50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200"
                  )}
                >
                  <FileEdit className="w-3.5 h-3.5 text-purple-650 dark:text-purple-400" />
                  <span>Drafts</span>
                  <span className="ml-auto text-[9px] bg-purple-100 border border-purple-200 text-purple-700 px-1.5 rounded-full dark:bg-purple-900/30 dark:border-purple-500/20 dark:text-purple-400">3</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-slate-600 hover:bg-zinc-200/50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200 rounded-md text-[11px] cursor-pointer transition-colors">
                  <Send className="w-3.5 h-3.5" />
                  <span>Published</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-slate-600 hover:bg-zinc-200/50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200 rounded-md text-[11px] cursor-pointer transition-colors">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Analytics</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-slate-600 hover:bg-zinc-200/50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200 rounded-md text-[11px] cursor-pointer transition-colors">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Assistant</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-slate-600 hover:bg-zinc-200/50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200 rounded-md text-[11px] cursor-pointer transition-colors">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Comments</span>
                </div>
              </nav>

              {/* Sidebar Footer */}
              <div className="mt-auto p-2 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between text-[10px] text-zinc-500 select-none">
                <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> API Reference</span>
                <span className="hover:text-slate-800 dark:hover:text-zinc-300 cursor-pointer"><Settings className="w-3.5 h-3.5" /></span>
              </div>
            </aside>

            {/* Main Content Feed (Column 2) */}
            <main className="flex-1 bg-zinc-50/50 dark:bg-zinc-900/20 flex flex-col p-4 sm:p-6 overflow-y-auto">

              {/* Top Navigation / Heading */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/5 text-[10.5px] text-zinc-500 dark:text-zinc-400 mb-4 select-none">
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-300 text-xs">Your Recent Drafts & Insights</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400">Syncing live</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
              </div>

              {/* Feed of Blog Articles */}
              <div className="space-y-3.5 flex-1">
                {(Object.values(articlesState) as MockArticle[]).map((article) => {
                  const isActive = article.id === activeArticleId
                  return (
                    <div
                      key={article.id}
                      onClick={() => setActiveArticleId(article.id)}
                      className={cn(
                        "p-3.5 rounded-xl border transition-all duration-300 cursor-pointer text-left relative overflow-hidden group",
                        isActive
                          ? "bg-white border-purple-500/40 shadow-md dark:bg-zinc-950 dark:border-purple-500/40 dark:shadow-[0_0_20px_rgba(168,85,247,0.08)]"
                          : "bg-white border-zinc-200 dark:bg-zinc-950/40 dark:border-white/5 hover:border-zinc-300 dark:hover:border-zinc-700/60 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40 shadow-sm"
                      )}
                    >
                      {/* Left glowing border accent for active article */}
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-indigo-500" />
                      )}

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className={cn(
                            "font-bold text-xs sm:text-sm leading-tight transition-colors",
                            isActive
                              ? "text-purple-700 dark:text-purple-300"
                              : "text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-zinc-100"
                          )}>
                            {article.title}
                          </h4>
                          <p className="text-zinc-550 dark:text-zinc-400 text-[11px] sm:text-xs leading-normal line-clamp-2">
                            {article.excerpt}
                          </p>
                          <div className="text-[10px] text-zinc-400 dark:text-zinc-500 pt-1 flex items-center gap-1.5">
                            <span>{article.meta}</span>
                          </div>
                        </div>

                        {/* Custom Circular AI Score Indicator */}
                        <div className="shrink-0 flex flex-col items-center">
                          <div className={cn(
                            "w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold",
                            isActive
                              ? "bg-purple-50 border-purple-200 text-purple-700 dark:bg-purple-950/40 dark:border-purple-500/30 dark:text-purple-300"
                              : "bg-zinc-50 border-zinc-200 text-zinc-500 dark:bg-zinc-800/30 dark:border-zinc-700/50 dark:text-zinc-400"
                          )}>
                            {article.aiInsights.score}
                          </div>
                          <span className="text-[8px] text-zinc-400 dark:text-zinc-500 mt-1 uppercase font-bold tracking-wider scale-90">Score</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

            </main>

            {/* Analytics & Metrics Right Panel (Column 3) */}
            <aside className="w-56 border-l border-zinc-200 dark:border-white/5 bg-zinc-100/30 dark:bg-zinc-950/25 flex flex-col shrink-0 p-4 hidden lg:flex select-none">

              {/* AI Assistant Insight Box */}
              <div className="mb-4 bg-purple-50/60 border border-purple-200/80 dark:bg-purple-950/20 dark:border-purple-500/20 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center gap-1 text-[11px] font-bold text-purple-700 dark:text-purple-300">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 animate-pulse" />
                  <span>AI Copyeditor</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 text-[10px] leading-relaxed">
                  {activeArticle.aiInsights.improvement}
                </p>
                <div className="border-t border-purple-200 dark:border-purple-500/10 pt-2 space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-purple-700 dark:text-purple-400 block">AI Optimization Checklist</span>
                  <div className="space-y-1">
                    {activeArticle.aiInsights.checklist.map(item => (
                      <div
                        key={item.id}
                        onClick={() => toggleChecklistItem(activeArticle.id, item.id)}
                        className="flex items-center gap-1.5 cursor-pointer text-[9.5px] select-none text-zinc-650 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                      >
                        <div className={cn(
                          "w-3 h-3 rounded flex items-center justify-center shrink-0 border transition-all duration-200",
                          item.completed
                            ? "bg-purple-600 border-purple-500 text-white"
                            : "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950/50"
                        )}>
                          {item.completed && <CheckCircle2 className="w-2 h-2 stroke-[3px]" />}
                        </div>
                        <span className={cn(
                          "truncate",
                          item.completed ? "line-through text-zinc-400 dark:text-zinc-500" : "text-zinc-700 dark:text-zinc-300"
                        )}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Performance Metrics Stats */}
              <div className="mt-auto space-y-3">
                <span className="text-[9px] text-zinc-550 dark:text-zinc-500 uppercase font-bold tracking-wider block">
                  Blog Performance
                </span>

                {/* Stat 1: Views */}
                <div className="p-2.5 bg-white border border-zinc-200 dark:bg-zinc-900/40 dark:border-white/5 rounded-xl space-y-1.5 shadow-sm">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                      Views
                    </span>
                    <span className="text-zinc-900 dark:text-white font-semibold font-mono">22.3K</span>
                  </div>
                  {/* Glowing Sparkline Chart (SVG) */}
                  <div className="h-6 w-full mt-1">
                    <svg className="w-full h-full stroke-purple-500 fill-purple-500/10" viewBox="0 0 100 24">
                      <path
                        d="M0,20 L15,14 L30,18 L45,8 L60,12 L75,4 L90,6 L100,1"
                        fill="none"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M0,20 L15,14 L30,18 L45,8 L60,12 L75,4 L90,6 L100,1 L100,24 L0,24 Z"
                        opacity="0.15"
                      />
                    </svg>
                  </div>
                </div>

                {/* Stat 2: Engagement Rate */}
                <div className="p-2.5 bg-white border border-zinc-200 dark:bg-zinc-900/40 dark:border-white/5 rounded-xl space-y-1 shadow-sm">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                      <Users className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                      Engagement Rate
                    </span>
                    <span className="text-zinc-900 dark:text-white font-semibold font-mono">8.4%</span>
                  </div>
                  {/* Glowing Bar Chart (CSS/Tailwind) */}
                  <div className="flex items-end justify-between gap-1 h-6 px-1 pt-1">
                    <div className="w-1.5 bg-indigo-100 dark:bg-indigo-500/20 rounded-t h-[30%]" />
                    <div className="w-1.5 bg-indigo-200 dark:bg-indigo-500/35 rounded-t h-[50%]" />
                    <div className="w-1.5 bg-indigo-100 dark:bg-indigo-500/20 rounded-t h-[40%]" />
                    <div className="w-1.5 bg-purple-600 dark:bg-purple-500 rounded-t h-[80%] shadow-[0_0_8px_rgba(147,51,234,0.15)] dark:shadow-[0_0_8px_rgba(168,85,247,0.4)]" />
                    <div className="w-1.5 bg-indigo-200/80 dark:bg-indigo-500/30 rounded-t h-[45%]" />
                    <div className="w-1.5 bg-indigo-300 dark:bg-indigo-500/60 rounded-t h-[65%]" />
                    <div className="w-1.5 bg-purple-500 dark:bg-purple-400 rounded-t h-[90%] shadow-[0_0_8px_rgba(168,85,247,0.15)] dark:shadow-[0_0_8px_rgba(192,132,252,0.4)]" />
                  </div>
                </div>
              </div>

            </aside>

          </div>

        </div>

      </div>

    </section>
  )
}
