"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const cyan = "#78e4ef";
function point(lat: number, lon: number, r = 1.8) {
  const a = (lat * Math.PI) / 180,
    b = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(a) * Math.sin(b),
    r * Math.sin(a),
    r * Math.cos(a) * Math.cos(b),
  );
}
function Lifecycle({
  onReady,
  onLost,
}: {
  onReady: () => void;
  onLost: () => void;
}) {
  const { gl } = useThree();
  const announced = useRef(false);
  useFrame(() => {
    if (!announced.current) {
      announced.current = true;
      onReady();
    }
  });
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.setAttribute("aria-hidden", "true");
    const lost = (event: Event) => {
      event.preventDefault();
      if (canvas.isConnected) onLost();
    };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, onLost]);
  return null;
}
function Globe() {
  const root = useRef<THREE.Group>(null);
  const packets = useRef<THREE.InstancedMesh>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const curves = useMemo(
    () =>
      [
        [40, -74],
        [51, -0.1],
        [35, 139],
        [-33, 18],
        [1, 104],
        [-23, -46],
      ].map(([lat, lon]) => {
        const start = point(lat, lon),
          end = point(36.8, 10.18);
        return new THREE.QuadraticBezierCurve3(
          start,
          start.clone().add(end).normalize().multiplyScalar(3.05),
          end,
        );
      }),
    [],
  );
  const grid = useMemo(() => {
    const vertices: number[] = [];
    const segment = (a: THREE.Vector3, b: THREE.Vector3) =>
      vertices.push(...a.toArray(), ...b.toArray());
    for (let lat = -60; lat <= 60; lat += 20)
      for (let lon = -180; lon < 180; lon += 6)
        segment(point(lat, lon, 1.81), point(lat, lon + 6, 1.81));
    for (let lon = -180; lon < 180; lon += 30)
      for (let lat = -90; lat < 90; lat += 6)
        segment(point(lat, lon, 1.81), point(lat + 6, lon, 1.81));
    return new Float32Array(vertices);
  }, []);
  const arcs = useMemo(
    () =>
      new Float32Array(
        curves.flatMap((curve) => {
          const points = curve.getPoints(48);
          return points
            .slice(1)
            .flatMap((p, i) => [...points[i].toArray(), ...p.toArray()]);
        }),
      ),
    [curves],
  );
  const rim = useMemo(
    () => ({
      uniforms: { tint: { value: new THREE.Color(cyan) } },
      vertexShader: `varying vec3 vNormal; varying vec3 vView;
    void main(){vec4 positionView=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vView=-positionView.xyz;gl_Position=projectionMatrix*positionView;}`,
      fragmentShader: `uniform vec3 tint; varying vec3 vNormal; varying vec3 vView;
    void main(){float edge=pow(1.0-max(dot(normalize(vNormal),normalize(vView)),0.0),3.5);gl_FragColor=vec4(tint,edge*0.38);}`,
    }),
    [],
  );
  useLayoutEffect(() => {
    curves.forEach((curve, i) => {
      dummy.position.copy(curve.v0);
      dummy.updateMatrix();
      nodes.current?.setMatrixAt(i, dummy.matrix);
    });
    if (nodes.current) nodes.current.instanceMatrix.needsUpdate = true;
  }, [curves, dummy]);
  useFrame(({ clock, pointer }, delta) => {
    if (root.current) {
      const easing = 1 - Math.exp(-delta * 2);
      root.current.rotation.y = THREE.MathUtils.lerp(
        root.current.rotation.y,
        Math.sin(clock.elapsedTime * 0.065) * 0.18 + pointer.x * 0.1,
        easing,
      );
      root.current.rotation.x = THREE.MathUtils.lerp(
        root.current.rotation.x,
        pointer.y * 0.045,
        easing,
      );
    }
    if (packets.current) {
      curves.forEach((curve, i) => {
        dummy.position.copy(
          curve.getPoint((clock.elapsedTime * 0.085 + i * 0.15) % 1),
        );
        dummy.updateMatrix();
        packets.current!.setMatrixAt(i, dummy.matrix);
      });
      packets.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group ref={root} rotation={[0, -0.12, -0.12]}>
      <mesh>
        <sphereGeometry args={[1.79, 48, 32]} />
        <meshStandardMaterial
          color="#102a38"
          metalness={0.28}
          roughness={0.62}
        />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[grid, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#5ba6b9" transparent opacity={0.35} />
      </lineSegments>
      <mesh scale={1.035}>
        <sphereGeometry args={[1.8, 40, 28]} />
        <shaderMaterial {...rim} transparent depthWrite={false} />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[arcs, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={cyan} transparent opacity={0.65} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[undefined, undefined, curves.length]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color={cyan} />
      </instancedMesh>
      <instancedMesh ref={packets} args={[undefined, undefined, curves.length]}>
        <sphereGeometry args={[0.028, 8, 8]} />
        <meshBasicMaterial color="#e5fcff" />
      </instancedMesh>
      <mesh position={point(36.8, 10.18, 1.84)}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshBasicMaterial color="#e5fcff" />
      </mesh>
      <mesh position={point(36.8, 10.18, 1.84)}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshBasicMaterial
          color={cyan}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
export default function GlobeScene({
  onReady,
  onLost,
}: {
  onReady: () => void;
  onLost: () => void;
}) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.1], fov: 48 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 2, 4]} intensity={2.8} color="#d8f6ff" />
      <directionalLight position={[-4, 1, -2]} intensity={3.2} color={cyan} />
      <Globe />
      <Lifecycle onReady={onReady} onLost={onLost} />
    </Canvas>
  );
}
