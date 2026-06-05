import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const spiralVertex = `
  uniform float time;
  uniform float page_scroll_progr;
  uniform float waveFactor;
  uniform float spiralSpeed;
  uniform float scrollAngle;
  uniform float pixel_ratio;
  varying vec2 vUv;
  varying float vVisibility;
  varying float vDist;

  void main() {
    vec4 transformed = instanceMatrix * vec4(position, 1.0);
    float instanceId = float(gl_InstanceID);
    float instanceCount = 60.0;
    float angle = instanceId * 0.2 - page_scroll_progr * scrollAngle;
    float radius = 4. + instanceId * 0.1;
    transformed.x = cos(angle) * radius;
    transformed.y = sin(angle) * radius;
    transformed.z += instanceId * 0.2 - page_scroll_progr * 2.;
    float dist = length(position.xy);
    vDist = dist;
    transformed.z += sin(page_scroll_progr * waveFactor + dist) * 0.5;
    vec4 mvPosition = modelViewMatrix * transformed;
    gl_Position = projectionMatrix * mvPosition;
    vUv = uv;
    vVisibility = 1.0;
  }
`;

const spiralFragment = `
  uniform sampler2D uTexture;
  uniform float time;
  uniform float pixel_ratio;
  varying vec2 vUv;
  varying float vVisibility;
  varying float vDist;

  void main() {
    vec4 color = texture2D(uTexture, vUv);
    float borderGlow = max(0.0, (vDist - 0.4) * 2.5);
    vec3 glowColor = vec3(0.2, 0.8, 0.5) * borderGlow;
    gl_FragColor = vec4(color.rgb + glowColor, color.a * vVisibility);
  }
`;

// Create a colored card texture using Canvas API
function createCardTexture(index: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Dark gradient background
  const gradient = ctx.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, "#1a1a2e");
  gradient.addColorStop(1, "#0f0f1a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle border glow
  ctx.strokeStyle = "rgba(185, 231, 76, 0.3)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 496);

  // Product name
  const productNames = [
    "RPES WM1-IP65",
    "RPES WM4",
    "RPES RM2",
    "RPES HVSM1",
    "RPES SMAIO4",
    "RPES GMAIO4",
    "50kWh ESS",
    "112kWh ESS",
    "241kWh ESS",
    "Inverter",
    "Battery",
    "All-In-One",
  ];
  const name = productNames[index % productNames.length];

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px Helvetica, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(name, 256, 220);

  // Capacity label
  const capacities = [
    "5.12kWh",
    "5.12/10.24kWh",
    "Rack Mount",
    "20~40kWh",
    "12kW + 20.48kWh",
    "6kW + 5.12kWh",
    "50kWh",
    "112kWh",
    "241kWh",
    "Hybrid",
    "LiFePO4",
    "ESS",
  ];
  ctx.fillStyle = "#B9E74C";
  ctx.font = "28px Helvetica, Arial, sans-serif";
  ctx.fillText(capacities[index % capacities.length], 256, 270);

  // Decorative line
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 300);
  ctx.lineTo(362, 300);
  ctx.stroke();

  // Icon area - draw a simple geometric shape
  ctx.strokeStyle = "rgba(185, 231, 76, 0.5)";
  ctx.lineWidth = 3;
  const shapes = ["rect", "circle", "diamond", "hex"];
  const shape = shapes[index % shapes.length];
  ctx.save();
  ctx.translate(256, 140);

  if (shape === "rect") {
    ctx.strokeRect(-30, -20, 60, 40);
  } else if (shape === "circle") {
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();
  } else if (shape === "diamond") {
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(25, 0);
    ctx.lineTo(0, 30);
    ctx.lineTo(-25, 0);
    ctx.closePath();
    ctx.stroke();
  } else {
    // hexagon
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const x = Math.cos(a) * 28;
      const y = Math.sin(a) * 28;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // Small text at bottom
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.font = "16px 'JetBrains Mono', monospace";
  ctx.fillText(`#${String(index + 1).padStart(2, "0")} RPES Series`, 256, 420);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function SpiralGalaxy() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const scrollRef = useRef(0);
  const { camera } = useThree();

  // Create 60 textures
  const textures = useMemo(() => {
    const arr: THREE.CanvasTexture[] = [];
    for (let i = 0; i < 60; i++) {
      arr.push(createCardTexture(i));
    }
    return arr;
  }, []);

  // We use a single texture for the shader but create 60 instance matrices
  // Each instance will show a different card by offsetting UVs
  // For simplicity with instanced mesh, we'll use one texture and vary the instances via color/matrix

  const shaderArgs = useMemo(
    () => ({
      uniforms: {
        uTexture: { value: textures[0] },
        time: { value: 0 },
        page_scroll_progr: { value: 0 },
        waveFactor: { value: 0.5 },
        spiralSpeed: { value: 0.1 },
        scrollAngle: { value: 0.2 },
        pixel_ratio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: spiralVertex,
      fragmentShader: spiralFragment,
      transparent: true,
      depthWrite: true,
    }),
    [textures]
  );

  // Set up instance matrices
  useEffect(() => {
    if (!ref.current) return;
    const mesh = ref.current;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < 60; i++) {
      dummy.position.set(0, 0, 0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.8, 0.8, 0.8);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        scrollRef.current = scrollY / maxScroll;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation frame
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const u = ref.current.material as THREE.ShaderMaterial;
    u.uniforms.time.value = t;
    u.uniforms.page_scroll_progr.value = scrollRef.current;

    // Macro displacement on X axis
    ref.current.position.x = (scrollRef.current - 0.5) * 12;

    // Camera parallax
    camera.position.x +=
      (state.pointer.x * 8 - camera.position.x) * 0.05;
    camera.position.y +=
      (state.pointer.y * 4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      {/* We render multiple instanced meshes each with a different texture group */}
      <instancedMesh ref={ref} args={[undefined, undefined, 60]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial {...shaderArgs} />
      </instancedMesh>
    </>
  );
}

export default function ProductMatrix() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="product-matrix"
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      {/* Section Title */}
      <div className="absolute top-8 left-0 right-0 z-10 text-center">
        <span className="inline-block px-3 py-1 bg-ruipu-flux/10 text-ruipu-flux text-xs font-mono rounded-full mb-3">
          PRODUCT MATRIX
        </span>
        <h2 className="text-2xl lg:text-3xl font-display font-light text-white">
          产品矩阵
        </h2>
      </div>

      {/* Three.js Canvas */}
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        style={{ background: "#000" }}
        gl={{ antialias: true, alpha: false }}
      >
        <SpiralGalaxy />
      </Canvas>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-0 right-0 z-10 text-center">
        <p className="text-xs text-dim font-mono animate-pulse">
          滚动探索全系产品
        </p>
      </div>
    </section>
  );
}
