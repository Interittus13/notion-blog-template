import React from 'react'
import Image from 'next/image'
import { Project } from '@/src/types'
import { PostMetricBadge } from '../../post/PostMetricBadge'

interface SmallProjectCardProps {
  project: Project
  index: number
}

export const SmallProjectCard: React.FC<SmallProjectCardProps> = ({ project, index }) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative bg-white/60 dark:bg-zinc-900/60 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/30 dark:border-zinc-800/50 shadow-xl shadow-zinc-200/50 dark:shadow-none transition-all duration-700 hover:scale-[1.02] hover:bg-white dark:hover:bg-zinc-800 hover:shadow-2xl overflow-hidden"
      data-aos="fade-up"
      data-aos-delay={index * 50}
    >
      {/* Subtle Background Logo Accent */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 group-hover:opacity-[0.1] transition-all duration-1000 rotate-12">
        <Image
          src={project.logo.light}
          fill
          className="object-contain"
          alt=""
        />
      </div>

      <div className="flex items-center gap-6 mb-6 relative z-10">
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-white dark:bg-zinc-800 p-2.5 shadow-md border border-zinc-100 dark:border-zinc-700 group-hover:rotate-6 transition-transform duration-500">
          <Image
            src={project.logo.light}
            fill
            className="object-contain p-1"
            alt={project.name}
          />
        </div>
        <div>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight leading-none group-hover:text-orange-500 transition-colors">
            {project.name}
          </h3>
          <PostMetricBadge
            label={project.category === 'Other' ? 'Side Project' : (project.category || 'Project')}
            level="Low"
            className="mt-2"
          />
        </div>
      </div>
      
      <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic opacity-80 group-hover:opacity-100 relative z-10 transition-opacity">
        &quot;{project.description}&quot;
      </p>
      
      <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 group-hover:-translate-y-1 duration-500">
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
    </a>
  )
}
