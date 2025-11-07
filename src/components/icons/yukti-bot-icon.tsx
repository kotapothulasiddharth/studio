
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

      {/* Main Body */}
      <circle cx="50" cy="50" r="48" fill="url(#yukti-orange)" />
      
      {/* Black patterns */}
      <path d="M 40,20 Q 50,10 60,20" fill="none" stroke="#000" strokeWidth="4" />
      <path d="M 25,35 Q 50,45 75,35" fill="none" stroke="#000" strokeWidth="8" />
      <path d="M 78,50 A 28 28 0 0 1 50 78" fill="none" stroke="#000" strokeWidth="12" />
      <path d="M 50,22 A 28 28 0 0 1 22 50" fill="none" stroke="#000" strokeWidth="12" />


      {/* Eye */}
      <circle cx="42" cy="55" r="12" fill="white" />
      <circle cx="42" cy="55" r="7" fill="black" />
      <circle cx="40" cy="53" r="2.5" fill="white" />
      
      {/* Antennae */}
      <path d="M 65,18 A 15,15 0 0,1 50,10" fill="none" stroke="#000" strokeWidth="2.5" />
       <path d="M 90,40 A 15,15 0 0,0 95,30" fill="none" stroke="#000" strokeWidth="2.5" />

      {/* Keyhole */}
      <circle cx="70" cy="48" r="8" fill="#333" stroke="#000" strokeWidth="2" />
      <circle cx="70" cy="48" r="4" fill="#111" />
      <path d="M 70,56 L 70,66 L 66,70 L 74,70 Z" fill="#333" stroke="#000" strokeWidth="2" />

      {/* Bottom Thrusters/Wheels */}
       <g>
        <path d="M30 75 C 20 85, 20 95, 30 98 L 45 98 C 55 95, 55 85, 45 75 Z" fill="url(#yukti-body)" stroke="#000" strokeWidth="2" />
        <circle cx="37.5" cy="88" r="8" fill="#383838"/>
        <circle cx="37.5" cy="88" r="4" fill="#111"/>
      </g>
       <g>
        <path d="M55 75 C 45 85, 45 95, 55 98 L 70 98 C 80 95, 80 85, 70 75 Z" fill="url(#yukti-body)" stroke="#000" strokeWidth="2" />
        <circle cx="62.5" cy="88" r="8" fill="#383838"/>
        <circle cx="62.5" cy="88" r="4" fill="#111"/>
      </g>
       <g transform="translate(15, -15) rotate(-15)">
        <path d="M80 75 C 70 85, 70 95, 80 98 L 95 98 C 105 95, 105 85, 95 75 Z" fill="url(#yukti-body)" stroke="#000" strokeWidth="2" />
        <circle cx="87.5" cy="88" r="8" fill="#383838"/>
        <circle cx="87.5" cy="88" r="4" fill="#111"/>
      </g>
    </svg>
  );
}

