import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Line, Icosahedron } from "@react-three/drei";
import { useRef, Suspense, useMemo } from "react";
import type { Group, Mesh, Points } from "three";
import * as THREE from "three";

/* Wireframe core — technical, precise */
const WireCore = () => {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.x = state.clock.elapsedTime * 0.12;
    group.current.rotation.y = state.clock.elapsedTime * 0.18;
  });
  return (
    <group ref={group}>
      {/* Inner solid faceted sphere */}
      <Icosahedron args={[1.05, 1]}>
        <meshStandardMaterial
          color="#0f1715"
          metalness={0.95}
          roughness={0.25}
          emissive="#d4ff3a"
          emissiveIntensity={0.05}
          flatShading
        />
      </Icosahedron>
      {/* Wire shell */}
      <Icosahedron args={[1.55, 2]}>
        <meshBasicMaterial color="#d4ff3a" wireframe transparent opacity={0.55} />
      </Icosahedron>
      {/* Outer faint shell */}
      <Icosahedron args={[2.1, 1]}>
        <meshBasicMaterial color="#f5f1e6" wireframe transparent opacity={0.12} />
      </Icosahedron>
    </group>
  );
};

/* Orbiting nodes connected by lines */
const OrbitRings = () => {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.08;
  });

  const rings = useMemo(() => {
    const make = (radius: number, segments: number, tilt: [number, number, number]) => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
      }
      return { pts, tilt };
    };
    return [
      make(2.4, 96, [Math.PI / 2.2, 0, 0]),
      make(2.85, 96, [Math.PI / 1.7, Math.PI / 4, 0]),
      make(3.3, 96, [Math.PI / 3, -Math.PI / 5, 0]),
    ];
  }, []);

  return (
    <group ref={ref}>
      {rings.map((r, i) => (
        <group key={i} rotation={r.tilt}>
          <Line points={r.pts} color="#f5f1e6" opacity={0.18} transparent lineWidth={1} />
          {/* Node markers */}
          {[0, 0.33, 0.66].map((t, k) => {
            const idx = Math.floor(t * (r.pts.length - 1));
            const [x, y, z] = r.pts[idx];
            return (
              <mesh key={k} position={[x, y, z]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshBasicMaterial color="#d4ff3a" />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
};

/* Particle field — tech dust */
const Particles = () => {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    const count = 320;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#f5f1e6" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
};

/* Floating tech glyph (wireframe cube) */
const WireGlyph = ({ position, scale = 0.35 }: { position: [number, number, number]; scale?: number }) => {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.6;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#d4ff3a" wireframe />
      </mesh>
    </Float>
  );
};

export const Hero3D = () => {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-4, -3, 3]} intensity={2} color="#d4ff3a" />
        <pointLight position={[4, 3, -2]} intensity={1.2} color="#7fb6a8" />

        <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.6}>
          <WireCore />
        </Float>

        <OrbitRings />
        <Particles />

        <WireGlyph position={[-3.2, 1.6, -1]} scale={0.4} />
        <WireGlyph position={[3.1, -1.5, -2]} scale={0.5} />
        <WireGlyph position={[2.6, 2.1, -3]} scale={0.3} />
        <WireGlyph position={[-2.8, -1.8, -1.5]} scale={0.35} />

        <Environment preset="night" />
        <fog attach="fog" args={["#0e1413", 6, 14]} />
      </Suspense>
    </Canvas>
  );
};
