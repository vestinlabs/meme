"use client";

import "./meshopt-setup";
import { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

function Model({ url }: { url: string }) {
  const gltf = useGLTF(url);
  return (
    <primitive
      object={gltf.scene}
      scale={1.5}
      position={[0, -0.88, 0]}
    />
  );
}

function ReducedMotionFallback() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="h-56 w-56 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,255,80,0.55),rgba(20,40,15,0)_70%)] blur-2xl" />
    </div>
  );
}

export default function Token3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useRef<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReduced.current = mq.matches;
    const onChange = () => {
      prefersReduced.current = mq.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none"
      role="img"
      aria-label="XAVE 3D token — drag to rotate"
    >
      <ReducedMotionFallback />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} color="#a4ff66" />
        <directionalLight position={[-4, -2, -3]} intensity={0.7} color="#22c55e" />
        <pointLight position={[0, -3, 2]} intensity={1.1} color="#7cff4d" />
        <Suspense fallback={null}>
          <Model url="/token.glb" />
          <Environment preset="night" />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate={!prefersReduced.current}
          autoRotateSpeed={0.6}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.7}
          enableDamping
          dampingFactor={0.08}
          makeDefault
          // tighten to prevent off-frame drift
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}

// Preload (best-effort)
useGLTF.preload("/token.glb");
