
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { api } from '@/convex/_generated/api'
import { fetchQuery } from 'convex/nextjs';
import { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';


export const metadata: Metadata = {
    title: 'Our Blog',
    description: 'Read the latest insights, thoughts, and trends from our teams.',
}

const BlogPage = async () => {
    return (
        <div className='py-12'>
            <div className='text-center pb-12'>
                <h1 className='text-4xl font-bold mb-4'>Our Blog</h1>
                <p className='text-base text-muted-foreground'>Insights, Thoughts, and Trends from our Teams.</p>
            </div>
            {/* <Suspense fallback={<SkeeltonLoader />}> */}
            <LoadBlogList />
            {/* </Suspense> */}
        </div>
    )
}

async function LoadBlogList() {
    'use cache';
    cacheLife('hours');
    cacheTag('blog');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const data = await fetchQuery(api.posts.getPosts);



    return (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {
                data?.map((post) => (
                    <Card key={post._id} className='pt-0 overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md border-border/50 bg-card/50 backdrop-blur-sm'>
                        <div className='relative h-48 w-full overflow-hidden'>
                            <Image
                                src={post.imageUrl ?? 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                                alt={post.title}
                                fill
                                className='object-cover transition-transform duration-500 group-hover/card:scale-105'
                            />
                        </div>
                        <CardContent className='pt-5 pb-3 px-6 flex-1 flex flex-col'>
                            <Link href={`/blog/${post._id}`}>
                                <h4 className='font-heading font-semibold text-xl text-foreground mb-2  hover:text-primary transition-colors duration-200 cursor-pointer line-clamp-2'>
                                    {post.title}
                                </h4>
                            </Link>
                            <p className='text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4'>
                                {(post.body || "").slice(0, 100)}...
                            </p>
                        </CardContent>
                        <CardFooter className='border-t-0 bg-transparent pt-0 px-6 pb-6 mt-auto'>
                            <Link className={buttonVariants({
                                variant: 'outline',
                                size: 'default',
                                className: 'w-full group-hover/card:bg-primary group-hover/card:text-primary-foreground group-hover/card:border-primary hover:text-primary transition-all duration-300'
                            })} href={`/blog/${post._id}`}>
                                Read more
                            </Link>
                        </CardFooter>
                    </Card>
                ))
            }
        </div>
    )

}

function SkeeltonLoader() {
    return (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {
                Array.from({ length: 3 }).map((_, index) => (
                    <Card key={index} className='pt-0 overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md border-border/50 bg-card/50 backdrop-blur-sm'>
                        <div className='relative h-48 w-full overflow-hidden'>
                            <Skeleton className='h-full w-full' />
                        </div>
                        <CardContent className='pt-5 pb-3 px-6 flex-1 flex flex-col'>
                            <Skeleton className='h-4 w-full mb-2' />
                            <Skeleton className='h-4 w-full' />
                        </CardContent>
                        <CardFooter className='border-t-0 bg-transparent pt-0 px-6 pb-6 mt-auto'>
                            <Skeleton className='h-10 w-full' />
                        </CardFooter>
                    </Card>
                ))
            }
        </div>
    )
}

export default BlogPage