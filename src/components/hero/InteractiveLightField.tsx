"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  baseX: number;
  baseY: number;
  phase: number;
  radius: number;
}

export function InteractiveLightField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;
    let inViewport = true;
    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let nodes: NodePoint[] = [];

    const buildNodes = () => {
      const spacing = width < 640 ? 96 : 82;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const next: NodePoint[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          next.push({
            baseX: c * spacing,
            baseY: r * spacing,
            phase: (r * 0.65 + c * 0.4) % (Math.PI * 2),
            radius: (r + c) % 3 === 0 ? 1.85 : 1.15,
          });
        }
      }
      nodes = next;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      if (finePointer && pointerX > -5000) {
        smoothX += (pointerX - smoothX) * 0.09;
        smoothY += (pointerY - smoothY) * 0.09;

        const grad = ctx.createRadialGradient(smoothX, smoothY, 10, smoothX, smoothY, 250);
        grad.addColorStop(0, "rgba(0, 171, 228, 0.12)");
        grad.addColorStop(0.55, "rgba(35, 100, 210, 0.04)");
        grad.addColorStop(1, "rgba(0, 171, 228, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const t = timeMs * 0.0012;
      const influenceRadius = 170;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = reducedMotion ? 0 : Math.sin(t + n.phase) * 2;
        const driftY = reducedMotion ? 0 : Math.cos(t * 0.85 + n.phase) * 2;

        let x = n.baseX + driftX;
        let y = n.baseY + driftY;
        let alpha = 0.14;

        if (finePointer && smoothX > -5000 && !reducedMotion) {
          const dx = x - smoothX;
          const dy = y - smoothY;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius && dist > 0.01) {
            const strength = 1 - dist / influenceRadius;
            x += (dx / dist) * strength * 11;
            y += (dy / dist) * strength * 11;
            alpha = 0.16 + strength * 0.45;
          }
        }

        ctx.fillStyle =
          alpha > 0.28
            ? `rgba(0, 171, 228, ${alpha.toFixed(3)})`
            : `rgba(30, 85, 165, ${alpha.toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(x, y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (timeMs: number) => {
      if (inViewport) drawFrame(timeMs);
      if (!reducedMotion) animationId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      if (smoothX < -5000) {
        smoothX = pointerX;
        smoothY = pointerY;
      }
    };

    const handlePointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
    }

    if (reducedMotion) {
      drawFrame(0);
    } else {
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
