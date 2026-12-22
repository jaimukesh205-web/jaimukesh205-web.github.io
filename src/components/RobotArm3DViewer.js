import { html, React } from "../lib/react.js";
import * as THREE from "https://esm.sh/three@0.160.0";
import { OrbitControls } from "https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js";

export function RobotArm3DViewer() {
  const mountRef = React.useRef(null);
  const controlsRef = React.useRef(null);
  const cameraRef = React.useRef(null);
  const stateRef = React.useRef({ mode: "pick", autoRotate: true });

  const [mode, setMode] = React.useState("pick");
  const [autoRotate, setAutoRotate] = React.useState(true);

  React.useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  React.useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const setCameraPreset = (preset) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const presets = {
      iso: [2.6, 2.1, 2.8],
      front: [0, 1.3, 3.6],
      side: [3.6, 1.3, 0],
      top: [0.01, 4.0, 0.01],
    };
    const pos = presets[preset] || presets.iso;
    cam.position.set(pos[0], pos[1], pos[2]);
    ctrl.target.set(0, 0.9, 0);
    ctrl.update();
  };

  React.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 320;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(2.6, 2.1, 2.8);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 0.9, 0);
    controls.minDistance = 1.6;
    controls.maxDistance = 6.5;
    controls.autoRotate = stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.1;
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xffd6d9, 0.8));
    const keyLight = new THREE.DirectionalLight(0xff1e2d, 1.4);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff7b00, 0.85);
    rimLight.position.set(-4, 4, -3);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(7, 20, 0xff1e2d, 0x2b1016);
    grid.material.opacity = 0.5;
    grid.material.transparent = true;
    scene.add(grid);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x161218, metalness: 0.65, roughness: 0.32 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x261c22, metalness: 0.75, roughness: 0.35 });
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0xff1e2d,
      emissive: 0x800010,
      emissiveIntensity: 0.75,
      metalness: 0.4,
      roughness: 0.25,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xff7b00,
      emissive: 0x662e00,
      emissiveIntensity: 0.55,
      metalness: 0.5,
      roughness: 0.3,
    });

    // Base Plate
    const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.14, 28), darkMat);
    basePlate.position.y = 0.07;
    scene.add(basePlate);

    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 10, 32), cyanMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.14;
    scene.add(baseRing);

    // Joint 1: Base Turret Yaw
    const waistYaw = new THREE.Group();
    waistYaw.position.y = 0.14;
    scene.add(waistYaw);

    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.28, 24), bodyMat);
    turret.position.y = 0.14;
    waistYaw.add(turret);

    // Joint 2: Shoulder Pitch
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.y = 0.34;
    waistYaw.add(shoulderPivot);

    const shoulderJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.32, 20), amberMat);
    shoulderJoint.rotation.z = Math.PI / 2;
    shoulderPivot.add(shoulderJoint);

    // Upper Arm Link
    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.86, 0.18), bodyMat);
    upperArm.position.y = 0.43;
    shoulderPivot.add(upperArm);

    // Joint 3: Elbow Pitch
    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = 0.86;
    shoulderPivot.add(elbowPivot);

    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 20), cyanMat);
    elbowJoint.rotation.z = Math.PI / 2;
    elbowPivot.add(elbowJoint);

    // Forearm Link
    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.72, 0.14), darkMat);
    forearm.position.y = 0.36;
    elbowPivot.add(forearm);

    // Joint 4: Wrist Pitch
    const wristPivot = new THREE.Group();
    wristPivot.position.y = 0.72;
    elbowPivot.add(wristPivot);

    const wristJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.2, 16), amberMat);
    wristJoint.rotation.z = Math.PI / 2;
    wristPivot.add(wristJoint);

    // End-Effector Gripper Mount
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.1), bodyMat);
    palm.position.y = 0.12;
    wristPivot.add(palm);

    const leftFinger = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.05), cyanMat);
    leftFinger.position.set(-0.07, 0.24, 0);
    wristPivot.add(leftFinger);

    const rightFinger = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.05), cyanMat);
    rightFinger.position.set(0.07, 0.24, 0);
    wristPivot.add(rightFinger);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const curMode = stateRef.current.mode;

      if (curMode === "pick") {
        waistYaw.rotation.y = Math.sin(t * 0.9) * 1.1;
        shoulderPivot.rotation.x = 0.35 + Math.sin(t * 1.8) * 0.28;
        elbowPivot.rotation.x = 0.85 + Math.cos(t * 1.8) * 0.32;
        wristPivot.rotation.x = 0.45 - Math.sin(t * 1.8) * 0.2;
        const grip = 0.045 + (Math.sin(t * 3.6) * 0.5 + 0.5) * 0.04;
        leftFinger.position.x = -grip;
        rightFinger.position.x = grip;
      } else if (curMode === "sweep") {
        waistYaw.rotation.y = t * 0.8;
        shoulderPivot.rotation.x = 0.45 + Math.sin(t * 1.4) * 0.25;
        elbowPivot.rotation.x = 0.7 + Math.sin(t * 1.4 + 1) * 0.25;
        wristPivot.rotation.x = 0.35;
        leftFinger.position.x = -0.075;
        rightFinger.position.x = 0.075;
      } else {
        waistYaw.rotation.y = 0;
        shoulderPivot.rotation.x = 0.28;
        elbowPivot.rotation.x = 0.95;
        wristPivot.rotation.x = 0.4;
        leftFinger.position.x = -0.07;
        rightFinger.position.x = 0.07;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return html`
    <div className="viewer-3d-wrap">
      <div className="viewer-3d-hud">
        <span>3D KINEMATIC MODEL // ARTICULATED ROBOTIC ARM</span>
        <span>DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-CLICK PAN</span>
      </div>
      <div
        ref=${mountRef}
        className="viewer-3d-canvas"
        style=${{ height: "320px" }}
        aria-label="Interactive 3D Robotic Arm Model"
      ></div>
      <div className="viewer-3d-controls">
        <div className="viewer-btn-group" role="group" aria-label="Robot arm motion mode">
          <button
            type="button"
            className=${`viewer-chip ${mode === "pick" ? "active" : ""}`}
            onClick=${() => setMode("pick")}
          >
            PICK & PLACE
          </button>
          <button
            type="button"
            className=${`viewer-chip ${mode === "sweep" ? "active" : ""}`}
            onClick=${() => setMode("sweep")}
          >
            JOINT SWEEP
          </button>
          <button
            type="button"
            className=${`viewer-chip ${mode === "home" ? "active" : ""}`}
            onClick=${() => setMode("home")}
          >
            HOME POSE
          </button>
        </div>

        <div className="viewer-btn-group" role="group" aria-label="Camera presets">
          <button type="button" className="viewer-chip" onClick=${() => setCameraPreset("iso")}>ISO</button>
          <button type="button" className="viewer-chip" onClick=${() => setCameraPreset("front")}>FRONT</button>
          <button type="button" className="viewer-chip" onClick=${() => setCameraPreset("side")}>SIDE</button>
          <button type="button" className="viewer-chip" onClick=${() => setCameraPreset("top")}>TOP</button>
          <button
            type="button"
            className=${`viewer-chip ${autoRotate ? "active" : ""}`}
            onClick=${() => setAutoRotate((r) => !r)}
          >
            ${autoRotate ? "AUTO-ROTATE: ON" : "AUTO-ROTATE: OFF"}
          </button>
        </div>
      </div>
    </div>
  `;
}
