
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
        <linearGradient id="yukti-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#87CEEB" />
          <stop offset="100%" stopColor="#00BFFF" />
        </linearGradient>
      </defs>
      
      {/* Main light blue background circle */}
      <circle cx="50" cy="50" r="50" fill="url(#yukti-grad)" />

      {/* Robot Body */}
      <path 
        d="M 68,30 C 85,45 85,65 68,80 L 32,80 C 15,65 15,45 32,30 Z"
        fill="#ADD8E6" 
      />
      <path 
        d="M 68,30 C 85,45 85,65 68,80 L 32,80 C 15,65 15,45 32,30 Z"
        stroke="#000000" strokeWidth="2" fill="none"
      />

      {/* Black parts */}
      <path d="M 32,30 Q 50,25 68,30 L 65,40 Q 50,35 35,40 Z" fill="#000000" />
      <path d="M 35,75 L 65,75 L 68,80 L 32,80 Z" fill="#000000" />

      {/* Eye */}
      <circle cx="42" cy="55" r="10" fill="#FFFFFF" />
      <circle cx="42" cy="55" r="5" fill="#000000" />
      <path d="M 32,50 a 15,15 0 0,1 20,-5" stroke="#000000" strokeWidth="1.5" fill="none" />


      {/* Side piece */}
       <path 
        d="M 65,45 C 75,45 80,50 75,60 L 65,65 C 60,60 60,50 65,45 Z"
        fill="#ADD8E6" stroke="#000000" strokeWidth="2"
      />
       <circle cx="70" cy="55" r="4" fill="#ADD8E6" stroke="#000000" strokeWidth="2" />

      {/* Mouth/Vent */}
      <path 
        d="M 40,70 C 35,75 35,85 45,85 L 55,85 C 65,85 65,75 60,70 Z"
        fill="#444444" stroke="#000000" strokeWidth="2"
      />

       {/* Wheels */}
      <ellipse cx="35" cy="80" rx="8" ry="6" fill="#222222" stroke="#000000" strokeWidth="1.5" />
      <ellipse cx="65" cy="80" rx="8" ry="6" fill="#222222" stroke="#000000" strokeWidth="1.5" />

      {/* Antennae */}
      <path d="M 40,30 C 35,15 45,15 50,30" fill="none" stroke="#000000" strokeWidth="2" />
      <path d="M 60,30 C 65,15 55,15 50,30" fill="none" stroke="#000000" strokeWidth="2" />

      {/* Floating piece */}
      <path d="M 80,40 L 88,38 L 85,32 Z" fill="#ADD8E6" stroke="#000000" strokeWidth="1.5" />

    </svg>
  );
}
