import NavBar from '@/components/web/NavBar'
import Footer from '@/components/web/Footer'
import React from 'react'

const SharedLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <NavBar />
            {children}
            <Footer />
        </>
    )
}

export default SharedLayout