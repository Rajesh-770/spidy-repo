import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial, Line, Icosahedron, Torus, Sphere } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";

function SpiderBody() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.5) * 0.4;
    ref.current.rotation.x = Math.cos(s.clock.elapsedTime * 0.4) * 0.2;
    ref.current.position.y = Math.sin(s.clock.elapsedTime) * 0.15;
  });

  // 8 legs as torus arcs
  const legs = Array.from({ length: 8 }).map((_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { rot: a, side: i < 4 ? 1 : -1 };
  });

  return (
    <group ref={ref}>
      {/* Body */}
      <Sphere args={[0.55, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.15} emissive="#400" emissiveIntensity={0.6} />
      </Sphere>
      {/* Abdomen */}
      <Sphere args={[0.75, 64, 64]} position={[0, -0.2, -0.7]}>
        <meshStandardMaterial color="#9b1414" metalness={0.6} roughness={0.25} emissive="#3b0606" emissiveIntensity={0.7} />
      </Sphere>
      {/* Spider emblem (small disc on back) */}
      <mesh position={[0, 0.1, -0.55]} rotation={[Math.PI / 2.6, 0, 0]}>
        <circleGeometry args={[0.22, 32]} />
        <meshStandardMaterial color="#000" emissive="#ff2020" emissiveIntensity={1.5} />
      </mesh>
      {/* Eyes */}
      {[[-0.18, 0.15, 0.45], [0.18, 0.15, 0.45], [-0.28, 0.05, 0.4], [0.28, 0.05, 0.4]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} />
        </mesh>
      ))}
      {/* Legs */}
      {legs.map((l, i) => (
        <group key={i} rotation={[0, l.rot, 0]}>
          <Torus args={[1.1, 0.04, 8, 24, Math.PI * 0.5]} position={[0.55, 0, 0]} rotation={[0, 0, -0.4 * l.side]}>
            <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.2} />
          </Torus>
        </group>
      ))}
    </group>
  );
}

function WebStrands() {
  const strands = useMemo(() => {
    const lines: [number, number, number][][] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = 8;
      lines.push([
        [0, 0, 0],
        [Math.cos(a) * r, Math.sin(a) * r, -2],
      ]);
    }
    // concentric arcs
    for (let ring = 1; ring <= 4; ring++) {
      const r = ring * 1.4;
      const segs = 48;
      const pts: [number, number, number][] = [];
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        pts.push([Math.cos(a) * r, Math.sin(a) * r, -2]);
      }
      lines.push(pts);
    }
    return lines;
  }, []);

  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.z = s.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={ref}>
      {strands.map((pts, i) => (
        <Line key={i} points={pts} color="#ffffff" lineWidth={1} transparent opacity={0.25} />
      ))}
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, []);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = s.clock.elapsedTime * 0.03;
  });
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#ff3030" size={0.04} sizeAttenuation depthWrite={false} opacity={0.7} />
    </Points>
  );
}

function FloatingGlyphs() {
  return (
    <>
      {[[3, 2, -1], [-3, -1.5, 0], [4, -2, -1.5], [-4, 2.5, -1]].map((p, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2} position={p as [number, number, number]}>
          <Icosahedron args={[0.2, 0]}>
            <meshStandardMaterial color="#3b6bd9" wireframe />
          </Icosahedron>
        </Float>
      ))}
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <color attach="background" args={["#0a0510"]} />
        <fog attach="fog" args={["#0a0510", 6, 14]} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ff3a3a" />
        <pointLight position={[-5, -3, -2]} intensity={2} color="#3b6bd9" />
        <pointLight position={[0, 0, 3]} intensity={1.2} color="#ff5050" />
        <WebStrands />
        <Particles />
        <FloatingGlyphs />
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <SpiderBody />
        </Float>
      </Suspense>
    </Canvas>
  );
}
