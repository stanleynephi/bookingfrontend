"use client"

import { useState, FormEvent } from "react"

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.9v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.27-1.7V4.97H.9A9 9 0 0 0 0 9c0 1.45.35 2.83.9 4.03l3.05-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .9 4.97l3.05 2.33C4.66 5.17 6.65 3.58 9 3.58Z"
      />
    </svg>
  )
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch("http://localhost:2001/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // send/receive cookies — safe same-origin now via the Next.js proxy
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.")
        return
      }

      // window.location.href = "/dashboard"
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#F7F4EE] p-4"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <div className="w-full max-w-sm">
        {/* Logo mark */}
        <div className="flex justify-center mb-6">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#C98A2C] to-[#A8721F] flex items-center justify-center font-bold text-white text-lg shadow-md shadow-black/10">
            B
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm shadow-black/[0.03] ring-1 ring-black/[0.03] p-7">
          <h1 className="text-xl font-semibold text-[#1C1B1A] text-center mb-1">
            Welcome back
          </h1>
          <p className="text-sm text-[#6B6862] text-center mb-6">
            Sign in to manage your shops
          </p>

          {/* Google OAuth — real navigation, not a fetch call */}
          <a
            href="/api/auth/google"
            className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-black/10 py-2.5 text-sm font-medium text-[#1C1B1A] hover:bg-black/[0.02] transition-colors"
          >
            <GoogleIcon />
            Continue with Google
          </a>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-black/[0.06]" />
            <span className="text-xs text-[#6B6862]">or</span>
            <div className="h-px flex-1 bg-black/[0.06]" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#1C1B1A]"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm text-[#1C1B1A] outline-none focus:ring-2 focus:ring-[#C98A2C]/40 focus:border-[#C98A2C]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-[#1C1B1A]"
                >
                  Password
                </label>
                <a
                  href="/reset-password"
                  className="text-xs text-[#C98A2C] font-medium hover:underline"
                >
                  Need a reset?
                </a>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-black/10 px-3.5 py-2.5 text-sm text-[#1C1B1A] outline-none focus:ring-2 focus:ring-[#C98A2C]/40 focus:border-[#C98A2C]"
              />
            </div>

            {error && (
              <p className="text-sm text-[#B5482A] bg-[#B5482A]/10 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#2B3A55] py-2.5 text-sm font-semibold text-white hover:bg-[#232F47] transition-colors disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Log In"}
            </button>
          </form>

          <p className="text-center text-sm text-[#6B6862] mt-6">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              className="text-[#C98A2C] font-medium hover:underline"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
