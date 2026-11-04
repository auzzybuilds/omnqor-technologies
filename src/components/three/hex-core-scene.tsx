"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";

function HexRing({
  radius,
  tube = 0.035,
  y = 0,
  color = "#007AFF",
  metalness = 0.85,
  roughness = 0.25,
  emissiveIntensity = 0.16,
}: {
  radius: number;
  tube?: number;
  y?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  emissiveIntensity?: number;
}) {
  const curve = useMemo(() => {
    const pts = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
    return new THREE.CatmullRomCurve3(pts, true);
  }, [radius]);

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <tubeGeometry args={[curve, 96, tube, 8, true]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        emissive={color}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
}

function EnergySpokes({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spokes = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      return {
        position: [Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0] as [
          number,
          number,
          number,
        ],
        rotation: [0, 0, a] as [number, number, number],
      };
    });
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={group}>
      {spokes.map((spoke, i) => (
        <mesh key={i} position={spoke.position} rotation={spoke.rotation}>
          <boxGeometry args={[mobile ? 0.55 : 0.72, 0.012, 0.012]} />
          <meshStandardMaterial
            color="#1a8cff"
            metalness={0.7}
            roughness={0.2}
            emissive="#007AFF"
            emissiveIntensity={0.55}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function ParticleField({ count = 280 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + seeded(i * 3.1) * 3.4;
      const theta = seeded(i * 5.7) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i * 9.3) - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.045;
    ref.current.rotation.x += delta * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        color="#8ec5ff"
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function CoreCrystal({ mobile }: { mobile: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.28;
    mesh.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.12 + 0.35;
  });

  return (
    <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.28}>
      <mesh ref={mesh} scale={0.88}>
        <icosahedronGeometry args={[0.72, 0]} />
        {mobile ? (
          <meshPhysicalMaterial
            color="#c8d4e8"
            metalness={0.78}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
            reflectivity={0.95}
            iridescence={0.45}
            iridescenceIOR={1.3}
            emissive="#007AFF"
            emissiveIntensity={0.14}
          />
        ) : (
          <MeshTransmissionMaterial
            backside
            samples={5}
            resolution={320}
            thickness={0.58}
            chromaticAberration={0.07}
            anisotropy={0.18}
            distortion={0.14}
            distortionScale={0.28}
            temporalDistortion={0.05}
            iridescence={0.35}
            iridescenceIOR={1.2}
            iridescenceThicknessRange={[100, 600]}
            color="#c8d4e8"
            attenuationColor="#007AFF"
            attenuationDistance={1.35}
          />
        )}
      </mesh>
      <mesh scale={0.38}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#007AFF"
          metalness={0.94}
          roughness={0.1}
          emissive="#007AFF"
          emissiveIntensity={0.75}
        />
      </mesh>
    </Float>
  );
}

function OrbitingRings({ mobile }: { mobile: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const mid = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (outer.current) outer.current.rotation.z += delta * 0.12;
    if (mid.current) mid.current.rotation.z -= delta * 0.18;
    if (inner.current) {
      inner.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.18 + 0.15;
      inner.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <>
      <group ref={inner} rotation={[0.2, 0.1, 0]}>
        <HexRing
          radius={1.12}
          tube={0.03}
          color="#d8dde6"
          metalness={0.96}
          roughness={0.14}
          emissiveIntensity={0.08}
        />
      </group>
      <group ref={mid} rotation={[-0.35, 0.2, 0.1]}>
        <HexRing radius={1.52} tube={0.022} color="#007AFF" />
        <HexRing
          radius={1.72}
          tube={0.01}
          y={0.04}
          color="#9aa3b2"
          metalness={0.8}
          roughness={0.28}
          emissiveIntensity={0.05}
        />
      </group>
      <group ref={outer} rotation={[0.55, -0.15, 0]}>
        <HexRing
          radius={2.05}
          tube={0.014}
          color="#9aa3b2"
          metalness={0.82}
          roughness={0.28}
        />
        {!mobile ? (
          <HexRing
            radius={2.42}
            tube={0.01}
            y={0.08}
            color="#007AFF"
            metalness={0.7}
            roughness={0.32}
            emissiveIntensity={0.22}
          />
        ) : null}
      </group>
    </>
  );
}

function CameraRig({
  mobile,
  scrollInfluence = 0,
}: {
  mobile: boolean;
  scrollInfluence?: number;
}) {
  const { camera, pointer } = useThree();
  const baseZ = mobile ? 5.4 : 4.55;

  useFrame((_, delta) => {
    const amp = mobile ? 0.1 : 0.38;
    const targetX = pointer.x * amp;
    const targetY = 0.12 + pointer.y * amp * 0.35 - scrollInfluence * 0.35;
    const targetZ = baseZ + scrollInfluence * 1.1;
    const next = camera.position.clone();
    next.x = THREE.MathUtils.damp(next.x, targetX, 3.2, delta);
    next.y = THREE.MathUtils.damp(next.y, targetY, 3.2, delta);
    next.z = THREE.MathUtils.damp(next.z, targetZ, 2.4, delta);
    camera.position.copy(next);
    camera.lookAt(0, -scrollInfluence * 0.2, 0);
  });

  return null;
}

export function HexCoreScene({
  mobile = false,
  reduced = false,
  scrollInfluence = 0,
}: {
  mobile?: boolean;
  reduced?: boolean;
  scrollInfluence?: number;
}) {
  const root = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!root.current) return;
    root.current.rotation.y += delta * 0.035;
  });

  return (
    <>
      <color attach="background" args={["#030304"]} />
      <fog attach="fog" args={["#030304", 7, 16]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[4.2, 5.2, 3.2]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-3.2, -2.2, -4]} intensity={0.55} color="#007AFF" />
      <pointLight position={[0, 0, 2.4]} intensity={1.85} color="#1a8cff" distance={9} />
      <spotLight
        position={[2.8, 4.2, 3.2]}
        angle={0.42}
        penumbra={0.75}
        intensity={1.15}
        color="#e8eaed"
      />
      {!reduced ? (
        <Stars
          radius={42}
          depth={42}
          count={mobile ? 280 : 1200}
          factor={3}
          saturation={0}
          fade
          speed={0.32}
        />
      ) : null}

      <group ref={root}>
        <OrbitingRings mobile={mobile} />
        {!reduced ? <EnergySpokes mobile={mobile} /> : null}
        <CoreCrystal mobile={mobile} />
        {!reduced ? <ParticleField count={mobile ? 90 : 320} /> : null}
      </group>

      <CameraRig mobile={mobile} scrollInfluence={scrollInfluence} />
    </>
  );
}
