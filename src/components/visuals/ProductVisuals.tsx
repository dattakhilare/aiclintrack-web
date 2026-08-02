import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ShieldCheck,
  ServerCog,
  FlaskConical,
  Globe2,
  Stethoscope,
  ClipboardList,
  FolderOpen,
  LayoutGrid,
  Settings,
} from 'lucide-react';

/**
 * Animated, on-theme product visuals.
 *
 * These replace raster screenshots with lightweight SVG "mockups" that animate
 * continuously (respecting prefers-reduced-motion). They render cleanly during
 * SSR/prerender and come alive after hydration via Framer Motion.
 */

const C = {
  blue: '#3b82f6',
  cyan: '#22d3ee',
  violet: '#8b5cf6',
  indigo: '#6366f1',
  slate: '#9aa6bd',
};

/* ------------------------------------------------------------------ */
/* Window-chrome frame                                                 */
/* ------------------------------------------------------------------ */

export function MockFrame({
  label,
  children,
  className = '',
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass-card rounded-xl lg:rounded-2xl overflow-hidden logo-border-left ${className}`}
    >
      <div className="flex items-center gap-2 bg-white/5 px-3 lg:px-4 py-2 border-b border-white/10">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-aurora-pink/70" />
          <span className="h-2 w-2 rounded-full bg-aurora-cyan/70" />
          <span className="h-2 w-2 rounded-full bg-aurora-violet/70" />
        </span>
        <span className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-slate-text">
          {label}
        </span>
      </div>
      <div className="p-3 lg:p-4">{children}</div>
    </div>
  );
}

function Defs() {
  return (
    <defs>
      <linearGradient id="av-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={C.blue} />
        <stop offset="50%" stopColor={C.cyan} />
        <stop offset="100%" stopColor={C.violet} />
      </linearGradient>
      <linearGradient id="av-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C.cyan} stopOpacity="0.35" />
        <stop offset="100%" stopColor={C.cyan} stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/* ------------------------------------------------------------------ */
/* Bar chart (enrollment)                                              */
/* ------------------------------------------------------------------ */

export function EnrollmentChart({ className = 'w-full h-auto' }: { className?: string }) {
  const reduce = useReducedMotion();
  const bars = [0.45, 0.62, 0.5, 0.78, 0.9, 0.7, 1];
  return (
    <svg viewBox="0 0 300 150" className={className} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Enrollment trend">
      <Defs />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="10"
          x2="290"
          y1={20 + i * 32}
          y2={20 + i * 32}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      {bars.map((h, i) => {
        const bw = 26;
        const gap = 12;
        const x = 18 + i * (bw + gap);
        const full = 110;
        return (
          <motion.rect
            key={i}
            x={x}
            y={140 - full}
            width={bw}
            height={full}
            rx="5"
            fill="url(#av-grad)"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
            initial={{ scaleY: h * 0.6, opacity: 0.85 }}
            animate={reduce ? { scaleY: h } : { scaleY: [h * 0.65, h, h * 0.8, h] }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }
            }
          />
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Line chart (site monitoring / AI trend)                             */
/* ------------------------------------------------------------------ */

export function LineChart({ label = 'trend', className = 'w-full h-auto' }: { label?: string; className?: string }) {
  const reduce = useReducedMotion();
  const d = 'M10 110 C 50 70, 70 120, 110 80 S 180 40, 220 70 S 280 30, 290 45';
  return (
    <svg viewBox="0 0 300 140" className={className} preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      <Defs />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="10"
          x2="290"
          y1={20 + i * 30}
          y2={20 + i * 30}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      <path d={`${d} L290 130 L10 130 Z`} fill="url(#av-area)" />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#av-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
        }
      />
      <motion.circle
        r="4.5"
        fill={C.cyan}
        initial={{ cx: 10, cy: 110 }}
        animate={reduce ? {} : { cx: [10, 110, 220, 290], cy: [110, 80, 70, 45] }}
        transition={reduce ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {!reduce && (
          <animate attributeName="opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite" />
        )}
      </motion.circle>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Document list (eTMF viewer)                                         */
/* ------------------------------------------------------------------ */

export function DocList() {
  const reduce = useReducedMotion();
  const rows = ['Protocol v3.2', 'ICF — Site 104', 'Monitoring Report', '1572 / CV', 'IRB Approval'];
  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <motion.div
          key={r}
          className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 px-2.5 py-2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.15 + i * 0.12 }}
        >
          <span className="h-6 w-5 rounded bg-aurora-gradient flex-shrink-0" />
          <span className="text-[11px] text-white/90 truncate flex-1">{r}</span>
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-aurora-cyan"
            animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
            transition={reduce ? {} : { duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Status table (regulatory dashboard)                                 */
/* ------------------------------------------------------------------ */

export function StatusTable() {
  const reduce = useReducedMotion();
  const rows: { c: string; s: string; tone: string }[] = [
    { c: 'India', s: 'Approved', tone: 'text-emerald-300 bg-emerald-400/10' },
    { c: 'Germany', s: 'In review', tone: 'text-aurora-cyan bg-cyan-400/10' },
    { c: 'Brazil', s: 'Submitted', tone: 'text-aurora-violet bg-violet-400/10' },
    { c: 'Japan', s: 'Approved', tone: 'text-emerald-300 bg-emerald-400/10' },
  ];
  return (
    <div className="space-y-2">
      {rows.map((row, i) => (
        <motion.div
          key={row.c}
          className="flex items-center justify-between rounded-lg bg-white/5 border border-white/5 px-3 py-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.1 + i * 0.12 }}
        >
          <span className="text-[11px] text-white/90">{row.c}</span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${row.tone}`}>
            {row.s}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Animated globe / connections (global execution)                    */
/* ------------------------------------------------------------------ */

export function GlobeVisual({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const nodes = [
    [70, 60],
    [150, 40],
    [210, 80],
    [110, 110],
    [190, 130],
    [250, 55],
  ];
  return (
    <div className={`relative overflow-hidden rounded-xl glass-card ${className}`}>
      <svg viewBox="0 0 300 180" className="w-full h-full" role="img" aria-label="Global sites network">
        <Defs />
        <motion.g
          animate={reduce ? {} : { rotate: 360 }}
          transition={reduce ? {} : { duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '150px 90px' }}
        >
          {[70, 50, 30].map((r, i) => (
            <ellipse
              key={i}
              cx="150"
              cy="90"
              rx={r + 40}
              ry={r}
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />
          ))}
        </motion.g>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <line x1="150" y1="90" x2={x} y2={y} stroke="url(#av-grad)" strokeWidth="0.8" opacity="0.4" />
            <motion.circle
              cx={x}
              cy={y}
              r="4"
              fill={C.cyan}
              animate={reduce ? {} : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
              transition={reduce ? {} : { duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
            />
          </g>
        ))}
        <circle cx="150" cy="90" r="6" fill="url(#av-grad)" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Realistic product dashboard screenshot (side-panel scene)           */
/* ------------------------------------------------------------------ */

type Kpi = { label: string; value: string; delta: string; up: boolean };
type Row = { name: string; status: string; tone: string };

const variantMap: Record<
  string,
  {
    title: string;
    Icon: typeof Activity;
    tint: string;
    chart: 'bars' | 'line';
    kpis: [Kpi, Kpi, Kpi];
    rows: [Row, Row, Row];
  }
> = {
  clinical: {
    title: 'Clinical Operations',
    Icon: Stethoscope,
    tint: C.blue,
    chart: 'bars',
    kpis: [
      { label: 'Active sites', value: '128', delta: '+6', up: true },
      { label: 'Enrolled', value: '1,842', delta: '+48', up: true },
      { label: 'Open queries', value: '37', delta: '-12', up: false },
    ],
    rows: [
      { name: 'Site 104 · Berlin', status: 'Active', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Site 210 · Pune', status: 'Activating', tone: 'text-aurora-cyan bg-cyan-400/10' },
      { name: 'Site 087 · Tokyo', status: 'Screening', tone: 'text-aurora-violet bg-violet-400/10' },
    ],
  },
  compliance: {
    title: 'Compliance Center',
    Icon: ShieldCheck,
    tint: C.violet,
    chart: 'line',
    kpis: [
      { label: '21 CFR Part 11', value: 'Ready', delta: 'OK', up: true },
      { label: 'Audit trail', value: '100%', delta: '+0', up: true },
      { label: 'E-signatures', value: '24', delta: '+3', up: true },
    ],
    rows: [
      { name: 'Access controls', status: 'Passed', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Audit log integrity', status: 'Verified', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Validation pack', status: 'In review', tone: 'text-aurora-cyan bg-cyan-400/10' },
    ],
  },
  security: {
    title: 'Infrastructure',
    Icon: ServerCog,
    tint: C.cyan,
    chart: 'line',
    kpis: [
      { label: 'Uptime', value: '99.9%', delta: '30d', up: true },
      { label: 'Encryption', value: 'AES-256', delta: 'TLS', up: true },
      { label: 'Backups', value: '24/7', delta: 'RPO', up: true },
    ],
    rows: [
      { name: 'Primary region', status: 'Healthy', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Failover region', status: 'Standby', tone: 'text-aurora-cyan bg-cyan-400/10' },
      { name: 'Data at rest', status: 'Encrypted', tone: 'text-emerald-300 bg-emerald-400/10' },
    ],
  },
  lab: {
    title: 'Operational Intelligence',
    Icon: FlaskConical,
    tint: C.indigo,
    chart: 'line',
    kpis: [
      { label: 'Risk signals', value: '4', delta: '-2', up: false },
      { label: 'KRIs tracked', value: '18', delta: '+1', up: true },
      { label: 'QTL breaches', value: '0', delta: '0', up: true },
    ],
    rows: [
      { name: 'Enrollment risk', status: 'Watch', tone: 'text-aurora-cyan bg-cyan-400/10' },
      { name: 'Query aging', status: 'On track', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Protocol deviations', status: 'Review', tone: 'text-aurora-violet bg-violet-400/10' },
    ],
  },
  global: {
    title: 'Global Studies',
    Icon: Globe2,
    tint: C.cyan,
    chart: 'bars',
    kpis: [
      { label: 'Countries', value: '14', delta: '+2', up: true },
      { label: 'Sites', value: '128', delta: '+6', up: true },
      { label: 'Regions', value: '5', delta: '+0', up: true },
    ],
    rows: [
      { name: 'India', status: 'Approved', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Germany', status: 'In review', tone: 'text-aurora-cyan bg-cyan-400/10' },
      { name: 'Brazil', status: 'Submitted', tone: 'text-aurora-violet bg-violet-400/10' },
    ],
  },
  ai: {
    title: 'Operational Intelligence',
    Icon: Activity,
    tint: C.violet,
    chart: 'line',
    kpis: [
      { label: 'Risk signals', value: '4', delta: '-2', up: false },
      { label: 'KRIs tracked', value: '18', delta: '+1', up: true },
      { label: 'On-time %', value: '92%', delta: '+4', up: true },
    ],
    rows: [
      { name: 'Enrollment forecast', status: 'On track', tone: 'text-emerald-300 bg-emerald-400/10' },
      { name: 'Site performance', status: 'Watch', tone: 'text-aurora-cyan bg-cyan-400/10' },
      { name: 'Data quality', status: 'Review', tone: 'text-aurora-violet bg-violet-400/10' },
    ],
  },
};

export function SidePanelVisual({
  variant,
  className = '',
}: {
  variant: keyof typeof variantMap;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const cfg = variantMap[variant];
  const NavIcons = [cfg.Icon, ClipboardList, FolderOpen, LayoutGrid, Settings];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden p-4 lg:p-6 ${className}`}
      aria-hidden="true"
    >
      {/* Aurora wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${cfg.tint}2e, transparent 60%), radial-gradient(circle at 75% 85%, ${C.violet}22, transparent 60%)`,
        }}
      />

      {/* Floating app window */}
      <motion.div
        className="relative z-10 flex h-full max-h-[380px] w-full max-w-[440px] flex-col overflow-hidden rounded-xl glass-card shadow-glow-lg"
        animate={reduce ? {} : { y: [-6, 6, -6] }}
        transition={reduce ? {} : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Title bar */}
        <div className="flex flex-shrink-0 items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-aurora-pink/70" />
            <span className="h-2 w-2 rounded-full bg-aurora-cyan/70" />
            <span className="h-2 w-2 rounded-full bg-aurora-violet/70" />
          </span>
          <span className="ml-1 text-[11px] font-semibold text-white/90">{cfg.title}</span>
          <span className="ml-auto hidden h-4 w-20 rounded-full bg-white/10 sm:block" />
          <span className="h-5 w-5 rounded-full bg-aurora-gradient" />
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Sidebar */}
          <div className="flex w-9 flex-shrink-0 flex-col items-center gap-2 border-r border-white/10 bg-white/[0.03] py-3">
            {NavIcons.map((NavIcon, i) => (
              <div
                key={i}
                className={`flex h-6 w-6 items-center justify-center rounded-md ${
                  i === 0 ? 'bg-aurora-gradient text-white' : 'text-slate-text/70'
                }`}
              >
                <NavIcon className="h-3.5 w-3.5" />
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex min-h-0 flex-1 flex-col gap-2 p-2.5">
            {/* KPI cards */}
            <div className="grid flex-shrink-0 grid-cols-3 gap-1.5">
              {cfg.kpis.map((k) => (
                <div key={k.label} className="rounded-lg border border-white/5 bg-white/5 px-2 py-1.5">
                  <div className="truncate text-[8px] uppercase tracking-wide text-slate-text/80">
                    {k.label}
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-[13px] font-bold leading-none text-white">{k.value}</span>
                    <span
                      className={`text-[8px] font-mono ${
                        k.up ? 'text-emerald-300' : 'text-aurora-pink'
                      }`}
                    >
                      {k.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart card */}
            <div className="min-h-0 flex-1 rounded-lg border border-white/5 bg-white/5 p-1.5">
              {cfg.chart === 'bars' ? (
                <EnrollmentChart className="h-full w-full" />
              ) : (
                <LineChart className="h-full w-full" label={`${cfg.title} trend`} />
              )}
            </div>

            {/* Rows */}
            <div className="flex-shrink-0 space-y-1">
              {cfg.rows.map((row, i) => (
                <motion.div
                  key={row.name}
                  className="flex items-center justify-between rounded-md border border-white/5 bg-white/[0.04] px-2 py-1"
                  animate={reduce ? {} : { opacity: [0.75, 1, 0.75] }}
                  transition={reduce ? {} : { duration: 3, repeat: Infinity, delay: i * 0.4 }}
                >
                  <span className="truncate text-[9px] text-white/80">{row.name}</span>
                  <span
                    className={`ml-2 flex-shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-mono ${row.tone}`}
                  >
                    {row.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compact preview mock (horizontal strip)                             */
/* ------------------------------------------------------------------ */

export type PreviewKind = 'bars' | 'line' | 'docs' | 'table' | 'grid' | 'globe';

export function PreviewMock({ kind }: { kind: PreviewKind }) {
  const reduce = useReducedMotion();
  if (kind === 'bars') return <div className="p-4"><EnrollmentChart /></div>;
  if (kind === 'line') return <div className="p-4"><LineChart /></div>;
  if (kind === 'docs') return <div className="p-4"><DocList /></div>;
  if (kind === 'table') return <div className="p-4"><StatusTable /></div>;
  if (kind === 'globe') return <GlobeVisual className="h-full border-0" />;
  // grid
  return (
    <div className="grid grid-cols-4 gap-2 p-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.span
          key={i}
          className="h-7 rounded-md bg-aurora-gradient"
          animate={reduce ? {} : { opacity: [0.35, 1, 0.35] }}
          transition={reduce ? {} : { duration: 2.4, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </div>
  );
}
