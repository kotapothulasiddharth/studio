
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
        <linearGradient id="yukti-orange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#FFD700" }} />
          <stop offset="100%" style={{ stopColor: "#FFA500" }} />
        </linearGradient>
        <linearGradient id="yukti-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D2D2D" />
            <stop offset="100%" stopColor="#1A1A1A" />
        </linearGradient>
      </defs>

      {/* Main Body - Scaled to fill the entire viewBox */}
      <circle cx="50" cy="50" r="50" fill="url(#yukti-orange)" />
      
      {/* Black patterns - Adjusted for new scale */}
      <path d="M 40,20 Q 50,8 60,20" fill="none" stroke="#000" strokeWidth="4" />
      <path d="M 20,35 Q 50,45 80,35" fill="none" stroke="#000" strokeWidth="8" />
      <path d="M 82,50 A 32 32 0 0 1 50 82" fill="none" stroke="#000" strokeWidth="12" />
      <path d="M 50,18 A 32 32 0 0 1 18 50" fill="none" stroke="#000" strokeWidth="12" />


      {/* Eye */}
      <circle cx="42" cy="55" r="12" fill="white" />
      <circle cx="42" cy="55" r="7" fill="black" />
      <circle cx="40" cy="53" r="2.5" fill="white" />
      
      {/* Antennae */}
       <path d="M 65,18 A 15,15 0 0,1 50,10" fill="none" stroke="#000" strokeWidth="2.5" />
       <path d="M 90,40 A 15,15 0 0,0 98,32" fill="none" stroke="#000" strokeWidth="2.5" />


      {/* Keyhole */}
      <circle cx="70" cy="48" r="8" fill="#333" stroke="#000" strokeWidth="2" />
      <circle cx="70" cy="48" r="4" fill="#111" />
      <path d="M 70,56 L 70,66 L 66,70 L 74,70 Z" fill="#333" stroke="#000" strokeWidth="2" />

      {/* Bottom Thrusters/Wheels */}
       <g>
        <path d="M30 80 C 20 90, 20 100, 30 103 L 45 103 C 55 100, 55 90, 45 80 Z" fill="url(#yukti-body)" stroke="#000" strokeWidth="2" />
        <circle cx="37.5" cy="93" r="8" fill="#383838"/>
        <circle cx="37.5" cy="93" r="4" fill="#111"/>
      </g>
       <g>
        <path d="M55 80 C 45 90, 45 100, 55 103 L 70 103 C 80 100, 80 90, 70 80 Z" fill="url(#yukti-body)" stroke="#000" strokeWidth="2" />
        <circle cx="62.5" cy="93" r="8" fill="#383838"/>
        <circle cx="62.5" cy="93" r="4" fill="#111"/>
      </g>
    </svg>
  );
}
