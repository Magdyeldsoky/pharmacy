import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Plus, Check, AlertTriangle } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { egp } from "@/lib/format"
import { categories } from "@/data/medicines"

const stockStyles = {
    in: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    low: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    out: "bg-destructive/10 text-destructive border-destructive/20",
}

const stockText = { in: "In stock", low: "Low stock", out: "Out of stock" }

export default function MedicineCard({ medicine, index = 0 }) {
    const { add } = useCart()
    const [added, setAdded] = useState(false)
    const category = categories.find((c) => c.id === medicine.category)
    const out = medicine.stock === "out"

    const handleAdd = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (out) return
        add(medicine, 1)
        setAdded(true)
        setTimeout(() => setAdded(false), 1400)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
        >
            <Link
                to={`/medicines/${medicine.id}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-accent/40 to-secondary/60">
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_120%,var(--color-primary),transparent_60%)] opacity-10" />
                    <img
                        src={`${import.meta.env.BASE_URL}products/${medicine.formKey}.webp`}
                        alt={`${medicine.name} ${medicine.form}`}
                        width="640"
                        height="480"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                    />
                    {medicine.rx && (
                        <span className="absolute left-2 top-2 rounded-full border border-destructive/30 bg-background/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-destructive">
                            Rx
                        </span>
                    )}
                    <span className={`absolute right-2 top-2 rounded-full border px-2 py-0.5 text-[10px] font-bold ${stockStyles[medicine.stock]}`}>
                        {stockText[medicine.stock]}
                    </span>
                </div>

                <div className="mt-4 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-base font-bold leading-tight text-foreground">{medicine.name}</h3>
                        <span className="shrink-0 text-xs font-semibold text-muted-foreground">{medicine.strength}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {medicine.form} · {medicine.packSize}
                    </p>
                    {category && (
                        <p className="mt-2 inline-block rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground">
                            {category.name}
                        </p>
                    )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-lg font-black text-foreground">{egp(medicine.price)}</span>
                    <button
                        type="button"
                        onClick={handleAdd}
                        disabled={out}
                        aria-label={out ? `${medicine.name} is out of stock` : `Add ${medicine.name} to cart`}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            out
                                ? "cursor-not-allowed bg-muted text-muted-foreground"
                                : added
                                ? "bg-emerald-600 text-white"
                                : "bg-primary text-primary-foreground hover:brightness-110 active:scale-95"
                        }`}
                    >
                        {out ? (
                            <>
                                <AlertTriangle className="h-3.5 w-3.5" /> Unavailable
                            </>
                        ) : added ? (
                            <>
                                <Check className="h-3.5 w-3.5" /> Added
                            </>
                        ) : (
                            <>
                                <Plus className="h-3.5 w-3.5" /> Add
                            </>
                        )}
                    </button>
                </div>
            </Link>
        </motion.div>
    )
}
