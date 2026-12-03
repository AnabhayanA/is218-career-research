
import {
  ACESFilmicToneMapping, Box3, DirectionalLight, Group, PerspectiveCamera,
  PMREMGenerator, Scene, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "./three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "./three/examples/jsm/loaders/GLTFLoader.js";

export async function showArmor() {
  const stage = document.querySelector("#armor-stage");
  const controls = document.querySelector("#armor-controls");
  const renderer = new WebGLRenderer({ antialias: true });
  let asset;
  try {
    asset = await new GLTFLoader().loadAsync(new URL("./reference-armor.glb", import.meta.url).href);
  } catch (error) {
    renderer.dispose();
    throw error;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.01, 100);
  const armor = new Group();
  const bounds = new Box3().setFromObject(asset.scene);
  const size = bounds.getSize(new Vector3());
  asset.scene.position.sub(bounds.getCenter(new Vector3()));
  armor.add(asset.scene);
  scene.add(armor);

  const studio = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.04).texture;
  scene.environmentIntensity = 0.35;
  studio.dispose();
  pmrem.dispose();

  const keyLight = new DirectionalLight(0xffeee8, 1.1);
  keyLight.position.set(4, 6, 7);
  const rimLight = new DirectionalLight(0xa4bfff, 0.8);
  rimLight.position.set(-4, 1, -5);
  scene.add(keyLight, rimLight);

  const initialAngle = 0.25;
  let distance = 1;
  armor.rotation.y = initialAngle;
  const modelSpan = Math.max(size.x, size.y, size.z);
  renderer.setClearColor(0x191b21);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.7;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.domElement.setAttribute("role", "img");
  renderer.domElement.setAttribute("aria-label", "Interactive view of the original Iron Flight Blender armor");

  function render() {
    const { clientWidth, clientHeight } = stage;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    const fitDistance = modelSpan * 2.4 / Math.min(1, camera.aspect);
    camera.near = modelSpan * 0.1;
    camera.far = modelSpan * 20;
    camera.position.set(0, size.y * 0.08, fitDistance * distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    renderer.render(scene, camera);
  }

  controls.addEventListener("click", (event) => {
    switch (event.target.dataset.action) {
      case "left": armor.rotation.y -= Math.PI / 8; break;
      case "right": armor.rotation.y += Math.PI / 8; break;
      case "in": distance = Math.max(0.65, distance - 0.12); break;
      case "out": distance = Math.min(1.8, distance + 0.12); break;
      case "reset":
        distance = 1;
        armor.rotation.y = initialAngle;
        break;
      default: return;
    }
    render();
  });

  stage.replaceChildren(renderer.domElement);
  controls.hidden = false;
  new ResizeObserver(render).observe(stage);
  render();
}
