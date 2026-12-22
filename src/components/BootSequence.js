import { html, React } from "../lib/react.js";
import * as THREE from "https://esm.sh/three@0.160.0";

const DURATION_SEC = 10;

const BOOT_PHASES = [
  { at: 0, text: "INITIALIZING ATOMIC MATRIX..." },
  { at: 2.5, text: "ASSEMBLING JARVIS CORE..." },
  { at: 5, text: "JARVIS SYSTEM IS INSTALLED" },
  { at: 7.5, text: "PORTFOLIO SYSTEM ONLINE // WELCOME, JAI MUKESH R.C" },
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
    scene.fog = new THREE.FogExp2(0x05080f, 0.08);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 60);
    camera.position.set(0, 1.5, 6.0);

    scene.add(new THREE.AmbientLight(0xbbeeff, 0.65));
    const redLight = new THREE.PointLight(0x00e5ff, 4, 20);
    redLight.position.set(0, 2, 2);
    scene.add(redLight);
    const amberLight = new THREE.PointLight(0xffab00, 3, 20);
    amberLight.position.set(-3, -1, 2);
    scene.add(amberLight);

    // JARVIS circuit grid
    const grid = new THREE.GridHelper(36, 48, 0x00e5ff, 0x10253a);
    grid.position.y = -1.7;
    scene.add(grid);

    // Core Group (fades in as atoms join together)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.0,
    });
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), icoMat);
    coreGroup.add(ico);

    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xffab00,
      emissive: 0xcc7700,
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.2,
      transparent: true,
      opacity: 0.0,
    });
    const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), innerMat);
    coreGroup.add(innerCore);

    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.0 });
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xffab00, transparent: true, opacity: 0.0 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.022, 12, 64), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.018, 12, 64), ringMat2);
    ring2.rotation.x = Math.PI / 3;
    coreGroup.add(ring1, ring2);

    // 480 Small Atoms that start scattered and join together to form the JARVIS core
    const atomCount = 480;
    const startPos = new Float32Array(atomCount * 3);
    const targetPos = new Float32Array(atomCount * 3);
    const currentPos = new Float32Array(atomCount * 3);
    const colors = new Float32Array(atomCount * 3);

    const cRed = new THREE.Color(0x00e5ff);
    const cAmber = new THREE.Color(0xffab00);

    for (let i = 0; i < atomCount; i++) {
      // Scattered start positions in 3D space
      const sAngle = Math.random() * Math.PI * 2;
      const sPhi = Math.acos(2 * Math.random() - 1);
      const sRadius = 4.0 + Math.random() * 6.5;
      startPos[i * 3] = sRadius * Math.sin(sPhi) * Math.cos(sAngle);
      startPos[i * 3 + 1] = sRadius * Math.sin(sPhi) * Math.sin(sAngle);
      startPos[i * 3 + 2] = sRadius * Math.cos(sPhi);

      // Target positions: half on core sphere, half on orbital rings
      if (i < atomCount * 0.65) {
        const tAngle = (i / (atomCount * 0.65)) * Math.PI * 24;
        const tPhi = Math.acos(1 - (2 * (i + 0.5)) / (atomCount * 0.65));
        const r = 0.96;
        targetPos[i * 3] = r * Math.sin(tPhi) * Math.cos(tAngle);
        targetPos[i * 3 + 1] = r * Math.sin(tPhi) * Math.sin(tAngle);
        targetPos[i * 3 + 2] = r * Math.cos(tPhi);
      } else {
        const ringAngle = Math.random() * Math.PI * 2;
        const ringR = i % 2 === 0 ? 1.45 : 1.82;
        targetPos[i * 3] = ringR * Math.cos(ringAngle);
        targetPos[i * 3 + 1] = i % 2 === 0 ? 0 : ringR * Math.sin(ringAngle) * 0.85;
        targetPos[i * 3 + 2] = i % 2 === 0 ? ringR * Math.sin(ringAngle) : ringR * Math.sin(ringAngle) * 0.5;
      }

      currentPos[i * 3] = startPos[i * 3];
      currentPos[i * 3 + 1] = startPos[i * 3 + 1];
      currentPos[i * 3 + 2] = startPos[i * 3 + 2];

      const col = i % 3 === 0 ? cAmber : cRed;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const atomGeo = new THREE.BufferGeometry();
    atomGeo.setAttribute("position", new THREE.BufferAttribute(currentPos, 3));
    atomGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const atomMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const atomSwarm = new THREE.Points(atomGeo, atomMat);
    coreGroup.add(atomSwarm);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Join atoms smoothly over the first 5.5 seconds
      const joinProgress = Math.min(1, t / 5.5);
      const ease = 1 - Math.pow(1 - joinProgress, 3);

      const posAttr = atomGeo.getAttribute("position");
      for (let i = 0; i < atomCount * 3; i++) {
        posAttr.array[i] = startPos[i] + (targetPos[i] - startPos[i]) * ease;
      }
      posAttr.needsUpdate = true;

      // Solidify holographic wireframe & rings as atoms join
      const solidAlpha = Math.max(0, Math.min(1, (t - 3.2) / 2.5));
      icoMat.opacity = solidAlpha * 0.85;
      innerMat.opacity = solidAlpha;
      ringMat1.opacity = solidAlpha * 0.75;
      ringMat2.opacity = solidAlpha * 0.65;

      coreGroup.rotation.y = t * 0.55;
      ico.rotation.x = t * 0.3;
      innerCore.rotation.y = -t * 1.1;
      ring1.rotation.z = t * 0.7;
      ring2.rotation.y = -t * 0.6;

      grid.position.z = (t * 1.5) % 0.75;

      camera.position.x = Math.sin(t * 0.4) * 1.8;
      camera.position.y = 1.2 + Math.cos(t * 0.3) * 0.35;
      camera.position.z = 5.8 - Math.min(t / DURATION_SEC, 1) * 1.6;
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
