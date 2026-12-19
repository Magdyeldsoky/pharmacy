import { useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus, Trash2, ShoppingBag, Truck, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { cartTotals, egp, FREE_DELIVERY_OVER } from "@/lib/format"

export default function Cart() {
    const { items, setQty, remove, clear, count } = useCart()
    const { subtotal, delivery, total } = cartTotals(items)
    const [placed, setPlaced] = useState(false)
    const [orderNo] = useState(() => `PH-${Math.floor(100000 + Math.random() * 899999)}`)

    const remaining = Math.max(0, FREE_DELIVERY_OVER - subtotal)
    const progress = Math.min(100, (subtotal / FREE_DELIVERY_OVER) * 100)
    const hasRx = items.some((i) => i.rx)

    if (placed) {
        return (
            <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
                <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                >
                    <CheckCircle2 className="h-9 w-9" />
                </motion.span>
                <h1 className="mt-6 text-3xl font-black text-foreground">Order noted</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Reference <span className="font-bold text-foreground">{orderNo}</span>. This is a demo checkout, so
                    nothing was charged and nothing will be delivered. In a live pharmacy the pharmacist would call you
                    to confirm stock and any prescription.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link to="/medicines" className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground">
                        Keep shopping
                    </Link>
                    <button
                        type="button"
                        onClick={() => { setPlaced(false); clear() }}
                        className="rounded-full border border-border px-6 py-2.5 text-sm font-bold text-foreground hover:bg-accent"
                    >
                        Start a new cart
                    </button>
                </div>
            </div>
        )
    }

    if (count === 0) {
        return (
            <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <ShoppingBag className="h-8 w-8" />
                </span>
                <h1 className="mt-6 text-3xl font-black text-foreground">Your cart is empty</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Nothing in here yet. The shelf is a click away, with live stock and prices.
                </p>
                <Link to="/medicines" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
                    Browse medicines <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        )
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-5 py-10 md:px-10 md:py-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Almost there</p>
                    <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">Your cart</h1>
                </div>
                <button type="button" onClick={clear} className="text-xs font-bold text-muted-foreground hover:text-destructive">
                    Clear cart
                </button>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                <div className="space-y-3">
                    <AnimatePresence initial={false}>
                        {items.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                                className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4"
                            >
                                <div className="flex-1">
                                    <Link to={`/medicines/${item.id}`} className="text-sm font-bold text-foreground hover:text-primary">
                                        {item.name} <span className="font-semibold text-muted-foreground">{item.strength}</span>
                                    </Link>
                                    <p className="text-xs text-muted-foreground">{item.form}</p>
                                    {item.rx && (
                                        <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-destructive">
                                            <AlertTriangle className="h-3 w-3" /> Needs prescription
                                        </p>
                                    )}
                                </div>

                                <div className="flex h-10 items-center rounded-full border border-border bg-background">
                                    <button
                                        type="button"
                                        onClick={() => setQty(item.id, item.qty - 1)}
                                        aria-label={`Decrease quantity of ${item.name}`}
                                        className="flex h-10 w-9 items-center justify-center rounded-l-full text-muted-foreground hover:text-foreground"
                                    >
                                        <Minus className="h-3.5 w-3.5" />
                                    </button>
                                    <span className="w-7 text-center text-sm font-bold text-foreground">{item.qty}</span>
                                    <button
                                        type="button"
                                        onClick={() => setQty(item.id, item.qty + 1)}
                                        aria-label={`Increase quantity of ${item.name}`}
                                        className="flex h-10 w-9 items-center justify-center rounded-r-full text-muted-foreground hover:text-foreground"
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                    </button>
                                </div>

                                <span className="w-20 text-right text-sm font-black text-foreground">{egp(item.price * item.qty)}</span>

                                <button
                                    type="button"
                                    onClick={() => remove(item.id)}
                                    aria-label={`Remove ${item.name} from cart`}
                                    className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    <Link to="/medicines" className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-primary hover:underline">
                        <Plus className="h-4 w-4" /> Add more medicines
                    </Link>
                </div>

                <div className="h-fit rounded-3xl border border-border bg-card p-5 md:p-6 lg:sticky lg:top-24">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Order summary</h2>

                    <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal ({count} item{count === 1 ? "" : "s"})</span>
                            <span className="font-semibold text-foreground">{egp(subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Delivery</span>
                            <span className="font-semibold text-foreground">{delivery === 0 ? "Free" : egp(delivery)}</span>
                        </div>
                        <div className="mt-3 flex justify-between border-t border-border pt-3 text-base">
                            <span className="font-bold text-foreground">Total</span>
                            <span className="font-black text-foreground">{egp(total)}</span>
                        </div>
                    </div>

                    {remaining > 0 ? (
                        <div className="mt-5">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
                                <span className="inline-flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> {egp(remaining)} to free delivery</span>
                                <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                <motion.div
                                    className="h-full rounded-full bg-primary"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                />
                            </div>
                        </div>
                    ) : (
                        <p className="mt-5 flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            <Truck className="h-3.5 w-3.5" /> Delivery is free on this order
                        </p>
                    )}

                    {hasRx && (
                        <p className="mt-4 flex gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-foreground">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                            One or more items need a prescription. The order is held until the pharmacist sees it.
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={() => setPlaced(true)}
                        className="mt-5 w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground transition hover:brightness-110 active:scale-[0.99]"
                    >
                        Place order · {egp(total)}
                    </button>
                    <p className="mt-2 text-center text-[10px] text-muted-foreground">
                        Demo checkout. No card is taken and no order is sent.
                    </p>
                </div>
            </div>
        </div>
    )
}
