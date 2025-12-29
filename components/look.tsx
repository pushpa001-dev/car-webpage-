"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Look = () => {
    // Array of look items for scalable rendering
    const looks = [
        { id: '01', image: '/look-1.jpeg' },
        { id: '02', image: '/look-2.jpeg' },
        { id: '03', image: '/look-3.jpeg' },
        { id: '04', image: '/look-4.jpeg' },
    ];

    const containerRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)
    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            })

            tl.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            })
                .from(gridRef.current?.children || [], {
                    y: 50,
                    opacity: 0,
                    scale: 0.95,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out"
                }, "-=0.4")

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className='w-full bg-white flex flex-col justify-center items-center py-20 px-4 md:px-10 lg:px-20 font-[family-name:var(--font-archivo)]'>

            {/* Header */}
            <div ref={titleRef} className='text-center mb-16 max-w-4xl mx-auto'>
                <h2 className='text-4xl md:text-6xl font-black uppercase text-black leading-tight tracking-tight'>
                    All New Looks And <br /> Features
                </h2>
            </div>

            {/* Grid */}
            <div ref={gridRef} className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8'>
                {looks.map((look) => (
                    <div key={look.id} className='relative w-full aspect-square group overflow-hidden'>
                        {/* Image */}
                        <div className='relative w-full h-full'>
                            <Image
                                src={look.image}
                                alt={`Look feature ${look.id}`}
                                fill
                                className='object-cover grayscale group-hover:grayscale-0 transition-all duration-300'
                            />
                        </div>

                        {/* Overlay Number - positioned at bottom right usually, matching design */}
                        <div className='absolute bottom-2 right-2 md:bottom-4 md:right-4 z-10'>
                            <span className='text-4xl md:text-6xl font-bold text-transparent [-webkit-text-stroke:2px_#ff5e5e] opacity-80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out'>
                                {look.id}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Look

