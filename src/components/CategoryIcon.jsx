import { Pill, Wind, Flower2, Leaf, Sun, Baby, Thermometer, Package } from "lucide-react"

const icons = { Pill, Wind, Flower2, Leaf, Sun, Baby, Thermometer, Package }

export default function CategoryIcon({ name, className = "w-5 h-5" }) {
    const Icon = icons[name] || Package
    return <Icon className={className} />
}
