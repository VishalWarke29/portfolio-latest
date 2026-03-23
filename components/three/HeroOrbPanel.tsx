"use client";

import { Canvas, type ThreeEvent, useFrame } from "@react-three/fiber";
import { Line, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import type { Group } from "three";
import { MathUtils } from "three";
import { useRef } from "react";
import { siteConfig } from "@/data/site";

const nodePositions = [
  [-1.12, 0.72, 0.22],
  [-1.08, 0.08, 0.22],
  [-1.14, -0.6, 0.2],
  [0, 0.5, 0.34],
  [0, -0.18, 0.34],
  [1.12, 0.64, 0.22],
  [1.08, 0, 0.22],
  [1.16, -0.62, 0.2],
] as const;

const nodeConnections = [
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [0, 4],
  [2, 3],
  [3, 5],
  [3, 6],
  [4, 6],
  [4, 7],
] as const;

const nodeColors = [
  "#125f5c",
  "#b8954c",
  "#c4582d",
  "#c4582d",
  "#125f5c",
  "#125f5c",
  "#b8954c",
  "#c4582d",
] as const;

const codeBracketSegments = [
  { position: [-1.72, 0, 0.06], scale: [0.04, 1.58, 0.04] },
  { position: [-1.46, 0.78, 0.06], scale: [0.48, 0.04, 0.04] },
  { position: [-1.46, -0.78, 0.06], scale: [0.48, 0.04, 0.04] },
  { position: [1.72, 0, 0.06], scale: [0.04, 1.58, 0.04] },
  { position: [1.46, 0.78, 0.06], scale: [0.48, 0.04, 0.04] },
  { position: [1.46, -0.78, 0.06], scale: [0.48, 0.04, 0.04] },
] as const;

const stackLayers = [
  { args: [2.82, 0.28, 0.14], position: [0, 0.84, -0.08], color: "#125f5c" },
  { args: [3.16, 0.28, 0.14], position: [0, 0.06, -0.05], color: "#c4582d" },
  { args: [2.92, 0.28, 0.14], position: [0, -0.72, -0.08], color: "#b8954c" },
] as const;

const codeBars = [
  { position: [-0.88, 1.14, 0.02], scale: [0.72, 0.05, 0.04], color: "#125f5c" },
  { position: [-1.02, 0.94, 0.02], scale: [0.38, 0.05, 0.04], color: "#b8954c" },
  { position: [0.98, -0.94, 0.02], scale: [0.58, 0.05, 0.04], color: "#c4582d" },
  { position: [1.06, -0.72, 0.02], scale: [0.32, 0.05, 0.04], color: "#125f5c" },
] as const;

const tokenOffsets = [0, 0.23, 0.46, 0.69] as const;

type DragState = {
  active: boolean;
  pointerId: number | null;
  startX: number;
  startY: number;
  startRotationX: number;
  startRotationY: number;
};

type PointerCaptureTarget = EventTarget & {
  setPointerCapture: (pointerId: number) => void;
  releasePointerCapture: (pointerId: number) => void;
};

export function HeroOrbPanel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border-2 border-ink/12 bg-white/50 shadow-[0_18px_48px_rgba(24,21,18,0.08)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(196,88,45,0.18),transparent_34%),radial-gradient(circle_at_78%_28%,rgba(18,95,92,0.16),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.48),rgba(255,255,255,0.14))]" />
      <div className="absolute -right-10 top-16 h-44 w-44 rounded-full bg-accent/14 blur-3xl" />
      <div className="absolute -left-12 bottom-12 h-40 w-40 rounded-full bg-teal/12 blur-3xl" />

      <div className="relative p-5 md:p-6">
        <div className="rounded-[1.8rem] border border-white/45 bg-white/36 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/40 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0.08))]">
            <div className="absolute left-4 top-4 z-10 rounded-full border border-white/40 bg-white/35 px-4 py-2 text-[0.68rem] uppercase tracking-[0.22em] text-ink/60">
              AI + backend stack
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.5),transparent_58%)]" />

            <div className="hidden h-[360px] cursor-grab active:cursor-grabbing lg:block">
              {shouldReduceMotion ? <StaticHeroOrb /> : <OrbCanvas />}
            </div>
            <div className="h-[280px] lg:hidden">
              <StaticHeroOrb />
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {siteConfig.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-[1.35rem] border border-ink/10 bg-white/56 p-4"
            >
              <p className="text-2xl leading-tight text-ink">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-ink/62">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-[0.72rem] uppercase tracking-[0.24em] text-ink/52">
          <span>{siteConfig.role}</span>
          <span className="h-1 w-1 rounded-full bg-ink/25" />
          <span>{siteConfig.location}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {siteConfig.socialLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink/10 bg-white/55 px-3 py-2 text-xs uppercase tracking-[0.18em] text-ink/62 transition duration-300 hover:border-ink/20 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrbCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff4ea" />
      <pointLight position={[-4, -1, 3]} intensity={18} color="#c4582d" />
      <pointLight position={[4, 2, -2]} intensity={14} color="#125f5c" />
      <pointLight position={[0, -3, 3]} intensity={12} color="#b8954c" />
      <HeroComputeCore />
    </Canvas>
  );
}

function HeroComputeCore() {
  const groupRef = useRef<Group>(null);
  const networkRef = useRef<Group>(null);
  const frameRef = useRef<Group>(null);
  const dataFlowRef = useRef<Group>(null);
  const settledRotationRef = useRef({ x: -0.08, y: 0.12 });
  const dragStateRef = useRef<DragState>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startRotationX: -0.08,
    startRotationY: 0.12,
  });

  const endDrag = (event?: ThreeEvent<PointerEvent>) => {
    const dragState = dragStateRef.current;

    if (event && dragState.pointerId !== null) {
      try {
        const pointerTarget = event.target as PointerCaptureTarget | null;
        pointerTarget?.releasePointerCapture(dragState.pointerId);
      } catch {
        // Ignore release failures when the pointer is already released.
      }
    }

    dragState.active = false;
    dragState.pointerId = null;
  };

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();

    const dragState = dragStateRef.current;
    dragState.active = true;
    dragState.pointerId = event.pointerId;
    dragState.startX = event.clientX;
    dragState.startY = event.clientY;
    dragState.startRotationX = settledRotationRef.current.x;
    dragState.startRotationY = settledRotationRef.current.y;

    const pointerTarget = event.target as PointerCaptureTarget | null;
    pointerTarget?.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    const dragState = dragStateRef.current;

    if (!dragState.active) {
      return;
    }

    event.stopPropagation();

    const deltaX = (event.clientX - dragState.startX) / window.innerWidth;
    const deltaY = (event.clientY - dragState.startY) / window.innerHeight;

    settledRotationRef.current.y = dragState.startRotationY + deltaX * 2.6;
    settledRotationRef.current.x = MathUtils.clamp(
      dragState.startRotationX + deltaY * 1.8,
      -0.52,
      0.46,
    );
  };

  useFrame((state) => {
    const group = groupRef.current;
    const network = networkRef.current;
    const frame = frameRef.current;
    const dataFlow = dataFlowRef.current;
    const dragState = dragStateRef.current;
    const settledRotation = settledRotationRef.current;
    const time = state.clock.elapsedTime;

    if (group) {
      const pointerLiftX = dragState.active ? 0 : state.pointer.y * 0.1;
      const pointerLiftY = dragState.active ? 0 : state.pointer.x * 0.18;
      const ambientRotationX = Math.sin(time * 0.62) * 0.05;
      const ambientRotationY = Math.cos(time * 0.52) * 0.08;

      group.rotation.y = MathUtils.lerp(
        group.rotation.y,
        settledRotation.y + ambientRotationY + pointerLiftY,
        dragState.active ? 0.14 : 0.045,
      );
      group.rotation.x = MathUtils.lerp(
        group.rotation.x,
        settledRotation.x + ambientRotationX - pointerLiftX,
        dragState.active ? 0.14 : 0.045,
      );
      group.position.y = MathUtils.lerp(group.position.y, Math.sin(time * 0.7) * 0.18, 0.045);
    }

    if (network) {
      network.rotation.z = MathUtils.lerp(
        network.rotation.z,
        Math.sin(time * 0.45) * 0.06 + settledRotation.y * 0.08,
        dragState.active ? 0.12 : 0.06,
      );
    }

    if (frame) {
      frame.rotation.z = MathUtils.lerp(
        frame.rotation.z,
        Math.sin(time * 0.3) * 0.04 + settledRotation.y * 0.04,
        dragState.active ? 0.1 : 0.04,
      );
    }

    if (dataFlow) {
      dataFlow.rotation.z = MathUtils.lerp(dataFlow.rotation.z, settledRotation.y * 0.03, 0.05);

      dataFlow.children.forEach((child, index) => {
        const offset = (time * 0.18 + tokenOffsets[index % tokenOffsets.length]) % 1;
        child.position.y = MathUtils.mapLinear(offset, 0, 1, -0.94, 0.94);
        child.position.x = Math.sin(time * 0.9 + index) * 0.035;
        child.position.z = 0.44 + Math.cos(time * 0.8 + index) * 0.018;
      });
    }
  });

  return (
    <group ref={groupRef} scale={1.04}>
      <mesh
        position={[0, 0, 0.72]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <planeGeometry args={[5.4, 4.4]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <RoundedBox args={[3.42, 2.34, 0.08]} radius={0.24} smoothness={6} position={[0, 0, -0.16]}>
        <meshStandardMaterial
          color="#f8f0e6"
          metalness={0.35}
          roughness={0.22}
          transparent
          opacity={0.34}
        />
      </RoundedBox>

      <RoundedBox args={[3.06, 2.04, 0.12]} radius={0.2} smoothness={6} position={[0, 0, -0.08]}>
        <meshStandardMaterial
          color="#faf5ef"
          metalness={0.28}
          roughness={0.24}
          transparent
          opacity={0.18}
        />
      </RoundedBox>

      <RoundedBox args={[0.88, 2.08, 0.26]} radius={0.18} smoothness={8} position={[0, 0.02, 0.16]}>
        <MeshTransmissionMaterial
          color="#f2e1d4"
          transmission={1}
          thickness={0.76}
          roughness={0.07}
          ior={1.14}
          chromaticAberration={0.018}
          anisotropy={0.1}
          distortion={0.05}
          distortionScale={0.1}
          temporalDistortion={0.03}
          backside
          attenuationColor="#c4582d"
          attenuationDistance={1.3}
          clearcoat={1}
        />
      </RoundedBox>

      <RoundedBox args={[0.48, 1.54, 0.14]} radius={0.12} smoothness={6} position={[0, 0.02, 0.28]}>
        <meshStandardMaterial
          color="#f6efe6"
          metalness={0.84}
          roughness={0.16}
          emissive="#f5d7bf"
          emissiveIntensity={0.05}
        />
      </RoundedBox>

      <group ref={frameRef} position={[0, 0, 0.14]}>
        {codeBracketSegments.map((segment, index) => (
          <mesh
            key={`frame-${index}`}
            position={segment.position}
            scale={segment.scale}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color={index < 3 ? "#125f5c" : "#b8954c"}
              metalness={0.9}
              roughness={0.24}
              emissive={index < 3 ? "#125f5c" : "#b8954c"}
              emissiveIntensity={0.08}
            />
          </mesh>
        ))}
      </group>

      {stackLayers.map((layer, index) => (
        <RoundedBox
          key={`layer-${index}`}
          args={[layer.args[0], layer.args[1], layer.args[2]]}
          radius={0.12}
          smoothness={6}
          position={layer.position}
        >
          <meshStandardMaterial
            color={layer.color}
            metalness={0.9}
            roughness={0.24}
            emissive={layer.color}
            emissiveIntensity={0.08}
            transparent
            opacity={0.86}
          />
        </RoundedBox>
      ))}

      {codeBars.map((bar, index) => (
        <mesh
          key={`code-bar-${index}`}
          position={bar.position}
          scale={bar.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={bar.color}
            metalness={0.84}
            roughness={0.22}
            emissive={bar.color}
            emissiveIntensity={0.08}
            transparent
            opacity={0.76}
          />
        </mesh>
      ))}

      <group ref={networkRef} position={[0, 0, 0.3]}>
        {nodeConnections.map(([from, to], index) => (
          <Line
            key={`link-${index}`}
            points={[nodePositions[from], nodePositions[to]]}
            color={index % 3 === 0 ? "#125f5c" : index % 3 === 1 ? "#c4582d" : "#b8954c"}
            transparent
            opacity={0.38}
            lineWidth={1.2}
          />
        ))}

        {nodePositions.map((position, index) => (
          <mesh key={`node-${index}`} position={position} scale={index === 3 || index === 4 ? 1.22 : 1}>
            <sphereGeometry args={[0.06, 28, 28]} />
            <meshStandardMaterial
              color={nodeColors[index]}
              metalness={0.84}
              roughness={0.22}
              emissive={nodeColors[index]}
              emissiveIntensity={0.22}
            />
          </mesh>
        ))}
      </group>

      <group ref={dataFlowRef}>
        {tokenOffsets.map((offset, index) => (
          <mesh key={`token-${index}`} position={[0, MathUtils.mapLinear(offset, 0, 1, -0.94, 0.94), 0.44]}>
            <sphereGeometry args={[index % 2 === 0 ? 0.055 : 0.045, 26, 26]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#c4582d" : "#125f5c"}
              metalness={0.88}
              roughness={0.2}
              emissive={index % 2 === 0 ? "#c4582d" : "#125f5c"}
              emissiveIntensity={0.18}
            />
          </mesh>
        ))}
      </group>

      <mesh position={[0, -2.12, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 64]} />
        <meshBasicMaterial color="#c4582d" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

function StaticHeroOrb() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.72),transparent_58%),radial-gradient(circle_at_68%_34%,rgba(18,95,92,0.14),transparent_16%),radial-gradient(circle_at_32%_62%,rgba(196,88,45,0.14),transparent_18%)]" />
      <div className="absolute left-1/2 top-1/2 h-[196px] w-[308px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/55 bg-[linear-gradient(145deg,rgba(255,255,255,0.84),rgba(255,255,255,0.22))] shadow-[0_18px_60px_rgba(196,88,45,0.14)]" />
      <div className="absolute left-1/2 top-[32%] h-[10px] w-[250px] -translate-x-1/2 rounded-full bg-teal/55" />
      <div className="absolute left-1/2 top-[50%] h-[10px] w-[292px] -translate-x-1/2 rounded-full bg-accent/52" />
      <div className="absolute left-1/2 top-[68%] h-[10px] w-[262px] -translate-x-1/2 rounded-full bg-gold/55" />
      <div className="absolute left-1/2 top-1/2 h-[170px] w-[66px] -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] border border-white/55 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(255,255,255,0.2))]" />
      <div className="absolute left-[22%] top-[50%] h-[118px] w-[7px] -translate-y-1/2 rounded-full bg-teal/42" />
      <div className="absolute left-[22%] top-[33%] h-[7px] w-[38px] rounded-full bg-teal/42" />
      <div className="absolute left-[22%] top-[67%] h-[7px] w-[38px] rounded-full bg-teal/42" />
      <div className="absolute right-[22%] top-[50%] h-[118px] w-[7px] -translate-y-1/2 rounded-full bg-gold/46" />
      <div className="absolute right-[22%] top-[33%] h-[7px] w-[38px] rounded-full bg-gold/46" />
      <div className="absolute right-[22%] top-[67%] h-[7px] w-[38px] rounded-full bg-gold/46" />
      <div className="absolute left-[23%] top-[21%] h-[6px] w-[56px] rounded-full bg-teal/45" />
      <div className="absolute left-[21%] top-[28%] h-[6px] w-[30px] rounded-full bg-gold/42" />
      <div className="absolute right-[22%] top-[69%] h-[6px] w-[46px] rounded-full bg-accent/42" />
      <div className="absolute right-[20%] top-[76%] h-[6px] w-[24px] rounded-full bg-teal/42" />
      <div className="absolute left-[31%] top-[35%] h-3 w-3 rounded-full bg-teal/78 shadow-[0_0_18px_rgba(18,95,92,0.24)]" />
      <div className="absolute left-[31%] top-[50%] h-3 w-3 rounded-full bg-gold/80 shadow-[0_0_18px_rgba(184,148,76,0.24)]" />
      <div className="absolute left-[31%] top-[65%] h-3 w-3 rounded-full bg-accent/80 shadow-[0_0_18px_rgba(196,88,45,0.24)]" />
      <div className="absolute left-[48%] top-[40%] h-3 w-3 rounded-full bg-accent/82 shadow-[0_0_18px_rgba(196,88,45,0.26)]" />
      <div className="absolute left-[48%] top-[58%] h-3 w-3 rounded-full bg-teal/78 shadow-[0_0_18px_rgba(18,95,92,0.24)]" />
      <div className="absolute left-[66%] top-[37%] h-3 w-3 rounded-full bg-teal/78 shadow-[0_0_18px_rgba(18,95,92,0.24)]" />
      <div className="absolute left-[66%] top-[50%] h-3 w-3 rounded-full bg-gold/82 shadow-[0_0_18px_rgba(184,148,76,0.24)]" />
      <div className="absolute left-[66%] top-[64%] h-3 w-3 rounded-full bg-accent/82 shadow-[0_0_18px_rgba(196,88,45,0.24)]" />
      <div className="absolute left-[32%] top-[37%] h-px w-[60px] rotate-[10deg] bg-teal/34" />
      <div className="absolute left-[32%] top-[51%] h-px w-[58px] rotate-[-8deg] bg-gold/34" />
      <div className="absolute left-[50%] top-[42%] h-px w-[56px] rotate-[7deg] bg-accent/34" />
      <div className="absolute left-[50%] top-[58%] h-px w-[56px] rotate-[6deg] bg-teal/34" />
    </div>
  );
}
