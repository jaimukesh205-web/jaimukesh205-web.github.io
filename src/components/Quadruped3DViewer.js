import { html, React } from "../lib/react.js";
import * as THREE from "https://esm.sh/three@0.160.0";
import { OrbitControls } from "https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js";

export function Quadruped3DViewer() {
  const mountRef = React.useRef(null);
  const controlsRef = React.useRef(null);
  const cameraRef = React.useRef(null);
  const stateRef = React.useRef({ mode: "trot", autoRotate: true });

  const [mode, setMode] = React.useState("trot");
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [webglError, setWebglError] = React.useState("");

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
      iso: [2.8, 1.8, 2.9],
      front: [0, 0.9, 3.6],
      side: [3.6, 0.9, 0],
      top: [0.01, 4.0, 0.01],
    };
    const pos = presets[preset] || presets.iso;
    cam.position.set(pos[0], pos[1], pos[2]);
    ctrl.target.set(0, 0.55, 0);
    ctrl.update();
  };

  React.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      setWebglError("WebGL 3D context unavailable in this browser.");
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(2.8, 1.8, 2.9);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 0.55, 0);
    controls.minDistance = 1.6;
    controls.maxDistance = 6.5;
    controls.autoRotate = stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.3;
    controlsRef.current = controls;

    // Lighting
    scene.add(new THREE.AmbientLight(0xbbeeff, 0.75));
    const keyLight = new THREE.DirectionalLight(0x00e5ff, 1.35);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffab00, 0.85);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Floor Grid
    const grid = new THREE.GridHelper(8, 24, 0x00e5ff, 0x15273b);
    grid.material.opacity = 0.45;
    grid.material.transparent = true;
    scene.add(grid);

    // Materials
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x192334,
      metalness: 0.65,
      roughness: 0.32,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x006680,
      emissiveIntensity: 0.6,
      metalness: 0.4,
      roughness: 0.25,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xffab00,
      emissive: 0x664000,
      emissiveIntensity: 0.5,
      metalness: 0.5,
      roughness: 0.3,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x2c3b52,
      metalness: 0.75,
      roughness: 0.35,
    });

    // Robot Root
    const robot = new THREE.Group();
    robot.position.y = 0.78;
    scene.add(robot);

    // Main Chassis Body
    const bodyGeo = new THREE.BoxGeometry(0.74, 0.22, 1.48);
    const bodyMesh = new THREE.Mesh(bodyGeo, chassisMat);
    robot.add(bodyMesh);

    // Top ESP32 Electronics Bay Lid
    const lidGeo = new THREE.BoxGeometry(0.56, 0.06, 1.05);
    const lidMesh = new THREE.Mesh(lidGeo, darkMetalMat);
    lidMesh.position.set(0, 0.14, 0);
    robot.add(lidMesh);

    // ESP32 Board Indicator on Top
    const espGeo = new THREE.BoxGeometry(0.24, 0.03, 0.38);
    const espMesh = new THREE.Mesh(espGeo, trimMat);
    espMesh.position.set(0, 0.18, 0.1);
    robot.add(espMesh);

    // Front Ultrasonic / Vision Sensor Module
    const headGeo = new THREE.BoxGeometry(0.46, 0.16, 0.14);
    const headMesh = new THREE.Mesh(headGeo, darkMetalMat);
    headMesh.position.set(0, 0.04, 0.78);
    robot.add(headMesh);

    [-0.12, 0.12].forEach((xOff) => {
      const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 16), trimMat);
      eye.rotation.x = Math.PI / 2;
      eye.position.set(xOff, 0.04, 0.85);
      robot.add(eye);
    });

    // Assistive Guide Handle (for visually impaired assistance concept)
    const handleGroup = new THREE.Group();
    const postGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.55, 12);
    [-0.18, 0.18].forEach((xOff) => {
      const post = new THREE.Mesh(postGeo, darkMetalMat);
      post.position.set(xOff, 0.38, -0.45);
      post.rotation.x = -0.35;
      handleGroup.add(post);
    });
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.42, 12), amberMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.set(0, 0.64, -0.55);
    handleGroup.add(grip);
    robot.add(handleGroup);

    // Build 4 Articulated 3-DOF Legs (12-DOF total)
    const legSpecs = [
      { name: "FL", x: 0.42, z: 0.56, side: 1, phase: 0 },
      { name: "FR", x: -0.42, z: 0.56, side: -1, phase: Math.PI },
      { name: "RL", x: 0.42, z: -0.56, side: 1, phase: Math.PI },
      { name: "RR", x: -0.42, z: -0.56, side: -1, phase: 0 },
    ];

    const legs = legSpecs.map((spec) => {
      const hipAbduct = new THREE.Group();
      hipAbduct.position.set(spec.x, -0.02, spec.z);
      robot.add(hipAbduct);

      // Hip Servo Housing
      const hipJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16), amberMat);
      hipJoint.rotation.z = Math.PI / 2;
      hipAbduct.add(hipJoint);

      const thighPivot = new THREE.Group();
      thighPivot.position.set(spec.side * 0.08, 0, 0);
      hipAbduct.add(thighPivot);

      // Upper Leg (Thigh)
      const thighMesh = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.11), chassisMat);
      thighMesh.position.set(0, -0.2, 0);
      thighPivot.add(thighMesh);

      // Knee Servo
      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -0.4, 0);
      thighPivot.add(kneePivot);

      const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.11, 16), trimMat);
      kneeJoint.rotation.z = Math.PI / 2;
      kneePivot.add(kneeJoint);

      // Lower Leg (Shin)
      const shinMesh = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.4, 0.08), darkMetalMat);
      shinMesh.position.set(0, -0.2, 0);
      kneePivot.add(shinMesh);

      // Foot Pad
      const footMesh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), amberMat);
      footMesh.position.set(0, -0.4, 0);
      kneePivot.add(footMesh);

      return { spec, hipAbduct, thighPivot, kneePivot };
    });

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const curMode = stateRef.current.mode;

      if (curMode === "trot") {
        robot.position.y = 0.78 + Math.abs(Math.sin(t * 4.2)) * 0.035;
        robot.rotation.x = Math.sin(t * 2.1) * 0.03;
        robot.rotation.z = Math.cos(t * 2.1) * 0.025;
        legs.forEach(({ spec, hipAbduct, thighPivot, kneePivot }) => {
          const s = Math.sin(t * 4.2 + spec.phase);
          const c = Math.cos(t * 4.2 + spec.phase);
          hipAbduct.rotation.z = 0;
          thighPivot.rotation.x = -0.35 + s * 0.34;
          kneePivot.rotation.x = 0.65 + Math.max(0, c) * 0.45;
        });
      } else if (curMode === "balance") {
        robot.position.y = 0.78;
        robot.rotation.x = Math.sin(t * 1.8) * 0.14;
        robot.rotation.z = Math.cos(t * 1.4) * 0.14;
        legs.forEach(({ hipAbduct, thighPivot, kneePivot }) => {
          hipAbduct.rotation.z = -robot.rotation.z * 0.6;
          thighPivot.rotation.x = -0.35 - robot.rotation.x * 0.7;
          kneePivot.rotation.x = 0.7;
        });
      } else {
        // neutral stance
        robot.position.y = 0.78;
        robot.rotation.set(0, 0, 0);
        legs.forEach(({ hipAbduct, thighPivot, kneePivot }) => {
          hipAbduct.rotation.z = 0;
          thighPivot.rotation.x = -0.35;
          kneePivot.rotation.x = 0.7;
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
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

  if (webglError) {
    return html`<div className="panel">${webglError}</div>`;
  }

  return html`
    <div className="viewer-3d-wrap">
      <div className="viewer-3d-hud">
        <span>3D KINEMATIC MODEL // 12-DOF QUADRUPED</span>
        <span>DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-CLICK PAN</span>
      </div>
      <div ref=${mountRef} className="viewer-3d-canvas" aria-label="Interactive 3D Quadruped Robot Dog"></div>
      <div className="viewer-3d-controls">
        <div className="viewer-btn-group" role="group" aria-label="Robot motion mode">
          <button
            type="button"
            className=${`viewer-chip ${mode === "trot" ? "active" : ""}`}
            onClick=${() => setMode("trot")}
          >
            TROT GAIT
          </button>
          <button
            type="button"
            className=${`viewer-chip ${mode === "balance" ? "active" : ""}`}
            onClick=${() => setMode("balance")}
          >
            PITCH / ROLL
          </button>
          <button
            type="button"
            className=${`viewer-chip ${mode === "stance" ? "active" : ""}`}
            onClick=${() => setMode("stance")}
          >
            STANCE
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
