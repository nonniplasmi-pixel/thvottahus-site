
import * as React from 'react'

export function Logo({ size = 28, withWordmark = true }: { size?: number; withWordmark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-soft">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4db3d5"/>
            <stop offset="100%" stopColor="#1f99c4"/>
          </linearGradient>
        </defs>
        <path d="M32 6C22 18 16 27 16 36c0 9 7 16 16 16s16-7 16-16C48 27 42 18 32 6z" fill="url(#g)"/>
        <circle cx="40" cy="20" r="3" fill="white" opacity=".9"/>
        <circle cx="24" cy="46" r="1.5" fill="white" opacity=".7"/>
      </svg>
      {withWordmark && <span className="font-semibold tracking-tight">Þvottahús</span>}
    </div>
  )
}
