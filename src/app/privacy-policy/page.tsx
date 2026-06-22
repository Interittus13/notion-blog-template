import { me } from '@/src/config/me'
import { CONFIG } from '@/src/config/blog'
import type { Metadata } from 'next'
import { getMetadata } from '@/src/lib/utils/seo'

export const metadata: Metadata = getMetadata({
  title: `Privacy Policy | ${me.name}`,
  description: `Privacy policy for ${CONFIG.BLOG_TITLE}. Information about Giscus comments and site data.`,
  url: '/privacy-policy',
  image: '/static/images/og.png',
})

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pt-32 md:pt-44 pb-32 px-5 md:px-8">
      <div className="max-w-3xl mx-auto" data-aos="fade-up">
        <header className="mb-16">
          <p className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-500 mb-3">
            Legal
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium italic">
            Last Updated:{' '}
            {new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </header>

        <div className="p-8 md:p-12 rounded-[3rem] bg-zinc-50 dark:bg-[#0a0a0c]/90 backdrop-blur-2xl border border-zinc-200/50 dark:border-white/5 shadow-2xl space-y-12 text-zinc-600 dark:text-zinc-300">
          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
              Introduction
            </h2>
            <p className="leading-relaxed">
              Welcome to <strong>{CONFIG.BLOG_TITLE}</strong>, operated by{' '}
              {me.name}. This policy explains what data may be processed when you
              visit this site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
              Comments (Giscus)
            </h2>
            <p className="leading-relaxed">
              Blog comments are powered by{' '}
              <a
                href="https://giscus.app"
                className="text-orange-500 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Giscus
              </a>
              , which uses GitHub Discussions. When you comment, your GitHub
              profile and comment content are stored in your configured GitHub
              repository. See GitHub&apos;s privacy policy for details.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
              Hosting
            </h2>
            <p className="leading-relaxed">
              This site is typically deployed on Vercel. Vercel may process
              request logs, IP addresses, and performance data as part of
              hosting the application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
              Contact
            </h2>
            <p className="leading-relaxed">
              Questions about this policy? Email{' '}
              <a
                href={`mailto:${me.email.replace('mailto:', '')}`}
                className="text-orange-500 font-bold hover:underline"
              >
                {me.email.replace('mailto:', '')}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-24 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-[0.6rem] font-black uppercase tracking-[0.3em] text-zinc-400">
          © {new Date().getFullYear()} {me.name} • {CONFIG.BLOG_TITLE}
        </div>
      </div>
    </main>
  )
}
