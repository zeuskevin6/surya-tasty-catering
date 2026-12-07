import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const GOLD = "#d8b45c";
const LEAF = "#2a5f3e";
const EASE = 0.06;

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    let env;
    try {
      const pmrem = new THREE.PMREMGenerator(gl);
      env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;
      pmrem.dispose();
    } catch {
      // Environment is a luxury; materials still render without it.
    }
    return () => {
      if (env && scene.environment === env) scene.environment = null;
      env?.dispose();
    };
  }, [gl, scene]);

  return null;
}

function BananaLeafPlate() {
  const profile = useMemo(() => {
    const points = [
      [0, 0.07],
      [0.55, 0.035],
      [1.2, 0.02],
      [1.72, 0.06],
      [1.93, 0.15],
      [2.0, 0.23],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(points, 72);
  }, []);

  return (
    <group>
      <mesh geometry={profile} receiveShadow>
        <meshStandardMaterial
          color={LEAF}
          roughness={0.62}
          metalness={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* gold rim */}
      <mesh position={[0, 0.225, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.028, 16, 96]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.28}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* inner hairline of the plate */}
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.78, 0.008, 8, 96]} />
        <meshStandardMaterial
          color="#f6e6b4"
          metalness={0.9}
          roughness={0.4}
          envMapIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

function FoodMound({ position, scale, color, roughness = 0.85, metalness = 0 }) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 28, 20]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        envMapIntensity={0.5}
      />
    </mesh>
  );
}

function Bowl({ position, radius, height, color, fill }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[radius, radius * 0.78, height, 40, 1, true]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.28}
          envMapIntensity={1.4}
        />
      </mesh>
      {/* gold lip */}
      <mesh position={[0, height / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.97, 0.016, 10, 40]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.25}
          envMapIntensity={1.5}
        />
      </mesh>
      <mesh position={[0, height / 2 - 0.008, 0]}>
        <cylinderGeometry args={[radius * 0.86, radius * 0.8, 0.014, 40]} />
        <meshStandardMaterial color={fill} roughness={0.42} metalness={0.04} />
      </mesh>
    </group>
  );
}

function GoldDust({ count = 22 }) {
  const ref = useRef();
  const items = useMemo(() => {
    // deterministic pseudo-random so the composition is stable across reloads
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return Array.from({ length: count }, () => {
      const a = rand() * Math.PI * 2;
      const r = 2.3 + rand() * 1.5;
      return {
        position: [Math.cos(a) * r, 0.1 + rand() * 1.5, Math.sin(a) * r],
        size: 0.012 + rand() * 0.026,
        speed: 0.15 + rand() * 0.35,
        offset: rand() * Math.PI * 2,
      };
    });
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.06;
    ref.current.children.forEach((child, i) => {
      const item = items[i];
      child.position.y = item.position[1] + Math.sin(t * item.speed + item.offset) * 0.16;
    });
  });

  return (
    <group ref={ref}>
      {items.map((item, i) => (
        <mesh key={i} position={item.position}>
          <sphereGeometry args={[item.size, 8, 8]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={1}
            roughness={0.25}
            emissive={GOLD}
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

function Thali({ progress }) {
  const group = useRef();
  const tilt = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = progress?.get?.() ?? 0;
    const d = Math.min(delta, 0.05);

    if (group.current) {
      group.current.rotation.y += d * 0.22;
      tilt.current += (state.pointer.x * 0.18 - tilt.current) * EASE;
      group.current.rotation.x = -0.46 + Math.sin(t * 0.45) * 0.03 + p * 0.32;
      group.current.rotation.z = tilt.current * 0.5;
      group.current.position.y = Math.sin(t * 0.7) * 0.07 - p * 0.7;
      group.current.position.x = state.pointer.x * 0.08;
    }
  });

  return (
    <group ref={group} rotation={[-0.46, 0, 0]}>
      <BananaLeafPlate />

      {/* rice mound, centre-left */}
      <FoodMound
        position={[-0.66, 0.15, -0.02]}
        scale={[0.58, 0.18, 0.52]}
        color="#efe4cc"
        roughness={0.96}
      />
      {/* ghee */}
      <mesh position={[-0.66, 0.31, -0.02]} scale={[0.15, 0.03, 0.13]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial
          color="#e8b95a"
          roughness={0.2}
          metalness={0.35}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* curry leaves */}
      {[
        [-0.5, 0.3, 0.12],
        [-0.62, 0.31, -0.14],
        [-0.78, 0.29, 0.08],
      ].map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, i * 1.1, 0.3]} scale={[0.075, 0.012, 0.035]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#1d4a24" roughness={0.55} />
        </mesh>
      ))}

      {/* curries around the rim */}
      <Bowl
        position={[0.72, 0.1, 0.34]}
        radius={0.36}
        height={0.16}
        color="#c9a86a"
        fill="#a8421f"
      />
      <Bowl
        position={[0.62, 0.1, -0.72]}
        radius={0.3}
        height={0.14}
        color="#d5bd84"
        fill="#f2efe3"
      />
      <Bowl
        position={[-0.28, 0.1, 0.82]}
        radius={0.32}
        height={0.15}
        color="#c9a86a"
        fill="#3f6f36"
      />
      <Bowl
        position={[-1.24, 0.1, 0.44]}
        radius={0.28}
        height={0.13}
        color="#d5bd84"
        fill="#b07a3f"
      />
      <Bowl
        position={[1.26, 0.1, -0.28]}
        radius={0.26}
        height={0.13}
        color="#c9a86a"
        fill="#8f3b1b"
      />

      {/* sweets */}
      <FoodMound
        position={[0.24, 0.11, -1.14]}
        scale={[0.19, 0.13, 0.19]}
        color="#d47c2f"
        roughness={0.32}
        metalness={0.18}
      />
      <FoodMound
        position={[0.52, 0.1, -1.0]}
        scale={[0.14, 0.1, 0.14]}
        color="#e8b95a"
        roughness={0.28}
        metalness={0.22}
      />

      {/* pappad */}
      <mesh position={[-0.85, 0.09, -1.05]} rotation={[0.04, 0.5, 0.04]}>
        <cylinderGeometry args={[0.36, 0.37, 0.018, 44]} />
        <meshStandardMaterial
          color="#f2dcab"
          roughness={0.55}
          metalness={0.05}
          envMapIntensity={0.6}
        />
      </mesh>

      <GoldDust />
    </group>
  );
}

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function ThaliScene({ progress, className = "" }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idle =
      window.requestIdleCallback ??
      ((cb) => window.setTimeout(cb, 700));
    const id = idle(() => setReady(true));
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      {ready && (
        <WebGLBoundary>
          <Canvas
            dpr={[1, 1.6]}
            camera={{ position: [0.25, 2.9, 4.85], fov: 41 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.05;
            }}
          >
            <Suspense fallback={null}>
              <StudioEnvironment />
              <ambientLight intensity={0.55} />
              <directionalLight position={[4, 6, 3]} intensity={2.1} color="#fff3d6" />
              <directionalLight position={[-5, 3, -2]} intensity={0.9} color="#8fd0a8" />
              <pointLight position={[0, -2, 2]} intensity={6} color={GOLD} distance={7} />
              <Thali progress={progress} />
            </Suspense>
          </Canvas>
        </WebGLBoundary>
      )}
    </div>
  );
}
