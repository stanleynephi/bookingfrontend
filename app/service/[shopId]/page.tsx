"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Navbar } from "../../components/Navbar"

type Shop = { id: string; name: string }
type Service = {
  id: string
  name: string
  duration_minutes: number
  price: number
}

export default function ShopServicesPage() {
  const { shopId } = useParams<{ shopId: string }>()
  const [shop, setShop] = useState<Shop | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingServiceId, setDeletingServiceId] = useState<string | null>(null)
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [duration, setDuration] = useState("")
  const [price, setPrice] = useState("")

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const shopResponse = await fetch("/api/shops", { cache: "no-store" })
        if (shopResponse.status === 401 || shopResponse.status === 402)
          throw new Error("Please log in to manage this shop.")
        if (!shopResponse.ok) throw new Error("Could not load this shop.")
        const shopData = await shopResponse.json()
        const shops: Shop[] = Array.isArray(shopData) ? shopData : [shopData]
        const currentShop = shops.find(
          (item) => String(item.id) === String(shopId),
        )
        if (!currentShop) throw new Error("Shop not found in your account.")

        // The shop ID in this page's route scopes the backend service query.
        const response = await fetch(
          `/api/service/${encodeURIComponent(shopId)}`,
          { cache: "no-store" },
        )
        if (response.status === 401 || response.status === 402)
          throw new Error("Please log in to manage this shop.")
        if (response.status === 404)
          throw new Error(
            "The backend could not find this shop for the current owner.",
          )
        if (!response.ok) {
          const body = await response.json().catch(() => ({}))
          throw new Error(
            body.error || `Could not load services (HTTP ${response.status}).`,
          )
        }
        const data = await response.json()
        const list: Service[] = Array.isArray(data)
          ? data
          : (data?.services ?? data?.data ?? [])
        if (active) {
          setShop(currentShop)
          setServices(list)
        }
      } catch (cause) {
        if (active)
          setError(
            cause instanceof Error
              ? cause.message
              : "Could not load this shop.",
          )
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [shopId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSaving(true)
    try {
      const response = await fetch(
        `/api/service/${encodeURIComponent(shopId)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            duration_minutes: Number(duration),
            price: Number(price),
            shop_id: shopId,
          }),
        },
      )
      const result = await response.json().catch(() => ({}))
      if (response.status === 401 || response.status === 402) {
        setError("Please log in to add a service.")
        return
      }
      if (!response.ok) {
        setError(
          result.errors?.[0]?.msg ||
            result.error ||
            "Could not add the service. Please check the details.",
        )
        return
      }
      setServices((current) => [...current, result as Service])
      setName("")
      setDuration("")
      setPrice("")
    } catch {
      setError("Could not reach the services service. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!serviceToDelete) return
    const service = serviceToDelete
    setError(null)
    setDeletingServiceId(service.id)
    try {
      const response = await fetch(
        `/api/service/${encodeURIComponent(shopId)}/${encodeURIComponent(service.id)}`,
        { method: "DELETE" },
      )
      const result = await response.json().catch(() => ({}))
      if (response.status === 401 || response.status === 402) {
        setError("Please log in to delete a service.")
        return
      }
      if (!response.ok) {
        setError(result.error || `Could not delete the service (HTTP ${response.status}).`)
        return
      }
      setServices((current) => current.filter((item) => item.id !== service.id))
      setServiceToDelete(null)
    } catch {
      setError("Could not reach the services service. Please try again.")
    } finally {
      setDeletingServiceId(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F8FF] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <Link
          href={`/shops`}
          className="text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          ← Back to shop
        </Link>
        {loading ? (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-blue-100 bg-white p-8 text-sm text-slate-600 shadow-sm"
          >
            Loading services…
          </div>
        ) : error && !shop ? (
          <section
            role="alert"
            className="mt-8 rounded-2xl border border-red-200 bg-white p-8 shadow-sm"
          >
            <h1 className="text-xl font-semibold text-red-800">
              Could not open services
            </h1>
            <p className="mt-2 text-sm text-slate-600">{error}</p>
            {error.includes("log in") && (
              <Link
                href="/login"
                className="mt-4 inline-block font-semibold text-blue-700 underline"
              >
                Log in
              </Link>
            )}
          </section>
        ) : shop ? (
          <>
            <header className="mb-9 mt-6">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Services
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {shop.name}
              </h1>
              <p className="mt-2 text-slate-600">
                Manage services offered by this shop.
              </p>
            </header>
            {error && (
              <p
                role="alert"
                className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <section>
                <h2 className="mb-4 text-xl font-semibold text-slate-950">
                  Services offered
                </h2>
                {services.length === 0 ? (
                  <div className="rounded-2xl border border-blue-100 bg-white p-6 text-sm text-slate-600 shadow-sm">
                    No services have been added to this shop yet.
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {services.map((service) => (
                      <li
                        key={service.id}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
                      >
                        <div>
                          <h3 className="font-semibold text-slate-950">
                            {service.name}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {service.duration_minutes} minutes
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <p className="font-semibold text-blue-700">
                            GHS {Number(service.price).toFixed(2)}
                          </p>
                          <button
                            type="button"
                            onClick={() => setServiceToDelete(service)}
                            disabled={deletingServiceId === service.id}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-200 text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                            aria-label={`Delete ${service.name}`}
                            title={`Delete ${service.name}`}
                          >
                            {deletingServiceId === service.id ? (
                              <span
                                className="h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-red-700"
                                aria-hidden="true"
                              />
                            ) : (
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5"
                              >
                                <path d="M3 6h18" />
                                <path d="M8 6V4h8v2" />
                                <path d="m19 6-1 14H6L5 6" />
                                <path d="M10 11v5M14 11v5" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section className="h-fit rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-semibold text-slate-950">
                  Add a service
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Add a service this shop provides.
                </p>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="service-name"
                      className="text-sm font-medium text-slate-700"
                    >
                      Service name
                    </label>
                    <input
                      id="service-name"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service-duration"
                      className="text-sm font-medium text-slate-700"
                    >
                      Duration (minutes)
                    </label>
                    <input
                      id="service-duration"
                      type="number"
                      required
                      min={1}
                      step={1}
                      value={duration}
                      onChange={(event) => setDuration(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service-price"
                      className="text-sm font-medium text-slate-700"
                    >
                      Price (GHS)
                    </label>
                    <input
                      id="service-price"
                      type="number"
                      required
                      min={0}
                      step="0.01"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Adding service…" : "Add service"}
                  </button>
                </form>
              </section>
            </div>
          </>
        ) : null}
      </main>
      {serviceToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingServiceId) {
              setServiceToDelete(null)
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-service-title"
            aria-describedby="delete-service-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-700">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14H6L5 6" />
                <path d="M10 11v5M14 11v5" />
              </svg>
            </div>
            <h2 id="delete-service-title" className="mt-4 text-lg font-semibold text-slate-950">
              Delete this service?
            </h2>
            <p id="delete-service-description" className="mt-2 text-sm leading-6 text-slate-600">
              “{serviceToDelete.name}” will be removed from this shop. This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setServiceToDelete(null)}
                disabled={Boolean(deletingServiceId)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={Boolean(deletingServiceId)}
                className="rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deletingServiceId ? "Deleting…" : "Delete service"}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
