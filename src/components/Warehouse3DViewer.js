import { html, React } from "../lib/react.js";
import * as THREE from "https://esm.sh/three@0.160.0";
import { OrbitControls } from "https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js";

export function Warehouse3DViewer() {
  const mountRef = React.useRef(null);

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
    const height = container.clientHeight || 280;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(4.8, 3.6, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 0.35, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.9;
    controls.minDistance = 3;
    controls.maxDistance = 10;

    scene.add(new THREE.AmbientLight(0xbbeeff, 0.8));
    const keyLight = new THREE.DirectionalLight(0xff1e27, 1.3);
    keyLight.position.set(5, 8, 4);
    scene.add(keyLight);

    const amberLight = new THREE.DirectionalLight(0xffab00, 0.8);
    amberLight.position.set(-5, 4, -4);
    scene.add(amberLight);

    const grid = new THREE.GridHelper(10, 24, 0xff1e27, 0x2a080d);
    grid.material.opacity = 0.45;
    grid.material.transparent = true;
    scene.add(grid);

    const baseMat = new THREE.MeshStandardMaterial({ color: 0x162030, metalness: 0.65, roughness: 0.35 });
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0xff1e27,
      emissive: 0x006078,
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.25,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xffab00,
      emissive: 0x5c3a00,
      emissiveIntensity: 0.6,
      metalness: 0.4,
      roughness: 0.3,
    });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x26354a, metalness: 0.7, roughness: 0.3 });

    // Conveyor Backbone
    const track = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.1, 0.75), railMat);
    track.position.set(0, 0.15, 0);
    scene.add(track);

    // 5 Warehouse Stations (Station 1 - Station 5)
    const stationXs = [-2.6, -1.3, 0, 1.3, 2.6];
    const beacons = [];
    stationXs.forEach((x, idx) => {
      const stationGroup = new THREE.Group();
      stationGroup.position.set(x, 0, idx % 2 === 0 ? -0.95 : 0.95);

      // Station Pad
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.95), baseMat);
      pad.position.y = 0.08;
      stationGroup.add(pad);

      // Workstation Pillar / Gantry
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.68, 0.45), railMat);
      pillar.position.y = 0.5;
      stationGroup.add(pillar);

      // Status Beacon
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16),
        idx === 1 ? amberMat : cyanMat
      );
      beacon.position.y = 0.92;
      stationGroup.add(beacon);
      beacons.push(beacon);

      // Queue Buffer Slot
      const buffer = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.35), cyanMat);
      buffer.position.set(0, 0.03, idx % 2 === 0 ? 0.58 : -0.58);
      stationGroup.add(buffer);

      scene.add(stationGroup);
    });

    // Animated Job Crates moving along the 5 stations
    const crates = [0, 1, 2, 3].map((i) => {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.28, 0.32),
        i % 2 === 0 ? amberMat : cyanMat
      );
      crate.position.y = 0.35;
      scene.add(crate);
      return { mesh: crate, offset: i * 0.25 };
    });

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      crates.forEach((c) => {
        const phase = ((t * 0.18 + c.offset) % 1);
        c.mesh.position.x = -3.1 + phase * 6.2;
      });

      beacons.forEach((b, idx) => {
        b.position.y = 0.92 + Math.sin(t * 3 + idx) * 0.02;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 280;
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
    <div className="viewer-3d-wrap" style=${{ marginBottom: "12px" }}>
      <div className="viewer-3d-hud">
        <span>3D WAREHOUSE FLOW // 5 STATIONS</span>
        <span>DRAG TO ORBIT · SCROLL TO ZOOM</span>
      </div>
      <div
        ref=${mountRef}
        className="viewer-3d-canvas"
        style=${{ height: "250px" }}
        aria-label="3D 5-Station Warehouse Simulation Visualization"
      ></div>
    </div>
  `;
}
