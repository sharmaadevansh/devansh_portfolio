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
      const spacing = width < 640 ? 96 : 80;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const next: NodePoint[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          next.push({
            baseX: c * spacing,
            baseY: r * spacing,
            phase: (r * 0.65 + c * 0.4) % (Math.PI * 2),
            radius: (r + c) % 3 === 0 ? 1.8 : 1.15,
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

    const drawStaticOrFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      if (finePointer && pointerX > -5000) {
        smoothX += (pointerX - smoothX) * 0.09;
        smoothY += (pointerY - smoothY) * 0.09;

        const grad = ctx.createRadialGradient(smoothX, smoothY, 12, smoothX, smoothY, 260);
        grad.addColorStop(0, "rgba(29, 78, 216, 0.09)");
        grad.addColorStop(0.5, "rgba(29, 78, 216, 0.03)");
        grad.addColorStop(1, "rgba(29, 78, 216, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const t = timeMs * 0.0012;
      const influenceRadius = 175;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = reducedMotion ? 0 : Math.sin(t + n.phase) * 2.2;
        const driftY = reducedMotion ? 0 : Math.cos(t * 0.85 + n.phase) * 2.2;

        let x = n.baseX + driftX;
        let y = n.baseY + driftY;
        let alpha = 0.16;

        if (finePointer && smoothX > -5000 && !reducedMotion) {
          const dx = x - smoothX;
          const dy = y - smoothY;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius && dist > 0.01) {
            const strength = 1 - dist / influenceRadius;
            x += (dx / dist) * strength * 12;
            y += (dy / dist) * strength * 12;
            alpha = 0.18 + strength * 0.42;
          }
        }

        ctx.fillStyle =
          alpha > 0.28
            ? `rgba(29, 78, 216, ${alpha.toFixed(3)})`
            : `rgba(15, 23, 42, ${alpha.toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(x, y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (timeMs: number) => {
      if (inViewport) {
        drawStaticOrFrame(timeMs);
      }
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(loop);
      }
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
      drawStaticOrFrame(0);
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
