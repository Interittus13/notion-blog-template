'use client'

import React from 'react'
import Image from 'next/image'
import { Project } from '@/src/types'
import { PostMetricBadge } from '../../post/PostMetricBadge'

interface ProjectSpotlightProps {
  projects: Project[]
  header: string
  title: string
}

export const ProjectSpotlight: React.FC<ProjectSpotlightProps> = ({ projects, header, title }) => {
  if (projects.length === 0) return null

  return (
    <div className="relative w-full mb-24">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-5 md:px-8 mb-16" data-aos="fade-up">
        <div className="flex flex-col">
          <p className="text-[0.65rem] font-black uppercase tracking-[0.4em] text-orange-500 mb-3">
            {header}
          </p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-6 shadow-lg shadow-orange-500/20" />
        </div>
      </div>

      {/* Impact Card Grid */}
      <div className="max-w-5xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {projects.map((project, i) => (
          <div 
            key={project.name}
            className="group relative flex flex-col bg-zinc-50 dark:bg-zinc-900/40 rounded-[3.5rem] border border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-2 hover:shadow-orange-500/5"
            data-aos="fade-up"
            data-aos-delay={i * 100}
          >
            {/* Minimalist Background Texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.07] grayscale">
               <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id={`grid-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
               </svg>
            </div>

            <div className="relative z-10 p-10 md:p-14 flex flex-col h-full">
               {/* Brand Header */}
               <div className="flex items-start justify-between mb-10">
                  <div className="relative w-20 h-20 rounded-[2rem] overflow-hidden bg-white shadow-2xl border border-zinc-100 dark:border-zinc-800 p-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-700">
                    <Image
                      src={project.logo.light}
                      fill
                      className="object-contain p-2"
                      alt={project.name}
                    />
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-[0.6rem] font-black uppercase tracking-widest text-zinc-400 mb-1">Impact</span>
                     <span className="text-xl font-black text-orange-500">Professional</span>
                  </div>
               </div>

               {/* Typography */}
               <h3 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-[0.95] mb-6 transition-colors duration-500 group-hover:text-orange-500">
                  {project.name}
               </h3>
               
               <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mb-10 opacity-90 group-hover:opacity-100 transition-opacity">
                  {project.description}
               </p>

               {/* Tags & Actions */}
               <div className="mt-auto flex flex-col gap-8">
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map(tag => (
                      <PostMetricBadge key={tag} label={tag} level="Low" />
                    ))}
                  </div>

                  <a
                    href={project.live_url || project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-black uppercase tracking-[0.25em] text-zinc-900 dark:text-white group-hover:text-orange-500 transition-all duration-500 gap-3"
                  >
                    Visit Official Site
                    <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-all duration-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </a>
               </div>
            </div>
            
            {/* Hover Glow */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-orange-500/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </div>
        ))}
      </div>
    </div>
  )
}
