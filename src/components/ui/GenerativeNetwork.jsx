import { useEffect, useRef } from "react";

/**
 * A drifting node network — points wander slowly and draw a thin line to
 * any neighbour within reach. Deliberately a different generative language
 * from the About hero's soft dust (structure and connection, not atmosphere)
 * so the two pages don't read as the same effect reused.
 */
const GenerativeNetwork = ({
  nodeCount = 46,
  linkDistance = 150,
  speed = 0.12,
  color = "250, 246, 238",
  accentColor = "246, 99, 4",
  accentChance = 0.08,
  trailColor = "31, 27, 22",
  className = "",
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes = [];

    const seedNodes = () => {
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        r: Math.random() < accentChance ? 2.4 : 1.4,
        accent: Math.random() < accentChance,
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.round(rect.width));
      height = canvas.height = Math.max(1, Math.round(rect.height));
      seedNodes();
    };
    resize();

    let raf = 0;

    const drawFrame = () => {
      ctx.fillStyle = `rgba(${trailColor}, 1)`;
      ctx.fillRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.min(width, Math.max(0, n.x));
        n.y = Math.min(height, Math.max(0, n.y));
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDistance) {
            const opacity = (1 - dist / linkDistance) * 0.35;
            ctx.strokeStyle = `rgba(${color}, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const glow = 0.55 + Math.sin(n.pulse) * 0.25;
        ctx.fillStyle = n.accent
          ? `rgba(${accentColor}, ${glow})`
          : `rgba(${color}, ${glow})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduced) {
      drawFrame();
    } else {
      const animate = () => {
        drawFrame();
        raf = requestAnimationFrame(animate);
      };
      raf = requestAnimationFrame(animate);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [nodeCount, linkDistance, speed, color, accentColor, accentChance, trailColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full ${className}`}
    />
  );
};

export default GenerativeNetwork;
