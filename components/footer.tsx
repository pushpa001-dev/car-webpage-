"use client"
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
    const footerRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(footerRef.current, {
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 95%",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            })
        }, footerRef)

        return () => ctx.revert()
    }, [])

    return (
        <footer ref={footerRef} className='w-full border-y-2 bg-white flex flex-col md:flex-row justify-center items-end gap-10 2xl:gap-20 px-4 md:px-10 lg:px-20 py-20 font-[family-name:var(--font-archivo)] pb-10 gap-10 md:gap-0'>

            {/* Left Section: Logo within the flow or separate? 
          Design shows -X- at bottom left, Socials next to it.
      */}
            <div className='flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-12 w-full md:w-auto'>
                {/* Logo */}
                <div className='text-6xl font-black text-[#ff5e5e] leading-none'>
                    -X-
                </div>

                {/* Social Links */}
                <div className='flex gap-4 md:gap-6 text-sm font-bold uppercase tracking-tight text-black pb-2'>
                    <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Instagram</a>
                    <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Twitter.</a>
                    <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Facebook</a>
                    <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Youtube</a>
                </div>
            </div>

            {/* Right Section: Navigation */}
            <div className='flex flex-col items-center md:items-end gap-1 text-sm font-bold uppercase tracking-tight text-black w-full md:w-auto'>
                <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Home</a>
                <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Features</a>
                <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Order</a>
                <a href="#" className='hover:text-[#ff5e5e] transition-colors'>Looks</a>
            </div>

        </footer>
    )
}

export default Footer
