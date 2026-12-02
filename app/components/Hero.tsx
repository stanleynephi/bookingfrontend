import Link from "next/link"
import { ClockIcon } from "./icons"

const schedule = [
  ["09:00", "Haircut · Maya R.", "confirmed"],
  ["10:30", "Consultation · John D.", "confirmed"],
  ["13:00", "Colouring · Priya S.", "pending"],
  ["15:00", "Trim · Alex K.", "confirmed"],
] as const

const stats = [
  ["10k+", "Businesses"],
  ["2M+", "Bookings made"],
  ["4.9★", "Average rating"],
] as const

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_20%,rgba(96,165,250,0.18),transparent_42%),linear-gradient(to_bottom,#fff,#f7faff)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:grid-cols-2 md:gap-16 md:pb-28 md:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Free for your first 30 days
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            Bookings, <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">on autopilot.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">
            Give your customers a beautiful booking experience and get your time back. Scheduling, reminders and insights, all in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="rounded-full bg-blue-700 px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800">
              Start booking free
            </Link>
            <a href="#how" className="rounded-full border border-slate-200 bg-white px-7 py-3.5 text-center text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50">
              See how it works
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {stats.map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-300/40 to-indigo-200/40 blur-2xl" />
          <div className="relative rounded-3xl border border-blue-100/80 bg-white p-6 shadow-2xl shadow-blue-900/[0.08] sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">Your business</p>
                <p className="mt-1 text-base font-semibold text-slate-900">Today&apos;s schedule</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">6 booked</span>
            </div>
            <div className="mt-5 space-y-2.5">
              {schedule.map(([time, who, status]) => (
                <div key={who} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-3 transition-colors hover:border-blue-100 hover:bg-blue-50/40">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-blue-700">{time}</span>
                    <span className="text-sm text-slate-700">{who}</span>
                  </div>
                  <span className={`text-[10px] font-semibold uppercase tracking-wide ${status === "confirmed" ? "text-emerald-700" : "text-blue-600"}`}>
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-blue-50 px-3.5 py-3 text-xs font-medium text-blue-700">
              <ClockIcon />
              Reminder sent automatically · 24h before
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-lg shadow-blue-900/10 sm:block">
            <p className="text-xs text-slate-500">This week</p>
            <p className="mt-1 text-sm font-semibold text-slate-900"><span className="text-blue-700">↑ 18%</span> more bookings</p>
          </div>
        </div>
      </div>
    </section>
  )
}
