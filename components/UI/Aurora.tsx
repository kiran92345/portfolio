"use client";

import { useEffect, useRef } from "react";

export interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  blend?: number;
  speed?: number;
  className?: string;
}

export default function Aurora({
  colorStops = ["#38BDF8", "#8B5CF6", "#6366F1"],
  amplitude = 1.0,
  blend = 0.5,
  speed = 1.0,
  className = "",
}: AuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let time = 0;

    // Convert hex to rgb
    const hexToRgb = (hex: string) => {
      const cleanHex = hex.replace("#", "");
      const bigint = parseInt(cleanHex, 16);
      return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
      };
    };

    const parsedColors = colorStops.map(hexToRgb);

    const render = () => {
      time += 0.008 * speed;
      ctx.clearRect(0, 0, width, height);

      // Render 3 flowing organic gradient aurora ribbons
      for (let i = 0; i < parsedColors.length; i++) {
        const color = parsedColors[i];
        const offset = i * (Math.PI / 3);

        ctx.beginPath();
        const baseHeight = height * (0.3 + i * 0.2);
        
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 15) {
          const wave1 = Math.sin(x * 0.003 + time + offset) * 60 * amplitude;
          const wave2 = Math.cos(x * 0.005 - time * 0.7 + offset) * 40 * amplitude;
          const wave3 = Math.sin((x + time * 100) * 0.002) * 30 * amplitude;
          const y = baseHeight + wave1 + wave2 + wave3;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        // Create fluid gradient
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        const alpha = Math.min(Math.max(blend, 0.1), 0.9);
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.35})`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.15})`);
        gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.filter = "blur(40px)";
        ctx.fill();
        ctx.filter = "none";
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [colorStops, amplitude, blend, speed]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-80 mix-blend-screen"
      />
    </div>
  );
}
