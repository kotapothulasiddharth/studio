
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
        <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{ stopColor: "rgba(128,128,255,0.7)", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "rgba(0,0,255,0.3)", stopOpacity: 1 }} />
        </radialGradient>
        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#FFD700", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#FFA500", stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Outer Sphere */}
      <path d="M 10,50 A 40,40 0 1,1 90,50 A 40,40 0 1,1 10,50" fill="url(#grad1)" stroke="#8080FF" strokeWidth="1" />
      <path d="M 50,10 A 40,40 0 1,1 50,90 A 40,40 0 1,1 50,10" fill="url(#grad1)" opacity="0.6" stroke="#8080FF" strokeWidth="1" transform="rotate(90 50 50)" />
      
      {/* Bot Body */}
      <circle cx="50" cy="50" r="25" fill="url(#grad2)" stroke="#000" strokeWidth="2"/>
      
      {/* Black patterns */}
      <path d="M 40,30 Q 50,20 60,30" fill="none" stroke="#000" strokeWidth="3" />
      <path d="M 35,35 Q 50,45 65,35" fill="none" stroke="#000" strokeWidth="4" />
      <path d="M 30,50 L 40,50" fill="none" stroke="#000" strokeWidth="3" />
      <path d="M 60,50 L 70,50" fill="none" stroke="#000" strokeWidth="3" />
      <path d="M 35,65 Q 50,55 65,65" fill="none" stroke="#000" strokeWidth="4" />

      {/* Eye */}
      <circle cx="45" cy="50" r="8" fill="white" />
      <circle cx="45" cy="50" r="4" fill="black" />
      <circle cx="43" cy="48" r="1.5" fill="white" />
      
      {/* Antennae */}
      <path d="M 40,28 A 10,10 0 0,1 30,25" fill="none" stroke="#000" strokeWidth="1.5" />
      <path d="M 60,28 A 10,10 0 0,0 70,25" fill="none" stroke="#000" strokeWidth="1.5" />

      {/* Keyhole */}
      <circle cx="65" cy="45" r="4" fill="#333" stroke="#000" strokeWidth="1" />
      <path d="M 65,49 L 65,55 L 62,58 L 68,58 Z" fill="#333" stroke="#000" strokeWidth="1" />
      
      {/* Shadow */}
      <ellipse cx="50" cy="80" rx="20" ry="3" fill="#000" opacity="0.3" />

       {/* Motion lines/wings */}
       <path d="M 75 48 Q 85 45, 90 40" stroke="#FFF" strokeWidth="2" fill="none" />
       <path d="M 78 52 Q 95 55, 98 60 C 90 65, 80 60, 78 52" fill="#FFF" opacity="0.9" />
       
    </svg>
  );
}
