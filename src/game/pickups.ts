import * as THREE from 'three';
import type { Particles } from '../engine/particles.ts';

/**
 * Монетки и бонусы на арене (заказчик 04.12: «нужен экшен, причина рискнуть»).
 *  - Монетки висят на верхушках построек и в опасных местах; новые высыпаются с каждой волной барабана.
 *  - Бонус падает с неба в случайное место (видна метка-столб), его надо успеть подобрать.
 * Монетки — один InstancedMesh (1 вызов отрисовки), бонусы — по одному мешу на тип.
 */
export type PowerId = 'shield' | 'jump' | 'magnet' | 'freeze';
export const POWERS: Record<PowerId, { color: number; css: string; ru: string; en: string; sec: number }> = {
  shield: { color: 0x4aa8ff, css: '#7cc4ff', ru: 'ЩИТ', en: 'SHIELD', sec: 6 },
  jump: { color: 0x5cff6a, css: '#7dff6a', ru: 'СУПЕР-ПРЫЖОК', en: 'SUPER JUMP', sec: 8 },
  magnet: { color: 0xff4a6a, css: '#ff7a8f', ru: 'МАГНИТ', en: 'MAGNET', sec: 8 },
  freeze: { color: 0x9ff0ff, css: '#bff6ff', ru: 'ЗАМОРОЗКА', en: 'FREEZE', sec: 4 },
};
const POWER_IDS = Object.keys(POWERS) as PowerId[];

const MAX_COINS = 60;
const PICK_R = 1.25;          // радиус подбора, м (по горизонтали)
const MAGNET_R = 9;
const POWER_FALL = 2.2;       // столько секунд бонус летит с неба

interface Coin { live: boolean; x: number; y: number; z: number; t: number; pull: boolean }
interface Power { id: PowerId; mesh: THREE.Group; beam: THREE.Mesh; x: number; z: number; y: number; ground: number; fall: number; life: number }

export class Pickups {
  private coins: Coin[] = [];
  private coinMesh: THREE.InstancedMesh;
  private powers: Power[] = [];
  private pool = new Map<PowerId, THREE.Group[]>();
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private v = new THREE.Vector3();
  private s = new THREE.Vector3(1, 1, 1);
  private time = 0;

  constructor(private scene: THREE.Scene, private fx: Particles) {
    const g = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 18);
    g.rotateX(Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffc83d, emissive: 0x8a5a00, emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.35 });
    this.coinMesh = new THREE.InstancedMesh(g, mat, MAX_COINS);
    this.coinMesh.count = 0;
    this.coinMesh.frustumCulled = false;
    scene.add(this.coinMesh);
  }

  /** Заранее собрать по подарку каждого типа (спрятаны) — чтобы прогрев шейдеров их увидел. */
  warm(): void { for (const id of POWER_IDS) { const g = this.take(id); g.visible = false; g.userData.busy = false; } }

  reset(): void {
    for (const c of this.coins) c.live = false;
    this.coinMesh.count = 0;
    for (const p of this.powers) this.free(p);
    this.powers.length = 0;
  }

  /** Положить монетку (y — пол, на котором она лежит). */
  addCoin(x: number, y: number, z: number): void {
    if (this.coins.filter((c) => c.live).length >= MAX_COINS) return;
    const c = this.coins.find((k) => !k.live) ?? (this.coins.push({} as Coin), this.coins[this.coins.length - 1]);
    Object.assign(c, { live: true, x, y: y + 0.85, z, t: Math.random() * 6, pull: false });
  }

  /** Бонус с неба в точку (ground — верх опоры там). id не задан — случайный. */
  dropPower(x: number, z: number, ground: number, id: PowerId = POWER_IDS[Math.floor(Math.random() * POWER_IDS.length)]): void {
    const mesh = this.take(id);
    const beam = mesh.userData.beam as THREE.Mesh;
    mesh.position.set(x, ground + 14, z);
    mesh.visible = true;
    this.powers.push({ id, mesh, beam, x, z, y: ground + 14, ground, fall: POWER_FALL, life: 12 });
  }

  /** Есть ли бонус на арене (не сыпать второй сразу). */
  get powerOnField(): boolean { return this.powers.length > 0; }

  /**
   * Кадр: вращение, подбор, магнит. Возвращает, что игрок подобрал за кадр.
   * pos — ноги игрока.
   */
  update(dt: number, pos: THREE.Vector3 | null, magnet: boolean): { coins: number; power: PowerId | null } {
    this.time += dt;
    let got = 0, power: PowerId | null = null;
    let n = 0;
    for (const c of this.coins) {
      if (!c.live) continue;
      c.t += dt;
      if (pos) {
        const dx = pos.x - c.x, dz = pos.z - c.z, dy = pos.y + 0.9 - c.y;
        const d = Math.hypot(dx, dz);
        if (magnet && d < MAGNET_R) c.pull = true;
        if (c.pull) {
          const k = Math.min(1, dt * 9);
          c.x += dx * k; c.z += dz * k; c.y += dy * k;
        }
        if (d < PICK_R && Math.abs(dy) < 1.6) {
          c.live = false; got++;
          this.fx.emit('coin', this.v.set(c.x, c.y, c.z), 0.6);
          continue;
        }
      }
      const bob = Math.sin(c.t * 3) * 0.12;
      this.q.setFromAxisAngle(this.v.set(0, 1, 0), c.t * 3.2);
      this.m.compose(this.v.set(c.x, c.y + bob, c.z), this.q, this.s);
      this.coinMesh.setMatrixAt(n++, this.m);
    }
    this.coinMesh.count = n;
    this.coinMesh.instanceMatrix.needsUpdate = true;

    for (let i = this.powers.length - 1; i >= 0; i--) {
      const p = this.powers[i];
      if (p.fall > 0) {
        p.fall -= dt;
        const k = Math.max(0, p.fall / POWER_FALL);
        p.y = p.ground + 0.9 + 13 * k * k;
        if (p.fall <= 0) this.fx.emit('puff', this.v.set(p.x, p.ground + 0.3, p.z), 1);
      } else {
        p.life -= dt;
        p.y = p.ground + 0.9 + Math.sin(this.time * 2.5) * 0.15;
      }
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.y += dt * 2.2;
      const blink = p.life < 3 ? (Math.floor(p.life * 6) % 2 === 0) : true;
      p.mesh.visible = blink;
      (p.beam.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.1 * Math.sin(this.time * 6);
      p.beam.position.y = p.ground - p.y + 6;   // столб от земли вверх, виден издалека
      if (pos && p.fall <= 0 && Math.hypot(pos.x - p.x, pos.z - p.z) < 1.5 && Math.abs(pos.y + 0.9 - p.y) < 1.8) {
        power = p.id;
        this.fx.emit('confetti', this.v.set(p.x, p.y, p.z), 1);
        this.free(p); this.powers.splice(i, 1);
        continue;
      }
      if (p.life <= 0) { this.fx.emit('poof', this.v.set(p.x, p.y, p.z), 0.6); this.free(p); this.powers.splice(i, 1); }
    }
    return { coins: got, power };
  }

  private take(id: PowerId): THREE.Group {
    const list = this.pool.get(id) ?? [];
    this.pool.set(id, list);
    const ready = list.find((g) => !g.userData.busy);
    if (ready) { ready.userData.busy = true; return ready; }
    const P = POWERS[id];
    const g = new THREE.Group();
    // подарок-кубик с «лентой»: цвет = тип бонуса, светится
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshStandardMaterial({ color: P.color, emissive: P.color, emissiveIntensity: 0.45, roughness: 0.4 }));
    const ribbonM = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.94, 0.2), ribbonM);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.94, 0.94), ribbonM);
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.5), ribbonM);
    bow.position.y = 0.55;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 12, 12, 1, true), new THREE.MeshBasicMaterial({ color: P.color, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
    g.add(box, r1, r2, bow, beam);
    g.userData = { busy: true, beam };
    this.scene.add(g);
    list.push(g);
    return g;
  }

  private free(p: Power): void { p.mesh.visible = false; p.mesh.userData.busy = false; }
}
