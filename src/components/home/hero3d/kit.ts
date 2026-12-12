// The stage's shared pieces, forked from the lab's play page (2026-12-charms-play/web/src/kit.js via
// 2026-12-finals-live/hero3d): one world unit is 100 of the hero section's px at z = 0.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

export const PX = 100;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const damp = (cur: number, target: number, lambda: number, dt: number) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const rad = (d: number) => (d * Math.PI) / 180;

/**
 * A photo studio to reflect: a dome bright above and dark below (so chrome reads as chrome on a white page), big soft
 * light cards for the long highlights, dark flags for contrast in the gloss.
 */
export function studioEnv(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  const dome = new THREE.SphereGeometry(60, 48, 24);
  const col: number[] = [];
  const top = new THREE.Color(1.05, 1.08, 1.16), mid = new THREE.Color(0.5, 0.55, 0.68), low = new THREE.Color(0.07, 0.08, 0.13);
  const p = dome.attributes.position, c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / 60;
    if (t > 0) c.copy(mid).lerp(top, Math.pow(t, 0.7));
    else c.copy(mid).lerp(low, Math.pow(-t, 0.55));
    col.push(c.r, c.g, c.b);
  }
  dome.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  s.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const card = (w: number, h: number, x: number, y: number, z: number, power: number, tint = 0xffffff) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  card(26, 18, -22, 24, 26, 9.0); // key: upper left, in front
  card(16, 30, 34, 6, 18, 3.0, 0xeef3ff); // fill: right
  card(40, 9, 4, 36, -6, 7.0); // top strip: the long highlight along upper edges
  card(12, 34, -36, -2, -14, 4.6, 0xf4f7ff); // rim: back left
  card(30, 8, 0, -34, 20, 0.9, 0xdfe8ff); // a little bounce from the floor
  card(12, 44, 22, 0, 34, 0.015, 0x000000); // flags
  card(16, 12, -8, -14, 36, 0.015, 0x000000);
  card(10, 30, -30, 4, 30, 0.015, 0x000000);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  disposeTree(s);
  return tex;
}

let loader: GLTFLoader | null = null;
/** The hero's models are meshopt-compressed (gltf-transform), so the loader carries the decoder. */
export function loadGLB(url: string): Promise<THREE.Group> {
  if (!loader) loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const l = loader;
  return new Promise((res, rej) => l.load(url, (g) => res(g.scene), undefined, rej));
}

const meshes = (root: THREE.Object3D, fn: (m: THREE.Mesh) => void) =>
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) fn(o as THREE.Mesh);
  });

/** The voxel look: glossy plastic under a clear coat; rings and pins are mirror chrome. */
export function tune(root: THREE.Object3D) {
  meshes(root, (o) => {
    const m = o.material as THREE.MeshPhysicalMaterial, n = m.name || "";
    if (n === "vox_candy_ring") {
      m.metalness = 1;
      m.roughness = 0.1;
      m.color.set(0xe9edf5);
      m.envMapIntensity = 1.5;
    } else if (n.startsWith("vox_fused")) {
      m.roughness = 0.22;
      m.clearcoat = 1;
      m.clearcoatRoughness = 0.05;
      m.envMapIntensity = 1.0;
    }
  });
  return root;
}

// the original candy charms (the play page's sign.js candyMat): glossy coloured plastic under a clear coat, chrome bails
const CANDY: Record<string, string> = {
  vy_blue: "#2A62F0", vy_blue_deep: "#143CC0", vy_sky: "#9DC2FF", vy_sky_deep: "#7FA9F5", vy_lemon: "#FFD23A", vy_bulb: "#FFD23A",
  vy_pink: "#FF4D9A", vy_mint: "#3FD98B", vy_coral: "#FF6A3D", vy_white: "#FBFBFD", vy_ink: "#141518",
};

/** Dresses a candy charm in the candy materials, one material per name (cache) for the whole bunch. */
export function dressCandy(root: THREE.Object3D, cache: Map<string, THREE.Material>) {
  const candyMat = (name: string) => {
    let m = cache.get(name);
    if (!m) {
      if (name === "vy_chrome" || name === "vy_steel") {
        m = new THREE.MeshStandardMaterial({ color: 0xe4e8ee, metalness: 1, roughness: name === "vy_chrome" ? 0.06 : 0.16 });
      } else {
        m = new THREE.MeshPhysicalMaterial({ color: CANDY[name] || "#cccccc", roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.02 });
      }
      cache.set(name, m);
    }
    return m;
  };
  meshes(root, (o) => {
    const old = o.material as THREE.Material;
    o.material = candyMat(old.name || "");
    if (old !== o.material) disposeMaterial(old);
  });
  return root;
}

/** Ball chains: every bead of every chain is one instanced draw call. */
export class Beads {
  readonly mesh: THREE.InstancedMesh;
  private n = 0;
  private readonly m = new THREE.Matrix4();
  constructor(
    scene: THREE.Scene,
    private readonly max = 2400,
    private readonly r = 0.034,
  ) {
    const mat = new THREE.MeshStandardMaterial({ color: 0xe9edf5, metalness: 1, roughness: 0.16, envMapIntensity: 1.5 });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), mat, max);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  begin() {
    this.n = 0;
  }
  /** Beads along the straight line a -> b (world), a fixed number so they do not pop as the chain moves. */
  line(ax: number, ay: number, az: number, bx: number, by: number, bz: number, count: number, r = this.r) {
    for (let i = 0; i < count && this.n < this.max; i++) {
      const t = (i + 0.5) / count;
      this.m.makeScale(r, r, r).setPosition(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t);
      this.mesh.setMatrixAt(this.n++, this.m);
    }
  }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// puts a unit cylinder (height 1 along Y, radius 1) between two points
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
export function span(mesh: THREE.Object3D, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number) {
  _a.set(ax, ay, az);
  _b.set(bx, by, bz);
  const len = _a.distanceTo(_b);
  mesh.position.copy(_a).add(_b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(_up, _b.sub(_a).normalize());
  mesh.scale.set(r, len, r);
}

function disposeMaterial(m: THREE.Material) {
  for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose();
  m.dispose();
}

/** Frees every geometry, material and texture under root (the GPU copies; the objects stay usable to the collector). */
export function disposeTree(root: THREE.Object3D) {
  const mats = new Set<THREE.Material>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    mesh.geometry.dispose();
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) mats.add(m);
  });
  mats.forEach(disposeMaterial);
}
