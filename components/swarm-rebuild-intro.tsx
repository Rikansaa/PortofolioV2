
"use client";

import { useEffect, useRef, useState } from "react";

export default function SwarmRebuildIntro() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("swarm-intro-played")) {
      setVisible(false);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    sessionStorage.setItem("swarm-intro-played", "true");

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let animationId = 0;
    let start = 0;

    const colors = [
      "#ff5c5c",
      "#ffb347",
      "#48d9ff",
      "#a78bfa",
      "#52e0a0",
      "#ffffff",
    ];

    const cursors = Array.from({ length: 12 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      tx: Math.random() * window.innerWidth,
      ty: Math.random() * window.innerHeight,
      color: colors[i % colors.length],
      name: ["Rizki", "Designer", "Developer", "Creative"][i % 4],
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      if (!start) start = time;

      const elapsed = time - start;
      const progress = Math.min(elapsed / 5500, 1);
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#08090d";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;

      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const blocks = [
        [0.06, 0.10, 0.88, 0.10],
        [0.06, 0.26, 0.88, 0.34],
        [0.06, 0.66, 0.42, 0.22],
        [0.52, 0.66, 0.42, 0.22],
      ];

      const buildProgress = Math.min(progress * 1.35, 1);

      blocks.forEach(([x, y, bw, bh], i) => {
        if (progress < i * 0.12) return;

        const width = w * bw * buildProgress;
        const height = h * bh * buildProgress;

        ctx.strokeStyle = "rgba(255,255,255,0.55)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(w * x, h * y, width, height);

        ctx.fillStyle = "rgba(255,255,255,0.035)";
        ctx.fillRect(w * x, h * y, width, height);
      });

      if (progress > 0.18) {
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${Math.max(22, w * 0.045)}px sans-serif`;
        ctx.fillText("RIZKI KRISNA", w * 0.08, h * 0.39);

        ctx.fillStyle = "#ff9d42";
        ctx.fillText("SANTIKA.", w * 0.08, h * 0.45);
      }

      cursors.forEach((cursor) => {
        if (Math.random() < 0.025) {
          cursor.tx = Math.random() * w;
          cursor.ty = Math.random() * h;
        }

        cursor.x += (cursor.tx - cursor.x) * 0.035;
        cursor.y += (cursor.ty - cursor.y) * 0.035;

        ctx.save();
        ctx.translate(cursor.x, cursor.y);
        ctx.fillStyle = cursor.color;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 19);
        ctx.lineTo(5, 14);
        ctx.lineTo(10, 23);
        ctx.lineTo(14, 21);
        ctx.lineTo(9, 12);
        ctx.lineTo(17, 12);
        ctx.closePath();
        ctx.fill();

        ctx.font = "10px sans-serif";
        ctx.fillStyle = cursor.color;
        ctx.fillText(cursor.name, 18, 5);
        ctx.restore();
      });

      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.fillRect(w * 0.08, h * 0.94, w * 0.84, 3);

      ctx.fillStyle = "#ff9d42";
      ctx.fillRect(w * 0.08, h * 0.94, w * 0.84 * progress, 3);

      ctx.fillStyle = "#ffffff";
      ctx.font = "12px monospace";
      ctx.fillText(
        `BUILDING PORTFOLIO... ${Math.floor(progress * 100)}%`,
        w * 0.08,
        h * 0.92
      );

      if (elapsed < 5500) {
        animationId = requestAnimationFrame(draw);
      } else {
        setVisible(false);
      }
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-[#08090d]">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
