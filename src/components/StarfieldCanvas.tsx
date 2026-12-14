import React, { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  theme: 'dark' | 'light';
  density?: number;
  mode?: 'stars' | 'glitter';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  glow: number;
  pulseSpeed: number;
  phase: number;
  angle: number;
  spinSpeed: number;
  color: string;
  isSparkle: boolean;
}

interface MouseTrail {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  angle: number;
  color: string;
}

export const StarfieldCanvas: React.FC<StarfieldCanvasProps> = ({
  theme,
  density = 65,
  mode = 'glitter',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number; isHovering: boolean }>({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    isHovering: false,
  });
  const trailsRef = useRef<MouseTrail[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const syncCanvasDimensions = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasDimensions();

    const isDark = theme === 'dark';
    const isGlitter = mode === 'glitter';

    // Metallic Silver Glitter Palette (pure bright silver-white, platinum, sterling)
    const silverBright = isGlitter
      ? isDark
        ? 'rgba(255, 255, 255, ' // Mirror silver glint
        : 'rgba(255, 255, 255, '
      : isDark
      ? 'rgba(52, 211, 153, '
      : 'rgba(5, 150, 105, ';

    const silverPlatinum = isGlitter
      ? isDark
        ? 'rgba(226, 232, 240, ' // Cool platinum silver
        : 'rgba(148, 163, 184, ' // Sterling silver over warm leather
      : isDark
      ? 'rgba(34, 211, 238, '
      : 'rgba(14, 165, 233, ';

    const silverChrome = isGlitter
      ? isDark
        ? 'rgba(203, 213, 225, ' // Brushed chrome silver
        : 'rgba(100, 116, 139, ' // Burnished slate-silver base facet
      : isDark
      ? 'rgba(255, 255, 255, '
      : 'rgba(30, 41, 59, ';

    const handleResize = () => {
      if (!canvas) return;
      syncCanvasDimensions();
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    let particles: Particle[] = [];

    const initParticles = () => {
      particles = [];
      const countMultiplier = isGlitter ? 1.45 : 1;
      const rawCount = Math.floor(((width * height) / 18000) * (density / 50) * countMultiplier);
      const count = Math.max(24, Math.min(width < 640 ? 68 : 135, rawCount));
      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        const color =
          rand < 0.36
            ? silverBright
            : rand < 0.72
            ? silverPlatinum
            : silverChrome;

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isGlitter ? 0.32 : 0.4),
          vy: isGlitter ? (Math.random() - 0.35) * 0.28 : (Math.random() - 0.5) * 0.4,
          size: isGlitter ? Math.random() * 1.85 + 0.65 : Math.random() * 1.8 + 0.6,
          baseAlpha: isGlitter ? Math.random() * 0.22 + (isDark ? 0.14 : 0.18) : Math.random() * 0.45 + 0.15,
          alpha: 0.3,
          glow: Math.random() * 8 + 4,
          pulseSpeed: isGlitter ? Math.random() * 0.08 + 0.03 : Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2,
          angle: Math.random() * Math.PI * 2,
          spinSpeed: (Math.random() - 0.5) * 0.04,
          color,
          isSparkle: isGlitter && Math.random() < 0.48,
        });
      }
    };

    initParticles();

    const emitPointerShimmer = (clientX: number, clientY: number) => {
      mouseRef.current.targetX = clientX;
      mouseRef.current.targetY = clientY;
      mouseRef.current.isHovering = true;

      if (Math.random() < (isGlitter ? 0.65 : 0.4)) {
        trailsRef.current.push({
          x: clientX + (Math.random() - 0.5) * 18,
          y: clientY + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 0.55,
          vy: isGlitter ? Math.random() * 0.55 + 0.15 : 0,
          alpha: isGlitter ? 0.92 : 0.8,
          size: Math.random() * 2.3 + 0.9,
          angle: Math.random() * Math.PI * 2,
          color: Math.random() > 0.35 ? silverBright : silverPlatinum,
        });
        if (trailsRef.current.length > 40) trailsRef.current.shift();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      emitPointerShimmer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        emitPointerShimmer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleMouseLeave, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const drawSilverGlint = (
      x: number,
      y: number,
      radius: number,
      angle: number,
      colorPrefix: string,
      alpha: number,
      flashStrength: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Sharp silver star glint on flash peaks
      ctx.fillStyle = `${colorPrefix}${alpha})`;
      ctx.beginPath();
      const arm = radius * (2.1 + flashStrength * 1.8);
      const waist = radius * 0.24;
      ctx.moveTo(0, -arm);
      ctx.quadraticCurveTo(waist, -waist, arm, 0);
      ctx.quadraticCurveTo(waist, waist, 0, arm);
      ctx.quadraticCurveTo(-waist, waist, -arm, 0);
      ctx.quadraticCurveTo(-waist, -waist, 0, -arm);
      ctx.fill();

      // Hot mirror-white metallic core
      if (flashStrength > 0.45) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.1)})`;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let tick = 0;
    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.15;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.15;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Ambient cool silver cursor shimmer glow
      if (mouseRef.current.isHovering && mx > 0 && my > 0) {
        const auraGradient = ctx.createRadialGradient(mx, my, 0, mx, my, 175);
        auraGradient.addColorStop(
          0,
          isGlitter
            ? isDark
              ? 'rgba(226, 232, 240, 0.085)'
              : 'rgba(255, 255, 255, 0.18)'
            : isDark
            ? 'rgba(16, 185, 129, 0.08)'
            : 'rgba(5, 150, 105, 0.05)'
        );
        auraGradient.addColorStop(0.55, isGlitter ? 'rgba(203, 213, 225, 0.025)' : 'rgba(5, 150, 105, 0.015)');
        auraGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = auraGradient;
        ctx.beginPath();
        ctx.arc(mx, my, 175, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxDist = 110;
      const mouseDistThreshold = 140;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spinSpeed;
        }

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        // Tumbling silver foil facet curve: brief sharp mirror flashes as facets align with light
        const facetWave = Math.sin(tick * p.pulseSpeed + p.phase);
        const glintFlash = isGlitter ? Math.pow(Math.max(0, facetWave), 8) : 0;
        p.alpha = isGlitter
          ? Math.max(0.06, Math.min(1, p.baseAlpha + glintFlash * 0.82))
          : Math.max(0.1, Math.min(1, p.baseAlpha + facetWave * 0.2));

        const dx = mx - p.x;
        const dy = my - p.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < mouseDistThreshold) {
          const force = (1 - distToMouse / mouseDistThreshold) * 1.45;
          if (!prefersReducedMotion) {
            p.x -= (dx / distToMouse) * force * 1.1;
            p.y -= (dy / distToMouse) * force * 1.1;
          }
          p.alpha = Math.min(1, p.alpha + force * 0.65);

          if (!isGlitter) {
            ctx.beginPath();
            ctx.strokeStyle = `${silverBright}${(1 - distToMouse / mouseDistThreshold) * 0.28})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        if (isGlitter) {
          if (p.isSparkle && glintFlash > 0.22) {
            drawSilverGlint(p.x, p.y, p.size, p.angle, silverBright, p.alpha, glintFlash);
          } else {
            // Tumbling flat silver glitter flake (scales horizontally like rotating metallic foil)
            const facetScale = 0.3 + Math.abs(Math.cos(tick * p.pulseSpeed * 1.3 + p.phase)) * 0.7;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.scale(facetScale, 1);
            ctx.fillStyle = `${p.color}${p.alpha})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        } else {
          ctx.beginPath();
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < maxDist) {
              const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.12 : 0.07);
              ctx.beginPath();
              ctx.strokeStyle = isDark ? `rgba(16, 185, 129, ${lineAlpha})` : `rgba(5, 150, 105, ${lineAlpha})`;
              ctx.lineWidth = 0.5;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw cursor silver glitter trails
      for (let k = trailsRef.current.length - 1; k >= 0; k--) {
        const trail = trailsRef.current[k];
        trail.x += trail.vx;
        trail.y += trail.vy;
        trail.angle += 0.05;
        trail.alpha -= 0.024;
        trail.size = Math.max(0, trail.size - 0.042);

        if (trail.alpha <= 0) {
          trailsRef.current.splice(k, 1);
          continue;
        }

        if (isGlitter && trail.alpha > 0.35) {
          drawSilverGlint(trail.x, trail.y, trail.size, trail.angle, trail.color, trail.alpha, 0.7);
        } else {
          ctx.beginPath();
          ctx.fillStyle = `${trail.color}${trail.alpha})`;
          ctx.arc(trail.x, trail.y, trail.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseLeave);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, density, mode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
};

