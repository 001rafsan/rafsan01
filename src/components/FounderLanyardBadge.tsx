import React, { useState } from 'react'

interface FounderLanyardBadgeProps {
  showCaption?: boolean
  captionName?: string
  captionRole?: string
}

/**
 * Interactive 3D-tilting pure portrait card displaying Rafsan's uploaded photo
 * (all overlay text, labels, grid, and glow text removed per user request).
 */
export const FounderLanyardBadge: React.FC<FounderLanyardBadgeProps> = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 14, ry: x * 16 })
  }

  return (
    <div className="flex flex-col items-center select-none">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{ perspective: '900px' }}
        className="cursor-pointer"
      >
        <div
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative w-[276px] sm:w-[308px] aspect-square rounded-[26px] overflow-hidden shadow-[0_30px_60px_-20px_rgba(91,33,182,0.52)] border border-[#c084fc]/35 bg-[#4c1d95]"
        >
          <img
            src="./assets/founder/rafsan-portrait.jpg"
            alt="Rafsan"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      </div>
    </div>
  )
}
