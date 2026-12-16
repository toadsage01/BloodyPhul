"use client";

import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";
import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import * as THREE from "three";
import { GARDENS, type Garden } from "@/lib/gardens";
import { gardenScrollState } from "@/lib/scroll";
import { useCart } from "@/lib/cart-context";

const SPACING = 30;

/* ---------------------------------------------------------------- helpers */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let fuzzTex: THREE.CanvasTexture | null = null;
function getFuzz() {
  if (fuzzTex) return fuzzTex;
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 185 + Math.random() * 70;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  fuzzTex = new THREE.CanvasTexture(c);
  fuzzTex.wrapS = fuzzTex.wrapT = THREE.RepeatWrapping;
  fuzzTex.repeat.set(5, 5);
  return fuzzTex;
}

/* ----------------------------------------------------------- flower field */
type FieldFlower = { x: number; y: number; z: number; s: number; rot: number };

function buildField(g: Garden): FieldFlower[] {
  const rnd = mulberry32(g.id.charCodeAt(0) * 31 + g.id.length * 7);
  const out: FieldFlower[] = [];
  for (let i = 0; i < g.count; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 3.2 + rnd() * 6.4;
    const x = Math.cos(a) * r + 2.4;
    const z = Math.sin(a) * r * 0.75 - 1.2;
    const h = g.stemMin + rnd() * (g.stemMax - g.stemMin);
    out.push({ x, y: h, z, s: 0.8 + rnd() * 0.45, rot: rnd() * Math.PI * 2 });
  }
  return out;
}

function FlowerField({ g }: { g: Garden }) {
  const flowers = useMemo(() => buildField(g), [g]);
  const petals = useRef<THREE.InstancedMesh>(null!);
  const centers = useRef<THREE.InstancedMesh>(null!);
  const stems = useRef<THREE.InstancedMesh>(null!);
  const fuzz = useMemo(() => getFuzz(), []);
  const petalCount = flowers.length * g.petals;

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let pi = 0;
    let ci = 0;
    let si = 0;
    for (const f of flowers) {
      dummy.position.set(f.x, f.y / 2, f.z);
      dummy.rotation.set(0, f.rot, 0);
      dummy.scale.set(1, f.y, 1);
      dummy.updateMatrix();
      stems.current.setMatrixAt(si++, dummy.matrix);

      dummy.position.set(f.x, f.y + g.head * 0.4, f.z);
      dummy.rotation.set(0, f.rot, 0);
      dummy.scale.set(g.head * 2.1, g.head * 1.25, g.head * 2.1);
      dummy.updateMatrix();
      centers.current.setMatrixAt(ci++, dummy.matrix);

      for (let k = 0; k < g.petals; k++) {
        const a = f.rot + (k / g.petals) * Math.PI * 2;
        dummy.position.set(
          f.x + Math.cos(a) * g.head * 1.35,
          f.y + g.head * 0.42,
          f.z + Math.sin(a) * g.head * 1.35,
        );
        dummy.rotation.set(g.tilt, -a, 0, "YXZ");
        const ps = g.head * 2.7 * f.s;
        dummy.scale.set(ps * 0.6, ps * 1.55, ps * 0.2);
        dummy.updateMatrix();
        petals.current.setMatrixAt(pi, dummy.matrix);
        color.set(k % 2 ? g.colors.petal : g.colors.petal2);
        petals.current.setColorAt(pi, color);
        pi++;
      }
    }
    petals.current.instanceMatrix.needsUpdate = true;
    centers.current.instanceMatrix.needsUpdate = true;
    stems.current.instanceMatrix.needsUpdate = true;
    if (petals.current.instanceColor) petals.current.instanceColor.needsUpdate = true;
  }, [flowers, g]);

  return (
    <group>
      <instancedMesh ref={petals} args={[undefined, undefined, petalCount]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 10, 8]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.82}
          sheen={1}
          sheenRoughness={0.55}
          sheenColor="#ffffff"
          bumpMap={fuzz ?? undefined}
          bumpScale={0.02}
        />
      </instancedMesh>
      <instancedMesh ref={centers} args={[undefined, undefined, flowers.length]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 12, 10]} />
        <meshStandardMaterial color={g.colors.center} roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={stems} args={[undefined, undefined, flowers.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.045, 0.06, 1, 6]} />
        <meshStandardMaterial color="#4C7A4C" roughness={0.9} />
      </instancedMesh>
    </group>
  );
}

/* ---------------------------------------------------------------- bouquet */
type Head = { x: number; y: number; z: number; s: number; rot: number };

function buildHeads(g: Garden): Head[] {
  const rnd = mulberry32(g.id.length * 13 + 5);
  const base = [
    { x: 0, y: 1.5, z: 0.02 },
    { x: -0.3, y: 1.34, z: 0.16 },
    { x: 0.32, y: 1.3, z: -0.12 },
    { x: -0.14, y: 1.6, z: -0.2 },
    { x: 0.18, y: 1.28, z: 0.24 },
  ];
  return base.map((b) => ({ ...b, s: 0.9 + rnd() * 0.3, rot: rnd() * Math.PI * 2 }));
}

function Bouquet({ g, onAdd }: { g: Garden; onAdd: () => void }) {
  const group = useRef<THREE.Group>(null!);
  const petals = useRef<THREE.InstancedMesh>(null!);
  const centers = useRef<THREE.InstancedMesh>(null!);
  const stems = useRef<THREE.InstancedMesh>(null!);
  const fuzz = useMemo(() => getFuzz(), []);
  const heads = useMemo(() => buildHeads(g), [g]);
  const [hover, setHover] = useState(false);
  const petalCount = heads.length * g.petals;

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let pi = 0;
    let ci = 0;
    let si = 0;
    for (const h of heads) {
      dummy.position.set(h.x * 0.55, 0.92 + (h.y - 0.92) / 2, h.z * 0.55);
      dummy.rotation.set(0, h.rot, 0);
      dummy.scale.set(1, h.y - 0.92, 1);
      dummy.updateMatrix();
      stems.current.setMatrixAt(si++, dummy.matrix);

      dummy.position.set(h.x, h.y, h.z);
      dummy.rotation.set(0, h.rot, 0);
      dummy.scale.set(g.head * 2.4, g.head * 1.3, g.head * 2.4);
      dummy.updateMatrix();
      centers.current.setMatrixAt(ci++, dummy.matrix);

      for (let k = 0; k < g.petals; k++) {
        const a = h.rot + (k / g.petals) * Math.PI * 2;
        dummy.position.set(
          h.x + Math.cos(a) * g.head * 1.5,
          h.y + g.head * 0.35,
          h.z + Math.sin(a) * g.head * 1.5,
        );
        dummy.rotation.set(g.tilt * 0.85, -a, 0, "YXZ");
        const ps = g.head * 3.4 * h.s;
        dummy.scale.set(ps * 0.6, ps * 1.5, ps * 0.2);
        dummy.updateMatrix();
        petals.current.setMatrixAt(pi, dummy.matrix);
        color.set(k % 2 ? g.colors.petal : g.colors.petal2);
        petals.current.setColorAt(pi, color);
        pi++;
      }
    }
    petals.current.instanceMatrix.needsUpdate = true;
    centers.current.instanceMatrix.needsUpdate = true;
    stems.current.instanceMatrix.needsUpdate = true;
    if (petals.current.instanceColor) petals.current.instanceColor.needsUpdate = true;
  }, [heads, g]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 1.15) * 0.035;
    group.current.rotation.y = Math.sin(t * 0.5) * 0.05;
    const s = hover ? 1.06 : 1;
    group.current.scale.x += (s - group.current.scale.x) * 0.12;
    group.current.scale.y = group.current.scale.z = group.current.scale.x;
  });

  return (
    <group
      ref={group}
      position={[1.25, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onAdd();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
    >
      <instancedMesh ref={petals} args={[undefined, undefined, petalCount]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 12, 10]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.8}
          sheen={1}
          sheenRoughness={0.5}
          sheenColor="#ffffff"
          bumpMap={fuzz ?? undefined}
          bumpScale={0.025}
        />
      </instancedMesh>
      <instancedMesh ref={centers} args={[undefined, undefined, heads.length]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 14, 12]} />
        <meshStandardMaterial color={g.colors.center} roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={stems} args={[undefined, undefined, heads.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.05, 0.07, 1, 6]} />
        <meshStandardMaterial color="#4C7A4C" roughness={0.9} />
      </instancedMesh>

      {/* the wrap */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.72, 0.18, 1.15, 18, 1, true]} />
        <meshStandardMaterial
          color={g.colors.wrap}
          roughness={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* the ribbon */}
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.05, 10, 32]} />
        <meshStandardMaterial color={g.colors.ribbon} roughness={0.6} />
      </mesh>
      <mesh position={[0.05, 0.62, 0.5]} rotation={[0, 0, 0.45]}>
        <planeGeometry args={[0.11, 0.36]} />
        <meshStandardMaterial color={g.colors.ribbon} side={THREE.DoubleSide} roughness={0.6} />
      </mesh>
      <mesh position={[-0.06, 0.6, 0.5]} rotation={[0, 0, -0.35]}>
        <planeGeometry args={[0.11, 0.4]} />
        <meshStandardMaterial color={g.colors.ribbon} side={THREE.DoubleSide} roughness={0.6} />
      </mesh>

      {/* soft shadow */}
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.95, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

/* ----------------------------------------------------------------- station */
function GardenStation({ g, index }: { g: Garden; index: number }) {
  const cart = useCart();
  return (
    <group position={[0, 0, -index * SPACING]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <circleGeometry args={[13, 64]} />
        <meshBasicMaterial color={g.colors.ground} transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[12.8, 13, 96]} />
        <meshBasicMaterial color={g.colors.accent} transparent opacity={0.1} />
      </mesh>
      <FlowerField g={g} />
      <Bouquet g={g} onAdd={() => cart.add(g.id, 1)} />
    </group>
  );
}

/* ------------------------------------------------------------------ camera */
function CameraRig() {
  const { camera, size } = useThree();
  const smooth = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(() => {
    const ids = GARDENS.map((g) => g.id);
    const { index, progress } = gardenScrollState(ids);
    const target = index + progress;
    smooth.current += (target - smooth.current) * 0.075;
    const z = -smooth.current * SPACING;
    // narrow screens: pull back and up so the field frames beside the copy
    const narrow = size.width / Math.max(1, size.height) < 0.8;
    const pull = narrow ? 3.6 : 0;
    const lift = narrow ? 0.7 : 0;
    camera.position.z = z + 8.4 + pull;
    camera.position.x = mouse.current.x * 0.45;
    camera.position.y = 2.15 + lift - mouse.current.y * 0.12;
    camera.lookAt(narrow ? 0.1 : 0.75, 1.2, z);
  });
  return null;
}

/* ----------------------------------------------------------------- canvas */
export default function GardenCanvas() {
  return (
    <div className="garden-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        performance={{ min: 0.5 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 40, near: 0.1, far: 500, position: [0, 2.15, 8.4] }}
      >
        <ambientLight intensity={1.15} />
        <hemisphereLight args={["#fff7ea", "#c9d2c4", 0.55]} />
        <directionalLight position={[4, 8, 6]} intensity={1.25} />
        <directionalLight position={[-6, 4, -3]} intensity={0.4} color="#ffe4c4" />
        <CameraRig />
        {GARDENS.map((g, i) => (
          <GardenStation key={g.id} g={g} index={i} />
        ))}
      </Canvas>
    </div>
  );
}
