import { Canvas } from "@react-three/fiber"
import { useGLTF, OrbitControls, Float, ContactShadows } from "@react-three/drei"
import { Suspense } from "react"

const MODEL_URL = `${import.meta.env.BASE_URL}model.glb`

function Model() {
    const { scene } = useGLTF(MODEL_URL)

    return (
        <primitive
            object={scene}
            scale={1.1}
            position={[0, -0.6, 0]}
            rotation={[0, -0.5, 0]}
        />
    )
}

useGLTF.preload(MODEL_URL)

export default function Model3D() {
    return (
        <div className="h-full w-full cursor-grab active:cursor-grabbing">
            <Canvas
                shadows
                camera={{ position: [0, 0, 6.5], fov: 35 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.85} />
                <directionalLight position={[6, 8, 6]} intensity={1.7} castShadow />
                <directionalLight position={[-6, 3, -2]} intensity={0.6} color="#bfe9ef" />
                <pointLight position={[-8, -6, -8]} intensity={0.9} color="#3b82f6" />

                <Suspense fallback={null}>
                    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                        <Model />
                    </Float>

                    <ContactShadows
                        position={[0, -1.2, 0]}
                        opacity={0.4}
                        scale={10}
                        blur={2}
                        far={4.5}
                    />
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    minPolarAngle={Math.PI / 2.5}
                    maxPolarAngle={Math.PI / 1.5}
                />
            </Canvas>
        </div>
    )
}
