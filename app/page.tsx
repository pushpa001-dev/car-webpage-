"use client"
import React, { useState, useEffect } from "react";
import Hero from "@/components/hero";
import Trip from "@/components/trip";
import Look from "@/components/look";
import Dream from "@/components/dream";
import Footer from "@/components/footer";
import Image from "next/image";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  // Optional: Prevent scrolling while loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isLoading])

  return (
    <div className="flex flex-col gap-0 relative">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Content reveals behind the loading screen, but we ensure it's not interactive until load done? 
          Actually, removing the LoadingScreen from DOM or just hiding it is handled by the component animation + this state. 
          If the LoadingScreen handles its own exit animation visually (wipe up), we might want to keep it rendered until animation completes.
          The passed onComplete triggers the state change.
      */}

      <Hero />
      <Trip />
      <Dream />
      <Look />
      <Footer />
    </div>
  );
}
