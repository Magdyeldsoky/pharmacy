import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Search, X, PackageOpen, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
import MedicineCard from "@/components/MedicineCard"
import { GridSkeleton } from "@/components/Skeleton"
import CategoryIcon from "@/components/CategoryIcon"
import { categories, medicines } from "@/data/medicines"

const sortOptions = [
    { value: "featured", label: "Featured first" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" },
    { value: "name-asc", label: "Name: A to Z" },
]

export default function Medicines() {
    const [params, setParams] = useSearchParams()
    const activeCategory = params.get("category") || "all"
    const [query, setQuery] = useState("")
    const [sort, setSort] = useState("featured")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 650)
        return () => clearTimeout(t)
    }, [])

    const setCategory = (id) => {
        const next = new URLSearchParams(params)
        if (id === "all") next.delete("category")
        else next.set("category", id)
        setParams(next, { replace: true })
    }

    const results = useMemo(() => {
        const q = query.trim().toLowerCase()
        let list = medicines.filter((m) => {
            const inCategory = activeCategory === "all" || m.category === activeCategory
            const inQuery =
                !q ||
                m.name.toLowerCase().includes(q) ||
                m.strength.toLowerCase().includes(q) ||
                m.form.toLowerCase().includes(q) ||
                m.tags.some((t) => t.includes(q))
            return inCategory && inQuery
        })
        if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price)
        if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
        if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name))
        if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
        return list
    }, [activeCategory, query, sort])

    const hasFilters = activeCategory !== "all" || query.trim() !== ""

    return (
        <div className="mx-auto w-full max-w-7xl px-5 py-10 md:px-10 md:py-14">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">The shelf</p>
                <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">Medicines</h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {medicines.length} products with live stock and prices in Egyptian pounds. Items marked Rx need a
                    prescription, which a pharmacist checks before dispensing.
                </p>
            </motion.div>

            <div className="mt-8 flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by name, form or symptom (e.g. fever, syrup)"
                            aria-label="Search medicines"
                            className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery("")}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    <div className="relative">
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            aria-label="Sort medicines"
                            className="h-12 w-full appearance-none rounded-full border border-border bg-card pl-4 pr-10 text-sm font-semibold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 sm:w-56"
                        >
                            {sortOptions.map((o) => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <button
                        type="button"
                        onClick={() => setCategory("all")}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                            activeCategory === "all"
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        }`}
                    >
                        All
                    </button>
                    {categories.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            onClick={() => setCategory(c.id)}
                            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                                activeCategory === c.id
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                            }`}
                        >
                            <CategoryIcon name={c.icon} className="h-3.5 w-3.5" />
                            {c.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {loading ? "Loading shelf" : `${results.length} product${results.length === 1 ? "" : "s"}`}
                </p>
                {hasFilters && !loading && (
                    <button
                        type="button"
                        onClick={() => { setQuery(""); setCategory("all") }}
                        className="text-xs font-bold text-primary hover:underline"
                    >
                        Clear filters
                    </button>
                )}
            </div>

            <div className="mt-4">
                {loading ? (
                    <GridSkeleton count={9} />
                ) : results.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                            <PackageOpen className="h-7 w-7" />
                        </span>
                        <h2 className="mt-5 text-xl font-bold text-foreground">Nothing matches that</h2>
                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            We could not find a medicine for "{query || activeCategory}". Try a different word, or clear
                            the filters to see the whole shelf.
                        </p>
                        <button
                            type="button"
                            onClick={() => { setQuery(""); setCategory("all") }}
                            className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition hover:brightness-110"
                        >
                            Show all medicines
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {results.map((m, i) => (
                            <MedicineCard key={m.id} medicine={m} index={i} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
