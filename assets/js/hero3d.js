import * as THREE from "three";

const stage = document.getElementById("stage3d");
const canvas = document.getElementById("gl");

if (!stage || !canvas) {
  throw new Error("3D stage missing");
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
} catch (e) {
  stage.classList.add("no-webgl");
  throw e;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 0.6, 9);

const group = new THREE.Group();
scene.add(group);

const core = new THREE.Mesh(
  new THREE.IcosahedronGeometry(2.1, 1),
  new THREE.MeshStandardMaterial({ color: 0x282e7f, metalness: 0.55, roughness: 0.28, flatShading: true })
);
group.add(core);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(3.1, 0.09, 16, 120),
  new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.9, roughness: 0.25 })
);
ring.rotation.x = Math.PI / 2.4;
group.add(ring);

const ring2 = ring.clone();
ring2.scale.setScalar(1.28);
ring2.rotation.x = Math.PI / 1.9;
ring2.material = ring.material.clone();
ring2.material.color.set(0x5560c4);
group.add(ring2);

const coinGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.16, 48);
const coinMat = new THREE.MeshStandardMaterial({ color: 0xe8b93a, metalness: 0.95, roughness: 0.2 });
[-1.15, 1.15].forEach((y, i) => {
  const coin = new THREE.Mesh(coinGeo, coinMat);
  coin.position.y = y;
  coin.rotation.x = i === 0 ? 0.35 : -0.35;
  coin.userData.spin = i === 0 ? 0.4 : -0.4;
  group.add(coin);
});

const particleCount = 420;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  const r = 4.2 + Math.random() * 3.4;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  positions[i * 3 + 2] = r * Math.cos(phi) * 0.6;
}
const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const particles = new THREE.Points(
  particleGeo,
  new THREE.PointsMaterial({ color: 0x9aa2f0, size: 0.05, transparent: true, opacity: 0.85 })
);
scene.add(particles);

scene.add(new THREE.AmbientLight(0xffffff, 0.75));
const key = new THREE.DirectionalLight(0xfff3d6, 1.6);
key.position.set(5, 6, 7);
scene.add(key);
const fill = new THREE.PointLight(0x5560c4, 30, 30);
fill.position.set(-6, -3, 4);
scene.add(fill);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resize() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);
resize();

let dragging = false;
let lastX = 0;
let lastY = 0;
let velX = 0.004;
let velY = 0.002;
let targetRotY = 0;
let targetRotX = 0;

canvas.addEventListener("pointerdown", e => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", e => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  targetRotY += dx * 0.008;
  targetRotX += dy * 0.005;
  velX = dx * 0.0006;
  velY = dy * 0.0004;
});
canvas.addEventListener("pointerup", () => { dragging = false; });
canvas.addEventListener("pointercancel", () => { dragging = false; });

canvas.style.cursor = "grab";
canvas.addEventListener("pointerdown", () => { canvas.style.cursor = "grabbing"; });
canvas.addEventListener("pointerup", () => { canvas.style.cursor = "grab"; });

stage.addEventListener("mousemove", e => {
  if (dragging) return;
  const rect = stage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  camera.position.x += (nx * 1.1 - camera.position.x) * 0.04;
  camera.position.y += (0.6 - ny * 0.8 - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);
});

function tick(t) {
  if (!dragging) {
    targetRotY += velX + 0.0035;
    targetRotX += velY * 0.4;
    velX *= 0.96;
    velY *= 0.96;
  }
  group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
  group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
  group.rotation.x = Math.max(-0.6, Math.min(0.6, group.rotation.x));
  core.rotation.y = t * 0.0004;
  core.rotation.x = t * 0.00025;
  ring.rotation.z = t * 0.0003;
  ring2.rotation.z = -t * 0.00022;
  particles.rotation.y = t * 0.00006;
  group.children.forEach(c => {
    if (c.userData.spin) {
      c.rotation.z += c.userData.spin * 0.01;
      c.position.y += Math.sin(t * 0.001 + c.position.x) * 0.0012;
    }
  });
  renderer.render(scene, camera);
  if (!reduced) requestAnimationFrame(tick);
}

stage.classList.add("webgl-ok");
if (reduced) {
  renderer.render(scene, camera);
} else {
  requestAnimationFrame(tick);
}
