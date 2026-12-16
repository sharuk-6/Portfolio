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
 * Split cleanly across stacking layers so:
 * - Layer 0 (z-0): Full-grain pebbled leather surface & ambient lighting sits behind content.
 * - Foreground Canopy (z-[45], pointer-events-none): Overhead moonlight/sunshine rays
 *   and breeze-swept tree-leaf shadows fall from above OVER the entire website
 *   (tiles, cards, hero image, text, header, dock, footer).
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
    <>
      {/* BASE LAYER (z-0): Full-Grain Pebbled Leather Surface & Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-[100dvh] w-full z-0 overflow-hidden select-none transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 92% 76% at 80% 12%, rgba(196, 222, 255, 0.2), transparent 64%), radial-gradient(ellipse 65% 65% at 22% 24%, rgba(148, 188, 240, 0.08), transparent 62%), radial-gradient(ellipse 68% 75% at 15% 85%, rgba(52, 211, 153, 0.05), transparent 65%), radial-gradient(circle at 50% 50%, transparent 40%, rgba(0, 0, 0, 0.62) 100%)'
            : 'radial-gradient(ellipse 90% 76% at 80% 10%, rgba(255, 234, 174, 0.7), transparent 64%), radial-gradient(ellipse 62% 60% at 20% 25%, rgba(255, 242, 200, 0.28), transparent 62%), radial-gradient(ellipse 65% 70% at 18% 85%, rgba(245, 208, 140, 0.16), transparent 65%), radial-gradient(circle at 50% 50%, transparent 52%, rgba(92, 68, 44, 0.14) 100%)',
        }}
      />

      {/* BASE TEXTURE (z-0): Procedural SVG Full-Grain Pebble Leather Micro-Texture */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 h-[100dvh] w-full z-0 select-none ${
          isDark ? 'opacity-[0.22] mix-blend-soft-light' : 'opacity-[0.22] mix-blend-multiply'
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

      {/* DESK FRAME (z-[44]): Subtle Saddle-Stitched Outer Border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-2.5 sm:inset-3.5 z-[44] rounded-2xl border border-dashed select-none transition-colors duration-500 ${
          isDark
            ? 'border-sky-200/12 shadow-[inset_0_0_28px_rgba(0,0,0,0.45)]'
            : 'border-amber-900/20 shadow-[inset_0_0_22px_rgba(92,68,44,0.08)]'
        }`}
      />

      {/* OVERHEAD LAYER (z-[45]): Moonlight / Sunshine Shafts + Tree-Leaf Canopy Shadows cast OVER everything */}
      <div
        ref={canopyLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-[100dvh] w-full z-[45] overflow-hidden select-none will-change-transform"
      >
        {/* Dark Mode: Silver-Blue Moonlight Beams | Light Mode: Golden Sunshine Rays */}
        <div
          className={`absolute -top-28 -right-20 w-[105vw] max-w-[1400px] h-[105vh] canopy-sway-slow ${
            isDark ? 'mix-blend-screen' : 'mix-blend-soft-light'
          }`}
          style={{
            background: isDark
              ? 'conic-gradient(from 208deg at 88% 8%, transparent 0deg, rgba(210, 232, 255, 0.2) 12deg, transparent 24deg, rgba(224, 242, 254, 0.14) 40deg, transparent 54deg, rgba(186, 230, 253, 0.11) 70deg, transparent 92deg)'
              : 'conic-gradient(from 208deg at 88% 8%, transparent 0deg, rgba(255, 243, 196, 0.62) 12deg, transparent 24deg, rgba(254, 240, 138, 0.46) 40deg, transparent 56deg, rgba(255, 251, 235, 0.34) 72deg, transparent 92deg)',
            filter: 'blur(26px)',
          }}
        />

        {/* Primary Crisp Foreground Leafy Boughs & Twigs falling over all page content */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMaxYMin slice"
          className={`absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] canopy-sway ${
            isDark
              ? 'opacity-[0.46]'
              : 'opacity-[0.28] mix-blend-multiply'
          }`}
          style={{
            filter: isDark ? 'blur(2.4px)' : 'blur(2.2px)',
            color: isDark ? '#020306' : '#261b10',
          }}
        >
          <LeafDefs prefix="primary" />
          <g fill="currentColor">
            {/* Main overhead tree limbs arching diagonally across upper & mid viewport */}
            <path d="M1485,-25 C1340,42 1205,112 1055,188 C945,244 845,298 765,360 L776,371 C858,310 958,258 1068,202 C1218,126 1352,58 1495,-5 Z" />
            <path d="M1455,95 C1335,172 1235,262 1125,382 C1070,444 1015,508 972,568 L985,576 C1030,516 1085,452 1140,392 C1250,272 1348,186 1470,112 Z" />
            <path d="M1235,-15 C1155,70 1075,132 965,186 C890,222 815,252 745,288 L754,298 C824,262 900,232 976,196 C1086,142 1168,78 1250,-8 Z" />
            {/* Slender secondary sub-branches reaching across tiles */}
            <path d="M1070,192 Q975,215 895,268 Q835,308 790,348 L796,354 Q842,314 902,274 Q982,222 1074,199 Z" />
            <path d="M1245,105 Q1210,175 1175,245 L1182,248 Q1218,178 1252,108 Z" />
            <path d="M1140,388 Q1065,415 995,468 L1001,474 Q1070,422 1145,394 Z" />
            <path d="M1325,215 Q1305,315 1265,415 L1273,418 Q1313,318 1333,218 Z" />

            {/* Dense leafy clusters anchored along upper-right & center-reaching canopy */}
            <use href="#primary-bough-cluster" transform="translate(1365,30) rotate(-118) scale(1.15)" />
            <use href="#primary-bough-cluster" transform="translate(1225,85) rotate(-130) scale(1.05)" />
            <use href="#primary-bough-cluster" transform="translate(1075,165) rotate(-122) scale(1)" />
            <use href="#primary-bough-cluster" transform="translate(920,235) rotate(-132) scale(0.96)" />
            <use href="#primary-bough-cluster" transform="translate(775,345) rotate(-128) scale(0.88)" />
            <use href="#primary-twig-spray" transform="translate(755,292) rotate(-112) scale(0.94)" />

            <use href="#primary-bough-cluster" transform="translate(1355,190) rotate(-142) scale(1.1)" />
            <use href="#primary-bough-cluster" transform="translate(1215,285) rotate(-148) scale(1.02)" />
            <use href="#primary-bough-cluster" transform="translate(1095,412) rotate(-152) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(982,562) rotate(-156) scale(0.96)" />

            <use href="#primary-bough-cluster" transform="translate(1310,395) rotate(-162) scale(1.04)" />
            <use href="#primary-twig-spray" transform="translate(1265,420) rotate(165) scale(1.05)" />
            <use href="#primary-bough-cluster" transform="translate(1385,545) rotate(-145) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(1170,58) rotate(-108) scale(1.05)" />
            <use href="#primary-twig-spray" transform="translate(970,192) rotate(-95) scale(0.98)" />
            <use href="#primary-twig-spray" transform="translate(1000,470) rotate(-118) scale(0.94)" />

            {/* Framing leafy boughs reaching across left & lower tiles */}
            <path d="M-20,40 C85,90 175,142 275,212 L266,221 C168,152 78,100 -25,54 Z" />
            <use href="#primary-bough-cluster" transform="translate(65,78) rotate(125) scale(1)" />
            <use href="#primary-twig-spray" transform="translate(185,165) rotate(132) scale(1.05)" />
            <use href="#primary-twig-spray" transform="translate(268,215) rotate(118) scale(0.95)" />

            {/* Soft peripheral corner leaf clusters bottom-left & bottom-right */}
            <use href="#primary-bough-cluster" transform="translate(75,850) rotate(32) scale(0.98)" />
            <use href="#primary-bough-cluster" transform="translate(1340,835) rotate(-42) scale(0.96)" />
          </g>
        </svg>

        {/* Hanging Leafy Twig Tips (Slightly faster breeze flutter for fine leaves) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMaxYMin slice"
          className={`absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] canopy-twig-flutter ${
            isDark
              ? 'opacity-[0.36]'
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
            <use href="#twig-twig-spray" transform="translate(960,215) rotate(-150) scale(0.98)" />
            <use href="#twig-twig-spray" transform="translate(820,315) rotate(-145) scale(0.92)" />
            <use href="#twig-twig-spray" transform="translate(1280,295) rotate(-172) scale(1.12)" />
            <use href="#twig-twig-spray" transform="translate(1065,455) rotate(-160) scale(0.96)" />
            <use href="#twig-twig-spray" transform="translate(165,125) rotate(148) scale(0.98)" />
          </g>
        </svg>

        {/* Secondary Upper-Canopy Depth Layer (Cross-breeze dappled shadows across full page) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className={`absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] canopy-sway-secondary ${
            isDark
              ? 'opacity-[0.3]'
              : 'opacity-[0.16] mix-blend-multiply'
          }`}
          style={{
            filter: 'blur(5.5px)',
            color: isDark ? '#010204' : '#3a2b1c',
          }}
        >
          <LeafDefs prefix="secondary" />
          <g fill="currentColor">
            <use href="#secondary-bough-cluster" transform="translate(740,35) rotate(-145) scale(1.15)" />
            <use href="#secondary-twig-spray" transform="translate(530,85) rotate(155) scale(1.12)" />
            <use href="#secondary-bough-cluster" transform="translate(620,420) rotate(-128) scale(0.92)" />
            <use href="#secondary-bough-cluster" transform="translate(1220,660) rotate(-110) scale(1.1)" />
            <use href="#secondary-twig-spray" transform="translate(880,785) rotate(-40) scale(1.05)" />
            <use href="#secondary-twig-spray" transform="translate(320,740) rotate(45) scale(1.12)" />
            <use href="#secondary-bough-cluster" transform="translate(30,430) rotate(88) scale(0.95)" />
          </g>
        </svg>
      </div>
    </>
  );
};
