import { Link } from "react-router-dom"
import { Pill, MapPin, Phone, Clock, ShieldCheck } from "lucide-react"

export default function Footer() {
    return (
        <footer className="mt-20 border-t border-border bg-card/60">
            <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-10">
                <div className="md:col-span-2">
                    <div className="flex items-center gap-2.5 text-lg font-extrabold tracking-tighter">
                        <span className="rounded-xl bg-primary p-1.5 text-primary-foreground">
                            <Pill className="h-5 w-5" />
                        </span>
                        Creative Pharmacy
                    </div>
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                        A pharmacy storefront built as a portfolio piece: catalogue with live stock states, a cart with
                        delivery maths, and a dose calculator sourced from the leaflet. The pharmacy, its address,
                        prices and stock are invented for the demo.
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                        <ShieldCheck className="h-4 w-4" />
                        Demo project · not a real pharmacy
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Shop</h3>
                    <ul className="mt-4 space-y-2 text-sm">
                        <li><Link className="text-foreground/80 hover:text-primary" to="/medicines">All medicines</Link></li>
                        <li><Link className="text-foreground/80 hover:text-primary" to="/medicines?category=pain-fever">Pain &amp; fever</Link></li>
                        <li><Link className="text-foreground/80 hover:text-primary" to="/medicines?category=allergy">Allergy</Link></li>
                        <li><Link className="text-foreground/80 hover:text-primary" to="/calculator">Dose calculator</Link></li>
                        <li><Link className="text-foreground/80 hover:text-primary" to="/cart">Your cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Store details (sample)</h3>
                    <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                        <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 14 El Geish Street, Suez</li>
                        <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 062 000 0000</li>
                        <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Daily, 9:00 to 23:00</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-border">
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
                    <p>© {new Date().getFullYear()} Creative Pharmacy. Demo project built by Magdy Eldsoky.</p>
                    <p>Prices and stock in this demo are illustrative. Medicines are dispensed by a pharmacist.</p>
                </div>
            </div>
        </footer>
    )
}
