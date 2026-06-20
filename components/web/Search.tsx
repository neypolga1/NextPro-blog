'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search as SearchIcon, X, Loader2, FileText, CornerDownLeft } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
interface SearchResult {
  _id: string;
  title: string;
  body: string;
  imageUrl: string | null;
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?q=80&w=300&auto=format&fit=crop';

export function Search() {
  const [term, setTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [debouncedTerm, setDebouncedTerm] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(-1)

  const data = useQuery(
    api.posts.searchPosts,
    debouncedTerm.trim().length >= 2 ? { term: debouncedTerm, limit: 5 } : 'skip'
  );

  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const isLoading = term.trim().length >= 2 && (debouncedTerm !== term || data === undefined);
  const results = debouncedTerm.trim().length >= 2 && data ? data : [];

  // Focus search input when Cmd+K or Ctrl+K is pressed
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        const inputElement = containerRef.current?.querySelector('input')
        if (inputElement) {
          (inputElement as HTMLInputElement).focus()
        }
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  // Click outside to close the dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Debounce the term state to prevent search spamming
  useEffect(() => {
    if (term.trim().length < 2) {
      setDebouncedTerm('')
      setIsOpen(false)
      return
    }

    setIsOpen(true)
    setSelectedIndex(-1)

    const timer = setTimeout(() => {
      setDebouncedTerm(term)
    }, 500)

    return () => clearTimeout(timer)
  }, [term])

  // Handle keys for accessibility/convenience
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      e.currentTarget.blur()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
      } else {
        setSelectedIndex(prev => (prev + 1) % (results.length || 1))
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (isOpen) {
        setSelectedIndex(prev => (prev - 1 + (results.length || 1)) % (results.length || 1))
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (isOpen && selectedIndex >= 0 && results[selectedIndex]) {
        handleSelectPost(results[selectedIndex]._id)
      }
    }
  }

  const handleSelectPost = (postId: string) => {
    router.push(`/blog/${postId}`)
    setIsOpen(false)
    setTerm('')
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
      <div className="relative flex items-center group">
        <SearchIcon className="absolute left-3 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-teal-500" />
        <Input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (term.trim()) setIsOpen(true)
          }}
          placeholder="Search posts..."
          className="pl-9 pr-9 h-9 w-full rounded-full bg-muted/40 hover:bg-muted/70 focus-visible:bg-background border-border/50 focus-visible:border-teal-500/50 focus-visible:ring-2 focus-visible:ring-teal-500/20 transition-all duration-200"
        />
        {isLoading ? (
          <Loader2 className="absolute right-3 w-4 h-4 text-teal-500 animate-spin" />
        ) : term ? (
          <button
            onClick={() => {
              setTerm('')
              setIsOpen(false)
            }}
            className="absolute right-3 p-0.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            title="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <kbd className="absolute right-3 hidden md:inline-flex h-5 select-none items-center gap-0.5 rounded border border-muted-foreground/30 bg-muted px-1.5 font-mono text-[9px] font-medium text-muted-foreground pointer-events-none">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Dropdown Container */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 overflow-hidden rounded-2xl border border-border/60 bg-card/95 backdrop-blur-md shadow-2xl transition-all duration-200 animate-in fade-in-50 slide-in-from-top-2">

          {/* Header indicator / result count */}
          <div className="px-4 py-2 border-b border-border/50 text-[10px] font-medium text-muted-foreground flex justify-between items-center bg-muted/20">
            <span>
              {isLoading ? "Searching catalog..." : `${results.length} ${results.length === 1 ? 'result' : 'results'} found`}
            </span>
            {results.length > 0 && !isLoading && (
              <span className="flex items-center gap-1">
                Use <kbd className="px-1 py-0.5 rounded bg-muted border border-border text-[8px]">↓↑</kbd> to navigate
              </span>
            )}
          </div>

          <div className="max-h-[300px] overflow-y-auto p-2 space-y-1 scrollbar-thin">
            {isLoading ? (
              // Loading state: Skeleton display
              <div className="p-1 space-y-2">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div key={index} className="flex gap-3 items-start p-2 rounded-xl">
                    <Skeleton className="w-12 h-12 rounded-lg shrink-0" />
                    <div className="flex-1 space-y-1.5 py-0.5">
                      <Skeleton className="h-4 w-3/4 rounded" />
                      <Skeleton className="h-3 w-full rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length > 0 ? (
              // Results found: Render list of posts
              results.map((post, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={post._id}
                    onClick={() => handleSelectPost(post._id)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full text-left flex gap-3 items-start p-2.5 rounded-xl transition-all duration-200 cursor-pointer ${isSelected
                      ? "bg-teal-500/10 text-foreground ring-1 ring-teal-500/30"
                      : "hover:bg-muted/60 text-foreground"
                      }`}
                  >
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-border/40 bg-muted">
                      <Image
                        src={post.imageUrl || FALLBACK_IMAGE}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="flex-1 min-w-0 py-0.5">
                      <h4 className="font-semibold text-sm leading-tight text-foreground line-clamp-1 group-hover:text-teal-500 transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-muted-foreground text-xs leading-normal line-clamp-2 mt-1">
                        {post.body}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="self-center flex items-center text-teal-500/70 font-mono text-[9px] px-1.5 py-0.5 rounded bg-teal-500/5 border border-teal-500/10 animate-fade-in shrink-0">
                        <CornerDownLeft className="w-3 h-3 mr-0.5" />
                        <span>Go</span>
                      </div>
                    )}
                  </button>
                )
              })
            ) : (
              // Empty result state (not found)
              <div className="py-8 px-4 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted/60 text-muted-foreground mb-3">
                  <FileText className="w-5 h-5 opacity-60" />
                </div>
                <h5 className="font-semibold text-sm text-foreground">No matches found</h5>
                <p className="text-muted-foreground text-xs max-w-xs mx-auto mt-1">
                  We couldn't find any posts matching <span className="font-medium text-foreground">"{term}"</span>. Try checking for typos or searching a different term.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
