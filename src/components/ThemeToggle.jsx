import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "@/context/ThemeContext"

export default function ThemeToggle() {
    const { theme, toggle } = useTheme()
    const dark = theme === "dark"

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="relative w-10 h-10 rounded-full bg-accent/50 hover:bg-accent overflow-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={dark ? "sun" : "moon"}
                    initial={{ y: 20, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -20, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                >
                    {dark ? (
                        <Sun size={20} className="text-yellow-400 fill-yellow-400" />
                    ) : (
                        <Moon size={20} className="text-primary fill-primary" />
                    )}
                </motion.div>
            </AnimatePresence>
        </Button>
    )
}
