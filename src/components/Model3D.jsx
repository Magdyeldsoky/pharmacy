import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, ContactShadows, RoundedBox } from "@react-three/drei"
import { Suspense } from "react"

const TEAL = "#2f7d8c"
const TEAL_LIGHT = "#5fb3c0"
const CARTON = "#f8fcfd"

function Cross({ size = 0.13, length = 0.42, color = TEAL, z = 0.005 }) {
    return (
        <group position={[0, 0, z]}>
            <mesh castShadow>
                <boxGeometry args={[length, size, 0.02]} />
                <meshStandardMaterial color={color} roughness={0.45} />
            </mesh>
            <mesh castShadow>
                <boxGeometry args={[size, length, 0.02]} />
                <meshStandardMaterial color={color} roughness={0.45} />
            </mesh>
        </group>
    )
}

function MedicineBox({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            <RoundedBox args={[1.6, 1.08, 0.44]} radius={0.05} smoothness={5} castShadow receiveShadow>
                <meshStandardMaterial color={CARTON} roughness={0.6} metalness={0.02} />
            </RoundedBox>

            {/* printed band */}
            <mesh position={[0, 0.33, 0.223]}>
                <planeGeometry args={[1.6, 0.19]} />
                <meshStandardMaterial color={TEAL} roughness={0.5} />
            </mesh>

            {/* cross on the front panel */}
            <group position={[0, -0.06, 0.223]}>
                <Cross />
            </group>

            {/* label lines under the cross */}
            <mesh position={[-0.18, -0.36, 0.223]}>
                <planeGeometry args={[0.7, 0.045]} />
                <meshStandardMaterial color="#c7d8dc" roughness={0.8} />
            </mesh>
            <mesh position={[-0.28, -0.45, 0.223]}>
                <planeGeometry args={[0.5, 0.035]} />
                <meshStandardMaterial color="#dbe7ea" roughness={0.8} />
            </mesh>

            {/* side face accent */}
            <mesh position={[0.801, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[0.44, 1.08]} />
                <meshStandardMaterial color="#e8f2f4" roughness={0.7} />
            </mesh>
        </group>
    )
}

function BlisterPack({ position, rotation }) {
    const pills = []
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            pills.push([-0.44 + col * 0.29, 0.17 - row * 0.34])
        }
    }

    return (
        <group position={position} rotation={rotation}>
            <RoundedBox args={[1.34, 0.86, 0.06]} radius={0.03} smoothness={4} castShadow receiveShadow>
                <meshStandardMaterial color="#eef4f6" roughness={0.35} metalness={0.35} />
            </RoundedBox>
            {pills.map(([x, y], i) => (
                <mesh key={i} position={[x, y, 0.04]} scale={[1, 1, 0.55]} castShadow>
                    <sphereGeometry args={[0.082, 24, 16]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.22} metalness={0.08} />
                </mesh>
            ))}
        </group>
    )
}

function SyrupBottle({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            {/* body */}
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.42, 0.42, 1.2, 40]} />
                <meshStandardMaterial color="#c98a4b" roughness={0.18} metalness={0.05} transparent opacity={0.92} />
            </mesh>
            {/* label */}
            <mesh position={[0, -0.05, 0]}>
                <cylinderGeometry args={[0.425, 0.425, 0.62, 40]} />
                <meshStandardMaterial color="#f8fcfd" roughness={0.7} />
            </mesh>
            {/* label cross */}
            <group position={[0, 0.06, 0.418]} rotation={[0, 0, 0]}>
                <Cross size={0.055} length={0.2} />
            </group>
            {/* shoulders */}
            <mesh position={[0, 0.68, 0]}>
                <cylinderGeometry args={[0.2, 0.42, 0.18, 40]} />
                <meshStandardMaterial color="#c98a4b" roughness={0.2} transparent opacity={0.92} />
            </mesh>
            {/* neck */}
            <mesh position={[0, 0.79, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />
                <meshStandardMaterial color="#c98a4b" roughness={0.2} transparent opacity={0.92} />
            </mesh>
            {/* cap */}
            <mesh position={[0, 0.9, 0]} castShadow>
                <cylinderGeometry args={[0.23, 0.23, 0.22, 32]} />
                <meshStandardMaterial color={TEAL} roughness={0.45} />
            </mesh>
        </group>
    )
}

function Capsule({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow>
                <cylinderGeometry args={[0.085, 0.085, 0.2, 20]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.15, 0]} castShadow>
                <sphereGeometry args={[0.085, 20, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
            <mesh position={[0, -0.15, 0]} castShadow>
                <sphereGeometry args={[0.085, 20, 16]} />
                <meshStandardMaterial color={TEAL_LIGHT} roughness={0.3} />
            </mesh>
        </group>
    )
}

export function StillLife() {
    return (
        <group>
            <SyrupBottle position={[-0.72, 0.12, -0.55]} rotation={[0, 0.35, 0]} />
            <MedicineBox position={[0.42, -0.02, 0.15]} rotation={[0.04, -0.42, 0.04]} />
            <BlisterPack position={[-0.62, -0.68, 0.85]} rotation={[-1.15, 0.18, 0.1]} />
            <Capsule position={[0.12, -0.82, 0.9]} rotation={[0, 0, Math.PI / 2.3]} />
            <Capsule position={[1.0, -0.8, 0.6]} rotation={[0, 0, Math.PI / 1.8]} />
        </group>
    )
}

export default function Model3D({ onReady }) {
    return (
        <div className="h-full w-full cursor-grab active:cursor-grabbing">
            <Canvas
                shadows
                camera={{ position: [0, 0.35, 6.4], fov: 34 }}
                gl={{ antialias: true, alpha: true }}
                onCreated={() => {
                    requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()))
                }}
            >
                <ambientLight intensity={0.75} />
                <directionalLight position={[6, 8, 6]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} />
                <directionalLight position={[-6, 3, -2]} intensity={0.55} color="#bfe9ef" />
                <pointLight position={[-8, -6, -8]} intensity={0.8} color="#3b82f6" />

                <Suspense fallback={null}>
                    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.8}>
                        <StillLife />
                    </Float>

                    <ContactShadows
                        position={[0, -1.25, 0]}
                        opacity={0.35}
                        scale={10}
                        blur={2.4}
                        far={4.5}
                    />
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 2.8}
                    maxPolarAngle={Math.PI / 1.6}
                    minAzimuthAngle={-0.9}
                    maxAzimuthAngle={0.9}
                />
            </Canvas>
        </div>
    )
}
