import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'

const LoadingPage = () => {
    return (
        <article className="relative py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Soft background glow */}
            <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[600px] bg-radial from-teal-500/10 via-transparent to-transparent opacity-60 blur-3xl pointer-events-none" />

            {/* Back Button Placeholder */}
            <div className="mb-8">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground/50">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to all articles</span>
                </div>
            </div>

            {/* Post Header */}
            <header className="mb-10">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground/50 mb-4 font-mono">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/5 text-teal-600/50 dark:text-teal-400/50 font-semibold text-xs uppercase tracking-wider">
                        Article
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border/50" />
                    <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <Skeleton className="h-4 w-24" />
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border/50" />
                    <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        <Skeleton className="h-4 w-20" />
                    </span>
                </div>

                {/* Title Skeleton */}
                <div className="space-y-3 mb-8">
                    <Skeleton className="h-10 sm:h-12 w-11/12" />
                    <Skeleton className="h-10 sm:h-12 w-8/12" />
                </div>

                {/* Author Info Skeleton */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                    <div className="h-10 w-10 rounded-full bg-teal-500/5 border border-teal-500/10 flex items-center justify-center text-teal-500/40">
                        <User className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                </div>
            </header>

            {/* Cover Image Skeleton Container */}
            <div className="relative w-full aspect-video md:aspect-21/9 rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-muted/40 mb-12">
                <Skeleton className="h-full w-full" />
            </div>

            {/* Post Content Skeleton */}
            <div className="max-w-3xl mx-auto space-y-12">
                {/* Paragraph 1 */}
                <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[95%]" />
                    <Skeleton className="h-4 w-[98%]" />
                    <Skeleton className="h-4 w-[85%]" />
                </div>

                {/* Paragraph 2 */}
                <div className="space-y-3">
                    <Skeleton className="h-4 w-[97%]" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[93%]" />
                    <Skeleton className="h-4 w-[90%]" />
                </div>

                {/* Comments Section Skeleton */}
                <div className="pt-10 border-t border-border/40">
                    <Skeleton className="h-7 w-36 mb-6" />

                    {/* Add Comment Area Skeleton */}
                    <div className="space-y-3 mb-8">
                        <Skeleton className="h-24 w-full rounded-xl" />
                        <div className="flex justify-end">
                            <Skeleton className="h-10 w-28 rounded-lg" />
                        </div>
                    </div>

                    {/* Single Comment Item Skeleton */}
                    <div className="space-y-6">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card/30">
                                <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Skeleton className="h-4 w-24" />
                                        <Skeleton className="h-3 w-16" />
                                    </div>
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-[75%]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
}

export default LoadingPage
