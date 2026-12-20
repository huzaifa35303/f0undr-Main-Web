import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg text-text-primary text-center">
      <div className="glass-panel p-8 rounded-3xl max-w-lg w-full border-border-subtle shadow-2xl">
        <span className="font-mono text-accent text-5xl font-bold block mb-2">404</span>
        <h1 className="text-xl font-semibold mb-2">Page Not Found</h1>
        <p className="text-xs text-text-secondary mb-6 leading-relaxed">
          The requested page does not exist. Jump directly to one of our main sections below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-xs font-mono">
          <Link href="/capabilities" className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-text-secondary hover:text-accent transition-standard">
            Capabilities
          </Link>
          <Link href="/work" className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-text-secondary hover:text-accent transition-standard">
            Selected Works
          </Link>
          <Link href="/architecture" className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-text-secondary hover:text-accent transition-standard">
            Architecture
          </Link>
          <Link href="/team" className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-text-secondary hover:text-accent transition-standard">
            Team
          </Link>
          <Link href="/contact" className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-text-secondary hover:text-accent transition-standard">
            Contact
          </Link>
        </div>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-full text-xs font-mono bg-text-primary text-bg hover:bg-accent hover:text-bg transition-standard inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>return to headquarters</span>
        </Link>
      </div>
    </div>
  );
}
