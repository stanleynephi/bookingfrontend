const steps = [
  { n: "01", title: "Create your account", desc: "Sign up in under a minute, with no credit card required." },
  { n: "02", title: "Set your services", desc: "Add what you offer, set durations and prices, and choose your working hours." },
  { n: "03", title: "Share your booking link", desc: "Customers book for themselves while you manage everything in one calendar." },
]

export function HowItWorks() {
  return (
    <section id="how" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Simple setup</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Up and running in 3 steps</h2>
          <p className="mt-4 text-slate-600">No setup calls, no manuals. Just sign up and start taking bookings.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm shadow-slate-900/[0.03] transition-all hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-900/[0.05]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">{step.n}</span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
