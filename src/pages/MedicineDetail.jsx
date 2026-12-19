import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Plus, Minus, ShoppingCart, AlertTriangle, Truck, ShieldCheck, Info, FileText, Calculator as CalcIcon } from "lucide-react"
import MedicineCard from "@/components/MedicineCard"
import DoseCalculator from "@/components/DoseCalculator"
import { useCart } from "@/context/CartContext"
import { categories, getMedicine, medicines } from "@/data/medicines"
import { egp } from "@/lib/format"

const stockStyles = {
    in: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    low: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    out: "bg-destructive/10 text-destructive border-destructive/20",
}
const stockText = { in: "In stock", low: "Low stock", out: "Out of stock" }

export default function MedicineDetail() {
    const { id } = useParams()
    const medicine = getMedicine(id)
    const { add } = useCart()
    const [qty, setQty] = useState(1)
    const [added, setAdded] = useState(false)

    if (!medicine) {
        return (
            <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <Info className="h-7 w-7" />
                </span>
                <h1 className="mt-5 text-2xl font-black text-foreground">We cannot find that medicine</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    The product may have been renamed or taken off the shelf. The full catalogue is one click away.
                </p>
                <Link to="/medicines" className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground">
                    Back to medicines
                </Link>
            </div>
        )
    }

    const category = categories.find((c) => c.id === medicine.category)
    const related = medicines.filter((m) => m.category === medicine.category && m.id !== medicine.id).slice(0, 3)
    const out = medicine.stock === "out"

    const handleAdd = () => {
        if (out) return
        add(medicine, qty)
        setAdded(true)
        setTimeout(() => setAdded(false), 1600)
    }

    return (
        <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-10 md:py-12">
            <Link to="/medicines" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
                <ArrowLeft className="h-4 w-4" />
                All medicines
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="h-fit rounded-3xl border border-border bg-card p-5 md:p-7 lg:sticky lg:top-24"
                >
                    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-accent/40 to-secondary/60 md:h-80">
                        <img
                            src={`${import.meta.env.BASE_URL}products/${medicine.formKey}.webp`}
                            alt={`${medicine.name} ${medicine.form}`}
                            width="640"
                            height="480"
                            className="h-full w-full object-contain p-6"
                        />
                        {medicine.rx && (
                            <span className="absolute left-3 top-3 rounded-full border border-destructive/30 bg-background/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive">
                                Prescription only
                            </span>
                        )}
                        <span className={`absolute right-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-bold ${stockStyles[medicine.stock]}`}>
                            {stockText[medicine.stock]}
                        </span>
                    </div>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{category?.name}</p>
                            <h1 className="mt-1 text-3xl font-black tracking-tight text-foreground md:text-4xl">{medicine.name}</h1>
                            <p className="mt-1 text-sm font-semibold text-muted-foreground">
                                {medicine.strength} · {medicine.form} · {medicine.packSize}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-black text-foreground">{egp(medicine.price)}</p>
                            <p className="text-xs text-muted-foreground">incl. VAT</p>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="flex h-12 items-center rounded-full border border-border bg-background">
                            <button
                                type="button"
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                aria-label="Decrease quantity"
                                className="flex h-12 w-12 items-center justify-center rounded-l-full text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                                disabled={qty <= 1}
                            >
                                <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-foreground" aria-live="polite">{qty}</span>
                            <button
                                type="button"
                                onClick={() => setQty((q) => Math.min(20, q + 1))}
                                aria-label="Increase quantity"
                                className="flex h-12 w-12 items-center justify-center rounded-r-full text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleAdd}
                            disabled={out}
                            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                out
                                    ? "cursor-not-allowed bg-muted text-muted-foreground"
                                    : added
                                    ? "bg-emerald-600 text-white"
                                    : "bg-primary text-primary-foreground hover:brightness-110 active:scale-[0.99]"
                            }`}
                        >
                            <ShoppingCart className="h-4 w-4" />
                            {out ? "Out of stock" : added ? "Added to cart" : `Add ${qty > 1 ? `${qty} ` : ""}to cart`}
                        </button>
                    </div>

                    {medicine.rx && (
                        <p className="mt-4 flex gap-2 rounded-xl border border-destructive/25 bg-destructive/5 p-3 text-xs leading-relaxed text-foreground">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                            This medicine needs a prescription. You can order it, and we will ask for the prescription
                            before the order leaves the pharmacy.
                        </p>
                    )}

                    <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2 rounded-xl border border-border bg-background/60 p-3">
                            <Truck className="h-4 w-4 text-primary" /> Same-day delivery in Suez
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-border bg-background/60 p-3">
                            <ShieldCheck className="h-4 w-4 text-primary" /> Checked by a pharmacist
                        </div>
                    </div>
                </motion.div>

                <div className="space-y-5">
                    <section className="rounded-3xl border border-border bg-card p-5 md:p-6">
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                            <FileText className="h-4 w-4 text-primary" /> What it is
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-foreground">{medicine.description}</p>
                    </section>

                    <section className="rounded-3xl border border-border bg-card p-5 md:p-6">
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                            <Info className="h-4 w-4 text-primary" /> How to take it
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-foreground">{medicine.dosageNotes}</p>
                    </section>

                    <section className="rounded-3xl border border-amber-500/30 bg-amber-500/5 p-5 md:p-6">
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                            <AlertTriangle className="h-4 w-4" /> Before you take it
                        </h2>
                        <ul className="mt-3 space-y-2">
                            {medicine.warnings.map((w) => (
                                <li key={w} className="flex gap-2 text-sm leading-relaxed text-foreground">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                                    {w}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {medicine.dosing && (
                        <section className="rounded-3xl border border-border bg-card p-5 md:p-6">
                            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                <CalcIcon className="h-4 w-4 text-primary" /> Dose for weight and age
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {medicine.name} has a verified leaflet dose, so it is in the calculator. Enter the
                                patient's details below.
                            </p>
                            <div className="mt-4">
                                <DoseCalculator initialMedicineId={medicine.id} lockMedicine />
                            </div>
                        </section>
                    )}
                </div>
            </div>

            {related.length > 0 && (
                <section className="mt-16">
                    <h2 className="text-2xl font-black tracking-tight text-foreground">Also in {category?.name}</h2>
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((m, i) => (
                            <MedicineCard key={m.id} medicine={m} index={i} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}
