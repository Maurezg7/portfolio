// Visor 3D de NODUS. Se descarga sólo cuando alguien toca "INSPECCIONAR 3D":
// el inicio no paga ni un byte de Three.js si nadie lo pide.
import {
  ACESFilmicToneMapping,
  AmbientLight,
  AnimationMixer,
  Color,
  DirectionalLight,
  Mesh,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  Timer,
  Vector2,
  WebGLRenderer,
  type Material,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export interface ViewerOptions {
  reduceMotion: boolean;
  lowPower: boolean;
}

/** Monta el visor dentro de host y devuelve la función que lo desarma por completo. */
export async function mountViewer(host: HTMLElement, url: string, opts: ViewerOptions): Promise<() => void> {
  const renderer = new WebGLRenderer({ antialias: !opts.lowPower, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, opts.lowPower ? 1.25 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  scene.background = new Color(0x050806);

  // Reflejos suaves para el metal; sin esto la armadura se ve negra plana.
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
  scene.environment = env;
  scene.environmentIntensity = 0.32;

  // Las mismas luces que el render de Blender (Blender Z-arriba → Three Y-arriba).
  scene.add(new AmbientLight(0x1d2a1d, 0.6));
  const key = new DirectionalLight(0xdfe8ff, 2.4);
  key.position.set(2.6, 3.6, 2.6);
  scene.add(key);
  const rimGreen = new PointLight(0x7dff5a, 9, 0, 1.6);
  rimGreen.position.set(-2.4, 2.8, -1.8);
  const rimOrange = new PointLight(0xff9a3d, 9, 0, 1.6);
  rimOrange.position.set(2.6, 2.4, -1.6);
  scene.add(rimGreen, rimOrange);

  // Mismo encuadre que la cámara de Blender (33 mm): todo NODUS entra en pantalla.
  const camera = new PerspectiveCamera(50, 1, 0.1, 60);
  camera.position.set(2.0, 1.45, 4.4);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.5, 0);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 3;
  controls.maxDistance = 8;
  controls.minPolarAngle = 0.45;
  controls.maxPolarAngle = 1.62;
  controls.autoRotate = !opts.reduceMotion;
  controls.autoRotateSpeed = 1.1;
  controls.update();
  // Al tocarlo, deja de girar solo: manda quien lo inspecciona.
  const stopAuto = () => (controls.autoRotate = false);
  controls.addEventListener("start", stopAuto);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.42, 0.3, 1.15);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;
  scene.add(model);
  // Cycles aguanta emisiones de 6 a 10; en tiempo real con resplandor encandilan.
  model.traverse((obj: Object3D) => {
    if (!(obj instanceof Mesh)) return;
    const mats: Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      const std = m as Material & { emissiveIntensity?: number; clearcoat?: number };
      if (std.emissiveIntensity && std.emissiveIntensity > 1) std.emissiveIntensity *= 0.26;
      // el barniz convierte cada luz puntual en un destello que el resplandor agranda
      if (std.clearcoat) std.clearcoat *= 0.35;
    }
  });
  const halo = model.getObjectByName("halo_pivot");
  const mixer = new AnimationMixer(model);
  if (!opts.reduceMotion) for (const clip of gltf.animations) mixer.clipAction(clip).play();

  host.appendChild(renderer.domElement);

  const resize = () => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Sólo dibuja mientras se ve: fuera de pantalla o en otra pestaña no gasta nada.
  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(host);

  const timer = new Timer();
  timer.connect(document);
  const frame = () => {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.1);
    if (!visible || document.hidden) return;
    mixer.update(dt);
    controls.update(dt);
    halo?.lookAt(camera.position);
    composer.render(dt);
  };
  // Primer cuadro antes de mostrarse: el visor aparece ya dibujado, nunca vacío.
  halo?.lookAt(camera.position);
  composer.render(0);
  renderer.setAnimationLoop(frame);

  return () => {
    renderer.setAnimationLoop(null);
    timer.dispose();
    ro.disconnect();
    io.disconnect();
    controls.removeEventListener("start", stopAuto);
    controls.dispose();
    mixer.stopAllAction();
    model.traverse((obj: Object3D) => {
      if (!(obj instanceof Mesh)) return;
      obj.geometry.dispose();
      const mats: Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => m.dispose());
    });
    env.dispose();
    bloom.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
