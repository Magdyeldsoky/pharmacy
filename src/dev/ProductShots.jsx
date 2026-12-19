import { Canvas } from "@react-three/fiber"
import { StillLife } from "../components/Model3D"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import { createRoot } from "react-dom/client"

const TEAL = "#2f7d8c"
const TEAL_D = "#1f5f6b"
const WHITE = "#f9fdfe"
const GREY = "#dfe9ec"

const mat = (color, opts = {}) => (
    <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} {...opts} />
)

function Cross({ size = 0.09, length = 0.3, color = TEAL, z = 0.001 }) {
    return (
        <group position={[0, 0, z]}>
            <mesh><boxGeometry args={[length, size, 0.02]} />{mat(color)}</mesh>
            <mesh><boxGeometry args={[size, length, 0.02]} />{mat(color)}</mesh>
        </group>
    )
}

function Tablet() {
    const domes = []
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) domes.push([-0.56 + c * 0.28, 0.22 - r * 0.44])
    return (
        <group rotation={[-0.95, 0.12, 0.06]} position={[0, -0.1, 0.1]}>
            <RoundedBox args={[1.7, 1.06, 0.07]} radius={0.04} smoothness={4} castShadow receiveShadow>
                {mat(GREY, { metalness: 0.35, roughness: 0.35 })}
            </RoundedBox>
            {domes.map(([x, y], i) => (
                <mesh key={i} position={[x, y, 0.05]} scale={[1, 1, 0.6]} castShadow>
                    <sphereGeometry args={[0.085, 24, 16]} />{mat(WHITE, { roughness: 0.2 })}
                </mesh>
            ))}
        </group>
    )
}

function Capsule({ position, rotation, cap = TEAL }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow><cylinderGeometry args={[0.13, 0.13, 0.28, 24]} />{mat(WHITE, { roughness: 0.25 })}</mesh>
            <mesh position={[0, 0.2, 0]} castShadow><sphereGeometry args={[0.13, 24, 16]} />{mat(WHITE, { roughness: 0.25 })}</mesh>
            <mesh position={[0, -0.2, 0]} castShadow><sphereGeometry args={[0.13, 24, 16]} />{mat(cap, { roughness: 0.25 })}</mesh>
        </group>
    )
}

function Capsules() {
    return (
        <group>
            <Capsule position={[-0.35, 0.1, 0.1]} rotation={[0.2, 0.1, 0.9]} />
            <Capsule position={[0.25, -0.05, -0.1]} rotation={[0.1, 0.3, 0.35]} cap="#5fb3c0" />
            <Capsule position={[0.1, 0.45, 0.35]} rotation={[0.3, 0.1, -0.6]} cap={TEAL_D} />
        </group>
    )
}

function Syrup({ amber = "#c98a4b" }) {
    return (
        <group>
            <mesh castShadow receiveShadow><cylinderGeometry args={[0.42, 0.42, 1.2, 40]} />{mat(amber, { roughness: 0.18, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.425, 0.425, 0.62, 40]} />{mat(WHITE, { roughness: 0.7 })}</mesh>
            <group position={[0, 0.06, 0.418]}><Cross size={0.05} length={0.18} /></group>
            <mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.2, 0.42, 0.16, 40]} />{mat(amber, { roughness: 0.2, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, 0.77, 0]}><cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />{mat(amber, { roughness: 0.2, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, 0.88, 0]} castShadow><cylinderGeometry args={[0.23, 0.23, 0.22, 32]} />{mat(TEAL)}</mesh>
        </group>
    )
}

function Sachet() {
    return (
        <group rotation={[-0.25, 0.3, 0.08]}>
            <RoundedBox args={[1.2, 1.5, 0.16]} radius={0.05} smoothness={4} castShadow receiveShadow>
                {mat(WHITE, { roughness: 0.65 })}
            </RoundedBox>
            <mesh position={[0, 0.36, 0.085]}><planeGeometry args={[1.2, 0.34]} />{mat(TEAL, { roughness: 0.5 })}</mesh>
            <mesh position={[0, -0.2, 0.085]}><planeGeometry args={[0.72, 0.05]} />{mat(GREY, { roughness: 0.8 })}</mesh>
            <mesh position={[0, -0.32, 0.085]}><planeGeometry args={[0.5, 0.04]} />{mat(GREY, { roughness: 0.8 })}</mesh>
            <mesh position={[0, 0.75, 0]}><boxGeometry args={[1.22, 0.06, 0.18]} />{mat(GREY)}</mesh>
        </group>
    )
}

function Spray() {
    return (
        <group>
            <mesh castShadow><cylinderGeometry args={[0.34, 0.38, 1.0, 36]} />{mat(WHITE, { roughness: 0.4 })}</mesh>
            <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[0.345, 0.345, 0.5, 36]} />{mat(TEAL, { roughness: 0.45 })}</mesh>
            <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.2, 0.32, 0.16, 36]} />{mat(WHITE, { roughness: 0.4 })}</mesh>
            <mesh position={[0, 0.68, 0]}><cylinderGeometry args={[0.16, 0.16, 0.14, 32]} />{mat(GREY, { metalness: 0.4, roughness: 0.3 })}</mesh>
            <mesh position={[0.1, 0.78, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.22, 24]} />{mat(GREY, { metalness: 0.4, roughness: 0.3 })}</mesh>
        </group>
    )
}

function Softgels() {
    const one = (p, r) => (
        <mesh position={p} rotation={r} scale={[1, 0.62, 1]} castShadow>
            <sphereGeometry args={[0.26, 28, 20]} />{mat("#d99a4e", { roughness: 0.15, metalness: 0.1 })}
        </mesh>
    )
    return <group>{one([-0.4, 0.05, 0.1], [0.3, 0.2, 0.4])}{one([0.15, 0.25, -0.05], [0.1, 0.5, -0.3])}{one([0.45, -0.2, 0.15], [0.4, 0.1, 0.8])}</group>
}

function Effervescent() {
    return (
        <group>
            <mesh castShadow><cylinderGeometry args={[0.34, 0.34, 1.45, 40]} />{mat(WHITE, { roughness: 0.35 })}</mesh>
            <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.345, 0.345, 0.7, 40]} />{mat(TEAL, { roughness: 0.4 })}</mesh>
            <group position={[0, 0.05, 0.34]}><Cross size={0.055} length={0.22} color={WHITE} /></group>
            <mesh position={[0, 0.78, 0]} castShadow><cylinderGeometry args={[0.37, 0.37, 0.16, 40]} />{mat(TEAL_D, { roughness: 0.45 })}</mesh>
        </group>
    )
}

function Tube({ color = WHITE, band = TEAL }) {
    return (
        <group rotation={[0, 0, 0.12]}>
            <mesh position={[0, -0.15, 0]} castShadow><cylinderGeometry args={[0.3, 0.34, 1.15, 32]} />{mat(color, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.44, 0]}><cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />{mat(color, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.16, 0.2, 0.16, 28]} />{mat(band, { roughness: 0.45 })}</mesh>
            <mesh position={[0, -0.2, 0]}><cylinderGeometry args={[0.305, 0.305, 0.5, 32]} />{mat(band, { roughness: 0.45 })}</mesh>
            <mesh position={[0, -0.76, 0]}><boxGeometry args={[0.5, 0.06, 0.14]} />{mat(GREY, { metalness: 0.4 })}</mesh>
        </group>
    )
}

function Drops() {
    return (
        <group>
            <mesh castShadow><cylinderGeometry args={[0.26, 0.26, 0.8, 32]} />{mat("#b06f2e", { roughness: 0.18, transparent: true, opacity: 0.95 })}</mesh>
            <mesh position={[0, -0.02, 0]}><cylinderGeometry args={[0.265, 0.265, 0.42, 32]} />{mat(WHITE, { roughness: 0.7 })}</mesh>
            <mesh position={[0, 0.44, 0]}><cylinderGeometry args={[0.16, 0.26, 0.12, 32]} />{mat("#b06f2e", { roughness: 0.2, transparent: true, opacity: 0.95 })}</mesh>
            <mesh position={[0, 0.58, 0]} castShadow><cylinderGeometry args={[0.17, 0.17, 0.2, 28]} />{mat(TEAL_D, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.72, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.1, 24]} />{mat(TEAL_D, { roughness: 0.5 })}</mesh>
        </group>
    )
}

function Pump() {
    return (
        <group>
            <RoundedBox args={[0.66, 1.15, 0.44]} radius={0.12} smoothness={5} castShadow receiveShadow>{mat(WHITE, { roughness: 0.45 })}</RoundedBox>
            <mesh position={[0, -0.05, 0.225]}><planeGeometry args={[0.66, 0.5]} />{mat(TEAL, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.1, 0.12, 0.14, 24]} />{mat(GREY, { metalness: 0.3 })}</mesh>
            <mesh position={[0.09, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 0.2, 20]} />{mat(GREY, { metalness: 0.3 })}</mesh>
        </group>
    )
}

function Tin() {
    return (
        <group>
            <mesh castShadow receiveShadow><cylinderGeometry args={[0.52, 0.52, 1.1, 44]} />{mat(WHITE, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.525, 0.525, 0.55, 44]} />{mat(TEAL, { roughness: 0.45 })}</mesh>
            <group position={[0, 0.1, 0.52]}><Cross size={0.07} length={0.26} color={WHITE} /></group>
            <mesh position={[0, 0.6, 0]} castShadow><cylinderGeometry args={[0.56, 0.56, 0.12, 44]} />{mat(GREY, { metalness: 0.3 })}</mesh>
        </group>
    )
}

function Kit() {
    return (
        <group rotation={[0.1, -0.35, 0]}>
            <RoundedBox args={[1.5, 0.9, 0.6]} radius={0.08} smoothness={4} castShadow receiveShadow>{mat(WHITE, { roughness: 0.55 })}</RoundedBox>
            <mesh position={[0, 0.18, 0.31]}><planeGeometry args={[1.5, 0.28]} />{mat(TEAL, { roughness: 0.5 })}</mesh>
            <group position={[0, -0.14, 0.305]}><Cross size={0.11} length={0.4} /></group>
            <mesh position={[0, 0.5, 0]}><boxGeometry args={[0.5, 0.08, 0.12]} />{mat(GREY, { metalness: 0.3 })}</mesh>
        </group>
    )
}

function Thermometer() {
    return (
        <group rotation={[0, 0.2, -0.35]}>
            <RoundedBox args={[0.3, 1.7, 0.14]} radius={0.07} smoothness={4} castShadow>{mat(WHITE, { roughness: 0.4 })}</RoundedBox>
            <mesh position={[0, 0.25, 0.075]}><planeGeometry args={[0.2, 0.34]} />{mat("#9fd4dd", { roughness: 0.3, metalness: 0.2 })}</mesh>
            <mesh position={[0, -0.62, 0]}><cylinderGeometry args={[0.07, 0.09, 0.34, 24]} />{mat(GREY, { metalness: 0.5, roughness: 0.25 })}</mesh>
            <mesh position={[0, 0.72, 0]}><sphereGeometry args={[0.09, 20, 16]} />{mat(TEAL)}</mesh>
        </group>
    )
}

function Monitor() {
    return (
        <group rotation={[0.15, -0.25, 0]}>
            <RoundedBox args={[1.15, 0.85, 0.34]} radius={0.08} smoothness={4} castShadow>{mat(WHITE, { roughness: 0.5 })}</RoundedBox>
            <mesh position={[0, 0.12, 0.175]}><planeGeometry args={[0.72, 0.42]} />{mat("#9fd4dd", { roughness: 0.3, metalness: 0.2 })}</mesh>
            <mesh position={[0, -0.28, 0.175]}><circleGeometry args={[0.09, 24]} />{mat(TEAL)}</mesh>
            <mesh position={[0.5, -0.1, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.3, 0.07, 16, 32]} />{mat(GREY, { roughness: 0.7 })}</mesh>
        </group>
    )
}

const FORMS = {
    tablet: Tablet,
    capsule: Capsules,
    syrup: Syrup,
    sachet: Sachet,
    spray: Spray,
    softgel: Softgels,
    effervescent: Effervescent,
    tube: Tube,
    drops: Drops,
    pump: Pump,
    tin: Tin,
    kit: Kit,
    thermometer: Thermometer,
    monitor: Monitor,
}

export function ProductShot({ form }) {
    const isHero = form === "hero"
    const Comp = isHero ? StillLife : FORMS[form] || Tablet
    return (
        <Canvas shadows camera={isHero ? { position: [0, 0.35, 6.4], fov: 34 } : { position: [0, 0.5, 5.2], fov: 34 }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} style={{ background: "transparent" }}>
            <ambientLight intensity={0.85} />
            <directionalLight position={[4, 7, 5]} intensity={1.7} castShadow shadow-mapSize={[1024, 1024]} />
            <directionalLight position={[-5, 2, -3]} intensity={0.6} color="#c8ecf2" />
            <pointLight position={[-4, -3, -5]} intensity={0.7} color="#3b82f6" />
            <Comp />
            <ContactShadows position={[0, -1.25, 0]} opacity={0.28} scale={9} blur={2.6} far={4} />
        </Canvas>
    )
}

function App() {
    const params = new URLSearchParams(window.location.search)
    const form = params.get("form") || "tablet"
    const w = Number(params.get("w") || 800)
    const h = Number(params.get("h") || 600)
    return (
        <div id="shot" style={{ width: w, height: h }}>
            <ProductShot form={form} />
        </div>
    )
}

createRoot(document.getElementById("root")).render(<App />)
