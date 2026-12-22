import { html, React } from "../lib/react.js";

/**
 * Full-viewport transparent canvas overlay that renders TRON: Ares crimson & ember
 * micro-atoms converging onto a target section whenever a category is clicked or revealed.
 */
export function AresParticleOverlay({ trigger }) {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    if (!trigger || !trigger.targetId) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const targetEl = document.getElementById(trigger.targetId);
    if (!canvas || !targetEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = targetEl.getBoundingClientRect();
    const cx = Math.max(80, Math.min(w - 80, rect.left + rect.width / 2));
    const cy = Math.max(120, Math.min(h - 120, Math.max(rect.top, 90) + Math.min(rect.height, 420) * 0.4));

    const cards = Array.from(targetEl.querySelectorAll(".panel, .edu-stat, .skill-pill"));
    const anchors = cards.length
      ? cards.slice(0, 14).map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width * (0.2 + Math.random() * 0.6),
            y: r.top + r.height * (0.2 + Math.random() * 0.6),
          };
        })
      : [{ x: cx, y: cy }];

    const atomCount = 110;
    const atoms = Array.from({ length: atomCount }, (_, i) => {
      const dest = anchors[i % anchors.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * 340;
      return {
        sx: dest.x + Math.cos(angle) * dist,
        sy: dest.y + Math.sin(angle) * dist,
        dx: dest.x,
        dy: dest.y,
        size: 1.6 + Math.random() * 2.6,
        color: i % 3 === 0 ? "#ff7b00" : "#ff1e2d",
        delay: (i % 10) * 0.025,
      };
    });

    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);

      let alive = false;
      for (const a of atoms) {
        const localT = (elapsed - a.delay) / (duration / 1000);
        if (localT < 0) {
          alive = true;
          continue;
        }
        if (localT <= 1) {
          alive = true;
          // Cubic ease-out convergence
          const ease = 1 - Math.pow(1 - localT, 3);
          const x = a.sx + (a.dx - a.sx) * ease;
          const y = a.sy + (a.dy - a.sy) * ease;
          const alpha = localT < 0.8 ? 0.95 : (1 - localT) * 4.5;

          ctx.beginPath();
          ctx.arc(x, y, a.size, 0, Math.PI * 2);
          ctx.fillStyle = a.color;
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.shadowColor = a.color;
          ctx.shadowBlur = 10;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (alive) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [trigger]);

  return html`<canvas ref=${canvasRef} className="ares-atom-canvas" aria-hidden="true"></canvas>`;
}
