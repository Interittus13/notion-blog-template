import React from 'react'
import Image from 'next/image'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { Project } from '@/src/types'
import { PostMetricBadge } from '../../post/PostMetricBadge'

interface OpenSourceProjectCardProps {
  project: Project
  index: number
}

export const OpenSourceProjectCard: React.FC<OpenSourceProjectCardProps> = ({
  project,
  index,
}) => {
  return (
    <div
      className="group relative flex flex-col md:flex-row bg-zinc-100/80 dark:bg-zinc-900/40 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden border border-zinc-200/60 dark:border-zinc-800/50 shadow-2xl shadow-zinc-200/40 dark:shadow-none transition-all duration-700 hover:scale-[1.01] hover:shadow-orange-500/5"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className="relative w-full md:w-2/5 min-h-72 md:min-h-[22rem] bg-black shrink-0 flex items-center justify-center overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            fill
            className="object-cover opacity-90 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            alt={project.name}
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-black" />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-orange-500/10" />
            <SiGithub
              size={128}
              className="relative z-10 text-white/80 transition-all duration-700 group-hover:scale-110 group-hover:text-white"
              aria-hidden
            />
          </>
        )}
      </div>

      <div className="p-10 md:p-14 flex flex-col flex-1">
        <h3 className="text-3xl md:text-4xl font-black text-orange-500 tracking-tighter leading-none mb-3">
          {project.name}
        </h3>
        <p className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-orange-500 mb-8">
          Open Source
        </p>

        <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mb-10 max-w-xl">
          {project.description}
        </p>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-12">
            {project.tags.map((tag) => (
              <PostMetricBadge key={tag} label={tag} />
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-8">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-500"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              View Live Demo
            </a>
          )}

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-500"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            Explore Source Code
          </a>
        </div>
      </div>
    </div>
  )
}
