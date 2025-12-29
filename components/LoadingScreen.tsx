"use client"
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

interface LoadingScreenProps {
    onComplete: () => void
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const carRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const overlayRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    onComplete()
                }
            })

            // Initial state
            gsap.set(carRef.current, { xPercent: -120, opacity: 1 })
            gsap.set(textRef.current, { yPercent: 100, opacity: 0 })

            // 1. Car drives in quickly
            tl.to(carRef.current, {
                xPercent: 0,
                duration: 0.5,
                ease: "power2.out"
            })
                // 2. Text reveals behind/with car
                .to(textRef.current, {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.5,
                    ease: "power2.out"
                }, "-=0.5")

                // 3. Engine Rev / Shake
                .to(carRef.current, {
                    x: "+=5",
                    y: "+=2",
                    rotation: 1,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 4,
                    ease: "rough({ template: none.out, strength: 1, points: 20, taper: 'none', randomize: true, clamp: false })"
                })

                // 4. Car speeds off
                .to(carRef.current, {
                    xPercent: 200,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power1.in"
                })
                // Text fades out with car
                .to(textRef.current, {
                    opacity: 0,
                    duration: 0.5
                }, "<")

                // 5. Overlay wipes up
                .to(overlayRef.current, {
                    yPercent: -100,
                    duration: 0.5,
                    ease: "power2.inOut"
                }, "-=0.1 ")

        }, containerRef)

        return () => ctx.revert()
    }, [onComplete])

    return (
        <div ref={containerRef} className='fixed inset-0 z-50 pointer-events-none flex justify-center items-center'>
            {/* Background Overlay */}
            <div ref={overlayRef} className='absolute inset-0 bg-[#1a1a1a] z-0'></div>

            <div className='relative z-10 overflow-hidden flex flex-col items-center justify-center w-full h-full'>
                {/* Brand Text */}
                <div className='overflow-hidden mb-4'>
                    <h1 ref={textRef} className='text-6xl md:text-9xl font-black text-white tracking-tighter uppercase'>
                        MARTEN
                    </h1>
                </div>

                {/* Car Image */}
                <div ref={carRef} className='relative w-[80vw] md:w-[600px] aspect-video'>
                    <Image
                        src="/car-2.png"
                        alt="Loading Car"
                        fill
                        className='object-contain'
                        priority
                    />
                </div>
            </div>
        </div>
    )
}

export default LoadingScreen
