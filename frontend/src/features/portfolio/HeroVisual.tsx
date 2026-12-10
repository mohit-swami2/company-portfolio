"use client";

import { motion } from "motion/react";

type HeroVisualProps = {
  primary: string;
  secondary: string;
  accent: string;
};

const AIR_RIBBONS = [
  "M40 280 C 120 220, 180 360, 280 300 S 420 180, 520 240 S 640 340, 720 280",
  "M80 360 C 160 300, 240 420, 360 350 S 520 250, 620 310 S 700 380, 760 320",
  "M20 200 C 140 160, 200 280, 320 220 S 480 140, 580 190 S 680 260, 740 210"
];

const ORBS = [
  { x: "12%", y: "22%", size: 10, delay: 0 },
  { x: "78%", y: "18%", size: 8, delay: 0.6 },
  { x: "86%", y: "58%", size: 12, delay: 1.1 },
  { x: "18%", y: "68%", size: 7, delay: 1.8 },
  { x: "48%", y: "12%", size: 6, delay: 0.3 },
  { x: "62%", y: "76%", size: 9, delay: 2.2 }
];

export function HeroVisual({ primary, secondary, accent }: HeroVisualProps) {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none aspect-square lg:aspect-auto lg:min-h-[520px]">
      {/* Soft atmospheric glow behind the art */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full opacity-80 blur-2xl"
        style={{
          background: `radial-gradient(circle at 45% 45%, rgba(${accent}, 0.28), rgba(${secondary}, 0.16) 38%, transparent 68%)`
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-10 h-40 w-40 rounded-full opacity-60 blur-3xl"
        style={{ background: `rgba(${secondary}, 0.35)` }}
        animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Flowing air ribbons */}
      <svg
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
        viewBox="0 0 800 600"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="heroAirGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={`rgb(${secondary})`} stopOpacity="0" />
            <stop offset="35%" stopColor={`rgb(${secondary})`} stopOpacity="0.85" />
            <stop offset="70%" stopColor={`rgb(${accent})`} stopOpacity="0.7" />
            <stop offset="100%" stopColor={`rgb(${primary})`} stopOpacity="0" />
          </linearGradient>
          <filter id="heroAirGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {AIR_RIBBONS.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            stroke="url(#heroAirGrad)"
            strokeWidth={index === 0 ? 2.4 : 1.6}
            strokeLinecap="round"
            filter="url(#heroAirGlow)"
            strokeDasharray="14 18"
            initial={{ pathLength: 0.2, opacity: 0.35 }}
            animate={{
              strokeDashoffset: [0, -64],
              opacity: [0.35, 0.85, 0.35],
              pathLength: [0.55, 1, 0.55]
            }}
            transition={{
              duration: 5.5 + index * 1.2,
              repeat: Infinity,
              ease: "linear",
              delay: index * 0.4
            }}
          />
        ))}
      </svg>

      {/* Floating light orbs */}
      {ORBS.map((orb, index) => (
        <motion.span
          key={`${orb.x}-${orb.y}`}
          aria-hidden
          className="pointer-events-none absolute z-[2] rounded-full"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, rgba(${secondary}, 0.95), rgba(${secondary}, 0.15) 65%, transparent)`,
            boxShadow: `0 0 16px rgba(${secondary}, 0.55)`
          }}
          animate={{
            y: [0, index % 2 === 0 ? -14 : 12, 0],
            x: [0, index % 2 === 0 ? 8 : -10, 0],
            opacity: [0.35, 0.95, 0.35],
            scale: [1, 1.25, 1]
          }}
          transition={{
            duration: 4.2 + index * 0.35,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Main artwork */}
      <motion.div
        className="relative z-[3] will-change-transform"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.img
          src="/hero-visual.png"
          alt="MS Tech product engineering — web, mobile, cloud, and clean architecture"
          className="relative z-[3] mx-auto h-auto w-full max-w-full select-none object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
          draggable={false}
          animate={{ rotate: [0, 0.6, 0, -0.6, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Sweeping air shimmer across the art */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[12%] z-[4] overflow-hidden rounded-[2rem]"
      >
        <motion.div
          className="absolute -inset-y-10 w-1/3 skew-x-[-18deg]"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(${secondary}, 0.18), transparent)`
          }}
          animate={{ x: ["-120%", "320%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2.2 }}
        />
      </motion.div>
    </div>
  );
}
