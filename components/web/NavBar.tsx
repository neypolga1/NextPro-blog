'use client'

import Link from 'next/link'
import { Button, buttonVariants } from '../ui/button'
import { ThemeToggle } from './ThemeToggle'
import { Search } from './Search'
import { useConvexAuth } from 'convex/react'
import { authClient } from '@/lib/auth-client'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const NavBar = () => {
    const { isAuthenticated, isLoading } = useConvexAuth();

    const router = useRouter();

    return (
        <main className='w-full py-5 flex items-center justify-between gap-4'>
            <div className='flex items-center gap-8 shrink-0'>
                <Link href='/'>
                    <h1 className='text-3xl font-bold'>
                        Next<span className='text-teal-500'>Pro</span>
                    </h1>
                </Link>
                <div className='flex items-center gap-2 md:flex'>
                    <Link className={buttonVariants({ variant: 'ghost' })} href='/'>Home</Link>
                    <Link className={buttonVariants({ variant: 'ghost' })} href='/blog'>Blog</Link>
                    <Link className={buttonVariants({ variant: 'ghost' })} href='/create'>Create</Link>
                </div>
            </div>

            <div className='flex-1 max-w-xs md:max-w-md flex justify-center'>
                <Search />
            </div>

            <div className='flex items-center gap-2 shrink-0'>
                <div className='flex items-center gap-1 md:hidden'>
                    <Link className={buttonVariants({ variant: 'ghost', size: 'sm' })} href='/'>Home</Link>
                    <Link className={buttonVariants({ variant: 'ghost', size: 'sm' })} href='/blog'>Blog</Link>
                </div>
                {isLoading ? null : isAuthenticated ? (
                    <Button onClick={() => authClient.signOut({
                        fetchOptions: {
                            onSuccess: () => {
                                toast.success("Logged out successfully")
                                router.push('/')
                            },
                            onError: (error) => {
                                toast.error(error.error.message)
                            }
                        }
                    })}>Log Out</Button>
                ) :
                    <>
                        <Link className={buttonVariants({ className: 'hidden sm:inline-flex' })} href='/auth/sign-up'>Sign up</Link>
                        <Link className={buttonVariants({ variant: 'secondary' })} href='/auth/login'>Login</Link>
                    </>
                }
                <ThemeToggle />
            </div>
        </main>
    )
}

export default NavBar