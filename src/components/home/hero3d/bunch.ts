// The phone in its thin case and the bunch of six charms on a key ring hanging from the case's eyelet, forked from the
// lab's play page (2026-12-charms-play/web/src/bunch.js via 2026-12-finals-live/hero3d). The bunch is a set of pendulums:
// the ring swings from the eyelet, each charm swings from its point on the ring on a ball chain, and each body wobbles and
// twists on its own little ring. Moving the phone, scrolling, a passing pointer or a grab sets it swinging.
// The physics is the play page's line for line, with the finals' changes: a passing pointer carries a charm along instead
// of flipping it, a swing turns a body at most 0.22 rad on its chain, and there are no shadows.
import * as THREE from "three";
import { PX, clamp, lerp, rad, loadGLB, tune, dressCandy, span, type Beads } from "./kit";

export type Look = "candy" | "voxel";
export type CharmInfo = { height: number; width: number; depth: number; hang_x: number; left: number; right: number };
export type ModelsInfo = { charms?: Record<string, CharmInfo> };
/** What the bunch reads of the hero each frame: the pointer (world units on z = 0) and its speed, and the page's scroll speed. */
export type BunchEnv = { px: number; py: number; pvx: number; pvy: number; scrollV: number };

// name · where its hanging point rests from the ring's centre (cm) · where on the ring its chain is hooked (degrees from
// the bottom, + = right) · depth layer (cm) · turn about the chain (deg). Every chain is gathered on the bottom of the ring;
// they overlap like keys on one ring, and with the leaning phone the whole thing is one triangle.
const SIX = [
  { name: "bulb", at: [-1.8, -2.1], hook: -55, z: 0.3, turn: 12 },
  { name: "bubble", at: [1.75, -2.05], hook: 58, z: 0.7, turn: -8 },
  { name: "tile", at: [0.0, -3.75], hook: 3, z: 1.9, turn: -12 },
  { name: "heart", at: [-3.05, -5.05], hook: -32, z: -0.9, turn: 14 },
  { name: "scissors", at: [2.05, -4.5], hook: 32, z: -0.3, turn: -8 },
  { name: "plane", at: [-0.25, -7.25], hook: -10, z: -1.0, turn: -6 },
] as const;
const EYELET = [3.7742, 7.6792, -0.4575]; // cm, in the phone's own space
const STRAP = 2.6, RR = 1.15, RW = 0.09, LS = STRAP + RR;
const CHARM_FULL = 2.4; // cm per charm unit
const G = 158; // cm/s²: a 4 cm chain swings about once a second
// how far the ring rests off plumb: beside the leaning hero phone the bunch hangs straight down from the eyelet
const PHI_HERO = 0.03, PHI_SIDE = 0.6, ROLL_HERO = rad(18), ROLL_SIDE = rad(6);
const WALL_IN = 0.6; // cm more a charm may hang over the phone's edge in the hero than beside the straight phone
const WALL_K = 900, WALL_C = 40; // how firmly the phone's side presses a charm back, and how much it calms it
// the passing pointer: how hard it swings a charm, how far around a charm it is felt (cm), how far the body leans after
// it, the share of the pointer's speed a charm is carried at, and the fastest pointer that counts (cm/s)
const GUST = 9, GUST_R = 1.5, RUFFLE = 0.8, CARRY = 0.7, WIND = 70;
const LEAN = 0.3, WB = Math.PI * 2 * 2.1, ZB = 0.2, ROCK = 0.25;
const BEAD = 0.105; // cm: a 2 mm ball chain

type Charm = {
  name: string; i: number; g: THREE.Group; cs: number; a: number; L: number; th0: number; zc: number; turn: number; m: CharmInfo;
  th: number; om: number; psi: number; psiV: number; tw: number; twV: number; damp: number; grabbed: boolean; n: number;
  Px: number; Py: number; vx: number; vy: number; has: boolean; Hx: number; Hy: number; cx: number; cy: number; rc: number;
  push: number; rock: number; r0x: number; r0y: number; xr: number; hb: number; dz: number;
};

export type BunchOptions = { look: Look; base: string; charmCm?: number; sizes?: Partial<Record<string, number>> };
export type Bunch = Awaited<ReturnType<typeof makeBunch>>;

export async function makeBunch(scene: THREE.Scene, dist: number, beads: Beads, info: ModelsInfo, screenTex: THREE.Texture, opt: BunchOptions) {
  const CHARM = opt.charmCm || CHARM_FULL, PHI1 = PHI_SIDE;
  const LOOK = opt.look, BASE = opt.base, SIZES = opt.sizes || {};
  const lean = (roll: number) => clamp((Math.abs(roll) - ROLL_SIDE) / (ROLL_HERO - ROLL_SIDE), 0, 1); // 1 in the hero, 0 beside the straight phone
  const phiFor = (roll: number) => lerp(PHI1, PHI_HERO, lean(roll));
  let PHI0 = PHI1, wallIn = 0; // both follow the phone's lean (frame)
  const [phoneScene, ...glbs] = await Promise.all([
    loadGLB(`${BASE}models/phone.glb`),
    ...SIX.map((c) => loadGLB(`${BASE}models/${LOOK}/${c.name}.glb`)),
  ]);
  const sizes: Record<string, CharmInfo> = { ...(info.charms || {}) };
  // the candy charms carry no sizes in models.json: they are measured (hang point at the origin, body hanging down)
  if (LOOK === "candy") {
    const cache = new Map<string, THREE.Material>();
    SIX.forEach((c, i) => {
      dressCandy(glbs[i], cache);
      const b = new THREE.Box3().setFromObject(glbs[i]);
      sizes[c.name] = { height: -b.min.y, width: b.max.x - b.min.x, depth: b.max.z - b.min.z, hang_x: 0, left: b.min.x, right: b.max.x };
    });
  }
  const root = new THREE.Group();
  scene.add(root);
  const phone = new THREE.Group();
  phone.add(phoneScene);
  root.add(phone);
  const found: { case?: THREE.MeshPhysicalMaterial; display?: THREE.Mesh; eyelet?: THREE.Object3D } = {};
  phoneScene.traverse((o) => {
    if (o.name === "eyelet") found.eyelet = o;
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material as THREE.MeshPhysicalMaterial;
    if (mat.name === "case") {
      found.case = mat;
      mat.roughness = 0.26;
      mat.clearcoat = 1;
      mat.clearcoatRoughness = 0.08;
      mat.envMapIntensity = 0.95;
    } else if (mat.name === "glass") {
      mat.color.set(0x040405);
      mat.roughness = 0.08;
    } else if (mat.name === "display") {
      mat.dispose();
      mesh.material = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false });
      found.display = mesh;
      // the glass over the picture: reflections only, added on top, with the studio as its own envMap (a material without
      // one takes the scene's strength, which laid a grey veil over the picture)
      const glare = new THREE.Mesh(
        mesh.geometry,
        new THREE.MeshStandardMaterial({
          color: 0x000000, roughness: 0.04, metalness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
          envMap: scene.environment, envMapIntensity: 0.16, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        }),
      );
      mesh.add(glare);
    }
  });
  const { case: theCase, display } = found;
  if (!theCase || !display) throw new Error("hero3d: the phone model has no case or display");
  const strapMat = new THREE.MeshPhysicalMaterial({ color: theCase.color.clone(), roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xf4f6fa, metalness: 1, roughness: 0.07, envMapIntensity: 1.3 });
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
  const cords = [new THREE.Mesh(cyl, strapMat), new THREE.Mesh(cyl, strapMat)];
  const knot = new THREE.Mesh(new THREE.TorusGeometry(1, 0.42, 10, 20), strapMat);
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(RR, RW, 14, 72), chrome);
  root.add(cords[0], cords[1], knot, ringMesh);

  const charms: Charm[] = SIX.map((c, i) => {
    const g = new THREE.Group();
    g.add(LOOK === "candy" ? glbs[i] : tune(glbs[i]));
    root.add(g);
    const m = sizes[c.name];
    if (!m) throw new Error(`hero3d: no size for ${c.name}`);
    const cs = CHARM * (SIZES[c.name] || 1); // centimetres per model unit for this charm
    const a = rad(c.hook);
    const dx = c.at[0] - RR * Math.sin(a), dy = c.at[1] + RR * Math.cos(a);
    const L = Math.hypot(dx, dy), th0 = Math.atan2(dx, -dy);
    return {
      name: c.name, i, g, cs, a, L, th0, zc: c.z, turn: rad(c.turn), m,
      th: th0, om: 0, psi: LEAN * th0, psiV: 0, tw: rad(c.turn), twV: 0, damp: 2 * 0.15 * Math.sqrt(G / L), grabbed: false,
      n: Math.max(3, Math.round(L / (BEAD * 2.04))),
      Px: 0, Py: 0, vx: 0, vy: 0, has: false, Hx: 0, Hy: 0, cx: 0, cy: 0, rc: 0.4 * Math.max(m.width, m.height) * cs, push: 0, rock: 0,
      // where the middle of its body rests, from the ring's centre
      r0x: c.at[0] + Math.sin(LEAN * th0) * m.height * cs * 0.55,
      r0y: c.at[1] - Math.cos(LEAN * th0) * m.height * cs * 0.55,
      // how far its body reaches beside its chain however it turns, how long it hangs and how far it comes forward (cm)
      xr: Math.hypot(Math.max(Math.abs(m.left), Math.abs(m.right)), m.depth / 2) * cs, hb: m.height * cs, dz: (m.depth / 2) * cs,
    };
  });
  // a bunch overlaps: two charms only push each other when they come closer than they hang at rest
  const NEAR = charms.map((a) => charms.map((b) => Math.min((a.rc + b.rc) * 0.9, Math.hypot(b.r0x - a.r0x, b.r0y - a.r0y) * 0.85)));
  const GAP = charms.map(() => charms.map(() => 0)); // how far apart each pair was a moment ago

  const pose = { x: 0, y: 0, height: 600, roll: 0, yaw: 0, pitch: 0 };
  const ring = { phi: PHI0, om: 0, vx: 0, vy: 0, has: false };
  const eNow = new THREE.Vector3(), ePrev = new THREE.Vector3(), v3 = new THREE.Vector3();
  let k = 0.4, fresh = true, ex = 0, ey = 0, Ex = 0, Ey = 0, cxr = 0, cyr = 0;
  let grabbed: Charm | null = null;
  const wall = { ax: 0, ay: 0, dx: 0, dy: -1, nx: 1, ny: 0, len: 15 };
  let edge = Infinity; // world units on the plane z = 0: no charm is drawn right of it (setEdge)

  function sub(h: number, u: number, env: BunchEnv) {
    ex = lerp(ePrev.x, eNow.x, u) / k;
    ey = lerp(ePrev.y, eNow.y, u) / k;
    const vs = clamp(env.scrollV / PX / k, -900, 900) * 0.3; // scrolling shakes the keychain a little
    {
      const vx = (ex - Ex) / h, vy = (ey - Ey) / h + vs;
      let dvx = ring.has ? vx - ring.vx : 0, dvy = ring.has ? vy - ring.vy : 0;
      const m = Math.hypot(dvx, dvy);
      if (m > 260) {
        dvx *= 260 / m;
        dvy *= 260 / m;
      }
      ring.vx = vx;
      ring.vy = vy;
      ring.has = true;
      ring.om -= (dvx * Math.cos(ring.phi) + dvy * Math.sin(ring.phi)) / LS;
      let acc = -(G / LS) * Math.sin(ring.phi - PHI0) - 2.6 * ring.om;
      if (grabbed) acc += clamp(Math.atan2(env.px / k - ex, -(env.py / k - ey)) - ring.phi, -0.8, 0.8) * 38;
      ring.om += acc * h;
      ring.phi += ring.om * h;
      // it cannot swing through the phone
      if (ring.phi < -0.12) {
        ring.phi = -0.12;
        if (ring.om < 0) ring.om *= -0.35;
      }
      if (ring.phi > 1.5) {
        ring.phi = 1.5;
        if (ring.om > 0) ring.om *= -0.35;
      }
    }
    Ex = ex;
    Ey = ey;
    cxr = ex + LS * Math.sin(ring.phi);
    cyr = ey - LS * Math.cos(ring.phi);
    // charms push each other apart: hard when they share a depth layer, softly otherwise
    for (const c of charms) {
      c.push = 0;
      c.rock = 0;
    }
    for (let i = 0; i < charms.length; i++) {
      for (let j = i + 1; j < charms.length; j++) {
        const a = charms[i], b = charms[j];
        const dx = b.cx - a.cx, dy = b.cy - a.cy, d = Math.hypot(dx, dy) || 1e-3, lim = NEAR[i][j];
        const was = GAP[i][j];
        GAP[i][j] = d;
        if (d >= lim) continue;
        // a spring, and a brake on the speed they close at, so a bump dies out instead of going back and forth
        const stiff = Math.abs(a.zc - b.zc) < 0.5 ? 700 : 150;
        const f = Math.max(0, (lim - d) * stiff - (was > 0 ? (d - was) / h : 0) * 1.2 * Math.sqrt(stiff)), nx = dx / d, ny = dy / d;
        a.push -= ((nx * Math.cos(a.th) + ny * Math.sin(a.th)) * f) / a.L;
        b.push += ((nx * Math.cos(b.th) + ny * Math.sin(b.th)) * f) / b.L;
        // the bodies are knocked aside too: each rocks on its own little ring, away from the other
        a.rock -= (nx * Math.cos(a.psi) + ny * Math.sin(a.psi)) * f * ROCK;
        b.rock += (nx * Math.cos(b.psi) + ny * Math.sin(b.psi)) * f * ROCK;
      }
    }
    // the pointer on the plane the bunch hangs in (nearer the camera than the page), and its speed, capped
    const pk = (1 - (eNow.z + 1.5 * k) / dist) / k;
    const pcx = env.px * pk, pcy = env.py * pk, pvx = clamp(env.pvx * pk, -WIND, WIND), pvy = clamp(env.pvy * pk, -WIND, WIND);
    if (!grabbed) {
      // near the ring it sways the whole bunch
      const d = Math.hypot(pcx - cxr, pcy - cyr), w = clamp(1 - (d - RR) / GUST_R, 0, 1);
      if (w > 0) ring.om += ((pvx * Math.cos(ring.phi) + pvy * Math.sin(ring.phi)) / LS) * GUST * 0.5 * w * h;
    }
    const zR = eNow.z + 1.5 * k;
    for (const c of charms) {
      const ang = c.a + (ring.phi - PHI0) * 0.8;
      const Px = cxr + RR * Math.sin(ang), Py = cyr - RR * Math.cos(ang);
      if (!c.has) {
        c.Px = Px;
        c.Py = Py;
      }
      const vx = (Px - c.Px) / h, vy = (Py - c.Py) / h + vs;
      let dvx = c.has ? vx - c.vx : 0, dvy = c.has ? vy - c.vy : 0;
      const m = Math.hypot(dvx, dvy);
      if (m > 260) {
        dvx *= 260 / m;
        dvy *= 260 / m;
      }
      c.vx = vx;
      c.vy = vy;
      c.has = true;
      c.Px = Px;
      c.Py = Py;
      const ct = Math.cos(c.th), sn = Math.sin(c.th);
      let acc = -(G / c.L) * Math.sin(c.th - c.th0) - c.damp * c.om;
      let touch = c.push; // what pushes the body itself
      // a passing pointer carries the charm along the way it goes: the swing is eased toward the pointer's own speed
      // across the chain (never past it) and the body leans after it; nothing twirls
      const ox = pcx - c.cx, oy = pcy - c.cy, d = Math.hypot(ox, oy);
      let w = grabbed ? 0 : clamp(1 - (d - c.rc) / GUST_R, 0, 1);
      if (w > 0) {
        w *= w * (3 - 2 * w);
        const along = clamp((pvx * ct + pvy * sn) / c.L, -6, 6); // the swing speed that keeps up with the pointer
        if (Math.abs(along) > 0.05 && (Math.abs(along) > Math.abs(c.om) * 0.5 || Math.sign(along) !== Math.sign(c.om))) {
          touch += (along * CARRY - c.om) * GUST * w;
        }
        const hb = c.m.height * c.cs * 0.55;
        c.psiV = clamp(c.psiV + ((pvx * Math.cos(c.psi) + pvy * Math.sin(c.psi)) / hb) * RUFFLE * w * h, -3, 3);
      }
      if (c.grabbed) acc += (Math.atan2(pcx - Px, -(pcy - Py)) - c.th) * 320 - c.om * 26;
      else {
        // the side of the phone is a wall: a charm that swings into it is pressed back out, softly and without a bounce
        const reach = c.L + c.m.height * c.cs * 0.55;
        const rx = Px + reach * sn - wall.ax, ry = Py - reach * ct - wall.ay, along = rx * wall.dx + ry * wall.dy;
        if (along > -1 && along < wall.len + 2) {
          const pen = c.rc * 0.55 - wallIn - (rx * wall.nx + ry * wall.ny), lever = wall.nx * ct + wall.ny * sn;
          if (pen > 0 && Math.abs(lever) > 0.2) touch += (Math.min(pen, 1.5) * WALL_K * lever) / reach - WALL_C * c.om * lever * lever;
        }
      }
      acc += touch;
      const om0 = c.om;
      c.om += acc * h - (dvx * ct + dvy * sn) / c.L;
      c.om = clamp(c.om, -30, 30);
      c.th += c.om * h;
      if (c.th > 1.2) {
        c.th = 1.2;
        c.om *= -0.3;
      } else if (c.th < -1.2) {
        c.th = -1.2;
        c.om *= -0.3;
      }
      // nor past the edge: the swing that keeps its body's right side on it, as the lens sees it at the body's depth
      if (edge < Infinity) {
        const z = zR + (c.zc + c.dz) * k;
        const room = (edge * (dist - z)) / dist / k - c.xr * Math.abs(Math.cos(c.psi)) - Math.max(0, c.hb * Math.sin(c.psi));
        const s = (room - Px) / c.L;
        if (Math.sin(c.th) > s) {
          c.th = Math.max(-1.2, Math.asin(Math.max(-1, s)));
          if (c.om > 0) c.om *= -0.3;
        }
      }
      // the body hangs from its own ring: it lags, wobbles and twists (what pushes the body itself does not make it lag)
      c.psiV += (-WB * WB * (c.psi - LEAN * c.th) - 2 * ZB * WB * c.psiV + c.rock) * h - 0.45 * (c.om - om0 - touch * h);
      c.psi += c.psiV * h;
      const twT = c.turn + clamp(c.om * 0.08, -0.22, 0.22); // a swing turns the body only a little on its chain
      c.twV += (-70 * (c.tw - twT) - 5.5 * c.twV) * h;
      c.tw += c.twV * h;
      c.Hx = Px + c.L * Math.sin(c.th);
      c.Hy = Py - c.L * Math.cos(c.th);
      const hc = c.m.height * c.cs * 0.55;
      c.cx = c.Hx + Math.sin(c.psi) * hc;
      c.cy = c.Hy - Math.cos(c.psi) * hc;
    }
  }

  function frame(dt: number, env: BunchEnv) {
    k = pose.height / PX / 15.28;
    PHI0 = phiFor(pose.roll);
    wallIn = WALL_IN * lean(pose.roll);
    phone.position.set(pose.x, pose.y, 0);
    phone.rotation.set(pose.pitch, pose.yaw, pose.roll, "ZYX");
    phone.scale.setScalar(k);
    phone.updateMatrixWorld(true);
    eNow.set(EYELET[0], EYELET[1], EYELET[2]).applyMatrix4(phone.matrixWorld);
    // the phone's right edge as a line, in the bunch's units (cm): from its top corner down, the normal pointing away
    v3.set(3.735, 7.64, 0).applyMatrix4(phone.matrixWorld);
    wall.ax = v3.x / k;
    wall.ay = v3.y / k;
    v3.set(3.735, -7.64, 0).applyMatrix4(phone.matrixWorld);
    {
      const dx = v3.x / k - wall.ax, dy = v3.y / k - wall.ay, len = Math.hypot(dx, dy) || 1;
      wall.len = len;
      wall.dx = dx / len;
      wall.dy = dy / len;
      wall.nx = -dy / len;
      wall.ny = dx / len;
    }
    if (fresh || eNow.distanceTo(ePrev) > 4) {
      ePrev.copy(eNow);
      Ex = eNow.x / k;
      Ey = eNow.y / k;
      ring.has = false;
      for (const c of charms) c.has = false;
      fresh = false;
    }
    const n = clamp(Math.round(dt * 120), 1, 8), h = dt / n;
    for (let j = 0; j < n; j++) sub(h, (j + 1) / n, env);
    ePrev.copy(eNow);
    place();
  }

  function place() {
    const zR = eNow.z + 1.5 * k;
    // the strap: two cords from the eyelet to the top of the ring, and the knot at the eyelet
    const tx = (ex + STRAP * Math.sin(ring.phi)) * k, ty = (ey - STRAP * Math.cos(ring.phi)) * k;
    const nx = Math.cos(ring.phi) * 0.09 * k, ny = Math.sin(ring.phi) * 0.09 * k;
    span(cords[0], eNow.x - nx * 1.6, eNow.y - ny * 1.6, eNow.z + 0.1 * k, tx - nx, ty - ny, zR, 0.07 * k);
    span(cords[1], eNow.x + nx * 1.6, eNow.y + ny * 1.6, eNow.z + 0.1 * k, tx + nx, ty + ny, zR, 0.07 * k);
    knot.position.set(eNow.x, eNow.y, eNow.z + 0.12 * k);
    knot.scale.setScalar(0.2 * k);
    knot.rotation.set(0, 0, ring.phi);
    ringMesh.position.set(cxr * k, cyr * k, zR);
    ringMesh.scale.setScalar(k);
    ringMesh.rotation.set(0, rad(-16), ring.phi - PHI0, "ZYX");
    for (const c of charms) {
      const z = zR + c.zc * k, hx = c.Hx * k, hy = c.Hy * k;
      beads.line(c.Px * k, c.Py * k, zR, hx, hy, z, c.n, BEAD * k);
      c.g.position.set(hx, hy, z);
      c.g.scale.setScalar(Math.max(0.01, c.cs * k));
      c.g.rotation.set(0, c.tw, c.psi, "ZYX");
    }
  }

  const near = (wx: number, wy: number) => {
    let best: Charm | null = null, bd = 1e9;
    for (const c of charms) {
      const d = Math.hypot(c.cx * k - wx, c.cy * k - wy) / (c.rc * k * 1.15);
      if (d < 1 && d - c.zc * 0.05 < bd) {
        bd = d - c.zc * 0.05;
        best = c;
      }
    }
    return best;
  };
  return {
    root,
    display,
    pose,
    frame,
    /** Where each charm's body is (world units), for the dev checks. */
    spots: () => charms.map((c) => ({ name: c.name, x: c.cx * k, y: c.cy * k, z: c.g.position.z })),
    hit: (wx: number, wy: number) => !!near(wx, wy),
    grab(wx: number, wy: number) {
      const c = near(wx, wy);
      if (c) {
        c.grabbed = true;
        grabbed = c;
      }
      return !!c;
    },
    release() {
      if (grabbed) grabbed.grabbed = false;
      grabbed = null;
    },
    reset() {
      fresh = true;
      ring.phi = PHI0;
      ring.om = 0;
      for (const c of charms) {
        c.th = c.th0;
        c.om = 0;
        c.psi = LEAN * c.th0;
        c.psiV = 0;
        c.tw = c.turn;
        c.twV = 0;
      }
    },
    /** The right edge no charm swings past (world units on the plane z = 0): the canvas's, or the window's where it ends sooner. */
    setEdge(x: number) {
      edge = x;
    },
    setCase(hex: string) {
      theCase.color.set(hex);
      strapMat.color.set(hex);
    },
    /** Shows or hides the keychain (strap, ring, chains and charms) and the case's eyelet it hangs from: off, the phone alone. */
    show(on: boolean) {
      for (const m of [cords[0], cords[1], knot, ringMesh, beads.mesh, ...charms.map((c) => c.g)]) m.visible = on;
      if (found.eyelet) found.eyelet.visible = on;
    },
    /** Sets the bunch swinging (rad/s on the ring, a little more on each charm further down the list). */
    kick(a: number) {
      ring.om += a;
      for (const c of charms) c.om += a * (0.6 + 0.25 * c.i);
    },
  };
}
