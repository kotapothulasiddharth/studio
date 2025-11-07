
import { cn } from "@/lib/utils";
import React from "react";

export function YuktiBotIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      
    >
      <defs>
        <linearGradient id="yukti-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a232a" />
          <stop offset="100%" stopColor="#0d1117" />
        </linearGradient>
         <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Background circle to fill the button */}
      <circle cx="50" cy="50" r="50" fill="hsl(var(--primary))" />

      {/* Main Bot Head Shape with Gradient */}
      <rect x="20" y="25" width="60" height="50" rx="15" fill="url(#yukti-body-grad)" stroke="#000" strokeWidth="2" />
      
      {/* Inner face plate */}
      <rect x="28" y="32" width="44" height="36" rx="8" fill="hsl(var(--primary))" opacity="0.1" />

      {/* Antenna */}
      <line x1="50" y1="25" x2="50" y2="18" stroke="#0d1117" strokeWidth="3" />
      <circle cx="50" cy="16" r="3" fill="#0d1117" />
      
      {/* Eyes */}
      <rect x="38" y="40" width="6" height="20" rx="3" fill="hsl(var(--primary))" filter="url(#glow)" />
      <rect x="56" y="40" width="6" height="20" rx="3" fill="hsl(var(--primary))" filter="url(#glow)" />

    </svg>
  );
}
