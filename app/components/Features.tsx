import { BellIcon, CalendarCheckIcon, ChartIcon, MapPinIcon } from "./icons"

const features = [
  {
    icon: <CalendarCheckIcon />,
    title: "Smart scheduling",
    desc: "Let customers book real-time slots around your availability. No back-and-forth, no double bookings.",
  },
  {
    icon: <BellIcon />,
    title: "Automatic reminders",
    desc: "Email and SMS reminders go out on their own, cutting no-shows without you lifting a finger.",
  },
  {
    icon: <ChartIcon />,
    title: "Insights that matter",
    desc: "See bookings, revenue and busiest hours at a glance so you can staff smarter, not harder.",
  },
  {
    icon: <MapPinIcon />,
    title: "Multi-shop support",
    desc: "Run several locations or service types from one account, each with its own calendar and team.",
  },
]

export function Features() {
  return (
    <section id="features" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-4 text-[#6B6862]">
            Built for small teams that want a professional booking flow without
            the enterprise bloat.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-black/[0.05] bg-[#F7F4EE]/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.05] hover:bg-white"
            >
              <div className="h-11 w-11 rounded-xl bg-[#2B3A55] text-white flex items-center justify-center group-hover:bg-[#C98A2C] transition-colors">
                {f.icon}
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6B6862]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
