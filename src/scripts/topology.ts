import type { BufferGeometry, LineBasicMaterial, WebGLRenderer } from "three";

export type TopologyVariant = "active" | "broken";

const NODES: [number, number, number][] = [
  [-5.2, -0.6, -0.4],
  [-4.1, 0.9, 0.3],
  [-3.4, -1.1, 0.7],
  [-2.6, 0.2, -0.8],
  [-1.9, 1.2, 0.1],
  [-1.3, -0.7, 0.9],
  [-0.4, 0.5, -0.5],
  [0.5, -1.0, 0.2],
  [1.1, 0.9, 0.6],
  [2.0, -0.3, -0.7],
  [2.8, 1.1, 0.2],
  [3.5, -0.9, 0.5],
  [4.3, 0.3, -0.4],
  [5.1, -0.5, 0.1],
  [-0.9, -1.3, -0.9],
  [1.8, 0.0, 1.0],
];

const EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5], [3, 6],
  [4, 6], [5, 7], [5, 14], [6, 7], [6, 8], [7, 9], [7, 14],
  [8, 9], [8, 10], [8, 15], [9, 11], [9, 15], [10, 12], [11, 12], [11, 13], [12, 13],
];

const SIGNAL_PATH = [0, 3, 6, 8, 10, 12, 13];
const MAX_X = 5.2;

export async function mountTopology(
  host: HTMLElement,
  variant: TopologyVariant,
): Promise<() => void> {
  const THREE = await import("three");
  const canvas = document.createElement("canvas");
  canvas.className = "topology-band__canvas";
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
    host.classList.add("topology-band--fallback");
    return () => {};
  }

  host.appendChild(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(0, 0, 20);

  const graph = new THREE.Group();
  scene.add(graph);

  const points = NODES.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  if (variant === "broken") {
    points[13].x += 0.7;
    points[13].y += 0.45;
  }

  const colorOf = (token: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(token).trim() || "#888888";

  const linePositions: number[] = [];
  const signalPositions: number[] = [];
  for (const [a, b] of EDGES) {
    if (variant === "broken" && a === 12 && b === 13) continue;
    const isSignalEdge =
      variant === "active" && SIGNAL_PATH.some((n, i) => n === a && SIGNAL_PATH[i + 1] === b);
    const target = isSignalEdge ? signalPositions : linePositions;
    target.push(...points[a].toArray(), ...points[b].toArray());
  }

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.85 });
  graph.add(new THREE.LineSegments(lineGeometry, lineMaterial));

  let signalEdgeGeometry: BufferGeometry | null = null;
  let signalEdgeMaterial: LineBasicMaterial | null = null;
  if (signalPositions.length) {
    signalEdgeGeometry = new THREE.BufferGeometry();
    signalEdgeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(signalPositions, 3));
    signalEdgeMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5 });
    graph.add(new THREE.LineSegments(signalEdgeGeometry, signalEdgeMaterial));
  }

  const nodeGeometry = new THREE.BufferGeometry();
  nodeGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(points.flatMap((p) => p.toArray()), 3),
  );
  const nodeMaterial = new THREE.PointsMaterial({
    size: 0.075,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.8,
  });
  graph.add(new THREE.Points(nodeGeometry, nodeMaterial));

  const signalGeometry = new THREE.SphereGeometry(0.085, 12, 12);
  const signalMaterial = new THREE.MeshBasicMaterial({ transparent: true });
  const signal = new THREE.Mesh(signalGeometry, signalMaterial);
  const signalSegments = SIGNAL_PATH.map((i) => points[i]);
  if (variant === "broken") signal.position.copy(points[13]);
  else signal.position.copy(signalSegments[0]);
  graph.add(signal);

  const applyTheme = () => {
    lineMaterial.color.set(colorOf("--line-strong"));
    nodeMaterial.color.set(colorOf("--ink-muted"));
    signalMaterial.color.set(colorOf("--signal"));
    signalEdgeMaterial?.color.set(colorOf("--signal"));
  };
  applyTheme();

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = width < 640 ? 2.2 : 1.7;
    const halfWidth = halfHeight * aspect;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    graph.scale.x = Math.min(1, (halfWidth * 0.86) / MAX_X);
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  };
  resize();

  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const reduceMotion = media.matches;
  let raf = 0;
  let visible = true;
  let pointerX = 0;
  let pointerY = 0;
  let currentX = 0;
  let currentY = 0;
  const startTime = performance.now();

  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onPointerLeave = () => {
    pointerX = 0;
    pointerY = 0;
  };

  const renderFrame = () => {
    const elapsed = (performance.now() - startTime) / 1000;
    graph.rotation.y = Math.sin(elapsed * 0.08) * 0.12;
    graph.rotation.x = -0.05 + Math.sin(elapsed * 0.05) * 0.03;
    currentX += (pointerX * 0.18 - currentX) * 0.04;
    currentY += (-pointerY * 0.1 - currentY) * 0.04;
    graph.position.x = currentX;
    graph.position.y = currentY;

    if (variant === "active") {
      const progress = (elapsed * 0.32) % (signalSegments.length - 1);
      const index = Math.floor(progress);
      const t = progress - index;
      signal.position.lerpVectors(signalSegments[index], signalSegments[index + 1], t);
    }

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

  const onVisibility = () => (document.hidden ? stop() : start());
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const viewObserver = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start();
      else stop();
    },
    { rootMargin: "80px" },
  );
  viewObserver.observe(host);

  if (reduceMotion) {
    renderFrame();
  } else {
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    start();
  }

  let destroyed = false;
  return () => {
    if (destroyed) return;
    destroyed = true;
    stop();
    host.removeEventListener("pointermove", onPointerMove);
    host.removeEventListener("pointerleave", onPointerLeave);
    document.removeEventListener("visibilitychange", onVisibility);
    themeObserver.disconnect();
    resizeObserver.disconnect();
    viewObserver.disconnect();
    lineGeometry.dispose();
    lineMaterial.dispose();
    signalEdgeGeometry?.dispose();
    signalEdgeMaterial?.dispose();
    nodeGeometry.dispose();
    nodeMaterial.dispose();
    signalGeometry.dispose();
    signalMaterial.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
