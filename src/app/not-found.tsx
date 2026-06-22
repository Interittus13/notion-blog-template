import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 gap-6">
      <p className="text-8xl">🔍</p>
      <h1 className="text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100">
        Page Not Found
      </h1>
      <p className="text-lg text-zinc-400 max-w-sm">
        This page doesn&apos;t exist or may have been removed.
      </p>
      <Link
        href="/"
        className="mt-4 px-8 py-4 rounded-2xl bg-orange-500 text-white font-black uppercase tracking-widest text-sm hover:bg-orange-600 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/30"
      >
        Return Home
      </Link>
    </main>
  )
}
