import React from 'react';
import { ShieldCheck, Users } from 'lucide-react';

interface TeamMember {
  name: string;
  alias?: string;
  role: string;
  badge: string;
  initials: string;
  focus: string;
  isFounder?: boolean;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Muhammad Huzaifa Zahid',
    alias: 'f0undr',
    role: 'Founder & Lead Architect',
    badge: 'founder // f0undr',
    initials: 'MHZ',
    focus: 'Agency direction, full-stack systems architecture, autonomous AI workflows, and commercial creative direction.',
    isFounder: true,
  },
  {
    name: 'Rai Abdul Rehman',
    role: 'Chief Financial Officer (CFO)',
    badge: 'cfo // finance',
    initials: 'RAR',
    focus: 'Financial strategy, milestone governance, transparent client billing, and resource allocation.',
  },
  {
    name: 'Rao Muhammad Ammar Asim',
    role: 'Chief Operating Officer (COO)',
    badge: 'coo // operations',
    initials: 'RMA',
    focus: 'Global studio operations, cross-functional delivery pipelines, and client engagement execution.',
  },
  {
    name: 'Ayyan Malik',
    role: 'Chief Technology & Information Officer (CTO / CIO)',
    badge: 'cto / cio // technology',
    initials: 'AM',
    focus: 'Enterprise technology architecture, information systems security, and scalable infrastructure strategy.',
  },
  {
    name: 'Rana Ayyan Azeem',
    role: 'Senior Staff',
    badge: 'senior staff',
    initials: 'RAA',
    focus: 'Core engineering execution, production reliability, and technical systems implementation.',
  },
  {
    name: 'Muhammad Hassaan Kaleem',
    role: 'Team Lead / Supervisor',
    badge: 'team lead // supervisor',
    initials: 'MHK',
    focus: 'Sprint coordination, deliverable quality gates, and team supervision across active builds.',
  },
];

export default function TeamSection() {
  const founder = TEAM_MEMBERS[0];
  const leadership = TEAM_MEMBERS.slice(1);

  return (
    <section id="team" className="py-24 px-6 border-t border-border-subtle scroll-mt-28">
      <div className="max-w-container mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <span className="text-xs font-mono text-accent lowercase inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>leadership &amp; core team</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mt-2">
              The people behind f0undr.
            </h2>
          </div>
          <p className="text-text-secondary text-sm max-w-md mt-4 md:mt-0">
            Directed by founder Muhammad Huzaifa Zahid alongside our executive, operational, and engineering leadership.
          </p>
        </div>

        {/* Founder Spotlight */}
        <div className="glass-panel rounded-2xl p-8 border-accent/40 bg-gradient-to-br from-accent/[0.06] via-transparent to-transparent mb-6 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-accent-subtle border border-accent/40 flex items-center justify-center shrink-0">
                <span className="font-mono text-lg font-bold text-accent">{founder.initials}</span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-accent-subtle text-accent border border-accent/30 lowercase">
                    {founder.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-text-muted">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                    <span>principal</span>
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
                  {founder.name}
                  {founder.alias && (
                    <span className="font-mono text-accent text-lg sm:text-xl font-semibold">
                      {` (${founder.alias})`}
                    </span>
                  )}
                </h3>
                <p className="text-sm font-mono text-text-secondary mt-1">{founder.role}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-md">
              {founder.focus}
            </p>
          </div>
        </div>

        {/* Leadership & Core Staff Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadership.map((member) => (
            <div
              key={member.name}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-accent/40 transition-standard"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-bg-subtle border border-border-strong flex items-center justify-center">
                    <span className="font-mono text-xs font-bold text-accent">{member.initials}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-tag-bg text-accent border border-border-subtle lowercase">
                    {member.badge}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-text-primary leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-mono text-accent mt-1 mb-3">{member.role}</p>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed pt-4 border-t border-border-subtle">
                {member.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
