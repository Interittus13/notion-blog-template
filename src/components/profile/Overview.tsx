'use client'

import React from 'react'
import EducationSection from './EducationSection'
import SkillsSection from './SkillsSection'
import { MeConfig } from '@/src/types'
import { PostMetricBadge } from '../post/PostMetricBadge'

interface OverviewProps {
  me: MeConfig
}

const Overview: React.FC<OverviewProps> = ({ me }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 select-none">

      {/* Row 1: Greeting + What I do*/}
      <div
        data-aos="fade-up"
        className="group relative bg-zinc-50 dark:bg-[#0a0a0c]/90 text-zinc-900 dark:text-white rounded-[3rem] p-8 md:p-10 flex flex-col justify-between min-h-48 md:min-h-56 shadow-2xl shadow-zinc-200/50 dark:shadow-black/50 border border-zinc-200/50 dark:border-white/5 transition-all duration-700 hover:scale-[1.02] hover:-rotate-1 overflow-hidden backdrop-blur-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay" />
        <p className="relative z-10 text-[0.65rem] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-2">Hey there 👋</p>
        <div className="relative z-10">
          <p className="text-3xl md:text-5xl font-black tracking-tighter leading-none mt-4 transition-transform duration-700 group-hover:translate-x-2">
            I&apos;m {me.name}
          </p>
          <p className="text-sm font-bold text-orange-500 tracking-widest uppercase mt-3">@{me.nickname}</p>
        </div>
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="group relative md:row-span-2 bg-zinc-50 dark:bg-[#0a0a0c]/90 text-zinc-900 dark:text-white rounded-[3rem] p-8 md:p-10 flex flex-col justify-between min-h-64 shadow-2xl shadow-zinc-200/50 dark:shadow-black/50 border border-zinc-200/50 dark:border-white/5 transition-all duration-700 hover:scale-[1.02] hover:rotate-1 overflow-hidden backdrop-blur-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay" />
        <p className="relative z-10 text-[0.65rem] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-2">Specialised in</p>
        <div className="relative z-10 my-8 text-center">
          <p className="text-2xl md:text-3xl font-black leading-tight tracking-tight transition-transform duration-700 group-hover:scale-105">
            Cloud Infrastructure,<br />DevOps & SRE
          </p>
          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            {['AWS', 'Kubernetes', 'Terraform', 'Docker'].map((t) => (
              <PostMetricBadge key={t} label={t} level="High" className="shadow-none !bg-white/5 !border-white/10" />
            ))}
          </div>
        </div>
        <p className="relative z-10 text-[0.65rem] font-bold text-zinc-400 dark:text-zinc-500 text-center uppercase tracking-widest">...and any other challenging technology</p>
      </div>

      <div
        data-aos="fade-up"
        className="group relative bg-zinc-50 dark:bg-[#0a0a0c]/90 text-zinc-900 dark:text-white rounded-[3rem] p-8 md:p-10 flex flex-col justify-between min-h-48 md:min-h-56 border border-zinc-200/50 dark:border-white/5 shadow-2xl shadow-zinc-200/50 dark:shadow-black/50 transition-all duration-700 hover:scale-[1.02] overflow-hidden backdrop-blur-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay" />
        <p className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500">I&apos;m a</p>
        <div className="mt-4">
          <p className="text-2xl md:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 transition-transform duration-700 group-hover:translate-x-1">
            DevOps Engineer
          </p>
          <p className="text-xl md:text-3xl font-black tracking-tighter text-zinc-400 dark:text-zinc-500 mt-1">
            & Cloud Architect
          </p>
        </div>
      </div>

      {/* Row 2: Skills full width */}
      <div className="md:col-span-2">
        <SkillsSection skills={me.skills} />
      </div>

      {/* Row 3: Education full width */}
      <div className="md:col-span-2">
        <EducationSection
          education={me.education}
          header={me.titles.journeyHeader}
          title={me.titles.journeyTitle}
        />
      </div>
    </div>
  )
}

export default Overview