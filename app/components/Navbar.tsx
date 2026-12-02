"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { LogoMark } from "./LogoMark"

export function Navbar() {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [authStatus, setAuthStatus] = useState<
    "checking" | "signed-in" | "signed-out"
  >("checking")
  const [accountRole, setAccountRole] = useState<string | null>(null)
  const [logoutPending, setLogoutPending] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const isOwner =
    authStatus === "signed-in" && accountRole?.trim().toLowerCase() === "owner"

  function closeMenu() {
    menuButtonRef.current?.focus({ preventScroll: true })
    setMenuOpen(false)
  }

  useEffect(() => {
    if (menuOpen) closeButtonRef.current?.focus({ preventScroll: true })
  }, [menuOpen])

  useEffect(() => {
    let active = true

    //get the auth session
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => {
        const session = await response.json().catch(() => null)
        if (!active) return

        const authenticated = response.ok && session?.authenticated === true
        setAuthStatus(authenticated ? "signed-in" : "signed-out")
        setAccountRole(
          authenticated && typeof session?.role === "string"
            ? session.role
            : null,
        )
      })
      .catch(() => {
        if (active) {
          setAuthStatus("signed-out")
          setAccountRole(null)
        }
      })

    return () => {
      active = false
    }
  }, [])

  async function handleLogout() {
    setLogoutPending(true)
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        cache: "no-store",
      })

      if (!response.ok) return

      setAuthStatus("signed-out")
      setAccountRole(null)
      closeMenu()
      router.replace("/")
    } catch {
      // Leave the user marked as signed in so they can retry if logout fails.
    } finally {
      setLogoutPending(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100/80 bg-white">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-bold tracking-tight text-slate-950">
            Bookly
          </span>
        </Link>

        <div className="hidden items-center gap-3 sm:gap-5 md:flex md:gap-7">
          <div className="flex items-center gap-5 text-sm font-medium text-slate-600 lg:gap-7">
            <a
              href="#features"
              className="transition-colors hover:text-blue-700"
            >
              Features
            </a>
            <a href="#how" className="transition-colors hover:text-blue-700">
              How it works
            </a>
            <a
              href="#pricing"
              className="transition-colors hover:text-blue-700"
            >
              Pricing
            </a>
            {isOwner && (
              <Link
                href="/shops"
                className="font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                My shops
              </Link>
            )}
          </div>
          <div className="flex items-center gap-3">
            {authStatus === "signed-in" ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutPending}
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 disabled:opacity-60"
              >
                {logoutPending ? "Logging out…" : "Log out"}
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 sm:block"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-[60] md:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`absolute inset-0 h-full w-full bg-slate-950/30 transition-opacity duration-300 motion-reduce:transition-none ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          data-open={menuOpen ? "true" : "false"}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeMenu()
          }}
          className="mobile-nav-panel absolute inset-y-0 right-0 h-dvh w-[88vw] max-w-sm overflow-y-auto overscroll-contain bg-white shadow-2xl shadow-slate-950/20"
        >
          <div className="flex min-h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
            <div className="flex items-center justify-between border-b border-blue-100 pb-5">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-2.5"
              >
                <LogoMark />
                <span className="text-lg font-bold tracking-tight text-slate-950">
                  Bookly
                </span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                tabIndex={menuOpen ? 0 : -1}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col items-end justify-center gap-2 text-right"
            >
              <a
                href="#features"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="w-full rounded-2xl px-4 py-4 text-right text-2xl font-semibold tracking-tight text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-700"
              >
                Features
              </a>
              <a
                href="#how"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="w-full rounded-2xl px-4 py-4 text-right text-2xl font-semibold tracking-tight text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-700"
              >
                How it works
              </a>
              <a
                href="#pricing"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="w-full rounded-2xl px-4 py-4 text-right text-2xl font-semibold tracking-tight text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-700"
              >
                Pricing
              </a>
              {isOwner && (
                <Link
                  href="/shops"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className="w-full rounded-2xl px-4 py-4 text-right text-2xl font-semibold tracking-tight text-blue-700 transition-colors hover:bg-blue-50"
                >
                  My shops
                </Link>
              )}
            </nav>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              {authStatus === "signed-in" ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={logoutPending}
                  tabIndex={menuOpen ? 0 : -1}
                  className="col-span-2 rounded-full bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
                >
                  {logoutPending ? "Logging out…" : "Log out"}
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                    className="rounded-full border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                    className="rounded-full bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}
