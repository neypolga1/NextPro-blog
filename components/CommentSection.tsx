'use client'

import React, { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { MessageSquare, Send, Clock, Loader2 } from 'lucide-react';
import { commentSchema } from '@/app/schemas/comment';
import { useParams } from 'next/navigation';
import { Id } from '@/convex/_generated/dataModel';
import { Preloaded, useMutation, usePreloadedQuery, useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const mockComments = [
    {
        _id: "comment_1",
        body: "This is a fantastic write-up! The details about Next.js 16 routing conventions and how they differ from older versions are incredibly helpful. The aesthetics of the post header and background glow look super slick too.",
        authorName: "Sarah Jenkins",
        timeAgo: "2h ago",
    },
    {
        _id: "comment_2",
        body: "I've been playing around with the latest version as well, and the performance gains are definitely noticeable. Quick question: did you face any hydration issues with the dynamic reading time estimator or did it resolve seamlessly?",
        authorName: "Alex Rivera",
        timeAgo: "5h ago",
    },
    {
        _id: "comment_3",
        body: "Super clean interface. I love the minimalist icons and the font choice. Looking forward to reading more of your articles!",
        authorName: "Emily Chen",
        timeAgo: "1d ago",
    }
];

export default function CommentSection(props: { preloadedComments: Preloaded<typeof api.comments.getCommentByPost> }) {
    const params = useParams<{ postId: Id<'posts'> }>();
    const data = usePreloadedQuery(props.preloadedComments)
    const [isPending, startTransition] = useTransition()
    const mutation = useMutation(api.comments.createComment)
    const form = useForm<z.infer<typeof commentSchema>>({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId: params.postId,
        }
    });

    function onSubmit(data: z.infer<typeof commentSchema>) {
        try {
            startTransition(async () => {
                await mutation(data);
                form.reset();
                toast.success('Comment added successfully');
            })
        } catch {
            toast.error('Failed to add comment');
        }
    }



    return (
        <section className="mt-16 pt-12 border-t border-border/40">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                    <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                        Discussion
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                        Share your thoughts and feedback on this article
                    </p>
                </div>
                <span className="ml-auto text-xs sm:text-sm font-mono font-semibold px-2.5 py-1 rounded-full bg-muted border border-border">
                    {data?.length} Comments
                </span>
            </div>

            {/* Comment Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="mb-10">
                <div className="relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-xs p-4 shadow-sm transition-all focus-within:border-teal-500/50 focus-within:ring-2 focus-within:ring-teal-500/10 focus-within:bg-card/50">
                    <FieldGroup>
                        <Controller
                            name="body"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel className="sr-only">Comment</FieldLabel>
                                    <Textarea
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Add to the discussion... Be respectful and constructive."
                                        className="min-h-[100px] border-none bg-transparent  focus-visible:ring-0 focus-visible:border-none shadow-none text-sm leading-relaxed placeholder:text-muted-foreground/70"
                                        {...field}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>

                    <div className="flex items-center justify-end mt-3 pt-3 border-t border-border/40">
                        <Button
                            type="submit"
                            size="sm"
                            disabled={isPending}
                            className="font-medium text-xs rounded-lg transition-all shadow-md hover:shadow-lg active:scale-98 bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className='size-4 animate-spin' />
                                    <span>Posting...</span>
                                </>
                            ) : (
                                <span>Post Comment</span>
                            )}
                            <Send className="h-3 w-3 ml-1.5" />
                        </Button>
                    </div>
                </div>
            </form>

            {/* Comments List */}
            {/* <div className="space-y-4">
                {data?.map((comment) => (
                    <div
                        key={comment._id}
                        className="p-4 rounded-xl border border-border/30 bg-card/25 hover:bg-card/40 hover:border-border/50 transition-all duration-200"
                    > */}
            {/* Header metadata */}
            {/* <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-semibold text-foreground">
                                {comment.authorName}
                            </span>
                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground/75 font-mono">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-border" />
                                <Clock className="h-3 w-3" />
                                {formatDistanceToNow(comment._creationTime, { addSuffix: true })}
                            </span>
                        </div> */}

            {/* Comment Body */}
            {/* <p className="text-sm text-foreground/80 leading-relaxed break-words">
                            {comment.body}
                        </p> */}
            {/* </div>
                ))}
            </div> */}
            <div className="space-y-4">
                {data?.map((comment) => (
                    <div
                        key={comment._id}
                        className="p-4 rounded-xl border border-border/30 bg-card/25 hover:bg-card/40 hover:border-border/50 transition-all duration-200 flex items-start gap-3"
                    >
                        {/* Avatar Component */}
                        <Avatar className="h-8 w-8 rounded-full border border-border/40 shrink-0">
                            <AvatarImage
                                src={`https://avatar.vercel.sh/${comment.authorName}`}
                                alt={comment.authorName}
                            />
                            <AvatarFallback className="text-xs font-medium">
                                {comment.authorName?.substring(0, 2).toUpperCase() || "??"}
                            </AvatarFallback>
                        </Avatar>

                        {/* Content Wrapper */}
                        <div className="flex-1 min-w-0">
                            {/* Header metadata */}
                            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                <span className="text-sm font-semibold text-foreground truncate">
                                    {comment.authorName}
                                </span>
                                <span
                                    className="flex items-center gap-1 text-[11px] text-muted-foreground/75 font-mono"
                                    suppressHydrationWarning
                                >
                                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-border" />
                                    <Clock className="h-3 w-3" />
                                    {formatDistanceToNow(comment._creationTime, { addSuffix: true })}
                                </span>
                            </div>

                            {/* Comment Body */}
                            <p className="text-sm text-foreground/80 leading-relaxed wrap-break-word">
                                {comment.body}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
