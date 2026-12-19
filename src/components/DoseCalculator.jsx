import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { AlertTriangle, Info, Calculator as CalcIcon, ExternalLink, ShieldAlert } from "lucide-react"
import { calculatorMedicines, getMedicine } from "@/data/medicines"
import { computeDose } from "@/lib/dose"
import { ageLabel } from "@/lib/format"

const ARABIC_DISCLAIMER =
    "النتيجة إرشادية مأخوذة من النشرة الدوائية، والقرار النهائي للطبيب المعالج. هذا الموقع لا يصف الدواء ولا يغني عن استشارة الطبيب أو الصيدلي."

export default function DoseCalculator({ initialMedicineId = "", lockMedicine = false }) {
    const [medicineId, setMedicineId] = useState(initialMedicineId || calculatorMedicines[0]?.id || "")
    const [weight, setWeight] = useState("")
    const [years, setYears] = useState("")
    const [months, setMonths] = useState("")

    const medicine = getMedicine(medicineId)
    const weightNum = weight === "" ? null : Number(weight)
    const ageMonths =
        years === "" && months === "" ? null : Number(years || 0) * 12 + Number(months || 0)

    const result = useMemo(() => computeDose(medicine, weightNum, ageMonths), [medicine, weightNum, ageMonths])
    const ready = ageMonths != null && (result.status !== "ok" || weightNum != null)

    return (
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="border-b border-border bg-secondary/40 px-5 py-4 md:px-6">
                <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <CalcIcon className="h-4 w-4 text-primary" />
                    Dose calculator
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                    Numbers come from the medicine's own leaflet. Fill in weight and age to see the range.
                </p>
            </div>

            <div className="grid gap-6 p-5 md:grid-cols-2 md:p-6">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="calc-medicine" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                            Medicine
                        </label>
                        {lockMedicine && medicine ? (
                            <div className="flex h-11 items-center rounded-xl border border-border bg-muted/40 px-3 text-sm font-semibold text-foreground">
                                {medicine.name} · {medicine.strength}
                            </div>
                        ) : (
                            <select
                                id="calc-medicine"
                                value={medicineId}
                                onChange={(e) => setMedicineId(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm font-semibold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                            >
                                {calculatorMedicines.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.name} · {m.strength}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-1">
                            <label htmlFor="calc-weight" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                Weight
                            </label>
                            <div className="relative">
                                <input
                                    id="calc-weight"
                                    type="number"
                                    inputMode="decimal"
                                    min="1"
                                    max="200"
                                    step="0.1"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="kg"
                                    className="h-11 w-full rounded-xl border border-border bg-background px-3 pr-9 text-sm font-semibold text-foreground placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">kg</span>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="calc-years" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                Age
                            </label>
                            <div className="relative">
                                <input
                                    id="calc-years"
                                    type="number"
                                    inputMode="numeric"
                                    min="0"
                                    max="120"
                                    value={years}
                                    onChange={(e) => setYears(e.target.value)}
                                    placeholder="years"
                                    className="h-11 w-full rounded-xl border border-border bg-background px-3 pr-12 text-sm font-semibold text-foreground placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">yr</span>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="calc-months" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                &nbsp;
                            </label>
                            <div className="relative">
                                <input
                                    id="calc-months"
                                    type="number"
                                    inputMode="numeric"
                                    min="0"
                                    max="11"
                                    value={months}
                                    onChange={(e) => setMonths(e.target.value)}
                                    placeholder="months"
                                    className="h-11 w-full rounded-xl border border-border bg-background px-3 pr-14 text-sm font-semibold text-foreground placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">mo</span>
                            </div>
                        </div>
                    </div>

                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                        For children under 1 year put 0 in the years box and the months in the months box.
                    </p>

                    {medicine && (
                        <Link
                            to={`/medicines/${medicine.id}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                        >
                            Open the full leaflet for {medicine.name}
                        </Link>
                    )}
                </div>

                <div>
                    <AnimatePresence mode="wait">
                        {!ready ? (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex h-full min-h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/60 p-6 text-center"
                            >
                                <CalcIcon className="h-8 w-8 text-muted-foreground/60" />
                                <p className="mt-3 text-sm font-semibold text-foreground">Waiting for weight and age</p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    The result appears here as soon as both are filled in.
                                </p>
                            </motion.div>
                        ) : result.status === "too-young" || result.status === "too-old" ? (
                            <motion.div
                                key="blocked"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5"
                            >
                                <div className="flex items-center gap-2 text-sm font-bold text-destructive">
                                    <ShieldAlert className="h-4 w-4" /> Out of the leaflet's age range
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-foreground">
                                    {result.status === "too-young"
                                        ? `${medicine.name} is not licensed at this age in the reference used here (from ${ageLabel(result.minAgeMonths)}). Ask a doctor or pharmacist for the right alternative.`
                                        : `${medicine.name} in this form is not dosed by this reference beyond ${ageLabel(result.maxAgeMonths)}. Ask a doctor or pharmacist.`}
                                    {result.hint ? ` ${result.hint}` : ""}
                                </p>
                                <ArabicLine />
                            </motion.div>
                        ) : result.status === "ok" ? (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="rounded-2xl border border-primary/30 bg-primary/5 p-5"
                            >
                                <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                                    {result.band.label} · {medicine.name} {medicine.strength}
                                </p>
                                <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
                                    <span className="text-3xl font-black leading-none text-foreground">{result.doseText}</span>
                                    {result.frequency && (
                                        <span className="text-sm font-semibold text-muted-foreground">{result.frequency}</span>
                                    )}
                                </div>

                                <dl className="mt-4 space-y-2 text-sm">
                                    <div className="flex items-start justify-between gap-4 border-t border-border pt-2">
                                        <dt className="text-muted-foreground">{result.maxDailyLabel || "Maximum in 24 hours"}</dt>
                                        <dd className="text-right font-bold text-foreground">{result.maxDailyText}</dd>
                                    </div>
                                    {result.duration && (
                                        <div className="flex items-start justify-between gap-4 border-t border-border pt-2">
                                            <dt className="text-muted-foreground">Course length</dt>
                                            <dd className="text-right font-bold text-foreground">{result.duration}</dd>
                                        </div>
                                    )}
                                    {result.rangeText && (
                                        <div className="flex items-start justify-between gap-4 border-t border-border pt-2">
                                            <dt className="text-muted-foreground">Leaflet range</dt>
                                            <dd className="text-right font-bold text-foreground">{result.rangeText}</dd>
                                        </div>
                                    )}
                                </dl>

                                {result.flags?.length > 0 && (
                                    <ul className="mt-3 space-y-1.5">
                                        {result.flags.map((f) => (
                                            <li key={f} className="flex gap-2 text-xs text-amber-700 dark:text-amber-400">
                                                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {result.notes?.length > 0 && (
                                    <ul className="mt-3 space-y-1.5">
                                        {result.notes.map((n) => (
                                            <li key={n} className="flex gap-2 text-xs text-muted-foreground">
                                                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                                {n}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <ArabicLine />

                                {result.sourceUrl && (
                                    <a
                                        href={result.sourceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-primary"
                                    >
                                        Source: {result.source}
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="na"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="rounded-2xl border border-border bg-background/60 p-5 text-sm text-muted-foreground"
                            >
                                No verified leaflet dosing is available for this medicine, so the calculator stays quiet
                                rather than guess. Ask the pharmacist.
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

export function ArabicLine() {
    return (
        <p
            dir="rtl"
            lang="ar"
            className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-right text-[13px] font-semibold leading-relaxed text-amber-900 dark:text-amber-200"
        >
            {ARABIC_DISCLAIMER}
        </p>
    )
}
