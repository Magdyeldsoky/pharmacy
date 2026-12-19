import { Link } from "react-router-dom"
import { ArrowRight, ShieldCheck, Truck, Stethoscope, Pill, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Suspense, lazy, useState } from "react"
import { motion } from "framer-motion"

const Model3D = lazy(() => import("./Model3D"))

export default function HeroSection() {
    const [modelReady, setModelReady] = useState(false)
    return (
        <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden bg-background md:flex-row md:items-center">
            <div className="relative z-10 order-2 h-[46svh] w-full md:absolute md:inset-y-0 md:right-0 md:order-none md:h-full md:w-[58%]">
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="absolute h-[62%] w-[62%] rounded-full bg-primary/15 blur-3xl" />
                    <Pill className="h-56 w-56 rotate-12 text-primary/[0.08] md:h-72 md:w-72" strokeWidth={1} />
                </div>
                <img
                    src={`${import.meta.env.BASE_URL}products/hero.webp`}
                    alt="A medicine box, a syrup bottle and a blister strip"
                    width="1200"
                    height="900"
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${modelReady ? "opacity-0" : "opacity-100"}`}
                />
                <div className="relative h-full w-full">
                    <Suspense fallback={<div className="h-full w-full" />}>
                        <Model3D onReady={() => setModelReady(true)} />
                    </Suspense>
                </div>
            </div>

            <div className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-r from-background via-background/50 to-transparent md:block" />

            <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 order-1 flex w-full flex-col justify-center px-5 pb-6 pt-12 sm:px-10 md:order-none md:w-[52%] md:px-14 md:py-0 lg:px-20"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
                >
                    <Store className="h-4 w-4" />
                    Pharmacy storefront demo
                </motion.div>

                <h1 className="mb-5 text-5xl font-black leading-[0.92] tracking-tighter text-foreground sm:text-6xl md:text-7xl lg:text-[5.2rem]">
                    Your medicine
                    <br />
                    <span className="italic text-primary">cabinet</span>, sorted.
                </h1>

                <p className="mb-8 max-w-md text-lg leading-snug text-muted-foreground md:text-xl">
                    Browse the shelves, check the leaflet dose for your weight and age, and put an order together.
                    Items marked Rx wait for a pharmacist, and the cart works out delivery before you commit.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                    <Button asChild size="lg" className="group h-13 rounded-full px-7 text-base shadow-2xl shadow-primary/30">
                        <Link to="/medicines">
                            Browse medicines
                            <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-13 rounded-full border-border px-7 text-base">
                        <Link to="/calculator">Dose calculator</Link>
                    </Button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <Stethoscope className="h-4 w-4 text-primary" /> Prescription checks
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <Truck className="h-4 w-4 text-primary" /> Delivery in the cart
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-primary" /> Leaflet-sourced doses
                    </span>
                </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 md:block">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex h-10 w-6 justify-center rounded-full border-2 border-muted-foreground/30 p-2"
                >
                    <div className="h-2 w-1 rounded-full bg-primary" />
                </motion.div>
            </div>
        </section>
    )
}
