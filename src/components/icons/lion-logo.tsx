import { cn } from "@/lib/utils";
import React from "react";

export function LionLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      <defs>
        <linearGradient id="saffron" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FF9933' }} />
          <stop offset="100%" style={{ stopColor: '#E68A00' }} />
        </linearGradient>
        <linearGradient id="green" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#138808' }} />
          <stop offset="100%" style={{ stopColor: '#0F6B06' }} />
        </linearGradient>
      </defs>

      {/* Shield */}
      <path
        d="M10 10 L10 40 C10 60, 20 80, 50 90 C80 80, 90 60, 90 40 L90 10 Z"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
      />

      {/* Lion Face */}
      <g fill="hsl(var(--primary))">
        {/* Ears */}
        <path d="M25 25 Q30 15, 40 20 Z" />
        <path d="M75 25 Q70 15, 60 20 Z" />

        {/* Top Mane */}
        <path d="M40 18 Q50 10, 60 18 L65 25 L50 22 L35 25 Z" />

        {/* Face Outline */}
        <path d="M30 30 C25 50, 30 70, 50 75 C70 70, 75 50, 70 30 Q50 40, 30 30 Z" />
        
        {/* Nose and Mouth */}
        <path d="M45 55 L55 55 L50 65 Z" fill="hsl(var(--foreground))" />
        <path d="M40 68 C45 72, 55 72, 60 68" stroke="hsl(var(--foreground))" strokeWidth="2" fill="none" />
      </g>
      
      {/* Eyes */}
      <g fill="hsl(var(--foreground))">
        <circle cx="40" cy="45" r="3" />
        <circle cx="60" cy="45" r="3" />
      </g>
      
       {/* Left Mane */}
      <g fill="hsl(var(--primary))">
        <path d="M30 35 Q20 45, 25 55 Q30 50, 32 45 Z" />
        <path d="M25 58 Q15 68, 28 78 Q35 70, 30 65 Z" />
      </g>

      {/* Right Mane (Tricolor) */}
      <g>
        <path d="M70 35 Q80 45, 75 55 C70 50, 68 45, 70 35" fill="url(#saffron)" />
        <path d="M75 55 Q85 65, 72 75 C68 70, 70 60, 75 55" fill="#FFFFFF" />
        <path d="M72 75 Q82 85, 68 90 C65 85, 68 80, 72 75" fill="url(#green)" />
      </g>
    </svg>
  );
}
