import type { BufferGeometry, MeshBasicMaterial, WebGLRenderer } from "three";

type Role =
  | "bed"
  | "wall"
  | "detail"
  | "ink"
  | "accent"
  | "water"
  | "moss"
  | "lawn"
  | "flagRed"
  | "flagWhite"
  | "neon";

type Block = [x: number, y: number, z: number, sx?: number, sy?: number, sz?: number];

const TOKEN: Record<Role, string> = {
  bed: "--line",
  wall: "--line-strong",
  detail: "--ink-muted",
  ink: "--ink",
  accent: "--signal",
  water: "--signal-soft",
  moss: "--moss",
  lawn: "--moss-soft",
  flagRed: "--flag-red",
  flagWhite: "--flag-white",
  neon: "--neon",
};

const UNIT = 0.115;
const BLOCK = 0.11;
const blocks: Record<Role, Block[]> = {
  bed: [],
  wall: [],
  detail: [],
  ink: [],
  accent: [],
  water: [],
  moss: [],
  lawn: [],
  flagRed: [],
  flagWhite: [],
  neon: [],
};

const add = (role: Role, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) =>
  blocks[role].push([x, y, z, sx, sy, sz]);
const px = (x: number) => x - 8.5;
const pz = (z: number) => z - 5;

for (let x = 1; x <= 16; x++) {
  for (let z = 1; z <= 9; z++) {
    if ((x === 1 && z === 1) || (x === 16 && z === 9)) continue;
    add("bed", px(x), -0.5, pz(z));
  }
}
for (let x = 2; x <= 15; x += 2) add("bed", px(x), -1, 0.5);
for (let z = 2; z <= 8; z += 2) add("bed", 8, -1, pz(z));

for (let x = 2; x <= 5; x++) {
  for (let z = 1; z <= 3; z++) {
    const corner = (x === 2 || x === 5) && (z === 1 || z === 3);
    add(corner ? "wall" : "bed", px(x), 1, pz(z));
    add(corner ? "wall" : "bed", px(x), 2, pz(z));
    add(corner ? "wall" : "bed", px(x), 3, pz(z));
  }
}
add("ink", px(3), 1, pz(3), 0.8, 1.6, 0.15);
add("ink", px(3), 2, pz(3), 0.8, 1.6, 0.15);
add("accent", px(4), 2, pz(3), 0.7, 0.7, 0.15);
add("water", px(2), 2, pz(3), 0.7, 0.7, 0.15);
for (let x = 1; x <= 6; x++) {
  for (let z = 1; z <= 4; z++) add("detail", px(x), 4, pz(z));
}
for (let x = 2; x <= 5; x++) {
  for (let z = 1; z <= 3; z++) add("detail", px(x), 5, pz(z));
}
add("detail", px(3), 6, pz(2));
add("detail", px(4), 6, pz(2));
add("wall", px(5), 5, pz(1));
add("wall", px(5), 6, pz(1));
add("wall", px(3), 0, pz(4), 1.4, 0.25, 0.7);

add("wall", px(7), 0, pz(2), 0.7, 0.25, 0.7);
add("ink", px(7), 1, pz(2), 0.22, 1.9, 0.22);
for (let y = 2; y <= 8; y++) add("ink", px(7), y, pz(2), 0.22, 1.9, 0.22);
for (let x = 7.5; x <= 10.5; x += 1) {
  add("flagRed", px(x), 8.2, pz(2), 1.05, 0.95, 0.18);
  add("flagWhite", px(x), 7.25, pz(2), 1.05, 0.95, 0.18);
}

for (let y = 1; y <= 3; y++) add("detail", px(13.5), y, pz(3), 0.45, 1, 0.45);
for (let x = 12.5; x <= 14.5; x++) {
  for (let z = 2; z <= 4; z++) add("moss", px(x), 3.5, pz(z));
}
for (let x = 12; x <= 15; x++) {
  for (let z = 2; z <= 4; z++) {
    if ((x === 12 || x === 15) && z === 2) continue;
    add("moss", px(x), 4.5, pz(z));
  }
}
for (let x = 13; x <= 14; x++) add("moss", px(x), 5.5, pz(3));
for (const [x, y, z] of [
  [12.4, 3.9, 4.5], [13.5, 4.2, 4.5], [14.6, 3.9, 4.5],
  [12, 4.9, 3], [15, 4.9, 3], [13.5, 5.9, 3.5],
  [12.5, 4.9, 2], [14.5, 4.9, 2], [13, 3.8, 4.5],
  [14, 5.6, 3.5], [12, 4.2, 3.5], [15, 4.2, 3.5],
]) {
  add("neon", px(x), y, pz(z), 0.42, 0.42, 0.42);
}
add("flagWhite", px(13.5), 3.7, pz(4.5), 0.25, 0.25, 0.25);
add("flagWhite", px(14.5), 5.6, pz(3.5), 0.25, 0.25, 0.25);

const planter = (x1: number, x2: number, z1: number, z2: number) => {
  for (let x = x1; x <= x2; x++) {
    for (let z = z1; z <= z2; z++) {
      const edge = x === x1 || x === x2 || z === z1 || z === z2;
      add(edge ? "wall" : "bed", px(x), 0, pz(z));
    }
  }
};

planter(3, 6, 6, 8);
for (let i = 1; i <= 3; i++) add("moss", px(4), i, pz(7));
add("moss", px(4) - 0.65, 1.5, pz(7), 0.8, 0.45, 0.65);
add("moss", px(4) + 0.65, 2.4, pz(7), 0.8, 0.45, 0.65);
for (const [x, z] of [[4, 7], [3.25, 7], [4.75, 7], [4, 6.25], [4, 7.75]]) {
  add("accent", px(x), 4, pz(z), 0.6, 0.6, 0.6);
}
add("ink", px(4), 4.15, pz(7), 0.4, 0.4, 0.4);
for (let i = 1; i <= 2; i++) add("moss", px(6), i, pz(7));
add("moss", px(6) - 0.6, 1.4, pz(7), 0.7, 0.4, 0.6);
for (const [x, z] of [[6, 7], [5.3, 7], [6.7, 7], [6, 6.3], [6, 7.7]]) {
  add("moss", px(x), 3, pz(z), 0.75, 0.75, 0.75);
}
add("accent", px(6), 3.15, pz(7), 0.4, 0.4, 0.4);
planter(8, 11, 6, 8);
for (const x of [8.7, 9.7, 10.7]) {
  for (const z of [6.7, 7.7]) {
    add("moss", px(x), 1, pz(z), 0.55, 0.9, 0.55);
    add("moss", px(x) - 0.35, 1.4, pz(z), 0.45, 0.35, 0.45);
    add("moss", px(x) + 0.35, 1.4, pz(z), 0.45, 0.35, 0.45);
  }
}

planter(13, 15, 6, 8);
for (let x = 13; x <= 15; x++) {
  for (let z = 6; z <= 7; z++) add("water", px(x), 0, pz(z), 1, 0.25, 1);
}
add("lawn", px(14), 0.2, pz(6.5), 0.7, 0.15, 0.7);
add("accent", px(14.6), 0.25, pz(7), 0.35, 0.15, 0.35);
add("wall", px(15), 1, pz(8), 0.9, 0.7, 0.9);
add("wall", px(14), 1, pz(8), 0.6, 0.4, 0.6);

for (let x = 11; x <= 15; x++) {
  for (let z = 1; z <= 4; z++) add("lawn", px(x), 0, pz(z));
}
for (const [x, z] of [[11, 3], [15, 4]]) {
  add("wall", px(x), 1, pz(z), 0.45, 0.9, 0.45);
  add("detail", px(x), 1.7, pz(z), 1, 0.45, 1);
}

for (const x of [9, 11]) {
  add("wall", px(x), 1, pz(1), 0.3, 1.9, 0.3);
  add("wall", px(x), 2, pz(1), 0.3, 1.9, 0.3);
  add("moss", px(x) + 0.3, 1.6, pz(1), 0.5, 0.5, 0.5);
}
add("wall", 10 - 8.5, 3, pz(1), 3, 0.25, 0.35);
add("moss", 9.5 - 8.5, 3.3, pz(1), 0.8, 0.45, 0.55);
add("moss", 10.5 - 8.5, 3.3, pz(1), 0.8, 0.45, 0.55);
add("accent", 10 - 8.5, 3.6, pz(1), 0.55, 0.55, 0.55);

for (const [x, z] of [[5, 4], [6, 4], [7, 4], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5]]) {
  add("wall", px(x), 0, pz(z), 0.8, 0.2, 0.8);
}

const LOGO_PALETTES: Record<"light" | "dark", Record<string, string>> = {
  light: { K: "#1b1d20", W: "#f7f5f0", O: "#e8892b", B: "#2496ed", R: "#f05032", L: "#faf8f4" },
  dark: { K: "#1b1d20", W: "#f7f5f0", O: "#f0a04b", B: "#4fb3ff", R: "#ff7357", L: "#e6e3dc" },
};

const LOGO_ART: Record<"tux" | "docker", string[]> = {
  tux: [
    ".....KKKKKK.....",
    "....KKKKKKKK....",
    "...KKWWWWWWKK...",
    "...KWWKKKKWWK...",
    "...KWWKKKKWWK...",
    "...KKWWWWWWKK...",
    "..KKKKWWWWKKKK..",
    ".KKKKKWWWWKKKKK.",
    ".KKKKWWWWWWKKKK.",
    "..KKKWWWWWWKKK..",
    "..KKKWWWWWWKKK..",
    "...KKWWWWWWKK...",
    "...KKKKKKKKKK...",
    "....KKK..KKK....",
    "...OOOO..OOOO...",
    "..OOOOO..OOOOO..",
  ],
  docker: [
    "................",
    "....BB..BB..BB..",
    "....BB..BB..BB..",
    "....BBBBBBBBBB..",
    "..BBBBBBBBBBBB..",
    ".BBBBBBBBBBBBBB.",
    "BBBBBBBBBBBBBBBB",
    "BBBWWBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    ".BBBBBBBBBBBBBB.",
    "..BBBBBBBBBBBB..",
    "....BBBBBBBB....",
    "................",
    "..BB..BB..BB..BB",
    "................",
    "................",
  ],
};

for (const [x, z] of [[2.5, 8.5], [8, 8.2], [12.5, 8.2]]) {
  add("wall", px(x), 1, pz(z), 0.35, 1.3, 0.35);
}

const motes: Block[] = [
  [6 - 8.5, 6.5, 2 - 5],
  [14 - 8.5, 6.2, 3 - 5],
];
const butterflies: Block[] = [
  [5 - 8.5, 5.6, 7 - 5],
  [5 - 8.5, 5.6, 7 - 5],
];

export async function mountGarden(host: HTMLElement): Promise<() => void> {
  const THREE = await import("three");
  const canvas = document.createElement("canvas");
  canvas.className = "digital-garden__canvas";
  canvas.setAttribute("aria-hidden", "true");

  let renderer: WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
  } catch {
    canvas.remove();
    host.classList.add("digital-garden--fallback");
    return () => {};
  }

  host.appendChild(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(5, 3.4, 6.5);
  camera.lookAt(0, 0.05, 0);

  const garden = new THREE.Group();
  scene.add(garden);

  const colorOf = (token: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(token).trim() || "#888888";

  const dummy = new THREE.Object3D();
  const roles = Object.keys(TOKEN) as Role[];
  const geometries = new Map<Role, BufferGeometry>();
  const materials = new Map<Role, MeshBasicMaterial>();

  const applyTheme = () => {
    const paper = new THREE.Color(colorOf("--paper"));
    for (const role of roles) {
      const geometry = geometries.get(role);
      if (!geometry) continue;
      const base = new THREE.Color(colorOf(TOKEN[role]));
      const faceColors = [
        base.clone().lerp(paper, 0.1),
        base,
        base.clone().multiplyScalar(0.82),
      ];
      const colors = new Float32Array(24 * 3);
      for (let face = 0; face < 6; face++) {
        const c = faceColors[face < 2 ? 0 : face < 4 ? 1 : 2];
        for (let vertex = 0; vertex < 4; vertex++) {
          const offset = (face * 4 + vertex) * 3;
          colors[offset] = c.r;
          colors[offset + 1] = c.g;
          colors[offset + 2] = c.b;
        }
      }
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    }
  };

  for (const role of roles) {
    geometries.set(role, new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK));
    materials.set(role, new THREE.MeshBasicMaterial({ vertexColors: true }));
  }
  applyTheme();

  for (const role of roles) {
    const geometry = geometries.get(role)!;
    const material = materials.get(role)!;
    const items = blocks[role];
    const mesh = new THREE.InstancedMesh(geometry, material, items.length);
    items.forEach(([x, y, z, sx = 1, sy = 1, sz = 1], index) => {
      dummy.position.set(x * UNIT, (y + 0.5) * UNIT, z * UNIT);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    garden.add(mesh);
  }

  const moteGeometry = new THREE.BoxGeometry(BLOCK * 0.6, BLOCK * 0.6, BLOCK * 0.6);
  const moteMaterial = new THREE.MeshBasicMaterial();
  moteMaterial.color.set(colorOf("--signal"));
  const moteMesh = new THREE.InstancedMesh(moteGeometry, moteMaterial, motes.length);
  garden.add(moteMesh);

  const butterflyGeometry = new THREE.BoxGeometry(BLOCK * 0.8, BLOCK * 0.6, BLOCK * 0.25);
  const butterflyMaterial = new THREE.MeshBasicMaterial();
  butterflyMaterial.color.set(colorOf("--signal"));
  const butterflyMesh = new THREE.InstancedMesh(
    butterflyGeometry,
    butterflyMaterial,
    butterflies.length,
  );
  garden.add(butterflyMesh);

  const logoPixel = 0.026;
  const logoDepth = 0.055;
  const logoGeometries: BufferGeometry[] = [];
  const logoMaterials = new Map<string, MeshBasicMaterial>();
  const logoPalette = () =>
    LOGO_PALETTES[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];

  const makeLogoBoxGeometry = () => {
    const geometry = new THREE.BoxGeometry(
      logoPixel * 0.96,
      logoPixel * 0.96,
      logoDepth,
    );
    const shades = [1, 0.92, 0.72];
    const colors = new Float32Array(24 * 3);
    for (let face = 0; face < 6; face++) {
      const shade = shades[face < 2 ? 0 : face < 4 ? 1 : 2];
      for (let vertex = 0; vertex < 4; vertex++) {
        const offset = (face * 4 + vertex) * 3;
        colors[offset] = shade;
        colors[offset + 1] = shade;
        colors[offset + 2] = shade;
      }
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    logoGeometries.push(geometry);
    return geometry;
  };

  const logoPixels = (kind: "tux" | "docker" | "git"): [number, number, string][] => {
    if (kind === "git") {
      const seen = new Set<string>();
      const out: [number, number, string][] = [];
      const put = (gx: number, gy: number) => {
        const key = `${gx},${gy}`;
        if (!seen.has(key)) {
          seen.add(key);
          out.push([gx, gy, "R"]);
        }
      };
      for (let gx = 0; gx < 16; gx++) {
        for (let gy = 0; gy < 16; gy++) {
          if (Math.abs(gx - 8) + Math.abs(gy - 8) === 6) put(gx, gy);
        }
      }
      for (const [cx, cy] of [[5, 5], [11, 5], [8, 11]]) {
        for (let gx = cx - 2; gx <= cx + 2; gx++) {
          for (let gy = cy - 2; gy <= cy + 2; gy++) {
            if ((gx - cx) ** 2 + (gy - cy) ** 2 <= 4) put(gx, gy);
          }
        }
      }
      return out;
    }
    const pixels = LOGO_ART[kind].flatMap((row, gy) =>
      [...row].flatMap((ch, gx) => (ch === "." ? [] : [[gx, gy, ch] as [number, number, string]])),
    );
    if (kind === "tux") {
      const filled = new Set(pixels.map(([gx, gy]) => `${gx},${gy}`));
      const outline = new Set<string>();
      for (const [gx, gy] of pixels) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = gx + dx;
          const ny = gy + dy;
          const key = `${nx},${ny}`;
          if (nx >= 0 && nx < 16 && ny >= 0 && ny < 16 && !filled.has(key)) outline.add(key);
        }
      }
      for (const key of outline) {
        const [gx, gy] = key.split(",").map(Number);
        pixels.push([gx, gy, "L"]);
      }
    }
    return pixels;
  };

  const build3DLogo = (
    kind: "tux" | "docker" | "git",
    x: number,
    y: number,
    z: number,
  ) => {
    const group = new THREE.Group();
    group.position.set(x * UNIT, y * UNIT, z * UNIT);
    const geometry = makeLogoBoxGeometry();
    const byKey = new Map<string, [number, number][]>();
    for (const [gx, gy, key] of logoPixels(kind)) {
      const list = byKey.get(key) ?? [];
      list.push([gx, gy]);
      byKey.set(key, list);
    }
    for (const [key, points] of byKey) {
      let material = logoMaterials.get(key);
      if (!material) {
        material = new THREE.MeshBasicMaterial({ vertexColors: true });
        material.color.set(logoPalette()[key]);
        logoMaterials.set(key, material);
      }
      const mesh = new THREE.InstancedMesh(geometry, material, points.length);
      points.forEach(([gx, gy], index) => {
        dummy.position.set((gx - 7.5) * logoPixel, (7.5 - gy) * logoPixel, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      group.add(mesh);
    }
    garden.add(group);
  };

  const refreshLogos = () => {
    logoMaterials.forEach((material, key) => material.color.set(logoPalette()[key]));
  };

  build3DLogo("tux", px(2.5), 3.6, pz(8.5));
  build3DLogo("git", px(8), 3.5, pz(8.2));
  build3DLogo("docker", px(12.5), 3.6, pz(8.2));

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    const halfHeight = width < 640 ? 1.28 : 1.1;
    const halfWidth = halfHeight * (width / height);
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  };
  resize();

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let visible = true;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let yaw = 0;
  let pitch = 0;
  let velocityYaw = 0;
  let velocityPitch = 0;
  let lastInteraction = 0;
  const startTime = performance.now();

  const renderFrame = () => {
    const elapsed = (performance.now() - startTime) / 1000;
    if (!reduceMotion) {
      if (!dragging) {
        yaw += velocityYaw;
        pitch = Math.max(-0.42, Math.min(0.42, pitch + velocityPitch));
        velocityYaw *= 0.93;
        velocityPitch *= 0.93;
        if (performance.now() - lastInteraction > 3500) {
          yaw += Math.sin(elapsed * 0.08) * 0.0008;
        }
      }
    }

    garden.rotation.y = yaw;
    garden.rotation.x = pitch;
    garden.rotation.z = reduceMotion ? 0 : Math.sin(elapsed * 0.05) * 0.01;

    motes.forEach(([x, y, z], index) => {
      dummy.position.set(
        x * UNIT,
        (y + (reduceMotion ? 0 : Math.sin(elapsed * 0.7 + index) * 0.16)) * UNIT,
        z * UNIT,
      );
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      moteMesh.setMatrixAt(index, dummy.matrix);
    });
    moteMesh.instanceMatrix.needsUpdate = true;

    butterflies.forEach(([x, y, z], index) => {
      const side = index % 2 === 0 ? -0.12 : 0.12;
      dummy.position.set(
        (x + (reduceMotion ? 0 : Math.sin(elapsed * 1.1 + index) * 0.12) + side) * UNIT,
        (y + (reduceMotion ? 0 : Math.cos(elapsed * 1.4 + index) * 0.1)) * UNIT,
        z * UNIT,
      );
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      butterflyMesh.setMatrixAt(index, dummy.matrix);
    });
    butterflyMesh.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
  };

  const tick = () => {
    raf = requestAnimationFrame(tick);
    renderFrame();
  };

  const start = () => {
    if (raf || reduceMotion || !visible || document.hidden) return;
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const requestFrame = () => {
    if (reduceMotion) renderFrame();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    velocityYaw = 0;
    velocityPitch = 0;
    lastInteraction = performance.now();
    host.classList.add("digital-garden--dragging");
    host.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    velocityYaw = dx * 0.008;
    yaw += velocityYaw;
    if (event.pointerType !== "touch") {
      velocityPitch = dy * 0.003;
      pitch = Math.max(-0.42, Math.min(0.42, pitch + velocityPitch));
    }
    lastInteraction = performance.now();
    requestFrame();
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove("digital-garden--dragging");
    host.releasePointerCapture?.(event.pointerId);
    lastInteraction = performance.now();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = 0.25;
    if (event.key === "ArrowLeft") yaw -= step;
    else if (event.key === "ArrowRight") yaw += step;
    else if (event.key === "ArrowUp") pitch = Math.max(-0.42, pitch - 0.12);
    else if (event.key === "ArrowDown") pitch = Math.min(0.42, pitch + 0.12);
    else if (event.key === "Home") {
      yaw = 0;
      pitch = 0;
    } else return;
    event.preventDefault();
    velocityYaw = 0;
    velocityPitch = 0;
    lastInteraction = performance.now();
    requestFrame();
  };

  const onVisibility = () => (document.hidden ? stop() : start());
  const themeObserver = new MutationObserver(() => {
    applyTheme();
    moteMaterial.color.set(colorOf("--signal"));
    butterflyMaterial.color.set(colorOf("--signal"));
    refreshLogos();
    requestFrame();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const viewObserver = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
      else stop();
    },
    { rootMargin: "80px" },
  );
  viewObserver.observe(host);

  host.addEventListener("pointerdown", onPointerDown);
  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerup", onPointerUp);
  host.addEventListener("pointercancel", onPointerUp);
  host.addEventListener("keydown", onKeyDown);

  if (reduceMotion) renderFrame();
  else {
    document.addEventListener("visibilitychange", onVisibility);
    start();
  }

  let destroyed = false;
  return () => {
    if (destroyed) return;
    destroyed = true;
    stop();
    host.removeEventListener("pointerdown", onPointerDown);
    host.removeEventListener("pointermove", onPointerMove);
    host.removeEventListener("pointerup", onPointerUp);
    host.removeEventListener("pointercancel", onPointerUp);
    host.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("visibilitychange", onVisibility);
    themeObserver.disconnect();
    resizeObserver.disconnect();
    viewObserver.disconnect();
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    moteGeometry.dispose();
    moteMaterial.dispose();
    butterflyGeometry.dispose();
    butterflyMaterial.dispose();
    logoGeometries.forEach((geometry) => geometry.dispose());
    logoMaterials.forEach((material) => material.dispose());
    renderer.dispose();
    canvas.remove();
  };
}
