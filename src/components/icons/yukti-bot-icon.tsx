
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
          <stop offset="0%" stopColor="#B68CFF" />
          <stop offset="100%" stopColor="#FF7DC5" />
        </linearGradient>
         <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Main Bot Head Shape */}
      <path d="M 25 30 C 20 30, 20 30, 20 35 L 20 65 C 20 70, 20 70, 25 70 L 75 70 C 80 70, 80 70, 80 65 L 80 35 C 80 30, 80 30, 75 30 Z" fill="url(#yukti-grad)" opacity="0.15" />
      <path d="M 25 30 C 20 30, 20 30, 20 35 L 20 65 C 20 70, 20 70, 25 70 L 75 70 C 80 70, 80 70, 80 65 L 80 35 C 80 30, 80 30, 75 30 Z" stroke="url(#yukti-grad)" strokeWidth="2" fill="none" />
      
      {/* Antenna */}
      <line x1="50" y1="30" x2="50" y2="22" stroke="url(#yukti-grad)" strokeWidth="2" />
      <circle cx="50" cy="20" r="3" fill="url(#yukti-grad)" filter="url(#glow)" />
      
      {/* Eyes */}
      <rect x="38" y="42" width="6" height="16" rx="3" fill="url(#yukti-grad)" filter="url(#glow)" />
      <rect x="56" y="42" width="6" height="16" rx="3" fill="url(#yukti-grad)" filter="url(#glow)" />
    </svg>
  );
}
