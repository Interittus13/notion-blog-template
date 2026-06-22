'use client'

import Image from 'next/image'
import Link from 'next/link'
import { getIconByName } from '@/src/lib/utils/iconMap'
import { me } from '@/src/config/me'
import ImageGuard from '@/src/components/ui/ImageGuard'

const portraitPlaceholder = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsTAAALEwEAmpwYAAABQUlEQVQYlQE2Acn+ANV6g9Z8hdV6htZ9iNFseO7KzfDQ1NJyfdZ/iNV6gwCvACStAButABioAAjJU2X78vTANUeqABCsABWvACIAqAAArwAA1n+Gy1th0nZc1oF2z2hv3I+UuAosqAAAANF/APXis/////////Tt4sbCvf////////HaeNF+AADt5wD////j8+ZSunYAnDUAgw8ArWSZ0UXw3wDq4QAA0OQA//7/NpJWAH0uKng4U5tWAGUlAGwArNIAw90AADe4qv///7yOg9eAg7CSjtm3ss54e8F3cK7eowCbhAAAQq+6yOL89+rfx6OvoYynnH3p173+/PJipNsAObAAAABKFxpuR5R9AJUAn60+SaASAJsUZoWVAAtcAABLAG4fUXIHUQBAHwCjAIlPN3KCOQCKAEElNnEQUG0hUclYmR7EScPpAAAAAElFTkSuQmCC`

export const WidgetMeSmall: React.FC = () => {
  return (
    <div
      className="group relative h-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur-3xl rounded-[2.5rem] p-6 border border-zinc-100 dark:border-zinc-800 shadow-2xl shadow-zinc-200/50 dark:shadow-none transition-all duration-700 hover:scale-[1.05] hover:shadow-3xl"
      data-aos="fade-up"
    >
      <Link href="/me" className="absolute inset-0 z-10" />
      <div className="flex flex-col h-full items-center justify-between text-center">
        <div className="relative w-24 h-24 rounded-[1.5rem] overflow-hidden shadow-xl border-4 border-white dark:border-zinc-800">
          <ImageGuard href="/me">
            <Image
              src={me.image}
              fill
              className="object-cover"
              alt={me.name}
              placeholder="blur"
              blurDataURL={portraitPlaceholder}
            />
          </ImageGuard>
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-black tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors group-hover:text-orange-500">
            {me.name}
          </h3>
          <p className="text-[0.6rem] font-bold text-zinc-400 uppercase tracking-widest mt-1">
            {me.nickname}
          </p>
        </div>

        <div className="flex gap-2.5 mt-4 z-20">
          {me.social.slice(0, 4).map((link) => {
            const Icon = typeof link.icon === 'string' ? getIconByName(link.icon) : link.icon
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm border border-zinc-200 dark:border-zinc-700 transition-all hover:scale-110 active:scale-90"
              >
                {Icon && <Icon className="w-3.5 h-3.5 fill-current" />}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export const WidgetMeMedium: React.FC<{ fix?: boolean }> = ({ fix }) => {
  return (
    <div
      className={`group relative overflow-hidden bg-white/70 dark:bg-zinc-900/70 backdrop-blur-3xl rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl shadow-zinc-200/50 dark:shadow-none ${fix ? 'min-h-[160px] lg:min-h-[180px]' : 'min-h-[180px] lg:min-h-[200px]'}`}
      data-aos="fade-up"
    >
      <Link href="/me" className="absolute inset-0 z-10" />
      <div className="flex flex-col h-full p-6 lg:p-8">
        <div className="flex items-center gap-5 lg:gap-6">
          <div className="relative aspect-square w-20 lg:w-24 flex-none rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden shadow-2xl border-[3px] lg:border-4 border-white dark:border-zinc-800 transition-transform duration-700">
            {/* <ImageGuard href="/me"> */}
            <Image
              src={me.image}
              fill
              className="object-cover"
              alt={me.name}
              placeholder="blur"
              blurDataURL={portraitPlaceholder}
            />
            {/* </ImageGuard> */}
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-orange-500 transition-colors duration-500 leading-none">
              {me.name}
            </h3>
            <p className="text-xs lg:text-sm font-medium text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2 opacity-80 decoration-orange-500/20 underline decoration-2 underline-offset-4 leading-relaxed">
              {me.bio}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-zinc-200/50 dark:border-zinc-800/50 flex flex-wrap gap-3 z-20">
          {me.social.map((link) => {
            const Icon = typeof link.icon === 'string' ? getIconByName(link.icon) : link.icon
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 lg:w-10 lg:h-10 flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm border border-zinc-200 dark:border-zinc-700 transition-all hover:scale-110 active:scale-90 hover:rotate-3"
                title={link.name}
              >
                {Icon && <Icon className="w-4 h-4 fill-current" />}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
