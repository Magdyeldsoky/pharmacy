import { Link } from "react-router-dom"
import { ArrowRight, Truck, ShieldCheck, Clock, BadgeCheck, Stethoscope, Pill, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import HeroSection from "@/components/HeroSection"
import Reveal from "@/components/Reveal"
import MedicineCard from "@/components/MedicineCard"
import CategoryIcon from "@/components/CategoryIcon"
import { categories, featuredMedicines, medicines } from "@/data/medicines"

const trust = [
    { icon: ShieldCheck, title: "Prescription checks", text: "Items marked Rx are held until a pharmacist reviews the prescription." },
    { icon: BadgeCheck, title: "Leaflet doses", text: "Calculator doses come from the BNF and WHO guidance, with the source on every result." },
    { icon: Truck, title: "Delivery maths", text: "Delivery is worked out in the cart, free over 300 EGP, with the total before you commit." },
    { icon: Clock, title: "Light and dark", text: "Every page in both themes, from a 390px phone up to a wide desktop." },
]

const steps = [
    { icon: Pill, title: "Pick your medicine", text: "Search the catalogue or browse by what is bothering you." },
    { icon: Calculator, title: "Check the dose", text: "Enter weight and age to see the leaflet dose before you give it." },
    { icon: Stethoscope, title: "Read the warnings", text: "Every product page lists the leaflet warnings before you add it to the cart." },
]

export default function Home() {
    return (
        <div>
            <HeroSection />

            <section className="mx-auto w-full max-w-7xl px-5 md:px-10">
                <div className="grid gap-4 rounded-3xl border border-border bg-card/60 p-6 sm:grid-cols-2 lg:grid-cols-4 md:p-8">
                    {trust.map((item, i) => (
                        <Reveal key={item.title} delay={i * 0.06}>
                            <div className="flex gap-3">
                                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <item.icon className="h-5 w-5" />
                                </span>
                                <div>
                                    <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-20 w-full max-w-7xl px-5 md:px-10">
                <Reveal>
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Shop by need</p>
                            <h2 className="mt-2 text-3xl font-black tracking-tight text-foreground md:text-4xl">What are you treating?</h2>
                        </div>
                        <Link to="/medicines" className="group inline-flex items-center gap-1 text-sm font-semibold text-primary">
                            All medicines
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </Reveal>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((cat, i) => {
                        const count = medicines.filter((m) => m.category === cat.id).length
                        return (
                            <Reveal key={cat.id} delay={i * 0.05}>
                                <Link
                                    to={`/medicines?category=${cat.id}`}
                                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                        <CategoryIcon name={cat.icon} className="h-5 w-5" />
                                    </span>
                                    <h3 className="mt-4 text-base font-bold text-foreground">{cat.name}</h3>
                                    <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">{cat.blurb}</p>
                                    <span className="mt-4 text-xs font-semibold text-primary">{count} products</span>
                                </Link>
                            </Reveal>
                        )
                    })}
                    <Reveal delay={0.3}>
                        <Link
                            to="/medicines"
                            className="group flex h-full flex-col justify-between rounded-2xl border border-primary/30 bg-primary p-5 text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                            <div>
                                <h3 className="text-base font-bold">See the full shelf</h3>
                                <p className="mt-1 text-xs text-primary-foreground/80">{medicines.length} products, with price and live stock.</p>
                            </div>
                        </Link>
                    </Reveal>
                </div>
            </section>

            <section className="mx-auto mt-20 w-full max-w-7xl px-5 md:px-10">
                <Reveal>
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Most asked for</p>
                            <h2 className="mt-2 text-3xl font-black tracking-tight text-foreground md:text-4xl">Featured this week</h2>
                        </div>
                        <Link to="/medicines" className="group inline-flex items-center gap-1 text-sm font-semibold text-primary">
                            Browse all
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </Reveal>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredMedicines.slice(0, 4).map((m, i) => (
                        <MedicineCard key={m.id} medicine={m} index={i} />
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-20 w-full max-w-7xl px-5 md:px-10">
                <Reveal>
                    <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-accent/30 to-secondary/40 p-8 md:p-12">
                        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                            <div className="max-w-xl">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Before you give a dose</p>
                                <h2 className="mt-2 text-3xl font-black tracking-tight text-foreground md:text-4xl">
                                    How much is the right amount?
                                </h2>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                                    Enter the patient's weight and age and the calculator shows the dose range from that
                                    medicine's own leaflet, the maximum in 24 hours, and the age limits that matter.
                                </p>
                            </div>
                            <Button asChild size="lg" className="h-12 shrink-0 rounded-full px-7 text-base">
                                <Link to="/calculator">
                                    Open the calculator
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </Reveal>
            </section>

            <section className="mx-auto mt-20 w-full max-w-7xl px-5 md:px-10">
                <Reveal>
                    <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">How it works</h2>
                </Reveal>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {steps.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.08}>
                            <div className="h-full rounded-2xl border border-border bg-card p-6">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <s.icon className="h-5 w-5" />
                                    </span>
                                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Step {i + 1}</span>
                                </div>
                                <h3 className="mt-4 text-lg font-bold text-foreground">{s.title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        </div>
    )
}
