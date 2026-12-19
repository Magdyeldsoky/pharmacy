import { useState, useEffect } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Pill, ShoppingCart, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import ThemeToggle from "./ThemeToggle"
import { useCart } from "@/context/CartContext"

const links = [
    { to: "/", label: "Home", end: true },
    { to: "/medicines", label: "Medicines" },
    { to: "/calculator", label: "Dose Calculator" },
]

export default function Navbar() {
    const { count } = useCart()
    const [open, setOpen] = useState(false)
    const location = useLocation()

    useEffect(() => setOpen(false), [location.pathname])

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl"
        >
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-10">
                <Link to="/" aria-label="Creative Pharmacy home" className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tighter text-foreground">
                    <span className="rounded-xl bg-primary p-1.5 text-primary-foreground transition-transform duration-300 group-hover:rotate-12">
                        <Pill className="h-5 w-5" />
                    </span>
                    <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Creative Pharmacy
                    </span>
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.end}
                            className={({ isActive }) =>
                                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {l.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        to="/cart"
                        className="relative flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
                    >
                        <ShoppingCart className="h-4 w-4" />
                        <span className="hidden sm:inline">Cart</span>
                        <AnimatePresence>
                            {count > 0 && (
                                <motion.span
                                    key={count}
                                    initial={{ scale: 0.4, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.4, opacity: 0 }}
                                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground"
                                >
                                    {count}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-border bg-background md:hidden"
                    >
                        <div className="flex flex-col gap-1 px-5 py-4">
                            {[...links, { to: "/cart", label: "Cart" }].map((l) => (
                                <NavLink
                                    key={l.to}
                                    to={l.to}
                                    end={l.end}
                                    className={({ isActive }) =>
                                        `rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                                            isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                        }`
                                    }
                                >
                                    {l.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
