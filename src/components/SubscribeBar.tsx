'use client';

import React, { useState } from 'react';

export default function SubscribeBar({
  siteId = 'founderteam-main',
  sourceSite = 'f0undrteam.site',
}: {
  siteId?: string;
  sourceSite?: string;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus('loading');
    setMessage('');
    try {
      localStorage.setItem('f0undr_user_email', trimmed);
      window.dispatchEvent(new Event('f0undr:check-firewall'));

      const apiBase =
        typeof window !== 'undefined' && window.location.hostname === 'localhost'
          ? ''
          : '';
      const res = await fetch(`${apiBase}/api/subscribers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, siteId, sourceSite }),
      });
      const data = await res.json();
      if (data?.blocked) {
        window.dispatchEvent(new Event('f0undr:check-firewall'));
        return;
      }
      if (!res.ok || !data?.ok) {
        setStatus('error');
        setMessage(data?.error || 'Could not subscribe.');
        return;
      }
      localStorage.setItem('f0undr_subscribed', '1');
      setStatus('done');
      setMessage('Subscribed. We will keep you updated.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  return (
    <div className="mt-5 max-w-sm">
      <div className="mb-1 text-xs font-medium text-text-primary">Subscribe us</div>
      <p className="mb-2 text-[11px] text-text-muted">
        Gentle updates on new releases — no spam.
      </p>
      <form onSubmit={handleSubscribe} className="flex items-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="w-full rounded-lg border border-border-strong bg-bg-subtle px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="shrink-0 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-bg hover:opacity-90 disabled:opacity-50"
        >
          {status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>
      {message && (
        <p
          className={`mt-1.5 text-xs ${
            status === 'error' ? 'text-red-400' : 'text-accent'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
