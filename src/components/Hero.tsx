import React from 'react';
import { ArrowUpRight, Cpu, Film, Gamepad2, Layers } from 'lucide-react';
import SubscribeBar from '@/components/SubscribeBar';

export default function Hero() {
  return (
    <section className="relative min-h-[84vh] flex items-center justify-center pt-28 pb-16 px-6">
      {/* Subtle architectural spotlight */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% 15%, rgba(0, 229, 242, 0.14), rgba(0, 229, 242, 0) 75%)',
          }}
        />
      </div>

      <div className="max-w-container mx-auto w-full flex flex-col items-center text-center">
        {/* Studio label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border-subtle bg-bg-card mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-xs font-mono text-text-secondary">
            software, AI agents, 3D WebGL &amp; games
          </span>
        </div>

        {/* Hero headline */}
        <h1 className="text-4xl sm:text-6xl md:text-[64px] font-bold tracking-[-0.03em] text-text-primary max-w-4xl leading-[1.06] mb-6">
          We build custom software, games, and AI agents. And we shoot the ads that sell them.
        </h1>

        <p className="text-base sm:text-lg text-text-secondary max-w-2xl font-normal leading-relaxed mb-10">
          f0undr ships your product codebase and your commercial launch media from one studio.
        </p>

        {/* Primary actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://order.f0undrteam.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full text-sm font-semibold bg-text-primary text-bg hover:bg-accent transition-standard flex items-center gap-2 font-mono"
          >
            <span>start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#work"
            className="px-6 py-3 rounded-full text-sm font-medium border border-border-strong bg-bg-card text-text-primary hover:border-accent/50 hover:text-accent transition-standard flex items-center gap-1.5 font-mono"
          >
            <span>view selected works</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full text-sm font-medium border border-border-subtle bg-transparent text-text-secondary hover:border-border-strong hover:text-text-primary transition-standard font-mono"
          >
            contact studio
          </a>
        </div>

        <div className="mt-7 flex w-full justify-center">
          <SubscribeBar siteId="founderteam-main" sourceSite="f0undrteam.site" />
        </div>

        {/* Core capability pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 w-full max-w-5xl text-left">
          <div className="glass-panel p-5 rounded-2xl">
            <div className="flex items-center gap-2 text-accent mb-2.5">
              <Film className="w-4 h-4" />
              <span className="text-xs font-mono">commercial media</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              4K video ads, posters, and launch assets produced in-house.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl">
            <div className="flex items-center gap-2 text-accent mb-2.5">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono">ai agents</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Multi-agent workflows connected to your APIs, tools, and data.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl">
            <div className="flex items-center gap-2 text-accent mb-2.5">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-mono">apps &amp; web</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Web, Windows, macOS, iOS, and Android software built to ship.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl">
            <div className="flex items-center gap-2 text-accent mb-2.5">
              <Gamepad2 className="w-4 h-4" />
              <span className="text-xs font-mono">games &amp; 3D web</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Playable 2D/3D games, Three.js WebGL scenes, and custom shaders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
