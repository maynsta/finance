"use client"

import { useEffect, useState } from "react"

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onComplete, 300)
    }, 2000)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 bg-black flex items-center justify-center z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative w-32 h-32">
        {/* Horizontale Linien */}
        <div className="absolute top-[35%] left-0 right-0 h-1 bg-white" />
        <div className="absolute top-[65%] left-0 right-0 h-1 bg-white" />
        {/* Vertikale Linien */}
        <div className="absolute left-[35%] top-0 bottom-0 w-1 bg-white" />
        <div className="absolute left-[65%] top-0 bottom-0 w-1 bg-white" />
      </div>
    </div>
  )
}
