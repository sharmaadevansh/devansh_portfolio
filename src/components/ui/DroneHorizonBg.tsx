import React from "react";

export function DroneHeroHorizon() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Top sunlit apricot-white creative studio gradient */}
      <div className="absolute inset-x-0 top-0 h-[78%] bg-gradient-to-b from-[#fff2e2] via-[#fff9f2] to-white" />

      {/* Layered sweeping architectural warm orange & white horizon geometry */}
      <svg
        viewBox="0 0 1920 920"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-full w-full"
      >
        <defs>
          <linearGradient id="creativeOrangeHillA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ffd7a8" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="creativeOrangeHillB" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#ffe8cc" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="creativeOrangeSweep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9f1c" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#ffd8a8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <path
          d="M0,260 C410,275 680,145 1040,185 C1400,225 1660,115 1920,130 L1920,640 L0,640 Z"
          fill="url(#creativeOrangeHillA)"
          opacity="0.72"
        />
        <path
          d="M0,410 C320,400 540,285 920,305 C1320,325 1590,425 1920,380 L1920,760 L0,760 Z"
          fill="url(#creativeOrangeHillB)"
          opacity="0.88"
        />
        <path
          d="M840,510 C1180,515 1540,385 1920,410 L1920,820 L840,820 Z"
          fill="url(#creativeOrangeSweep)"
        />
      </svg>

      {/* Subtle bottom fade back to pure #ffffff */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-white/85 to-white" />
    </div>
  );
}

export function DroneWaveBand({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${
        flip ? "rotate-180" : ""
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fff4e6]/88 to-white" />
      <svg
        viewBox="0 0 1920 560"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="creativeOrangeWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe8cc" stopOpacity="0.78" />
            <stop offset="55%" stopColor="#ffd7a8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <path
          d="M0,180 C460,60 880,280 1320,170 C1580,105 1770,130 1920,160 L1920,560 L0,560 Z"
          fill="url(#creativeOrangeWaveGrad)"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
