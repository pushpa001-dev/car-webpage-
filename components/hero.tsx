"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const carRef = useRef<HTMLDivElement>(null)
    const boxesRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline()

            tl.from(textRef.current?.children || [], {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                delay: 1,
                ease: "power4.out"
            })
                .from(carRef.current, {
                    scale: 0.5,
                    opacity: 0,
                    duration: 1.2,
                    ease: "elastic.out(1, 0.5)"
                }, "-=0.8")
                .from(boxesRef.current?.children || [], {
                    x: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.5")

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className='min-h-screen w-full bg-white flex flex-col justify-center items-center relative overflow-hidden px-4 md:px-10 lg:px-20'>

            {/* Top Decoration */}
            <div className='absolute top-40 font-bold text-black text-2xl 2xl:text-4xl tracking-widest'>-X-</div>

            <div className='grid grid-cols-1 lg:grid-cols-12 w-full h-full lg:h-[80vh] items-center gap-10 mt-20 lg:mt-0'>

                {/* Left Section: Typography */}
                <div ref={textRef} className='lg:col-span-4 flex flex-col items-start space-y-2 z-10'>
                    <h1 className='text-6xl md:text-8xl font-black tracking-tighter text-black'>
                        MARTEN
                    </h1>
                    <h2 className='text-4xl md:text-6xl font-bold tracking-tight uppercase [-webkit-text-stroke:1px_black] text-transparent'>
                        WHITE HORSE
                    </h2>

                    <div className='max-w-xs mt-6 space-y-1'>
                        <p className='text-xs font-bold uppercase tracking-wider text-black'>
                            We introducing the white horse that
                        </p>
                        <p className='text-xs font-bold uppercase tracking-wider text-black'>
                            beats every model.
                        </p>
                    </div>

                    <button className='mt-8 bg-[#ff5e5e] text-white px-10 py-3 font-bold text-sm tracking-widest hover:bg-red-500 transition-colors uppercase'>
                        Order
                    </button>
                </div>

                {/* Center Section: Car Image */}
                <div className='lg:col-span-4 relative h-[50vh] lg:h-[90vh] w-full flex justify-center items-center'>
                    {/* The image is vertical in the design, so we treat it as such. Adjusting sizing to fit nicely. */}
                    <div ref={carRef} className='absolute -bottom-50 w-full h-full drop-shadow-2xl/90'>
                        <Image
                            src="/car-1.png"
                            alt="Marten White Horse Car"
                            fill
                            className='object-contain'
                            priority
                        />
                    </div>
                </div>

                {/* Right Section: Info Grid */}
                <div ref={boxesRef} className='lg:col-span-4 grid grid-cols-2 gap-4 w-full max-w-md mx-auto lg:ml-auto'>
                    {/* Box 1 */}
                    <div className='bg-[#e2e2e2] aspect-square p-6 flex flex-col justify-start'>
                        <p className='text-xs font-bold uppercase tracking-wide leading-relaxed text-black'>
                            The best white <br /> ware you see ever
                        </p>
                    </div>

                    {/* Box 2 */}
                    <div className='bg-[#e2e2e2] aspect-square p-6 flex flex-col justify-start'>
                        <p className='text-xs font-bold uppercase tracking-wide leading-relaxed text-black'>
                            The never ending <br /> story of race.
                        </p>
                    </div>

                    {/* Box 3 */}
                    <div className='bg-[#e2e2e2] aspect-square p-6 flex flex-col justify-start'>
                        <p className='text-xs font-bold uppercase tracking-wide leading-relaxed text-black'>
                            The worm way to <br /> the sky
                        </p>
                    </div>

                    {/* Box 4 */}
                    <div className='bg-[#e2e2e2] aspect-square p-6 flex flex-col justify-start'>
                        <p className='text-xs font-bold uppercase tracking-wide leading-relaxed text-black'>
                            The no accident <br /> protection.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Hero
