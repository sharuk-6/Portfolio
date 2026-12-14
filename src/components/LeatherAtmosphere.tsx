import React, { useEffect, useRef } from 'react';

interface LeatherAtmosphereProps {
  theme: 'dark' | 'light';
}

const LeafDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    {/* Pointed slender willow/olive style tree leaf */}
    <path
      id={`${prefix}-leaf-slender`}
      d="M0,0 C-5,-12 -7,-28 0,-48 C7,-28 5,-12 0,0 Z"
    />
    {/* Fuller pointed ficus/ash style tree leaf */}
    <path
      id={`${prefix}-leaf-broad`}
      d="M0,0 C-11,-11 -14,-29 0,-52 C14,-29 11,-11 0,0 Z"
    />
    {/* Compound twig spray: slender branchlet + 9 crisp overlapping leaves */}
    <g id={`${prefix}-twig-spray`}>
      <path
        d="M0,0 Q-4,-58 4,-128"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <use href={`#${prefix}-leaf-broad`} transform="translate(-1,-16) rotate(-54) scale(0.95)" />
      <use href={`#${prefix}-leaf-broad`} transform="translate(1,-24) rotate(52) scale(0.9)" />
      <use href={`#${prefix}-leaf-slender`} transform="translate(-2,-44) rotate(-46) scale(1.05)" />
      <use href={`#${prefix}-leaf-broad`} transform="translate(1,-52) rotate(44) scale(1)" />
      <use href={`#${prefix}-leaf-slender`} transform="translate(-1,-74) rotate(-42) scale(0.98)" />
      <use href={`#${prefix}-leaf-broad`} transform="translate(2,-82) rotate(38) scale(0.92)" />
      <use href={`#${prefix}-leaf-slender`} transform="translate(0,-102) rotate(-32) scale(0.88)" />
      <use href={`#${prefix}-leaf-slender`} transform="translate(3,-108) rotate(28) scale(0.84)" />
      <use href={`#${prefix}-leaf-broad`} transform="translate(4,-124) rotate(4) scale(0.82)" />
    </g>

    {/* Dense lush foliage bough cluster made of fanning leafy twig sprays */}
    <g id={`${prefix}-bough-cluster`}>
      <use href={`#${prefix}-twig-spray`} transform="translate(0,0) rotate(-38) scale(1.05)" />
      <use href={`#${prefix}-twig-spray`} transform="translate(6,-4) rotate(-6) scale(1.15)" />
      <use href={`#${prefix}-twig-spray`} transform="translate(10,4) rotate(28) scale(1)" />
      <use href={`#${prefix}-twig-spray`} transform="translate(-8,10) rotate(-70) scale(0.88)" />
      <use href={`#${prefix}-twig-spray`} transform="translate(12,14) rotate(58) scale(0.86)" />
    </g>
  </defs>
);

/**
 * LeatherAtmosphere
 * 1. Renders full-grain pebbled leather surface grain + perimeter saddle-stitching.
 * 2. Casts moonlight (dark mode) / warm sunshine (light mode) beams and lush,
 *    crisp botanical tree-leaf canopy shadows that sit still and sweep naturally
 *    when breeze gusts pass through.
 */
export const LeatherAtmosphere: React.FC<LeatherAtmosphereProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const canopyLayerRef = useRef<HTMLDivElement | null>(null);

  // Subtle mouse-parallax breeze shift for hover-capable pointer devices
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHover =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches;
    if (prefersReducedMotion || !supportsHover) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 11;
      targetX = nx;
      targetY = ny;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      if (canopyLayerRef.current) {
        canopyLayerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-[100dvh] w-full overflow-hidden select-none transform-gpu"
    >
      {/* Layer 1: Full-Grain Pebbled Leather Base Lighting (Moonlight in Dark / Sunshine in Light) */}
      <div
        className="fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 92% 76% at 80% 12%, rgba(196, 222, 255, 0.22), transparent 64%), radial-gradient(ellipse 65% 65% at 22% 24%, rgba(148, 188, 240, 0.09), transparent 62%), radial-gradient(ellipse 68% 75% at 15% 85%, rgba(52, 211, 153, 0.05), transparent 65%), radial-gradient(circle at 50% 50%, transparent 40%, rgba(0, 0, 0, 0.62) 100%)'
            : 'radial-gradient(ellipse 90% 76% at 80% 10%, rgba(255, 234, 174, 0.72), transparent 64%), radial-gradient(ellipse 62% 60% at 20% 25%, rgba(255, 242, 200, 0.28), transparent 62%), radial-gradient(ellipse 65% 70% at 18% 85%, rgba(245, 208, 140, 0.16), transparent 65%), radial-gradient(circle at 50% 50%, transparent 52%, rgba(92, 68, 44, 0.14) 100%)',
        }}
      />

      {/* Procedural SVG Full-Grain Pebble Leather Micro-Texture */}
      <svg
        className={`fixed inset-0 z-0 w-full h-full ${
          isDark ? 'opacity-[0.21] mix-blend-soft-light' : 'opacity-[0.22] mix-blend-multiply'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="leather-pebble-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.58"
              numOctaves="4"
              seed="7"
              stitchTiles="stitch"
              result="noise"
            />
            <feDiffuseLighting
              in="noise"
              lightingColor={isDark ? '#9db4d6' : '#d8c3a5'}
              surfaceScale="1.65"
              result="leatherLight"
            >
              <feDistantLight azimuth="48" elevation="56" />
            </feDiffuseLighting>
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#leather-pebble-grain)" />
      </svg>

      {/* Subtle Saddle-Stitched Outer Desk Frame */}
      <div
        className={`fixed inset-2.5 sm:inset-3.5 z-30 rounded-2xl border border-dashed transition-colors duration-500 ${
          isDark
            ? 'border-sky-200/12 shadow-[inset_0_0_28px_rgba(0,0,0,0.55)]'
            : 'border-amber-900/20 shadow-[inset_0_0_22px_rgba(92,68,44,0.09)]'
        }`}
      />

      {/* Layer 2: Overhead Moonlight / Sunshine Shafts + Lush Tree-Leaf Canopy Shadows */}
      <div
        ref={canopyLayerRef}
        className="fixed inset-0 z-20 will-change-transform"
      >
        {/* Dark Mode: Silver-Blue Moonlight Beams | Light Mode: Golden Sunshine Rays */}
        <div
          className="absolute -top-28 -right-20 w-[94vw] max-w-[1150px] h-[96vh] canopy-sway-slow"
          style={{
            background: isDark
              ? 'conic-gradient(from 215deg at 88% 8%, transparent 0deg, rgba(206, 228, 255, 0.16) 11deg, transparent 22deg, rgba(224, 242, 254, 0.12) 38deg, transparent 52deg, rgba(186, 230, 253, 0.09) 66deg, transparent 84deg)'
              : 'conic-gradient(from 215deg at 88% 8%, transparent 0deg, rgba(255, 243, 196, 0.48) 12deg, transparent 24deg, rgba(254, 240, 138, 0.34) 40deg, transparent 55deg, rgba(255, 251, 235, 0.25) 70deg, transparent 88deg)',
            filter: 'blur(22px)',
          }}
        />

        {/* Primary Crisp Foreground Leafy Boughs & Twigs (Blur 2.2px so real leaf tips are unmistakable) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMaxYMin slice"
          className={`absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] canopy-sway ${
            isDark
              ? 'opacity-[0.62]'
              : 'opacity-[0.26] mix-blend-multiply'
          }`}
          style={{
            filter: isDark ? 'blur(2.4px)' : 'blur(2.2px)',
            color: isDark ? '#020306' : '#261b10',
          }}
        >
          <LeafDefs prefix="primary" />
          <g fill="currentColor">
            {/* Main overhead tree limbs arching from upper-right */}
            <path d="M1485,-25 C1355,35 1235,98 1105,165 C1010,214 925,260 855,315 L865,326 C935,274 1022,226 1118,178 C1248,112 1368,52 1495,-5 Z" />
            <path d="M1455,95 C1340,165 1245,250 1145,365 C1095,425 1045,485 1005,542 L1018,550 C1060,492 1110,432 1160,375 C1260,262 1352,180 1470,112 Z" />
            <path d="M1235,-15 C1165,65 1095,125 995,175 L1004,185 C1106,134 1178,74 1250,-8 Z" />
            {/* Slender secondary sub-branches reaching into frame */}
            <path d="M1115,172 Q1035,195 965,245 Q920,275 885,305 L890,311 Q926,281 970,252 Q1040,202 1119,179 Z" />
            <path d="M1245,105 Q1210,175 1175,245 L1182,248 Q1218,178 1252,108 Z" />
            <path d="M1160,370 Q1090,395 1020,445 L1025,451 Q1094,402 1164,376 Z" />
            <path d="M1325,215 Q1305,315 1265,415 L1273,418 Q1313,318 1333,218 Z" />

            {/* Dense leafy clusters anchored along upper-right canopy & branches */}
            <use href="#primary-bough-cluster" transform="translate(1365,30) rotate(-118) scale(1.15)" />
            <use href="#primary-bough-cluster" transform="translate(1225,85) rotate(-130) scale(1.05)" />
            <use href="#primary-bough-cluster" transform="translate(1075,165) rotate(-122) scale(1)" />
            <use href="#primary-bough-cluster" transform="translate(945,245) rotate(-135) scale(0.92)" />
            <use href="#primary-twig-spray" transform="translate(860,318) rotate(-125) scale(0.95)" />

            <use href="#primary-bough-cluster" transform="translate(1355,190) rotate(-142) scale(1.1)" />
            <use href="#primary-bough-cluster" transform="translate(1215,285) rotate(-148) scale(1.02)" />
            <use href="#primary-bough-cluster" transform="translate(1110,405) rotate(-152) scale(0.96)" />
            <use href="#primary-twig-spray" transform="translate(1015,542) rotate(-156) scale(0.95)" />

            <use href="#primary-bough-cluster" transform="translate(1310,395) rotate(-162) scale(1.04)" />
            <use href="#primary-twig-spray" transform="translate(1265,420) rotate(165) scale(1.05)" />
            <use href="#primary-bough-cluster" transform="translate(1385,545) rotate(-145) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(1170,58) rotate(-108) scale(1.05)" />
            <use href="#primary-twig-spray" transform="translate(1010,175) rotate(-95) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(1018,450) rotate(-118) scale(0.92)" />

            {/* Framing leafy bough reaching gently from top-left */}
            <path d="M-20,40 C75,85 155,130 235,195 L226,204 C148,140 70,96 -25,54 Z" />
            <use href="#primary-bough-cluster" transform="translate(65,78) rotate(125) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(185,165) rotate(132) scale(1.05)" />
            <use href="#primary-twig-spray" transform="translate(230,198) rotate(118) scale(0.9)" />

            {/* Soft peripheral corner leaf cluster bottom-left */}
            <use href="#primary-bough-cluster" transform="translate(75,850) rotate(32) scale(0.95)" />
          </g>
        </svg>

        {/* Hanging Leafy Twig Tips (Slightly faster breeze flutter for fine leaves) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMaxYMin slice"
          className={`absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] canopy-twig-flutter ${
            isDark
              ? 'opacity-[0.52]'
              : 'opacity-[0.21] mix-blend-multiply'
          }`}
          style={{
            filter: 'blur(1.8px)',
            color: isDark ? '#020408' : '#2a1d11',
          }}
        >
          <LeafDefs prefix="twig" />
          <g fill="currentColor">
            <use href="#twig-twig-spray" transform="translate(1140,120) rotate(-168) scale(1.08)" />
            <use href="#twig-twig-spray" transform="translate(990,210) rotate(-150) scale(0.95)" />
            <use href="#twig-twig-spray" transform="translate(1280,295) rotate(-172) scale(1.12)" />
            <use href="#twig-twig-spray" transform="translate(1080,455) rotate(-160) scale(0.94)" />
            <use href="#twig-twig-spray" transform="translate(145,120) rotate(148) scale(0.96)" />
          </g>
        </svg>

        {/* Secondary Upper-Canopy Depth Layer (Cross-breeze & softer penumbra across viewport) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] canopy-sway-secondary ${
            isDark
              ? 'opacity-[0.42]'
              : 'opacity-[0.15] mix-blend-multiply'
          }`}
          style={{
            filter: 'blur(6px)',
            color: isDark ? '#010204' : '#3a2b1c',
          }}
        >
          <LeafDefs prefix="secondary" />
          <g fill="currentColor">
            <use href="#secondary-bough-cluster" transform="translate(760,35) rotate(-145) scale(1.15)" />
            <use href="#secondary-twig-spray" transform="translate(560,70) rotate(155) scale(1.1)" />
            <use href="#secondary-bough-cluster" transform="translate(1240,680) rotate(-110) scale(1.1)" />
            <use href="#secondary-twig-spray" transform="translate(880,790) rotate(-40) scale(1.05)" />
            <use href="#secondary-twig-spray" transform="translate(320,760) rotate(45) scale(1.12)" />
            <use href="#secondary-bough-cluster" transform="translate(30,430) rotate(88) scale(0.95)" />
          </g>
        </svg>
      </div>
    </div>
  );
};
