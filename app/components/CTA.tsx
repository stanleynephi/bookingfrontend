import Link from "next/link"

export function CTA() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-8 py-16 text-center shadow-xl shadow-blue-900/15 md:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">Start with 30 days free</span>
          <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">Your next booking is one link away.</h2>
          <p className="mx-auto mt-4 max-w-md text-blue-100">Give customers an easy way to book and keep your day running smoothly.</p>
          <Link href="/signup" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-blue-800 shadow-lg shadow-blue-950/15 transition-all hover:-translate-y-0.5 hover:bg-blue-50">
            Create your free account
          </Link>
        </div>
      </div>
    </section>
  )
}
