"use client"

import { cn } from "@/lib/utils"

interface IslamicPatternProps {
  className?: string
}

export function IslamicGeometricPattern({ className }: IslamicPatternProps) {
  return (
    <svg
      className={cn("w-full h-full", className)}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="islamicPattern"
          patternUnits="userSpaceOnUse"
          width="40"
          height="40"
        >
          <path
            d="M20 0L40 20L20 40L0 20Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
          <path
            d="M20 10L30 20L20 30L10 20Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.2"
          />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#islamicPattern)" />
    </svg>
  )
}

export function StarPattern({ className }: IslamicPatternProps) {
  return (
    <svg
      className={cn("w-12 h-12", className)}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <polygon
        points="50,20 56,40 78,40 60,52 66,72 50,60 34,72 40,52 22,40 44,40"
        fill="currentColor"
        opacity="0.15"
      />
    </svg>
  )
}

export function OrnamentDivider({ className }: IslamicPatternProps) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold"
      >
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="currentColor"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  )
}

export function CornerOrnament({ className, position = "top-left" }: IslamicPatternProps & { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const rotations = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  }

  return (
    <svg
      className={cn("w-16 h-16 text-gold/30", rotations[position], className)}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 0 L24 0 L24 4 L4 4 L4 24 L0 24 Z"
        fill="currentColor"
      />
      <path
        d="M8 8 L20 8 L20 10 L10 10 L10 20 L8 20 Z"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  )
}

export function ArabicCalligraphyDecor({ className }: IslamicPatternProps) {
  return (
    <div className={cn("text-center select-none", className)}>
      <span className="text-4xl md:text-5xl text-gold/80 font-serif tracking-widest">
        &#1576;&#1587;&#1605; &#1575;&#1604;&#1604;&#1607;
      </span>
    </div>
  )
}
