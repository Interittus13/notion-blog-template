import React from 'react'
import Image from 'next/image'
import { Project } from '@/src/types'
import { PostMetricBadge } from '../../post/PostMetricBadge'

interface ModernProjectCardProps {
  project: Project
  index: number
}

export const ModernProjectCard: React.FC<ModernProjectCardProps> = ({ project, index }) => {
  return (
    <div 
      className="group relative flex flex-col md:flex-row bg-white/40 dark:bg-zinc-900/40 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden border border-white/20 dark:border-zinc-800/50 shadow-2xl shadow-zinc-200/50 dark:shadow-none transition-all duration-700 hover:scale-[1.01] hover:shadow-orange-500/5 mb-12"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      {/* Background Section (Clean & Minimal) */}
      <div className="relative w-full md:w-2/5 h-72 md:h-auto overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        {project.image ? (
          <Image
            src={project.image}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
            alt={project.name}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-14 relative overflow-hidden">
             {/* Subtle Pattern Background */}
             <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1] grayscale">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="none" />
                  <path d="M0 0 L100 100 M100 0 L0 100" stroke="currentColor" strokeWidth="0.5" />
                </svg>
             </div>
             
             {/* Clean Logo Display */}
             <div className="relative w-32 h-32 opacity-20 dark:opacity-40 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0">
                {project.category === 'Open Source' ? (
                    <svg className="w-full h-full fill-current text-zinc-400 dark:text-zinc-500" viewBox="0 0 24 24">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                ) : (
                    <Image
                        src={project.logo.light}
                        fill
                        className="object-contain"
                        alt={`${project.name} logo`}
                    />
                )}
             </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-10 md:p-14 flex flex-col flex-1">
        <div className="flex items-center gap-6 mb-8">
          {project.category !== 'Open Source' && (
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-xl border border-zinc-200 dark:border-zinc-800 bg-white p-2 group-hover:scale-110 transition-transform duration-500 flex-shrink-0">
              <Image
                src={project.logo.light}
                fill
                className="object-contain p-1"
                alt={`${project.name} logo`}
              />
            </div>
          )}
          <div>
             <h3 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-none group-hover:text-orange-500 transition-colors duration-500">
                {project.name}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                 <span className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-orange-500">
                    {project.category}
                 </span>
                 {project.tip && (
                   <>
                      <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      <span className="text-[0.6rem] font-bold text-zinc-400 uppercase tracking-widest">
                        {project.tip}
                      </span>
                   </>
                 )}
              </div>
          </div>
        </div>

        <p className="text-xl text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mb-10 max-w-xl opacity-90 group-hover:opacity-100 transition-opacity">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags?.map((tag) => (
            <PostMetricBadge key={tag} label={tag} level="Low" />
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-6 md:gap-8">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.25em] text-zinc-900 dark:text-white hover:text-orange-500 transition-colors duration-500"
            >
              Launch Project
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center group-hover/btn:bg-orange-500 group-hover/btn:text-white transition-all duration-500 shadow-xl shadow-zinc-900/10 dark:shadow-none">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          )}

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-500"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              Explore Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
