import { Canvas } from "@react-three/fiber"
import { StillLife } from "../components/Model3D"
import { ContactShadows, RoundedBox } from "@react-three/drei"
import { createRoot } from "react-dom/client"

const TEAL = "#2f7d8c"
const TEAL_D = "#1f5f6b"
const TEAL_L = "#5fb3c0"
const GREEN = "#4d8a72"
const BLUE = "#5f7fb8"
const CLAY = "#c2635a"
const WHITE = "#f9fdfe"
const GREY = "#dfe9ec"

const mat = (color, opts = {}) => (
    <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} {...opts} />
)

const pick = (list, v) => list[((v % list.length) + list.length) % list.length]

function Cross({ size = 0.09, length = 0.3, color = TEAL, z = 0.001 }) {
    return (
        <group position={[0, 0, z]}>
            <mesh><boxGeometry args={[length, size, 0.02]} />{mat(color)}</mesh>
            <mesh><boxGeometry args={[size, length, 0.02]} />{mat(color)}</mesh>
        </group>
    )
}

/* ---------------------------------------------------------------- tablets */

// Eight distinct blister layouts so neighbouring cards never repeat a shape.
const TAB_LAYOUTS = [
    { rows: 2, cols: 4, w: 1.72, h: 0.96 },
    { rows: 2, cols: 5, w: 1.8, h: 0.86 },
    { rows: 3, cols: 3, w: 1.3, h: 1.3 },
    { rows: 1, cols: 6, w: 1.92, h: 0.54 },
    { rows: 2, cols: 3, w: 1.44, h: 0.98 },
    { rows: 3, cols: 4, w: 1.74, h: 1.32 },
    { rows: 2, cols: 6, w: 1.94, h: 0.8 },
    { rows: 1, cols: 5, w: 1.68, h: 0.52 },
]
const TAB_SHAPES = ["oval", "round", "caplet", "oval", "round", "caplet", "oval", "round"]
const TAB_TINTS = ["#f9fdfe", "#f2f6f3", "#e9f3f7", "#fdf7ea", "#f6fafc", "#e7f0ec", "#f8f3e8", "#ecf4f6"]
// Foils sit a shade darker than the old single render so the white pills read.
const TAB_FOILS = ["#c9d5d9", "#bcc9ce", "#c5d1d5", "#b4c2c8", "#cdd8db", "#b8c6cb", "#c2ced3", "#c8d4d8"]
const TAB_TILTS = [
    [-0.7, 0.14, 0.05],
    [-0.62, -0.2, -0.06],
    [-0.78, 0.26, 0.1],
    [-0.58, 0.06, -0.08],
    [-0.74, -0.12, 0.04],
    [-0.66, 0.22, -0.06],
    [-0.8, 0.16, 0.08],
    [-0.6, -0.24, 0.02],
]

function Pill({ shape, tint, size = 1 }) {
    if (shape === "caplet") {
        return (
            <RoundedBox args={[0.28 * size, 0.14 * size, 0.1 * size]} radius={0.055 * size} smoothness={4} castShadow>
                {mat(tint, { roughness: 0.24 })}
            </RoundedBox>
        )
    }
    const sx = shape === "oval" ? 1.22 : 1
    return (
        <mesh scale={[sx, 1, 0.62]} castShadow>
            <sphereGeometry args={[0.082 * size, 24, 16]} />
            {mat(tint, { roughness: 0.2 })}
        </mesh>
    )
}

function Tablet({ v = 0 }) {
    const L = pick(TAB_LAYOUTS, v)
    const shape = pick(TAB_SHAPES, v)
    const tint = pick(TAB_TINTS, v)
    const foil = pick(TAB_FOILS, v)
    const rot = pick(TAB_TILTS, v)
    const inset = 0.16
    const stepX = L.cols > 1 ? (L.w - inset * 2) / (L.cols - 1) : 0
    const stepY = L.rows > 1 ? (L.h - inset * 2) / (L.rows - 1) : 0
    const pills = []
    for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
            pills.push([-L.w / 2 + inset + c * stepX, L.h / 2 - inset - r * stepY])
        }
    }
    return (
        <group rotation={rot} position={[0, -0.06, 0.1]} scale={1.12}>
            <RoundedBox args={[L.w, L.h, 0.07]} radius={0.04} smoothness={4} castShadow receiveShadow>
                {mat(foil, { metalness: 0.32, roughness: 0.38 })}
            </RoundedBox>
            {pills.map(([x, y], i) => (
                <group key={i} position={[x, y, 0.048]}>
                    <Pill shape={shape} tint={tint} />
                </group>
            ))}
        </group>
    )
}

/* --------------------------------------------------------------- capsules */

const CAP_STYLES = [
    { cap: TEAL, body: WHITE, r: 0.13, count: 3 },
    { cap: TEAL_L, body: WHITE, r: 0.118, count: 4 },
    { cap: CLAY, body: WHITE, r: 0.142, count: 2 },
]
const CAP_LAYOUTS = [
    [[-0.35, 0.1, 0.1], [0.2, -0.08, -0.08], [0.08, 0.42, 0.3]],
    [[-0.5, 0.0, 0.05], [-0.06, 0.34, 0.22], [0.38, -0.06, 0.0], [0.18, 0.5, 0.34]],
    [[-0.28, 0.12, 0.1], [0.3, -0.14, -0.05]],
]
const CAP_ROTATIONS = [
    [[0.2, 0.1, 0.9], [0.1, 0.3, 0.35], [0.3, 0.1, -0.6]],
    [[0.15, 0.2, 1.1], [0.2, 0.1, -0.4], [0.1, 0.4, 0.2], [0.35, 0.15, 0.75]],
    [[0.25, 0.15, -0.85], [0.1, 0.35, 0.5]],
]

function Capsule({ position, rotation, cap, body, r }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow><cylinderGeometry args={[r, r, r * 2.15, 24]} />{mat(body, { roughness: 0.25 })}</mesh>
            <mesh position={[0, r * 1.54, 0]} castShadow><sphereGeometry args={[r, 24, 16]} />{mat(body, { roughness: 0.25 })}</mesh>
            <mesh position={[0, -r * 1.54, 0]} castShadow><sphereGeometry args={[r, 24, 16]} />{mat(cap, { roughness: 0.25 })}</mesh>
        </group>
    )
}

function Capsules({ v = 0 }) {
    const style = pick(CAP_STYLES, v)
    const positions = pick(CAP_LAYOUTS, v)
    const rotations = pick(CAP_ROTATIONS, v)
    return (
        <group>
            {positions.map((p, i) => (
                <Capsule key={i} position={p} rotation={rotations[i]} cap={style.cap} body={style.body} r={style.r} />
            ))}
        </group>
    )
}

/* ------------------------------------------------------------------ syrup */

const SYRUP_STYLES = [
    { amber: "#c98a4b", height: 1.2, band: TEAL },
    { amber: "#b0602f", height: 1.34, band: TEAL_D },
    { amber: "#a8543f", height: 1.08, band: GREEN },
]

function Syrup({ v = 0 }) {
    const s = pick(SYRUP_STYLES, v)
    const amber = s.amber
    const half = s.height / 2
    return (
        <group>
            <mesh castShadow receiveShadow><cylinderGeometry args={[0.42, 0.42, s.height, 40]} />{mat(amber, { roughness: 0.18, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, -half * 0.08, 0]}><cylinderGeometry args={[0.425, 0.425, s.height * 0.52, 40]} />{mat(WHITE, { roughness: 0.7 })}</mesh>
            <group position={[0, half * 0.1, 0.418]}><Cross size={0.05} length={0.18} color={s.band} /></group>
            <mesh position={[0, half + 0.06, 0]}><cylinderGeometry args={[0.2, 0.42, 0.16, 40]} />{mat(amber, { roughness: 0.2, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, half + 0.17, 0]}><cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />{mat(amber, { roughness: 0.2, transparent: true, opacity: 0.92 })}</mesh>
            <mesh position={[0, half + 0.28, 0]} castShadow><cylinderGeometry args={[0.23, 0.23, 0.22, 32]} />{mat(s.band)}</mesh>
        </group>
    )
}

/* ------------------------------------------------------------ tubes etc. */

const TUBE_STYLES = [
    { body: WHITE, band: TEAL, tilt: 0.12 },
    { body: "#f1f7f7", band: GREEN, tilt: -0.1 },
    { body: "#eef3f8", band: BLUE, tilt: 0.16 },
]

function Tube({ v = 0 }) {
    const s = pick(TUBE_STYLES, v)
    return (
        <group rotation={[0, 0, s.tilt]}>
            <mesh position={[0, -0.15, 0]} castShadow><cylinderGeometry args={[0.3, 0.34, 1.15, 32]} />{mat(s.body, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.44, 0]}><cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />{mat(s.body, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.16, 0.2, 0.16, 28]} />{mat(s.band, { roughness: 0.45 })}</mesh>
            <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.318, 0.338, 0.62, 32]} />{mat(s.band, { roughness: 0.45 })}</mesh>
            <group position={[0, -0.12, 0.338]}><Cross size={0.055} length={0.2} color={WHITE} z={0.012} /></group>
            <mesh position={[0, -0.76, 0]}><boxGeometry args={[0.5, 0.06, 0.14]} />{mat(GREY, { metalness: 0.4 })}</mesh>
        </group>
    )
}

const SOFTGEL_STYLES = [
    { color: "#d99a4e", spots: [[-0.4, 0.05, 0.1], [0.15, 0.25, -0.05], [0.45, -0.2, 0.15]] },
    { color: "#c9822f", spots: [[-0.46, -0.02, 0.08], [-0.02, 0.3, 0.18], [0.36, 0.05, -0.1], [0.1, -0.28, 0.2]] },
]

function Softgels({ v = 0 }) {
    const s = pick(SOFTGEL_STYLES, v)
    return (
        <group>
            {s.spots.map((p, i) => (
                <mesh key={i} position={p} rotation={[0.2 + i * 0.1, 0.2 + i * 0.15, 0.4 - i * 0.35]} scale={[1, 0.62, 1]} castShadow>
                    <sphereGeometry args={[0.26, 28, 20]} />{mat(s.color, { roughness: 0.15, metalness: 0.1 })}
                </mesh>
            ))}
        </group>
    )
}

const TIN_STYLES = [
    { band: TEAL, bandH: 0.55, label: WHITE },
    { band: BLUE, bandH: 0.42, label: WHITE },
]

function Tin({ v = 0 }) {
    const s = pick(TIN_STYLES, v)
    return (
        <group>
            <mesh castShadow receiveShadow><cylinderGeometry args={[0.52, 0.52, 1.1, 44]} />{mat(WHITE, { roughness: 0.5 })}</mesh>
            <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.525, 0.525, s.bandH, 44]} />{mat(s.band, { roughness: 0.45 })}</mesh>
            <group position={[0, 0.1, 0.52]}><Cross size={0.07} length={0.26} color={s.label} /></group>
            <mesh position={[0, 0.6, 0]} castShadow><cylinderGeometry args={[0.56, 0.56, 0.12, 44]} />{mat(GREY, { metalness: 0.3 })}</mesh>
        </group>
    )
}

/* ----------------------------------------------------------- single forms */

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

export function ProductShot({ form, variant = 0 }) {
    const isHero = form === "hero"
    const Comp = isHero ? StillLife : FORMS[form] || Tablet
    return (
        <Canvas shadows camera={isHero ? { position: [0, 0.35, 6.4], fov: 34 } : { position: [0, 0.5, 5.2], fov: 34 }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} style={{ background: "transparent" }}>
            <ambientLight intensity={0.85} />
            <directionalLight position={[4, 7, 5]} intensity={1.7} castShadow shadow-mapSize={[1024, 1024]} />
            <directionalLight position={[-5, 2, -3]} intensity={0.6} color="#c8ecf2" />
            <pointLight position={[-4, -3, -5]} intensity={0.7} color="#3b82f6" />
            <Comp v={variant} />
            <ContactShadows position={[0, -1.25, 0]} opacity={0.28} scale={9} blur={2.6} far={4} />
        </Canvas>
    )
}

function App() {
    const params = new URLSearchParams(window.location.search)
    const form = params.get("form") || "tablet"
    const variant = Number(params.get("v") || 0)
    const w = Number(params.get("w") || 800)
    const h = Number(params.get("h") || 600)
    return (
        <div id="shot" style={{ width: w, height: h }}>
            <ProductShot form={form} variant={variant} />
        </div>
    )
}

createRoot(document.getElementById("root")).render(<App />)
