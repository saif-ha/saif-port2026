"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { type Locale } from "../../content/site";
import { topologyPositions } from "../../content/topology";
const cyan = "#69d9ed";
function point(lat: number, lon: number, r = 1.8) {
  const a = (lat * Math.PI) / 180,
    b = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(a) * Math.sin(b),
    r * Math.sin(a),
    r * Math.cos(a) * Math.cos(b),
  );
}
function Label({
  text,
  position,
}: {
  text: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 96;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#c1f4fc";
    context.font = "40px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 384, 48);
    return new THREE.CanvasTexture(canvas);
  }, [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite position={position} scale={[2, 0.25, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}
function Globe() {
  const root = useRef<THREE.Group>(null);
  const dots = useRef<THREE.InstancedMesh>(null);
  const lines = useMemo(
    () =>
      [
        [40, -74],
        [51, -0.1],
        [35, 139],
        [-33, 18],
        [1, 104],
        [-23, -46],
      ].map(([a, b]) => {
        const from = point(a, b),
          to = point(36.8, 10.18);
        return new THREE.QuadraticBezierCurve3(
          from,
          from.clone().add(to).normalize().multiplyScalar(3.2),
          to,
        );
      }),
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock, pointer }) => {
    if (root.current) {
      root.current.rotation.y =
        Math.sin(clock.elapsedTime * 0.08) * 0.22 + pointer.x * 0.09;
      root.current.rotation.x = pointer.y * 0.04;
    }
    if (dots.current) {
      lines.forEach((curve, i) => {
        dummy.position.copy(
          curve.getPoint((clock.elapsedTime * 0.13 + i * 0.13) % 1),
        );
        dummy.updateMatrix();
        dots.current!.setMatrixAt(i, dummy.matrix);
      });
      dots.current.instanceMatrix.needsUpdate = true;
    }
  });
  const tunis = point(36.8, 10.18, 1.84);
  return (
    <group ref={root} rotation={[0, -0.12, -0.12]}>
      <mesh>
        <sphereGeometry args={[1.79, 48, 32]} />
        <meshStandardMaterial color="#08151b" roughness={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.81, 32, 18]} />
        <meshBasicMaterial
          color="#285564"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
      {lines.map((c, i) => (
        <Line
          key={i}
          points={c.getPoints(40)}
          color={cyan}
          lineWidth={1}
          transparent
          opacity={0.6}
        />
      ))}
      {lines.map((c, i) => (
        <mesh key={i} position={c.v0}>
          <sphereGeometry args={[0.028, 8, 8]} />
          <meshBasicMaterial color={cyan} />
        </mesh>
      ))}
      <instancedMesh ref={dots} args={[undefined, undefined, lines.length]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshBasicMaterial color="#d3faff" />
      </instancedMesh>
      <mesh position={tunis}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#d3faff" />
      </mesh>
      <mesh position={tunis}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshBasicMaterial color={cyan} transparent opacity={0.15} />
      </mesh>
      <Label text="Tunis" position={[tunis.x + 0.3, tunis.y + 0.13, tunis.z]} />
    </group>
  );
}
function Topology() {
  const { viewport } = useThree();
  return (
    <group>
      {topologyPositions.map(([x, y], i) => {
        const center: [number, number, number] = [
          (x / 100 - 0.5) * viewport.width,
          (0.5 - y / 100) * viewport.height,
          0,
        ];
        return (
          <group key={i}>
            <Line
              points={[[0, 0, 0], center]}
              color={cyan}
              lineWidth={2}
              transparent
              opacity={0.65}
            />
            <mesh position={center}>
              <icosahedronGeometry args={[0.16, 0]} />
              <meshBasicMaterial color={cyan} />
            </mesh>
          </group>
        );
      })}
      <mesh rotation={[0.2, 0.4, 0]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color={cyan} wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  );
}
function Shield() {
  const ref = useRef<THREE.Mesh>(null);
  const outline = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.65, 0.65);
    shape.lineTo(0, 0.85);
    shape.lineTo(0.65, 0.65);
    shape.lineTo(0.53, -0.15);
    shape.lineTo(0, -0.8);
    shape.lineTo(-0.53, -0.15);
    shape.closePath();
    return shape;
  }, []);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = window.scrollY * 0.002;
      ref.current.position.y = Math.sin(clock.elapsedTime) * 0.04;
      const s = 1 + Math.min(window.scrollY / 10000, 0.2);
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <extrudeGeometry
        args={[
          outline,
          {
            depth: 0.12,
            bevelEnabled: true,
            bevelSegments: 1,
            steps: 1,
            bevelSize: 0.04,
            bevelThickness: 0.04,
          },
        ]}
      />
      <meshStandardMaterial color={cyan} metalness={0.8} roughness={0.24} />
    </mesh>
  );
}
export default function WorldScene({
  mode,
  visible,
  onLost,
}: {
  mode: "globe" | "topology" | "shield";
  visible: boolean;
  lang: Locale;
  onSelect?: (s: string) => void;
  onLost: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 6.1], fov: 48 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          () => {
            if (gl.domElement.isConnected) onLost();
          },
          {
            once: true,
          },
        );
      }}
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[2, 3, 4]} intensity={3} color={cyan} />
      {mode === "globe" ? (
        <Globe />
      ) : mode === "topology" ? (
        <Topology />
      ) : (
        <Shield />
      )}
    </Canvas>
  );
}
