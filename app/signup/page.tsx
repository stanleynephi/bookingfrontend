import Link from "next/link"
import { LogoMark } from "../components/LogoMark"

function GoogleIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.9v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.27-1.7V4.97H.9A9 9 0 0 0 0 9c0 1.45.35 2.83.9 4.03l3.05-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .9 4.97l3.05 2.33C4.66 5.17 6.65 3.58 9 3.58Z" />
    </svg>
  )
}

export default function SignupPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F8FF] p-4 text-slate-900">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-indigo-200/35 blur-3xl" />
      <div className="relative w-full max-w-sm">
        <Link href="/" aria-label="Bookly home" className="mb-6 flex justify-center">
          <LogoMark />
        </Link>
        <section className="rounded-3xl border border-blue-100/80 bg-white p-7 shadow-xl shadow-blue-900/[0.06] sm:p-8">
          <h1 className="text-center text-xl font-semibold text-slate-950">Create your Bookly account</h1>
          <p className="mb-6 mt-2 text-center text-sm leading-6 text-slate-500">
            Get started with a secure Google sign-in. If you already have an account, this will sign you in.
          </p>
          <a
            href="/api/auth/google"
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
          >
            <GoogleIcon />
            Continue with Google
          </a>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account? <Link href="/login" className="font-medium text-blue-700 hover:underline">Log in</Link>
          </p>
        </section>
      </div>
    </main>
  )
}
