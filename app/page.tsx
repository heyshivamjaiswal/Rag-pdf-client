'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import StarField from '@/app/component/Starfield';
import SolarBackground from '@/app/component/Solarbackground';
import AnimatedBackground from '@/app/component/AnimatedBackground';

export default function Landing() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* 🌌 Background Layers */}
      <StarField />
      <SolarBackground />
      <AnimatedBackground />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Layout */}
      <div className="relative z-20 grid grid-cols-3 min-h-screen">
        {/* LEFT SIDE — Retro Minimal Info */}
        <div className="flex flex-col justify-center px-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6">
              System Overview
            </p>

            <h2 className="font-serif text-3xl leading-tight mb-6">
              A semantic engine <br />
              for document intelligence.
            </h2>

            <p className="text-sm text-white/40 leading-relaxed max-w-sm">
              Upload a PDF. The system chunks, embeds, and stores it in a vector
              space. Ask questions. Get context-grounded answers. No
              hallucinations. No noise.
            </p>
          </motion.div>
        </div>

        {/* CENTER — Solar Hero Text */}
        <div className="flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl font-bold tracking-tight"
          >
            Intelligence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-4 text-zinc-500"
          >
            For Your Documents
          </motion.p>
        </div>

        {/* RIGHT SIDE — CTAs */}
        <div className="flex flex-col items-center justify-end pb-24 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link href="/app">
              <Button
                className="
          px-14 py-7 text-lg
          bg-white text-black
          rounded-full
          shadow-[0_0_60px_rgba(255,255,255,0.4)]
          hover:scale-105
          hover:shadow-[0_0_90px_rgba(255,255,255,0.6)]
          transition-all duration-300
        "
              >
                Launch Analyzer →
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          ></motion.div>
        </div>
      </div>
    </main>
  );
}
