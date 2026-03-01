'use client';

import FileUploadPanel from '@/app/component/file-upload';
import ChatPanel from '@/app/component/chat';
import Link from 'next/link';

export default function Analyzer() {
  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        background: '#0c0c0f',
        fontFamily: "'Instrument Serif', Georgia, serif",
      }}
    >
      {/* Soft subtle ambient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 40% at 50% 20%, rgba(255,255,255,0.03), transparent 70%)',
        }}
      />

      {/* Light grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'url("https://grainy-gradients.vercel.app/noise.svg")',
        }}
      />

      <nav className="relative z-20 flex justify-between items-center px-16 py-8 border-b border-white/6">
        <span className="text-sm tracking-[0.3em] text-white/40 uppercase">
          PDF Intelligence Engine
        </span>
        <Link
          href="/"
          className="text-xs tracking-[0.2em] text-white/40 border border-white/10 px-4 py-2 hover:text-white hover:border-white/30 transition"
        >
          ← Return
        </Link>
      </nav>

      <div className="relative z-20 grid grid-cols-[320px_1fr] h-[calc(100vh-82px)]">
        <aside className="border-r border-white/6 overflow-y-auto">
          <FileUploadPanel />
        </aside>
        <section className="overflow-hidden">
          <ChatPanel />
        </section>
      </div>
    </main>
  );
}
