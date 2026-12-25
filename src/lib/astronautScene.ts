import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Tone = "white" | "black" | "dots";

const TONES: Record<Tone, number> = { white: 0, dots: 1, black: 2 };

// flat paper look: no lights, shade turns into halftone dots
const inkVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const inkFragment = /* glsl */ `
  uniform float tone;
  uniform float cell;
  varying vec3 vNormal;
  void main() {
    float light = dot(normalize(vNormal), normalize(vec3(-0.45, 0.65, 0.6)));
    vec2 p = mat2(0.82, 0.57, -0.57, 0.82) * gl_FragCoord.xy / cell;
    float dist = length(fract(p) - 0.5);
    float radius = tone > 0.5 ? 0.3 : clamp((0.12 - light) * 0.6, 0.0, 0.42);
    float ink = 1.0 - smoothstep(radius - 0.08, radius + 0.08, dist);
    if (radius <= 0.0) ink = 0.0;
    if (tone > 1.5) ink = 1.0 - smoothstep(0.955, 0.965, light);
    gl_FragColor = vec4(vec3(mix(1.0, 0.04, ink)), 1.0);
  }
`;
// grows the shape by a constant width on screen
const hullVertex = /* glsl */ `
  uniform float width;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    view.xyz += normalize(normalMatrix * normal) * width;
    gl_Position = projectionMatrix * view;
  }
`;
const hullFragment = /* glsl */ `
  uniform vec3 color;
  void main() { gl_FragColor = vec4(color, 1.0); }
`;

/** Returns a cleanup function. Throws when WebGL is unavailable. */
export function mountAstronaut(
  container: HTMLElement,
  tumbling: boolean,
  onLost: () => void,
) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  container.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.z = tumbling ? 13 : 11.8;

  const cell = { value: 5 };
  const ink = (tone: Tone) =>
    new THREE.ShaderMaterial({
      uniforms: { tone: { value: TONES[tone] }, cell },
      vertexShader: inkVertex,
      fragmentShader: inkFragment,
    });
  const materials = {
    white: ink("white"),
    black: ink("black"),
    dots: ink("dots"),
  };
  const outline = new THREE.ShaderMaterial({
    uniforms: {
      width: { value: 0.05 },
      color: { value: new THREE.Color(0.04, 0.04, 0.04) },
    },
    vertexShader: hullVertex,
    fragmentShader: hullFragment,
    side: THREE.BackSide,
  });
  // drawn first without depth, so it only shows around the whole silhouette
  const border = new THREE.ShaderMaterial({
    uniforms: {
      width: { value: 0.2 },
      color: { value: new THREE.Color(1, 1, 1) },
    },
    vertexShader: hullVertex,
    fragmentShader: hullFragment,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
  });

  const add = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    tone: Tone,
    [x, y, z]: [number, number, number],
    scale: [number, number, number] = [1, 1, 1],
  ) => {
    const part = new THREE.Group();
    const back = new THREE.Mesh(geometry, border);
    back.renderOrder = -1;
    part.add(back, new THREE.Mesh(geometry, outline), new THREE.Mesh(geometry, materials[tone]));
    part.position.set(x, y, z);
    part.scale.set(...scale);
    parent.add(part);
    return part;
  };
  const ball = new THREE.SphereGeometry(1, 48, 32);

  const body = new THREE.Group();
  body.position.y = -0.35;
  scene.add(body);

  add(body, new RoundedBoxGeometry(1.5, 1.7, 0.6, 6, 0.25), "dots", [0, -0.45, -0.65]);
  add(body, new RoundedBoxGeometry(1.35, 1.5, 0.95, 8, 0.42), "white", [0, -0.6, 0]);
  add(body, new RoundedBoxGeometry(0.72, 0.42, 0.16, 4, 0.07), "black", [0, -0.62, 0.48]);
  add(body, ball, "white", [-0.17, -0.62, 0.58], [0.07, 0.07, 0.05]);
  add(body, ball, "white", [0.13, -0.62, 0.58], [0.12, 0.09, 0.05]);

  const limb = (
    parent: THREE.Object3D,
    [x, y, z]: [number, number, number],
    length: number,
    radius: number,
    end: [number, number, number],
  ) => {
    const joint = new THREE.Group();
    joint.position.set(x, y, z);
    parent.add(joint);
    add(joint, new THREE.CapsuleGeometry(radius, length, 10, 24), "white", [0, -length / 2, 0]);
    add(joint, ball, "black", [0, -length - radius * 0.7, end[2] * 0.3], end);
    return joint;
  };
  const leftArm = limb(body, [-0.68, -0.12, 0], 0.75, 0.23, [0.27, 0.27, 0.27]);
  const rightArm = limb(body, [0.68, -0.12, 0], 0.75, 0.23, [0.27, 0.27, 0.27]);
  const leftLeg = limb(body, [-0.36, -1.3, 0], 0.62, 0.27, [0.31, 0.24, 0.42]);
  const rightLeg = limb(body, [0.36, -1.3, 0], 0.62, 0.27, [0.31, 0.24, 0.42]);

  const head = new THREE.Group();
  head.position.y = 0.95;
  body.add(head);
  add(head, ball, "black", [-1.06, 0, 0], [0.18, 0.34, 0.34]);
  add(head, ball, "black", [1.06, 0, 0], [0.18, 0.34, 0.34]);
  add(head, ball, "white", [0, 0, 0], [1.1, 1.02, 1.02]);
  add(head, ball, "black", [0, -0.02, 0.42], [0.82, 0.62, 0.68]);
  add(head, ball, "white", [-0.2, 0.14, 1.08], [0.13, 0.05, 0.04]).rotation.z = 0.5;
  add(head, new THREE.CapsuleGeometry(0.035, 0.4, 4, 12), "black", [0.62, 1.05, 0]);
  add(head, ball, "white", [0.62, 1.36, 0], [0.12, 0.12, 0.12]);

  const resize = () => {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    const ratio = Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(clientWidth, clientHeight, false);
    cell.value = Math.max(3, clientHeight / 62) * ratio;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  const look = { x: 0, y: 0 };
  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    look.x = THREE.MathUtils.clamp((event.clientX - rect.x - rect.width / 2) / 500, -1, 1);
    look.y = THREE.MathUtils.clamp((event.clientY - rect.y - rect.height / 2) / 400, -1, 1);
  };
  addEventListener("pointermove", onPointerMove, { passive: true });

  let last = 0;
  const render = (now: number) => {
    const t = now / 1000;
    const ease = 1 - Math.exp(-6 * Math.min(t - last, 0.1));
    last = t;
    head.rotation.y += (look.x * 0.75 - head.rotation.y) * ease;
    head.rotation.x += (look.y * 0.45 - head.rotation.x) * ease;
    // the body follows the head more slowly
    body.rotation.y += (look.x * 0.4 - body.rotation.y) * ease * 0.5;
    body.rotation.z = -0.12 + Math.sin(t * 0.7) * 0.06;
    body.position.y = -0.2 + Math.sin(t * 1.1) * 0.12;
    leftArm.rotation.z = -0.55 + Math.sin(t * 0.9) * 0.1;
    rightArm.rotation.z = 2.1 + Math.sin(t * 3.2) * 0.22;
    leftLeg.rotation.set(0.25 + Math.sin(t * 0.8) * 0.12, 0, -0.14);
    rightLeg.rotation.set(-0.1 + Math.sin(t * 0.8 + 2) * 0.12, 0, 0.16);
    if (tumbling) {
      body.rotation.z = -0.35 + t * 0.3;
      body.rotation.x = Math.sin(t * 0.5) * 0.35;
      body.position.set(Math.sin(t * 0.4) * 0.2, Math.cos(t * 0.6) * 0.2, 0);
      leftArm.rotation.z = -1.7 + Math.sin(t * 1.7) * 0.4;
      rightArm.rotation.z = 1.9 + Math.sin(t * 1.4 + 1) * 0.4;
      leftLeg.rotation.z = -0.4;
      rightLeg.rotation.z = 0.35;
    }
    renderer.render(scene, camera);
  };
  const visibility = new IntersectionObserver(([entry]) =>
    renderer.setAnimationLoop(entry.isIntersecting ? render : null),
  );
  visibility.observe(container);
  render(performance.now());

  const dispose = () => {
    canvas.removeEventListener("webglcontextlost", lost);
    renderer.setAnimationLoop(null);
    visibility.disconnect();
    resizeObserver.disconnect();
    removeEventListener("pointermove", onPointerMove);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) object.geometry.dispose();
    });
    [...Object.values(materials), outline, border].forEach((m) => m.dispose());
    renderer.dispose();
    canvas.remove();
  };
  const lost = () => {
    dispose();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);
  return dispose;
}
