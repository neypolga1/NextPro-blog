import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';
import { fetchQuery, preloadQuery } from 'convex/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import CommentSection from '@/components/CommentSection';
import { Metadata } from 'next';
import PostPresence from '@/components/web/PostPresence';
import { fetchAuthQuery } from '@/lib/auth-server';
import { redirect } from 'next/navigation';

interface PostIdRouteProps {
    params: Promise<{ postId: Id<"posts"> }>
}

export async function generateMetadata({ params }: PostIdRouteProps): Promise<Metadata> {
    const { postId } = await params;
    const post = await fetchQuery(api.posts.getPostById, { postId })

    if (!post) {
        return {
            title: "Post Not Found",
            description: "The article you are looking for might have been removed or does not exist.",
        }
    }

    return {
        title: `${post.title} | Our Blog`,
        description: post.body,
    }
}



const PostDetail = async ({ params }: PostIdRouteProps) => {
    const { postId } = await params;
    const [post, preloadedComments, userId] = await Promise.all([
        fetchQuery(api.posts.getPostById, { postId }),
        preloadQuery(api.comments.getCommentByPost, {
            postId: postId,
        }),
        fetchAuthQuery(api.presence.getUserId)
    ])
    if (!userId) {
        return redirect("/auth/login")
    }

    if (!post) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-4">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">Post Not Found</h2>
                <p className="text-muted-foreground mb-6 max-w-sm">The article you are looking for might have been removed or does not exist.</p>
                <Link href="/blog" className={buttonVariants({ variant: 'default' })}>
                    Back to Blog
                </Link>
            </div>
        );
    }

    const formattedDate = new Date(post._creationTime).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Simple reading time estimator (average 200 words per minute)
    const wordCount = (post.body || '').trim().split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    return (
        <article className="relative py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Soft background glow */}
            <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[600px] bg-radial from-teal-500/10 via-transparent to-transparent opacity-60 blur-3xl pointer-events-none" />

            {/* Back Button */}
            <div className="mb-8">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to all articles
                </Link>
            </div>

            {/* Post Header */}
            <header className="mb-10">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground mb-4 font-mono">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 font-semibold text-xs uppercase tracking-wider">
                        Article
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formattedDate}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {readingTime} min read
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    {userId && <PostPresence roomId={post._id} userId={userId} />}
                </div>

                {/* Title */}
                <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground leading-tight mb-8">
                    {post.title}
                </h1>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                    <div className="h-10 w-10 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-500">
                        <User className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">NextPro Contributor</p>
                        <p className="text-xs text-muted-foreground">Author</p>
                    </div>
                </div>
            </header>

            {/* Cover Image Container */}
            <div className="relative w-full aspect-video md:aspect-21/9 rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-muted/40 mb-12 group">
                <Image
                    src={post.imageUrl ?? 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-102"
                    sizes="(max-w-4xl) 100vw, 1200px"
                />
            </div>

            {/* Post Content */}
            <div className="max-w-3xl mx-auto">
                <div className="text-base sm:text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap font-sans space-y-6">
                    {post.body}
                </div>

                {/* Comments Section */}
                <CommentSection preloadedComments={preloadedComments} />
            </div>

        </article>
    );
}

export default PostDetail;
