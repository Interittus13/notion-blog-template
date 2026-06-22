import React from 'react'
import { siteConfig } from '@/src/config/site'

interface WatermarkProps {
  className?: string
}

const Watermark: React.FC<WatermarkProps> = ({ className = '' }) => {
  if (!siteConfig.watermark.enabled) return null

  return (
    <div
      className={`pointer-events-none select-none px-4 py-2 rounded-full bg-white/5 dark:bg-black/20 backdrop-blur-md border border-white/10 dark:border-white/5 flex items-center gap-3 shadow-2xl ${className}`}
    >
      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
      <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/60 drop-shadow-lg">
        {new Date().getFullYear()} • {siteConfig.watermark.label}
      </span>
    </div>
  )
}

export default Watermark
