"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Dream = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const carRef = useRef<HTMLDivElement>(null)
    const circleRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            })

            tl.from(textRef.current?.children || [], {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            })
                .from(circleRef.current, {
                    scale: 0,
                    opacity: 0,
                    duration: 1,
                    ease: "back.out(1.7)"
                }, "-=0.5")
                .from(carRef.current, {
                    x: 100,
                    opacity: 0,
                    duration: 1,
                    ease: "power2.out"
                }, "-=0.8")

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className=' border-b-2 w-full bg-white flex justify-center items-center p-4 md:p-20 overflow-hidden font-[family-name:var(--font-archivo)]'>
            <div className='w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-0'>

                {/* Left Section: Typography */}
                <div ref={textRef} className='flex flex-col items-start'>
                    <h2 className='text-5xl md:text-8xl font-black uppercase text-black leading-tight tracking-tight'>
                        Drive Your
                    </h2>
                    <div className='flex items-center gap-4'>
                        <h2 className='text-5xl md:text-8xl font-black uppercase text-transparent [-webkit-text-stroke:2px_black] tracking-tight'>
                            Dream
                        </h2>
                        <span className='text-5xl md:text-8xl font-bold text-[#ff5e5e]'>
                            &gt;
                        </span>
                    </div>

                    <p className='mt-6 text-xs md:text-sm font-bold uppercase tracking-wide text-black'>
                        We introducing the white horse that beats every model.
                    </p>
                </div>

                {/* Right Section: Visual */}
                <div className='relative w-full aspect-video flex justify-center items-center'>
                    {/* Red Circle Background */}
                    <div ref={circleRef} className='absolute w-[60%] aspect-square bg-[#ff5e5e] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'></div>

                    {/* Car Image (Side View) */}
                    <div ref={carRef} className='relative w-full h-full z-10'>
                        <Image
                            src="/car-2.png"
                            alt="White Horse Car Side View"
                            fill
                            className='object-cover'
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Dream
