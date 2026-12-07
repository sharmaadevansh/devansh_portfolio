import React from "react";

export function DroneHeroHorizon() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Top atmospheric sky gradient */}
      <div className="absolute inset-x-0 top-0 h-[78%] bg-gradient-to-b from-[#eaf3fc] via-[#f4f8fd] to-white" />

      {/* Layered sweeping architectural horizon geometry */}
      <svg
        viewBox="0 0 1920 920"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-full w-full"
      >
        <defs>
          <linearGradient id="droneHillA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d1e3f6" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="droneHillB" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#e7ecfb" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="droneHillC" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1e3f6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <path
          d="M0,260 C410,275 680,145 1040,185 C1400,225 1660,115 1920,130 L1920,640 L0,640 Z"
          fill="url(#droneHillA)"
          opacity="0.72"
        />
        <path
          d="M0,410 C320,400 540,285 920,305 C1320,325 1590,425 1920,380 L1920,760 L0,760 Z"
          fill="url(#droneHillB)"
          opacity="0.88"
        />
        <path
          d="M840,510 C1180,515 1540,385 1920,410 L1920,820 L840,820 Z"
          fill="url(#droneHillC)"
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
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#eef5fc]/85 to-white" />
      <svg
        viewBox="0 0 1920 560"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="droneWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e7ecfb" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#d1e3f6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path
          d="M0,180 C460,60 880,280 1320,170 C1580,105 1770,130 1920,160 L1920,560 L0,560 Z"
          fill="url(#droneWaveGrad)"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
