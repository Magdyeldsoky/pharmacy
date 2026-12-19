import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, BookOpenCheck, ShieldAlert } from "lucide-react"
import DoseCalculator from "@/components/DoseCalculator"
import { calculatorMedicines } from "@/data/medicines"

export default function Calculator() {
    return (
        <div className="mx-auto w-full max-w-5xl px-5 py-10 md:px-10 md:py-14">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span dir="rtl" lang="ar" className="inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">طريقة الحساب</span>
                <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">Dose calculator</h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    Pick a medicine, enter the patient's weight and age, and see the dose range from that medicine's own
                    leaflet: the amount per dose, how often, the ceiling for 24 hours, and the age limits where they exist.
                </p>
            </motion.div>

            <div className="mt-8">
                <DoseCalculator />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <BookOpenCheck className="h-4 w-4 text-primary" /> Where the numbers come from
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Each dose is transcribed from the reference named on the result card: the BNF (NICE) for
                        paracetamol, ibuprofen, cetirizine and loratadine, and WHO guidance for oral rehydration salts
                        and zinc. Medicines without a verified leaflet dose are left out of the calculator rather than
                        filled with a guess.
                    </p>
                </div>
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-400">
                        <ShieldAlert className="h-4 w-4" /> This is a guide, not a prescription
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-foreground">
                        A calculator cannot see the patient. It does not know about allergies, other medicines, kidney or
                        liver problems, or how long the symptoms have lasted. Check with a doctor or our pharmacist
                        before you give a dose, especially to a baby under 3 months.
                    </p>
                </div>
            </div>

            <div className="mt-10">
                <h2 className="text-lg font-bold text-foreground">Medicines with a verified leaflet dose</h2>
                <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                    {calculatorMedicines.map((m) => (
                        <li key={m.id}>
                            <Link to={`/medicines/${m.id}`} className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-accent/60">
                                <div>
                                    <p className="text-sm font-bold text-foreground">{m.name} <span className="font-semibold text-muted-foreground">{m.strength}</span></p>
                                    <p className="text-xs text-muted-foreground">{m.form} · {m.packSize}</p>
                                </div>
                                <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
