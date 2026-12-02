import Link from "next/link"
import { LogoMark } from "./LogoMark"

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <LogoMark size="sm" />
          <span className="font-bold">Bookly</span>
        </div>
        <p className="text-sm text-[#6B6862]">
          © {new Date().getFullYear()} Bookly. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-[#6B6862]">
          <Link href="/login" className="hover:text-[#1C1B1A]">
            Log in
          </Link>
          <Link href="/signup" className="hover:text-[#1C1B1A]">
            Sign up
          </Link>
        </div>
      </div>
    </footer>
  )
}
