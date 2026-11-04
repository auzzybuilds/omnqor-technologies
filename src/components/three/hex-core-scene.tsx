"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

const ACCENT = "#007AFF";
const SILVER = "#dbe1ea";
const CHROME = "#f4f6fa";

function hexPoints(radius: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0);
  });
}

function HexRim({
  radius,
  thickness = 0.085,
  depth = 0.15,
  color = SILVER,
  forceAccent = false,
}: {
  radius: number;
  thickness?: number;
  depth?: number;
  color?: string;
  forceAccent?: boolean;
}) {
  const parts = useMemo(() => {
    const pts = hexPoints(radius);
    return pts.map((start, i) => {
      const end = pts[(i + 1) % 6]!;
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dir = end.clone().sub(start);
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(1, 0, 0),
        dir.clone().normalize(),
      );
      return {
        mid,
        length: dir.length(),
        quat,
        accent: forceAccent || i === 1 || i === 4,
      };
    });
  }, [radius, forceAccent]);

  return (
    <group>
      {parts.map((part, i) => {
        const isAccent = part.accent;
        return (
          <mesh
            key={i}
            position={[part.mid.x, part.mid.y, part.mid.z]}
            quaternion={part.quat}
          >
            <boxGeometry
              args={[part.length + thickness * 0.45, thickness, depth]}
            />
            <meshStandardMaterial
              color={isAccent ? ACCENT : color}
              metalness={isAccent ? 0.65 : 0.85}
              roughness={isAccent ? 0.28 : 0.22}
              emissive={isAccent ? ACCENT : "#1a1d24"}
              emissiveIntensity={isAccent ? 0.7 : 0.08}
            />
          </mesh>
        );
      })}
      {hexPoints(radius).map((p, i) => {
        const isAccent = forceAccent || i === 1 || i === 4;
        return (
          <mesh key={`n-${i}`} position={[p.x, p.y, 0]}>
            <sphereGeometry args={[thickness * 0.68, 20, 20]} />
            <meshStandardMaterial
              color={isAccent ? ACCENT : color}
              metalness={0.8}
              roughness={0.2}
              emissive={isAccent ? ACCENT : "#000"}
              emissiveIntensity={isAccent ? 0.75 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Core() {
  const shell = useRef<THREE.Mesh>(null);
  const gem = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (shell.current) {
      shell.current.rotation.y = t * 0.3;
      shell.current.rotation.x = 0.5 + Math.sin(t * 0.4) * 0.1;
    }
    if (gem.current) {
      gem.current.rotation.y = -t * 0.55;
      gem.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
    }
  });

  return (
    <Float speed={0.9} floatIntensity={0.14} rotationIntensity={0.05}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.56, 0]} />
        <meshStandardMaterial
          color={CHROME}
          metalness={0.9}
          roughness={0.18}
          envMapIntensity={1}
        />
      </mesh>
      <mesh ref={gem}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color="#4da3ff"
          metalness={0.45}
          roughness={0.25}
          emissive={ACCENT}
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.78, 24, 24]} />
        <meshBasicMaterial
          color={ACCENT}
          transparent
          opacity={0.07}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </Float>
  );
}

function Orbit({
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
        <torusGeometry args={[radius, tube, 24, 140]} />
        <meshStandardMaterial
          color={color}
          metalness={0.85}
          roughness={0.2}
          emissive={color === ACCENT ? ACCENT : "#111"}
          emissiveIntensity={color === ACCENT ? 0.35 : 0.04}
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
      outer.current.rotation.z += delta * 0.03;
      outer.current.rotation.x = 0.12 + Math.sin(t * 0.2) * 0.04;
    }
    if (mid.current) {
      mid.current.rotation.z -= delta * 0.05;
      mid.current.rotation.y = Math.sin(t * 0.15) * 0.08;
    }
    if (inner.current) inner.current.rotation.z += delta * 0.04;
  });

  return (
    <group>
      <group ref={outer}>
        <HexRim radius={2.2} thickness={0.08} depth={0.14} color="#c2cad6" />
        {!mobile ? (
          <HexRim radius={2.5} thickness={0.028} depth={0.05} color="#9ec5ff" />
        ) : null}
      </group>
      <group ref={mid} rotation={[0.22, 0.14, 0]}>
        <HexRim radius={1.6} thickness={0.095} depth={0.17} color={SILVER} />
      </group>
      <group ref={inner} rotation={[-0.15, -0.1, 0.06]}>
        <HexRim radius={1.1} thickness={0.1} depth={0.19} color={CHROME} />
      </group>
    </group>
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
  const base = useMemo(
    () => ({
      x: 0,
      y: 0.08,
      z: mobile ? 5.6 : 4.6,
    }),
    [mobile],
  );

  useFrame((_, delta) => {
    const amp = mobile ? 0.06 : 0.28;
    const next = camera.position.clone();
    next.x = THREE.MathUtils.damp(next.x, base.x + pointer.x * amp, 2.6, delta);
    next.y = THREE.MathUtils.damp(
      next.y,
      base.y + pointer.y * amp * 0.22 - scrollInfluence * 0.12,
      2.6,
      delta,
    );
    next.z = THREE.MathUtils.damp(next.z, base.z + scrollInfluence * 0.55, 2, delta);
    camera.position.copy(next);
    camera.lookAt(0, -scrollInfluence * 0.04, 0);
  });

  return null;
}

function Effects({ mobile }: { mobile: boolean }) {
  if (mobile) return null;
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        intensity={0.55}
        luminanceThreshold={0.55}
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
}: {
  mobile?: boolean;
  reduced?: boolean;
  scrollInfluence?: number;
}) {
  const root = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (root.current) root.current.rotation.y += delta * 0.012;
  });

  return (
    <>
      <color attach="background" args={["#030304"]} />
      <fog attach="fog" args={["#030304", 12, 28]} />

      {/* Bright direct lighting so chrome reads without HDR env maps */}
      <ambientLight intensity={0.55} />
      <hemisphereLight intensity={0.55} color="#f5f8ff" groundColor="#0a0c12" />
      <directionalLight position={[5, 8, 6]} intensity={2.8} color="#ffffff" />
      <directionalLight position={[-6, 3, 4]} intensity={1.3} color="#a8c8ff" />
      <directionalLight position={[0, 3, 9]} intensity={1.6} color="#ffffff" />
      <pointLight position={[1, 0.4, 3]} intensity={2.2} color="#5babff" distance={12} />
      <spotLight
        position={[4, 7, 5]}
        angle={0.4}
        penumbra={0.65}
        intensity={2.4}
        color="#ffffff"
      />

      <group ref={root} position={[0, 0.05, 0]} scale={mobile ? 0.9 : 1.05}>
        <Structure mobile={mobile} />
        <Core />
        <Orbit
          radius={1.92}
          tube={0.028}
          color={SILVER}
          tilt={[1.05, 0.3, 0.1]}
          speed={0.085}
        />
        {!mobile ? (
          <Orbit
            radius={2.2}
            tube={0.012}
            color={ACCENT}
            tilt={[1.75, -0.3, 0.42]}
            speed={0.13}
            reverse
          />
        ) : null}
        {!reduced ? (
          <Sparkles
            count={mobile ? 18 : 40}
            scale={[5.2, 3.5, 5.2]}
            size={1.5}
            speed={0.16}
            opacity={0.4}
            color="#dce9ff"
          />
        ) : null}
      </group>

      <CameraRig mobile={mobile} scrollInfluence={scrollInfluence} />
      {!reduced ? <Effects mobile={mobile} /> : null}
    </>
  );
}
