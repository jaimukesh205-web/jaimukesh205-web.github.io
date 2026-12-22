import { html, React } from "../lib/react.js";
import * as THREE from "https://esm.sh/three@0.160.0";

const DURATION_SEC = 20;

const BOOT_PHASES = [
  { at: 0, text: "INITIALIZING ARES // JARVIS INTERFACE..." },
  { at: 4, text: "LOADING 12-DOF QUADRUPED DIGITAL TWIN..." },
  { at: 8, text: "CALIBRATING 5-STATION WAREHOUSE SIMULATION..." },
  { at: 12, text: "SYNCING ARTICULATED ROBOTIC ARM KINEMATICS..." },
  { at: 16, text: "PORTFOLIO SYSTEM ONLINE // WELCOME TO JAI MUKESH R.C" },
];

export function BootSequence({ system, onComplete }) {
  const mountRef = React.useRef(null);
  const [hidden, setHidden] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);

  const finishIntro = React.useCallback(() => {
    setHidden(true);
    if (onComplete) onComplete();
  }, [onComplete]);

  React.useEffect(() => {
    if (hidden) return;
    const start = performance.now();
    const interval = setInterval(() => {
      const sec = Math.min(DURATION_SEC, (performance.now() - start) / 1000);
      setElapsed(sec);
      if (sec >= DURATION_SEC) {
        clearInterval(interval);
        finishIntro();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [hidden, finishIntro]);

  React.useEffect(() => {
    if (hidden) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040407, 0.09);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 60);
    camera.position.set(0, 1.8, 6.5);

    scene.add(new THREE.AmbientLight(0xffd6d9, 0.6));
    const redLight = new THREE.PointLight(0xff1e2d, 4, 20);
    redLight.position.set(0, 2, 2);
    scene.add(redLight);
    const amberLight = new THREE.PointLight(0xff7b00, 3, 20);
    amberLight.position.set(-3, -1, 2);
    scene.add(amberLight);

    // Moving TRON: Ares laser grid
    const grid = new THREE.GridHelper(36, 48, 0xff1e2d, 0x2b0b12);
    grid.position.y = -1.6;
    scene.add(grid);

    // Central Holographic Core
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      new THREE.MeshBasicMaterial({ color: 0xff1e2d, wireframe: true, transparent: true, opacity: 0.85 })
    );
    coreGroup.add(ico);

    const innerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({
        color: 0xff7b00,
        emissive: 0xff3b00,
        emissiveIntensity: 0.9,
        metalness: 0.5,
        roughness: 0.2,
      })
    );
    coreGroup.add(innerCore);

    // 3 Gyroscope Orbital Rings
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xff1e2d, transparent: true, opacity: 0.75 });
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xff7b00, transparent: true, opacity: 0.65 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.022, 12, 64), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.018, 12, 64), ringMat2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.014, 12, 64), ringMat1);
    ring2.rotation.x = Math.PI / 3;
    ring3.rotation.y = Math.PI / 4;
    coreGroup.add(ring1, ring2, ring3);

    // Particle Field
    const count = 220;
    const posArr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      posArr[i * 3] = (Math.random() - 0.5) * 18;
      posArr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xff4d5a, size: 0.06, transparent: true, opacity: 0.75 })
    );
    scene.add(particles);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ico.rotation.y = t * 0.65;
      ico.rotation.x = t * 0.35;
      innerCore.rotation.y = -t * 1.1;
      ring1.rotation.z = t * 0.8;
      ring1.rotation.x = Math.sin(t * 0.5) * 0.4;
      ring2.rotation.y = -t * 0.7;
      ring3.rotation.x = t * 0.55;
      particles.rotation.y = t * 0.08;

      // Grid forward fly-through illusion
      grid.position.z = (t * 1.5) % 0.75;

      // Cinematic camera sweep over 20s
      camera.position.x = Math.sin(t * 0.35) * 2.2;
      camera.position.y = 1.2 + Math.cos(t * 0.25) * 0.45;
      camera.position.z = 5.6 - Math.min(t / DURATION_SEC, 1) * 1.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [hidden]);

  const pct = Math.min(100, Math.round((elapsed / DURATION_SEC) * 100));
  const remaining = Math.max(0, Math.ceil(DURATION_SEC - elapsed));
  const activePhase =
    [...BOOT_PHASES].reverse().find((p) => elapsed >= p.at) || BOOT_PHASES[0];

  return html`
    <div
      className=${`boot-overlay ${hidden ? "is-hidden" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="3D portfolio introduction sequence"
    >
      <div ref=${mountRef} className="boot-3d-bg" aria-hidden="true"></div>

      <div className="boot-card boot-card-hud">
        <p className="boot-title">${activePhase.text}</p>
        <p className="boot-sub">
          ${system.unitId} // ${system.systemTag} // ${remaining}s REMAINING (${pct}%)
        </p>
        <div className="boot-bar" aria-hidden="true">
          <div className="boot-bar-fill-live" style=${{ width: `${pct}%` }}></div>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick=${finishIntro}
        >
          SKIP INTRO ->
        </button>
      </div>
    </div>
  `;
}
