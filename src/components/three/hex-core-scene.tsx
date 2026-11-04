"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

const ACCENT = "#007AFF";
const SILVER = "#e8eaed";
const METAL = "#c8ced8";

function hexRingPoints(radius: number, z = 0) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, z);
  });
}

function HexFrame({
  radius,
  thickness = 0.045,
  depth = 0.09,
  color = SILVER,
  emissiveIntensity = 0.04,
}: {
  radius: number;
  thickness?: number;
  depth?: number;
  color?: string;
  emissiveIntensity?: number;
}) {
  const segments = useMemo(() => {
    const pts = hexRingPoints(radius);
    return pts.map((start, i) => {
      const end = pts[(i + 1) % 6]!;
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dir = end.clone().sub(start);
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(1, 0, 0),
        dir.clone().normalize(),
      );
      return { mid, length: dir.length(), quat };
    });
  }, [radius]);

  return (
    <group>
      {segments.map((seg, i) => (
        <mesh
          key={i}
          position={[seg.mid.x, seg.mid.y, seg.mid.z]}
          quaternion={seg.quat}
        >
          <boxGeometry args={[seg.length + thickness * 0.3, thickness, depth]} />
          <meshStandardMaterial
            color={color}
            metalness={0.88}
            roughness={0.22}
            emissive={color === ACCENT ? ACCENT : "#10141c"}
            emissiveIntensity={emissiveIntensity}
          />
        </mesh>
      ))}
      {hexRingPoints(radius).map((p, i) => (
        <mesh key={`n-${i}`} position={[p.x, p.y, 0]}>
          <sphereGeometry args={[thickness * 0.55, 16, 16]} />
          <meshStandardMaterial
            color={SILVER}
            metalness={0.9}
            roughness={0.18}
            emissive={i % 3 === 0 ? ACCENT : "#000"}
            emissiveIntensity={i % 3 === 0 ? 0.55 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Inner angular circuit paths inspired by the logo’s interlocking geometry. */
function CircuitCore({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.18;
    group.current.rotation.x =
      0.25 + Math.sin(state.clock.elapsedTime * 0.35) * 0.06;
  });

  const beams = useMemo(() => {
    const outer = hexRingPoints(0.85);
    const inner = hexRingPoints(0.42);
    return outer.map((o, i) => {
      const inn = inner[i]!;
      const mid = o.clone().lerp(inn, 0.5);
      const dir = inn.clone().sub(o);
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(1, 0, 0),
        dir.clone().normalize(),
      );
      return { mid, length: dir.length(), quat, accent: i === 0 || i === 3 };
    });
  }, []);

  return (
    <Float speed={0.8} floatIntensity={0.12} rotationIntensity={0.04}>
      <group ref={group}>
        {beams.map((b, i) => (
          <mesh
            key={i}
            position={[b.mid.x, b.mid.y, b.mid.z]}
            quaternion={b.quat}
          >
            <boxGeometry args={[b.length, mobile ? 0.018 : 0.022, 0.03]} />
            <meshStandardMaterial
              color={b.accent ? ACCENT : METAL}
              metalness={0.85}
              roughness={0.2}
              emissive={b.accent ? ACCENT : "#000"}
              emissiveIntensity={b.accent ? 0.45 : 0}
            />
          </mesh>
        ))}

        {/* Signature blue energy bar — logo-aligned */}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.95, 0.07, 0.07]} />
          <meshStandardMaterial
            color={ACCENT}
            metalness={0.4}
            roughness={0.25}
            emissive={ACCENT}
            emissiveIntensity={1.35}
            toneMapped={false}
          />
        </mesh>

        <mesh>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color={SILVER}
            metalness={0.95}
            roughness={0.15}
            emissive={ACCENT}
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>
    </Float>
  );
}

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function DataParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.4 + seeded(i * 3.1) * 2.4;
      const theta = seeded(i * 5.7) * Math.PI * 2;
      const phi = Math.acos(Math.min(Math.max(2 * seeded(i * 9.3) - 1, -1), 1));
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.85;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#9ec5ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitRing({
  radius,
  tube,
  color,
  tilt,
  speed,
  reverse = false,
}: {
  radius: number;
  tube: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
  reverse?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * speed * (reverse ? -1 : 1);
    }
  });
  return (
    <group ref={ref} rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, tube, 20, 128]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.2}
          emissive={color === ACCENT ? ACCENT : "#0a0a0c"}
          emissiveIntensity={color === ACCENT ? 0.2 : 0.03}
        />
      </mesh>
    </group>
  );
}

function Structure({ mobile }: { mobile: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const mid = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.z += delta * 0.025;
      outer.current.rotation.x = 0.1 + Math.sin(t * 0.18) * 0.03;
    }
    if (mid.current) {
      mid.current.rotation.z -= delta * 0.04;
      mid.current.rotation.y = Math.sin(t * 0.14) * 0.06;
    }
    if (inner.current) inner.current.rotation.z += delta * 0.03;
  });

  return (
    <group>
      <group ref={outer}>
        <HexFrame radius={2.05} thickness={0.05} depth={0.1} color={METAL} />
        {!mobile ? (
          <HexFrame
            radius={2.32}
            thickness={0.02}
            depth={0.045}
            color={ACCENT}
            emissiveIntensity={0.35}
          />
        ) : null}
      </group>
      <group ref={mid} rotation={[0.18, 0.1, 0]}>
        <HexFrame radius={1.48} thickness={0.055} depth={0.12} color={SILVER} />
      </group>
      <group ref={inner} rotation={[-0.12, -0.08, 0.04]}>
        <HexFrame radius={1.02} thickness={0.06} depth={0.13} color={SILVER} />
      </group>
    </group>
  );
}

function CameraRig({
  mobile,
  scrollInfluence = 0,
  networkPhase = 0,
}: {
  mobile: boolean;
  scrollInfluence?: number;
  networkPhase?: number;
}) {
  const { camera, pointer } = useThree();
  const baseX = mobile ? 0 : 0.95;
  const baseZ = mobile ? 5.5 : 4.7;

  useFrame((_, delta) => {
    const amp = mobile ? 0.06 : 0.2;
    const spread = 1 + networkPhase * 0.35;
    const next = camera.position.clone();
    next.x = THREE.MathUtils.damp(
      next.x,
      baseX + pointer.x * amp,
      2.6,
      delta,
    );
    next.y = THREE.MathUtils.damp(
      next.y,
      0.08 + pointer.y * amp * 0.2 - scrollInfluence * 0.15,
      2.6,
      delta,
    );
    next.z = THREE.MathUtils.damp(
      next.z,
      baseZ * spread + scrollInfluence * 0.6,
      2.1,
      delta,
    );
    camera.position.copy(next);
    camera.lookAt(mobile ? 0 : 0.7, -scrollInfluence * 0.05, 0);
  });

  return null;
}

function Effects({ mobile }: { mobile: boolean }) {
  if (mobile) return null;
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        intensity={0.4}
        luminanceThreshold={0.7}
        luminanceSmoothing={0.3}
        mipmapBlur
      />
    </EffectComposer>
  );
}

export function HexCoreScene({
  mobile = false,
  reduced = false,
  scrollInfluence = 0,
  networkPhase = 0,
}: {
  mobile?: boolean;
  reduced?: boolean;
  scrollInfluence?: number;
  /** 0 = tight core, 1 = expanded network (vision section). */
  networkPhase?: number;
}) {
  const root = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (root.current) root.current.rotation.y += delta * 0.01;
  });

  const scale = 1 + networkPhase * 0.28;

  return (
    <>
      <fog attach="fog" args={["#050505", 11, 26]} />
      <ambientLight intensity={0.45} />
      <hemisphereLight intensity={0.4} color="#f2f5fb" groundColor="#050505" />
      <directionalLight position={[5, 7, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-5, 2, 3]} intensity={0.9} color="#8eb8ff" />
      <pointLight position={[0.6, 0.2, 2.4]} intensity={1.6} color="#4da3ff" distance={10} />
      <spotLight
        position={[3.5, 6, 4]}
        angle={0.35}
        penumbra={0.75}
        intensity={1.8}
        color="#ffffff"
      />

      <group
        ref={root}
        position={[mobile ? 0 : 0.7, 0, 0]}
        scale={mobile ? 0.88 * scale : 1.08 * scale}
      >
        <Structure mobile={mobile} />
        <CircuitCore mobile={mobile} />
        <OrbitRing
          radius={1.78}
          tube={0.018}
          color={METAL}
          tilt={[1.1, 0.25, 0.08]}
          speed={0.07}
        />
        {!mobile ? (
          <OrbitRing
            radius={2.05}
            tube={0.008}
            color={ACCENT}
            tilt={[1.75, -0.25, 0.35]}
            speed={0.11}
            reverse
          />
        ) : null}
        {!reduced ? (
          <>
            <DataParticles count={mobile ? 60 : 140} />
            <Sparkles
              count={mobile ? 12 : 28}
              scale={[4.5, 3.2, 4.5]}
              size={1.2}
              speed={0.12}
              opacity={0.3}
              color="#cfe2ff"
            />
          </>
        ) : null}

        {/* Expanded network nodes for vision scroll phase */}
        {networkPhase > 0.15 ? (
          <group scale={1 + networkPhase * 0.5}>
            {hexRingPoints(2.6).map((p, i) => (
              <mesh
                key={`net-${i}`}
                position={[p.x, p.y, p.z * (1 + networkPhase)]}
              >
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial
                  color={ACCENT}
                  emissive={ACCENT}
                  emissiveIntensity={0.4 + networkPhase * 0.4}
                  metalness={0.7}
                  roughness={0.25}
                />
              </mesh>
            ))}
          </group>
        ) : null}
      </group>

      <CameraRig
        mobile={mobile}
        scrollInfluence={scrollInfluence}
        networkPhase={networkPhase}
      />
      {!reduced ? <Effects mobile={mobile} /> : null}
    </>
  );
}
