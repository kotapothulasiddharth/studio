import { cn } from "@/lib/utils";
import React from "react";

export function LionLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 66 77"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-sidebar-primary", className)}
    >
      <path
        d="M63.5 5.25C63.5 5.25 46.5 0.75 33 0.75C19.5 0.75 2.5 5.25 2.5 5.25V33.75C2.5 33.75 4 54.75 33 63.75C62 54.75 63.5 33.75 63.5 33.75V5.25Z"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M33 24.75C35.4853 24.75 37.5 22.7353 37.5 20.25C37.5 17.7647 35.4853 15.75 33 15.75C30.5147 15.75 28.5 17.7647 28.5 20.25C28.5 22.7353 30.5147 24.75 33 24.75Z"
        fill="currentColor"
      />
      <path
        d="M45 42.75V38.25C45 38.25 42.6667 36 39.75 36C36.8333 36 37.5 30.75 33 30.75C28.5 30.75 29.1667 36 26.25 36C23.3333 36 21 38.25 21 38.25V42.75"
        stroke="currentColor"
        strokeWidth="3.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.25 20.25C26.25 20.25 24 16.5 21 15.75"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        d="M39.75 20.25C39.75 20.25 42 16.5 45 15.75"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        d="M33 21.75V27.75"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path d="M37.5 27.75H28.5" stroke="currentColor" strokeWidth="2.25" />
      <path
        d="M33 42.75C33 42.75 30.75 44.25 30.75 47.25C30.75 50.25 33 51.75 33 51.75"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        d="M33 42.75C33 42.75 35.25 44.25 35.25 47.25C35.25 50.25 33 51.75 33 51.75"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        d="M45 55.659C45 59.9575 39.835 63.4842 33 63.4842C26.165 63.4842 21 59.9575 21 55.659C21 51.3605 26.165 47.8337 33 47.8337C39.835 47.8337 45 51.3605 45 55.659Z"
        fill="#FF9933"
      />
      <path
        d="M45 63.4842C45 67.7827 39.835 71.3095 33 71.3095C26.165 71.3095 21 67.7827 21 63.4842C21 59.1857 26.165 55.659 33 55.659C39.835 55.659 45 59.1857 45 63.4842Z"
        fill="#FFFFFF"
      />
      <path
        d="M45 71.3095C45 75.608 39.835 79.1347 33 79.1347C26.165 79.1347 21 75.608 21 71.3095C21 66.9929 26.165 63.4841 33 63.4841C39.835 63.4841 45 66.9929 45 71.3095Z"
        fill="#138808"
      />
    </svg>
  );
}
