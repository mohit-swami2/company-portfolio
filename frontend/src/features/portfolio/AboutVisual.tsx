"use client";

import { motion } from "motion/react";

export function AboutVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0a1220] shadow-[0_0_40px_rgba(6,182,212,0.12)]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full blur-3xl"
        style={{ background: "rgba(245,158,11,0.22)" }}
        animate={{ opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 bottom-0 h-44 w-44 rounded-full blur-3xl"
        style={{ background: "rgba(56,189,248,0.2)" }}
        animate={{ opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      <motion.img
        src="/about-visual.jpg"
        alt="MS Tech engineering stack — React, Flutter, Node.js, MongoDB, AWS"
        className="relative z-[1] h-auto w-full object-cover object-center"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        draggable={false}
      />

      {/* Soft air particles over the art */}
      {[
        { left: "18%", top: "28%", delay: 0 },
        { left: "72%", top: "22%", delay: 0.7 },
        { left: "58%", top: "62%", delay: 1.4 },
        { left: "30%", top: "70%", delay: 2 }
      ].map((p) => (
        <motion.span
          key={`${p.left}-${p.top}`}
          aria-hidden
          className="pointer-events-none absolute z-[2] h-1.5 w-1.5 rounded-full bg-cyan-300"
          style={{ left: p.left, top: p.top, boxShadow: "0 0 10px rgba(34,211,238,0.9)" }}
          animate={{ y: [0, -10, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 3.6, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}
