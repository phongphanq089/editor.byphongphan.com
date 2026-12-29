import { useId } from "react"

import { cn } from "@/lib/utils"

interface EditorLogoProps {
  size?: number
  className?: string
}

export function EditorLogo({ size = 30, className }: EditorLogoProps) {
  const uid = useId().replace(/:/g, "")
  const baseGrad = `el-base-${uid}`
  const rimGrad = `el-rim-${uid}`
  const glowGrad = `el-glow-${uid}`
  const bladeGrad = `el-blade-${uid}`
  const facetTopGrad = `el-ft-${uid}`
  const facetBotGrad = `el-fb-${uid}`
  const clipId = `el-clip-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="1" y="1" width="30" height="30" rx="8.5" />
        </clipPath>

        <linearGradient
          id={baseGrad}
          x1="16"
          y1="1"
          x2="16"
          y2="31"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1c1c1e" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>

        <linearGradient
          id={rimGrad}
          x1="2"
          y1="2"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.24)" />
          <stop offset="55%" stopColor="rgba(255, 255, 255, 0.06)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.18)" />
        </linearGradient>

        <radialGradient
          id={glowGrad}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(26 6) rotate(135) scale(24)"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id={bladeGrad}
          x1="13"
          y1="8.8"
          x2="13"
          y2="23.2"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e4e4e7" />
        </linearGradient>

        <linearGradient
          id={facetTopGrad}
          x1="21"
          y1="11.2"
          x2="21"
          y2="15.4"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f4f4f5" />
          <stop offset="100%" stopColor="#a1a1aa" />
        </linearGradient>

        <linearGradient
          id={facetBotGrad}
          x1="19"
          y1="17.6"
          x2="19"
          y2="22.8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* Monochrome obsidian squircle + subtle top-right sheen */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="1" y="1" width="30" height="30" rx="8.5" fill={`url(#${baseGrad})`} />
        <rect x="1" y="1" width="30" height="30" rx="8.5" fill={`url(#${glowGrad})`} />
      </g>
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8.5"
        stroke={`url(#${rimGrad})`}
        strokeWidth="1"
      />

      {/* Angled slash-command blade (/) */}
      <path
        d="M8.8 23.2 L14.8 8.8 L18.8 8.8 L12.8 23.2 Z"
        fill={`url(#${bladeGrad})`}
        stroke={`url(#${bladeGrad})`}
        strokeWidth="0.6"
        strokeLinejoin="round"
      />

      {/* Dual composable node facets */}
      <path
        d="M19.8 11.2 L24.6 11.2 L22.9 15.4 L18.1 15.4 Z"
        fill={`url(#${facetTopGrad})`}
      />
      <path
        d="M17.1 17.6 L23.5 17.6 L21.4 22.8 L15.0 22.8 Z"
        fill={`url(#${facetBotGrad})`}
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
