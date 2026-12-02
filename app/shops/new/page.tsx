"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "../../components/Navbar"

type ShopCategory = {
  id: string | number
  name?: string | null
  category?: string | null
  category_name?: string | null
  title?: string | null
}

type ShopForm = {
  name: string
  category_id: string
  description: string
  location: string
  phone: string
}

const initialForm: ShopForm = {
  name: "",
  category_id: "",
  description: "",
  location: "",
  phone: "",
}

function getCategoryLabel(category: ShopCategory) {
  return category.name ?? category.category ?? category.category_name ?? category.title ?? ""
}

function isShopCategory(value: unknown): value is ShopCategory {
  return typeof value === "object" && value !== null && "id" in value && (typeof value.id === "string" || typeof value.id === "number")
}

export default function NewShopPage() {
  const router = useRouter()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState<ShopCategory[]>([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [categoryError, setCategoryError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function loadCategories() {
      try {
        const response = await fetch("/api/shops/categories", { cache: "no-store" })
        const result = await response.json().catch(() => null)

        if (!response.ok) {
          if (response.status === 401 || response.status === 402) {
            throw new Error("Please log in to load shop categories.")
          }
          throw new Error(result?.error || result?.message || "Could not load shop categories.")
        }

        const rows = Array.isArray(result) ? result : result?.data ?? result?.categories
        if (!Array.isArray(rows)) throw new Error("The categories response was not a list.")
        const idRows = rows.filter(isShopCategory)
        if (rows.length > 0 && idRows.length === 0) {
          throw new Error("The categories response did not include category IDs.")
        }
        if (active) setCategories(idRows)
      } catch (loadError) {
        if (active) {
          setCategoryError(loadError instanceof Error ? loadError.message : "Could not load shop categories.")
        }
      } finally {
        if (active) setCategoriesLoading(false)
      }
    }

    loadCategories()
    return () => { active = false }
  }, [])

  function updateField(field: keyof ShopForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSaving(true)

    try {
      const response = await fetch("/api/shops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          description: form.description || undefined,
          location: form.location || undefined,
          phone: form.phone || undefined,
        }),
      })
      const result = await response.json().catch(() => ({}))

      if (response.status === 401 || response.status === 402) {
        setError("Please log in before adding a shop.")
        return
      }
      if (!response.ok) {
        setError(result.errors?.[0]?.msg || result.message || result.error || "Could not add your shop. Please check the details and try again.")
        return
      }

      router.push("/shops")
      router.refresh()
    } catch {
      setError("Could not reach the shops service. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F8FF] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <Link href="/shops" className="text-sm font-semibold text-blue-700 hover:text-blue-800">← Back to my shops</Link>
        <div className="mb-8 mt-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Owner dashboard</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Add a shop</h1>
          <p className="mt-2 text-slate-600">Add your shop details to your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-700">Shop name <span aria-hidden="true">*</span></label>
            <input id="name" name="name" required minLength={2} maxLength={100} value={form.name} onChange={(event) => updateField("name", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
          </div>
          <div>
            <label htmlFor="category_id" className="text-sm font-medium text-slate-700">Category <span aria-hidden="true">*</span></label>
            <select id="category_id" name="category_id" required disabled={categoriesLoading || categories.length === 0} value={form.category_id} onChange={(event) => updateField("category_id", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50">
              <option value="">{categoriesLoading ? "Loading categories…" : categories.length ? "Choose a category" : "No categories available"}</option>
              {categories.map((category) => {
                const id = String(category.id)
                const label = getCategoryLabel(category) || id
                return <option key={id} value={id}>{label}</option>
              })}
            </select>
            {categoryError && (
              <p role="alert" className="mt-2 text-sm text-red-700">
                {categoryError}{" "}
                {categoryError.includes("log in") && <Link href="/login" className="font-semibold underline">Log in</Link>}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
            <textarea id="description" name="description" rows={4} maxLength={500} value={form.description} onChange={(event) => updateField("description", event.target.value)} className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
          </div>
          <div>
            <label htmlFor="location" className="text-sm font-medium text-slate-700">Location</label>
            <input id="location" name="location" maxLength={150} value={form.location} onChange={(event) => updateField("location", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
          </div>
          <div>
            <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone</label>
            <input id="phone" name="phone" type="tel" pattern="\+233[0-9]{9}" title="Use Ghana format: +233XXXXXXXXX" placeholder="+233XXXXXXXXX" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
            <p className="mt-1 text-xs text-slate-500">Use Ghana format: +233 followed by 9 digits.</p>
          </div>

          {error && (
            <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}{" "}
              {error.includes("log in") && <Link href="/login" className="font-semibold underline">Log in</Link>}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Link href="/shops" className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</Link>
            <button type="submit" disabled={saving || categoriesLoading || categories.length === 0} className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">
              {saving ? "Adding shop…" : "Add shop"}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
