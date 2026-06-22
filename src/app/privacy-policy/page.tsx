import { me } from '@/src/config/me'
import { CONFIG } from '@/src/config/blog'
import type { Metadata } from 'next'

import { getMetadata } from '@/src/lib/utils/seo'

export const metadata: Metadata = getMetadata({
  title: `Privacy Policy | ${me.name}`,
  description: `Privacy policy for ${CONFIG.BLOG_TITLE}. Information about data collection, GA4, Waline comments, AdSense, and AI-generated content.`,
  url: '/privacy-policy',
  image: '/static/images/og.png',
})

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pt-32 md:pt-44 pb-32 px-5 md:px-8">
      <div className="max-w-3xl mx-auto" data-aos="fade-up">
        <header className="mb-16">
          <p className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-500 mb-3">
            Legal & Disclosures
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium italic">
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </header>

        <div className="p-8 md:p-12 rounded-[3rem] bg-zinc-50 dark:bg-[#0a0a0c]/90 backdrop-blur-2xl border border-zinc-200/50 dark:border-white/5 shadow-2xl shadow-zinc-200/50 dark:shadow-black/50 space-y-12 text-zinc-600 dark:text-zinc-300 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none mix-blend-overlay" />

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Introduction
            </h2>
            <p className="leading-relaxed">
              Welcome to <strong>{CONFIG.BLOG_TITLE}</strong> (the &quot;Site&quot;), operated by {me.name}. This Privacy Policy explains how I collect, use, and protect any information when you visit this website. I am committed to ensuring that your privacy is protected and being transparent about the data processing that occurs on this Site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Data Collection & Analytics
            </h2>
            <p className="leading-relaxed">
              This Site uses <strong>Google Analytics 4 (GA4)</strong> to help me understand how visitors interact with my content. GA4 collects data such as your IP address, browser type, device information, and page interactions. On blog posts, I also send custom engagement events such as <code>blog_view</code>, scroll-depth milestones, and time-on-page milestones to measure content quality.
            </p>
            <p className="leading-relaxed">
              You can opt out of Google Analytics by installing the{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className="text-orange-500 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              . Google&apos;s privacy practices are described in the{' '}
              <a
                href="https://policies.google.com/privacy"
                className="text-orange-500 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Advertising
            </h2>
            <p className="leading-relaxed">
              This Site may display <strong>Google AdSense</strong> advertisements. Google and its
              partners may use cookies to serve ads based on your prior visits to this Site or other
              websites. Ad scripts and advertising cookies are loaded only after you explicitly
              accept ads via the cookie banner. If you decline, analytics may still run but
              advertising storage remains denied via Google Consent Mode.
            </p>
            <p className="leading-relaxed">
              You can opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com"
                className="text-orange-500 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Ad Settings
              </a>
              . Google&apos;s advertising policies are described in the{' '}
              <a
                href="https://support.google.com/adsense/answer/48182"
                className="text-orange-500 font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                AdSense Program Policies
              </a>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Comments
            </h2>
            <p className="leading-relaxed">
              Blog comments are powered by <strong>Waline</strong>, a self-hosted comment system. When you leave a comment, you may provide a display name and optional email address. Comments are stored on my Waline server and may be moderated before appearing publicly. Your IP address may be logged for spam prevention.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              AI-Generated Content Disclosure
            </h2>
            <div className="relative p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/50 dark:border-white/10 shadow-lg backdrop-blur-md">
              <p className="leading-relaxed font-medium text-zinc-700 dark:text-zinc-200">
                Please be advised that many of the <strong>blog cover images</strong> and decorative assets found on this Site are generated using Artificial Intelligence (AI) tools.
              </p>
              <p className="mt-4 leading-relaxed text-sm">
                These images are curated and processed to match the aesthetic theme of the content. Technical articles and portfolio descriptions remain the original work of {me.name} unless explicitly stated otherwise.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Third-Party Links
            </h2>
            <p className="leading-relaxed">
              This Site contains links to other websites (GitHub, LinkedIn, etc.). Once you use these links to leave my site, please note that I do not have any control over that other website. Therefore, I cannot be responsible for the protection and privacy of any information which you provide whilst visiting such sites.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
              <span className="w-6 h-1 bg-orange-500 rounded-full" />
              Contact Information
            </h2>
            <p className="leading-relaxed">
              If you have any questions regarding this Privacy Policy or my processing of your data, please feel free to reach out via email:
            </p>
            <a
              href={`mailto:${me.email}`}
              className="inline-block text-orange-500 font-bold hover:underline decoration-2 underline-offset-4"
            >
              {me.email}
            </a>
          </section>
        </div>

        <div className="mt-24 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-[0.6rem] font-black uppercase tracking-[0.3em] text-zinc-400">
          © {new Date().getFullYear()} {me.name} • {CONFIG.BLOG_TITLE}
        </div>
      </div>
    </main>
  )
}
