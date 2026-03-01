'use client';

import { motion } from 'framer-motion';

export default function AnimatedButton({
  children,
  onClick,
  disabled = false,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden
        px-6 py-3
        text-[11px] tracking-[0.18em] uppercase
        font-medium
        border border-white/30
        bg-white/5
        text-white
        backdrop-blur-md
        transition-all duration-300
        hover:border-white
        hover:bg-white/10
        hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]
        disabled:opacity-40 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {/* subtle shine sweep */}
      <span className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition duration-500">
        <span className="absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-12 translate-x-0 hover:translate-x-[200%] transition-transform duration-1000" />
      </span>

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
