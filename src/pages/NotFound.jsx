import { Link } from "react-router-dom"
import { Compass } from "lucide-react"

export default function NotFound() {
    return (
        <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <Compass className="h-8 w-8" />
            </span>
            <h1 className="mt-6 text-3xl font-black text-foreground">This page is not on the shelf</h1>
            <p className="mt-2 text-sm text-muted-foreground">
                The link may be old. The catalogue, the calculator and your cart are all still where they should be.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/" className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground">Home</Link>
                <Link to="/medicines" className="rounded-full border border-border px-6 py-2.5 text-sm font-bold text-foreground hover:bg-accent">
                    Medicines
                </Link>
            </div>
        </div>
    )
}
