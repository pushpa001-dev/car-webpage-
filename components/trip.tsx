"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Trip = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const carRef = useRef<HTMLDivElement>(null)
    const barsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            })

            tl.from(textRef.current, {
                x: -100,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            })
                .from(barsRef.current?.children || [], {
                    scaleY: 0,
                    transformOrigin: "bottom",
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out"
                }, "-=0.5")
                .from(carRef.current, {
                    x: -200,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power2.out"
                }, "-=0.8")

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className=' border-2 w-full bg-white flex justify-center items-center p-4 md:p-20 overflow-hidden'>
            <div className='w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>

                {/* Left Section: Text */}
                <div ref={textRef} className='flex flex-col w-full h-full justify-start items-start max-w-sm'>
                    <p className='text-xl md:text-2xl font-bold uppercase leading-tight tracking-tight text-black'>
                        This is the new way to make your <br />
                        trip to next vacations with all new <br />
                        great featurs.
                    </p>
                </div>

                {/* Right Section: Graphic */}
                <div className='relative w-full aspect-square md:aspect-video flex justify-center items-center'>

                    {/* Layer 1: Left and Right Bars (Behind Car) */}
                    <div ref={barsRef} className='absolute inset-0 flex justify-center items-center gap-12 md:gap-24 z-0 pointer-events-none'>
                        <div className='w-16 md:w-32 h-[90%] bg-[#1a1a1a]'></div>
                        <div className='w-16 md:w-32 h-[90%] bg-transparent'></div> {/* Spacer for center */}
                        <div className='w-16 md:w-32 h-[90%] bg-[#1a1a1a]'></div>
                    </div>

                    {/* Layer 2: The Car */}
                    <div ref={carRef} className='relative w-[85%] md:w-[75%] 2xl:w-[60vw] 2xl:h-[50vw]  h-full flex justify-center items-center z-10'>
                        <div className='relative w-full h-full rotate-90'>
                            <Image
                                src="/car-1.png"
                                alt="Car Top View"
                                fill
                                className='object-contain scale-125'
                            />
                        </div>
                    </div>

                    {/* Layer 3: Center Bar (In Front of Car) */}
                    <div className='absolute inset-0 flex justify-center items-center z-20 pointer-events-none'>
                        <div className='w-16 md:w-32 h-[90%] bg-[#1a1a1a] border-x-[10px] border-white/0'></div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Trip
