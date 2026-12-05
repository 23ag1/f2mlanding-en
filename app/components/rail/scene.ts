/** Живая сцена ленты: устройства считаются в браузере, а не подставляются
 *  готовыми кадрами.
 *
 *  Последовательность картинок дала бы ту же анимацию мегабайтами трафика и
 *  всё равно со ступеньками: кадр на каждые тридцать пикселей прокрутки видно
 *  глазом. Здесь каждое движение считается на месте, поэтому оно идёт ровно
 *  настолько плавно, насколько плавно крутят колесо, и сцену можно менять, не
 *  перерендеривая ничего.
 *
 *  Рендерится по требованию: пока прокрутка стоит, кадры не считаются вовсе.
 *
 *  Свет и кадрирование взяты из выверенной постановки (tools/render_scenes.html):
 *  источники нейтрально-белые — любые тёплые и холодные подмесы уводили корпус
 *  из его собственного цвета, — а под предметом лежит отдельное контактное
 *  пятно: карта теней в точке касания не делает ничего, и предмет без него
 *  выглядит подвешенным. Материалы моделей идут как есть.
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { poseOf, type Motion, type Pose } from "./poses";

const rad = THREE.MathUtils.degToRad;

/** 16° по вертикали — эквивалент 85 мм. На коротком фокусе трапеция выдавала
 *  съёмку мелкого предмета вплотную; расстояния домножаются, кадр тот же. */
const FOV = 16;
const DIST_SCALE = Math.tan(rad(34) / 2) / Math.tan(rad(FOV) / 2);
const ENV_INTENSITY = 0.35;

export type DeviceId = string;

export type SceneSeat = {
  device: DeviceId;
  screen: string;
  motion: Motion;
  /** −1 зеркалит разворот: предмет справа от текста повёрнут в другую
   *  сторону, чем предмет слева. Иначе все четыре смотрят одним краем и
   *  разворот читается как одна и та же картинка, переставленная по кадру. */
  mirror: 1 | -1;
  /** Экран горит с первого кадра, что бы ни говорила поза.
   *
   *  Разгорание экрана к концу хода — приём для ленты: главу там пролистывают,
   *  и предмет успевает «включиться» на глазах. На первом экране страницы
   *  продукта прокрутки ещё не было, и та же поза показывает погашенное
   *  устройство — то есть ровно то, чего на первом экране быть не должно. */
  lit?: boolean;
};

type Rig = {
  holder: THREE.Group;
  hinge: THREE.Object3D | null;
  closedRad: number;
  restDeg: number;
  glass: THREE.MeshBasicMaterial | null;
  /** Контактное пятно под предметом: в снимок для частиц оно не идёт. */
  patch: THREE.Mesh;
  /** Восемь углов габаритов в системе держателя — по ним подбирается кадр.
   *  Габариты взяты по объединению крайних положений крышки, поэтому одни и
   *  те же на всём ходу: иначе кадр «дышал» бы вместе с движением. */
  corners: THREE.Vector3[];
};

/** Какую долю полукадра занимает предмет по самой длинной стороне.
 *
 *  Чуть меньше единицы: габариты считаются точно, по восьми углам, поэтому
 *  большой запас не нужен — хватает трёх процентов, чтобы сглаживание по
 *  контуру не упиралось в край. Контактная тень в габариты не входит: она
 *  сходит на нет к своему краю, и срез по ней не виден. */
const FILL = 0.965;

export class RailScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1.4, 0.01, 100);
  private key: THREE.DirectionalLight;
  private rigs = new Map<DeviceId, Rig>();
  private shots = new Map<string, THREE.Texture>();
  private shown: DeviceId | null = null;
  private fits = new Map<string, number>();

  private constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas, antialias: true, alpha: true, powerPreference: "high-performance",
      // Кадр снимается сразу после отрисовки — без этого буфер к моменту
      // снимка уже очищен, и цепочке нечего было бы разбирать на частицы.
      preserveDrawingBuffer: true,
    });
    this.renderer.setClearAlpha(0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    this.key = new THREE.DirectionalLight(0xffffff, 1.26);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.bias = -0.0009;
    this.key.shadow.normalBias = 0.004;
    Object.assign(this.key.shadow.camera, {
      near: 0.05, far: 6, left: -0.6, right: 0.6, top: 0.6, bottom: -0.6,
    });
    const fill = new THREE.DirectionalLight(0xffffff, 0.46);
    fill.position.set(0.9, 0.5, 0.7);
    const rim = new THREE.DirectionalLight(0xffffff, 0.46);
    rim.position.set(-0.3, 0.7, -1.2);
    this.scene.add(this.key, this.key.target, fill, rim,
      new THREE.HemisphereLight(0xffffff, 0xffffff, 0.93));
  }

  /** Загружает модели и снимки. Пока не вернулась — показывать нечего. */
  static async create(
    canvas: HTMLCanvasElement, seats: SceneSeat[], base: string,
  ): Promise<RailScene> {
    const made = new RailScene(canvas);
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");
    loader.setDRACOLoader(draco);

    const devices = [...new Set(seats.map((s) => s.device))];
    await Promise.all([
      ...devices.map((id) => made.loadDevice(loader, id, base)),
      ...seats.map((s) => made.loadShot(s.screen)),
    ]);
    draco.dispose();
    return made;
  }

  private async loadShot(src: string) {
    const tex = await new THREE.TextureLoader().loadAsync(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false; //  развёртка экрана положена как есть, без переворота
    tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.shots.set(src, tex);
  }

  private async loadDevice(loader: GLTFLoader, id: DeviceId, base: string) {
    const [manifest, gltf] = await Promise.all([
      fetch(`${base}/${id}.json`).then((r) => r.json()),
      loader.loadAsync(`${base}/${id}.glb`),
    ]);
    const root = gltf.scene;
    let hinge: THREE.Object3D | null = null;
    let screen: THREE.Mesh | null = null;
    let glass: THREE.MeshBasicMaterial | null = null;
    root.traverse((node) => {
      if (node.name === "LidHinge") hinge = node;
      const mesh = node as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (node.name === "Screen") {
        // Экран — единственное, что заменяется: он наш. Всё остальное идёт
        // материалами самой модели: каждая попытка переписать их стоила
        // детали, которая у модели уже была.
        screen = mesh;
        glass = new THREE.MeshBasicMaterial({ toneMapped: false });
        mesh.material = glass;
        mesh.castShadow = false;
        return;
      }
      for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material])
        if (mat && "envMapIntensity" in mat)
          (mat as THREE.MeshStandardMaterial).envMapIntensity = ENV_INTENSITY;
    });

    const holder = new THREE.Group();
    holder.add(root);
    holder.visible = false;
    this.scene.add(holder);
    const patch = contactPatch(root);
    holder.add(patch);

    const closedRad: number = manifest.hinge?.closed_rad ?? 0;
    const restDeg: number = manifest.hinge?.rest_angle_deg ?? 105;
    const rig: Rig = { holder, hinge, glass, patch, closedRad, restDeg, corners: [] };
    rig.corners = spanOf(rig, root);
    this.rigs.set(id, rig);
  }

  private sized = "";

  setSize(w: number, h: number, dpr: number) {
    // Пересоздавать буфер кадра на каждую отрисовку дорого, а размеры почти
    // всегда те же: меняются они только на ресайзе окна.
    const key = `${w}x${h}@${dpr}`;
    if (this.sized === key) return;
    this.sized = key;
    this.fits.clear(); //  пропорции кадра сменились — подбор считается заново
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Кадр главы: устройство в позе, соответствующей прогрессу t. */
  draw(seat: SceneSeat, t: number) {
    const rig = this.rigs.get(seat.device);
    if (!rig) return;
    if (this.shown !== seat.device) {
      for (const [id, r] of this.rigs) r.holder.visible = id === seat.device;
      this.shown = seat.device;
    }
    const fit = this.fitFor(seat);
    const pose = poseOf(seat.motion, t);
    const shot = this.shots.get(seat.screen);
    if (rig.glass && shot) {
      rig.glass.map = shot;
      // Экран не вспыхивает, а разгорается: тёмное стекло → интерфейс.
      rig.glass.color.setScalar(seat.lit ? 1 : pose.power);
      rig.glass.needsUpdate = true;
    }
    this.apply(rig, pose, seat.mirror);
    this.place(pose, fit, seat.mirror);
    this.renderer.render(this.scene, this.camera);
  }

  /** Положение самого предмета: раскрытие крышки и доворот. */
  private apply(rig: Rig, pose: Pose, mirror: number) {
    if (rig.hinge && rig.closedRad)
      rig.hinge.rotation.x = (1 - pose.lid / rig.restDeg) * rig.closedRad;
    rig.holder.rotation.y = rad(pose.turn * mirror);
    rig.holder.updateMatrixWorld(true);
  }

  /** Во сколько раз отодвинуть камеру, чтобы предмет помещался целиком.
   *
   *  Расстояния в позах подбирались на глаз и при первом же изменении кадра
   *  начинали обрезать предмет — то крышкой вверху, то основанием внизу.
   *  Здесь оно считается: ход движения опрашивается по пяти точкам, габариты
   *  проецируются в кадр, и берётся самое тесное положение. Множитель один на
   *  всё движение, поэтому предмет не «дышит», пока идёт. Боковой вынос в
   *  расчёт не берётся: им предмет намеренно уходит за край. */
  private fitFor(seat: SceneSeat): number {
    const key = `${seat.device}:${seat.motion}:${seat.mirror}:${this.camera.aspect.toFixed(3)}`;
    const hit = this.fits.get(key);
    if (hit) return hit;
    const rig = this.rigs.get(seat.device);
    if (!rig) return 1;
    let worst = 0;
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const pose = poseOf(seat.motion, t);
      this.apply(rig, pose, seat.mirror);
      this.place(pose, 1, seat.mirror);
      worst = Math.max(worst, this.extent(rig));
    }
    const fit = Math.max(1, worst / FILL);
    this.fits.set(key, fit);
    return fit;
  }

  /** Насколько далеко габариты уходят от центра кадра: 1 — впритык к краю. */
  private extent(rig: Rig): number {
    const v = new THREE.Vector3();
    let far = 0;
    for (const corner of rig.corners) {
      v.copy(corner).applyMatrix4(rig.holder.matrixWorld).project(this.camera);
      far = Math.max(far, Math.abs(v.x), Math.abs(v.y));
    }
    return far;
  }

  /** Камера смотрит на точку взгляда с расстояния и под углами позы.
   *  Ключевой свет висит позади камеры, поэтому блик едет вместе с ней. */
  private place(pose: Pose, fit: number, mirror: number) {
    const look = new THREE.Vector3(0, pose.look, 0);
    const dist = pose.dist * DIST_SCALE * fit;
    const y = rad(pose.yaw * mirror);
    const e = rad(pose.elev);
    const dir = new THREE.Vector3(
      Math.sin(y) * Math.cos(e), Math.sin(e), Math.cos(y) * Math.cos(e));
    this.camera.position.copy(look).addScaledVector(dir, dist);
    this.camera.lookAt(look);
    this.camera.updateMatrixWorld(true);
    const offset = new THREE.Vector3(-0.35, 0.85, 0.25)
      .applyQuaternion(this.camera.quaternion);
    this.key.position.copy(this.camera.position).addScaledVector(offset, dist * 0.9);
    this.key.target.position.copy(look);
    this.key.target.updateMatrixWorld();
  }

  /** Снимок текущего кадра для переноса частицами. */
  snapshot(seat: SceneSeat, t: number, w: number, h: number): HTMLCanvasElement {
    // Снимок считается в своём разрешении, а не в том, в каком сцена стоит на
    // странице: разбор на частицы не должен зависеть от ширины окна.
    this.setSize(w, h, 1);
    // Контактная тень в снимок не идёт. Это большое мягкое пятно на полу, и
    // разобранное на частицы оно давало чёрную полосу поперёк кадра: пиксели
    // тени улетали вместе с корпусом и выстраивались вдоль цепочки. Тень
    // принадлежит полу, а не предмету, и переноситься ей незачем.
    const rig = this.rigs.get(seat.device);
    if (rig) rig.patch.visible = false;
    this.draw(seat, t);
    if (rig) rig.patch.visible = true;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    cv.getContext("2d")!.drawImage(this.renderer.domElement, 0, 0, w, h);
    return cv;
  }

  dispose() {
    this.renderer.dispose();
    for (const tex of this.shots.values()) tex.dispose();
  }
}

/** Габариты предмета в системе держателя, с учётом обоих крайних положений
 *  крышки: восемь углов объединённой коробки. */
function spanOf(rig: Rig, root: THREE.Object3D): THREE.Vector3[] {
  const box = new THREE.Box3();
  for (const deg of [0, rig.restDeg]) {
    if (rig.hinge && rig.closedRad)
      rig.hinge.rotation.x = (1 - deg / rig.restDeg) * rig.closedRad;
    rig.holder.updateMatrixWorld(true);
    box.union(new THREE.Box3().setFromObject(root));
  }
  const out: THREE.Vector3[] = [];
  for (const x of [box.min.x, box.max.x])
    for (const y of [box.min.y, box.max.y])
      for (const z of [box.min.z, box.max.z]) out.push(new THREE.Vector3(x, y, z));
  return out;
}

/** Контактная тень: почти чёрное прилегание под торцом с быстрым спадом.
 *
 *  Карта теней от направленного света даёт ровную полутень и в точке касания
 *  не делает ничего — предмет выглядит подвешенным. Это и есть главный сигнал
 *  «игрушка». Пятно кладётся отдельной плашкой под след предмета. */
function contactPatch(root: THREE.Object3D): THREE.Mesh {
  const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
  const patch = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: contactTexture(), transparent: true, depthWrite: false,
    }));
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = 0.0006;
  patch.scale.set(size.x * 1.35, size.z * 1.45, 1);
  patch.renderOrder = -1;
  return patch;
}

let contactMap: THREE.Texture | null = null;
function contactTexture(): THREE.Texture {
  if (contactMap) return contactMap;
  const size = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const g = cv.getContext("2d")!;
  const grad = g.createRadialGradient(
    size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(0,0,0,0.85)");
  grad.addColorStop(0.18, "rgba(0,0,0,0.55)");
  grad.addColorStop(0.42, "rgba(0,0,0,0.20)");
  grad.addColorStop(0.72, "rgba(0,0,0,0.05)");
  grad.addColorStop(1.0, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  contactMap = new THREE.CanvasTexture(cv);
  contactMap.colorSpace = THREE.SRGBColorSpace;
  return contactMap;
}
