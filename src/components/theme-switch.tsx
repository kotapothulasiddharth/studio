"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }
  
  if (!isMounted) {
    return <div className="h-7 w-[60px] rounded-full bg-muted"></div>
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex items-center h-7 w-[60px] rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
        theme === "light" ? "bg-blue-400" : "bg-gray-800"
      )}
    >
      <span className="sr-only">Toggle theme</span>

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden rounded-full">
        {/* Stars for dark mode */}
        <div className={cn("absolute transition-opacity duration-500", theme === 'dark' ? 'opacity-100' : 'opacity-0')}>
            <div className="absolute top-1 left-1.5 h-0.5 w-0.5 bg-yellow-300 rounded-full transform rotate-45"></div>
            <div className="absolute top-2.5 left-5 h-0.5 w-0.5 bg-yellow-300 rounded-full"></div>
            <div className="absolute top-1 left-8 h-0.5 w-0.5 bg-yellow-300 rounded-full transform rotate-12"></div>
            <div className="absolute bottom-1 left-10 h-0.5 w-0.5 bg-yellow-300 rounded-full"></div>
            <div className="absolute bottom-1.5 left-4 h-0.5 w-0.5 bg-yellow-300 rounded-full transform -rotate-45"></div>
        </div>

        {/* Clouds for light mode */}
        <div className={cn("absolute w-full h-full transition-opacity duration-500", theme === 'light' ? 'opacity-100' : 'opacity-0')}>
            <div className="absolute top-0 right-0 w-6 h-6 bg-white rounded-full -translate-y-1 translate-x-1"></div>
            <div className="absolute top-0 right-3 w-8 h-8 bg-white rounded-full translate-y-0.5"></div>
        </div>
      </div>
      
      {/* Sun/Moon sliding circle */}
      <span
        className={cn(
          "pointer-events-none absolute inline-block h-6 w-6 transform rounded-full shadow-lg ring-0 transition-transform duration-300 ease-in-out",
          theme === "light" ? "translate-x-0.5" : "translate-x-[34px]"
        )}
      >
        {/* Sun */}
        <span className={cn(
            "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
            theme === 'light' ? 'opacity-100' : 'opacity-0'
        )}>
            <div className="h-full w-full bg-yellow-400 rounded-full border border-yellow-500"></div>
        </span>
        {/* Moon */}
        <span className={cn(
            "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
        )}>
             <div className="relative h-full w-full bg-gray-300 rounded-full border border-gray-400 overflow-hidden">
                <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 bg-gray-400/50 rounded-full"></div>
                <div className="absolute top-2.5 left-0 h-1.5 w-1.5 bg-gray-400/50 rounded-full"></div>
                <div className="absolute bottom-1 right-1.5 h-1 w-1 bg-gray-400/50 rounded-full"></div>
             </div>
        </span>
      </span>

    </button>
  )
}
