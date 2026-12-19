import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Medicines from "./pages/Medicines"
import MedicineDetail from "./pages/MedicineDetail"
import Cart from "./pages/Cart"
import Calculator from "./pages/Calculator"
import NotFound from "./pages/NotFound"

function ScrollToTop() {
    const { pathname } = useLocation()
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" })
    }, [pathname])
    return null
}

const page = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
}

function App() {
    const location = useLocation()

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
            <ScrollToTop />
            <Navbar />
            <main className="flex-1">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={location.pathname}
                        variants={page}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.28, ease: "easeOut" }}
                    >
                        <Routes location={location}>
                            <Route path="/" element={<Home />} />
                            <Route path="/medicines" element={<Medicines />} />
                            <Route path="/medicines/:id" element={<MedicineDetail />} />
                            <Route path="/calculator" element={<Calculator />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </motion.div>
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    )
}

export default App
