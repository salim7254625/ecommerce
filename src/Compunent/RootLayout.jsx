import React from 'react'
import Banner from './Banner'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const RootLayout = () => {
    return (
        <>
        
        <Outlet/>
        <Banner/>
        <Footer/>
        </>
    )
}
export default RootLayout