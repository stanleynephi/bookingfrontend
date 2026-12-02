"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Navbar } from "../components/Navbar"

type Shop = {
  id: string
  name: string
  category_id?: string | null
  category?: string | null
  description?: string | null
  location?: string | null
  phone?: string | null
}

type ShopCategory = {
  id: string | number
  name?: string | null
  category?: string | null
  category_name?: string | null
  title?: string | null
}

function getCategoryLabel(category: ShopCategory) {
  return (
    category.name ??
    category.category ??
    category.category_name ??
    category.title ??
    ""
  )
}

export default function ShopsPage() {
  const [shops, setShops] = useState<Shop[]>([])
  const [categoryNames, setCategoryNames] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [signedOut, setSignedOut] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    async function loadShops() {
      try {
        const response = await fetch("/api/shops", { cache: "no-store" })
        if (!active) return
        if (response.status === 401 || response.status === 402) {
          setSignedOut(true)
          return
        }
        if (response.status === 404) {
          setShops([])
          return
        }
        if (!response.ok) {
          const body = await response.json().catch(() => ({}))
          throw new Error(
            body.error || "Could not load your shops. Please try again.",
          )
        }

        const data: Shop[] | Shop = await response.json()
        const shopList = Array.isArray(data) ? data : [data]
        setShops(shopList)

        const categoryResponse = await fetch("/api/shops/categories", {
          cache: "no-store",
        }).catch(() => null)
        if (categoryResponse && categoryResponse.ok) {
          const categoryData = await categoryResponse.json().catch(() => [])
          const categories: ShopCategory[] = Array.isArray(categoryData)
            ? categoryData
            : (categoryData?.data ?? categoryData?.categories ?? [])
          const labels = Object.fromEntries(
            categories
              .filter(
                (category) =>
                  category && category.id !== undefined && category.id !== null,
              )
              .map(
                (category) =>
                  [String(category.id), getCategoryLabel(category)] as const,
              )
              .filter(([, label]) => Boolean(label)),
          )
          if (active) setCategoryNames(labels)
        }
      } catch (loadError) {
        if (active)
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load your shops.",
          )
      } finally {
        if (active) setLoading(false)
      }
    }
    loadShops()
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F5F8FF] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Owner dashboard
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              My shops
            </h1>
          </div>
          <Link
            href="/shops/new"
            className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
          >
            Add a shop
          </Link>
        </div>

        {loading ? (
          <div
            role="status"
            className="rounded-2xl border border-blue-100 bg-white p-8 text-sm text-slate-600 shadow-sm"
          >
            Loading your shops…
          </div>
        ) : signedOut ? (
          <section className="rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              Sign in to view your shops
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Your shops are private to your account.
            </p>
            <Link
              href="/login"
              className="mt-5 inline-flex rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Log in
            </Link>
          </section>
        ) : error ? (
          <section
            role="alert"
            className="rounded-2xl border border-red-200 bg-white p-8 shadow-sm"
          >
            <h2 className="font-semibold text-red-800">
              We couldn’t load your shops
            </h2>
            <p className="mt-2 text-sm text-slate-600">{error}</p>
          </section>
        ) : shops.length === 0 ? (
          <section className="rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              No shops yet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              There are no shops connected to your account yet.
            </p>
          </section>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-600">
              {shops.length} {shops.length === 1 ? "shop" : "shops"}
            </p>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shops.map((shop) => (
                <li
                  key={shop.id}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700"
                    aria-hidden="true"
                  >
                    {shop.name?.charAt(0).toUpperCase() || "S"}
                  </div>
                  <h2 className="text-lg font-semibold text-slate-950">
                    {shop.name}
                  </h2>
                  {(shop.category_id
                    ? categoryNames[shop.category_id]
                    : shop.category) && (
                    <p className="mt-1 text-sm font-medium text-blue-700">
                      {shop.category_id
                        ? categoryNames[shop.category_id]
                        : shop.category}
                    </p>
                  )}
                  {shop.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                      {shop.description}
                    </p>
                  )}
                  <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    {shop.location && (
                      <div>
                        <dt className="sr-only">Location</dt>
                        <dd>{shop.location}</dd>
                      </div>
                    )}
                    {shop.phone && (
                      <div>
                        <dt className="sr-only">Phone</dt>
                        <dd>{shop.phone}</dd>
                      </div>
                    )}
                  </dl>
                  <Link
                    href={`/service/${shop.id}`}
                    className="mt-5 inline-flex rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    Manage shop
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  )
}
