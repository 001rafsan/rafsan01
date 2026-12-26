import React from 'react'

interface BrandMarkProps {
  className?: string
  color?: string
}

/**
 * 4-lobe organic geometric swirl mark matching the studio identity
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-6 h-6',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 5C18.2 5 14 9.1 14 14.3C14 18.2 16.7 21 20.3 21.8C17.4 19.6 17.8 14.4 22.1 13.1C24.8 12.3 27.6 13.7 28.7 16.1C31.7 12.1 29.7 5 24 5Z"
      fill={color}
    />
    <path
      d="M43 24C43 18.2 38.9 14 33.7 14C29.8 14 27 16.7 26.2 20.3C28.4 17.4 33.6 17.8 34.9 22.1C35.7 24.8 34.3 27.6 31.9 28.7C35.9 31.7 43 29.7 43 24Z"
      fill={color}
    />
    <path
      d="M24 43C29.8 43 34 38.9 34 33.7C34 29.8 31.3 27 27.7 26.2C30.6 28.4 30.2 33.6 25.9 34.9C23.2 35.7 20.4 34.3 19.3 31.9C16.3 35.9 18.3 43 24 43Z"
      fill={color}
    />
    <path
      d="M5 24C5 29.8 9.1 34 14.3 34C18.2 34 21 31.3 21.8 27.7C19.6 30.6 14.4 30.2 13.1 25.9C12.3 23.2 13.7 20.4 16.1 19.3C12.1 16.3 5 18.3 5 24Z"
      fill={color}
    />
  </svg>
)

/**
 * Global hidden SVG clipPaths used by frosted glass folder cards (exact 720x440 tab silhouette)
 */
export const FolderClipDefs: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      <clipPath id="folder-clip-wide" clipPathUnits="objectBoundingBox">
        <path d="M 0,0.095 Q 0,0 0.055,0 L 0.425,0 C 0.485,0 0.515,0.065 0.545,0.125 C 0.575,0.185 0.605,0.205 0.665,0.205 L 0.945,0.205 Q 1,0.205 1,0.30 L 1,0.905 Q 1,1 0.945,1 L 0.055,1 Q 0,1 0,0.905 Z" />
      </clipPath>
    </defs>
  </svg>
)
