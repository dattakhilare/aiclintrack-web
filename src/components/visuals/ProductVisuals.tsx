import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ShieldCheck,
  ServerCog,
  FlaskConical,
  Globe2,
  Stethoscope,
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

export function EnrollmentChart() {
  const reduce = useReducedMotion();
  const bars = [0.45, 0.62, 0.5, 0.78, 0.9, 0.7, 1];
  return (
    <svg viewBox="0 0 300 150" className="w-full h-auto" role="img" aria-label="Enrollment trend">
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

export function LineChart({ label = 'trend' }: { label?: string }) {
  const reduce = useReducedMotion();
  const d = 'M10 110 C 50 70, 70 120, 110 80 S 180 40, 220 70 S 280 30, 290 45';
  return (
    <svg viewBox="0 0 300 140" className="w-full h-auto" role="img" aria-label={label}>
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
/* Large decorative side-panel scene                                   */
/* ------------------------------------------------------------------ */

const variantMap = {
  clinical: { Icon: Stethoscope, tint: C.blue },
  compliance: { Icon: ShieldCheck, tint: C.violet },
  security: { Icon: ServerCog, tint: C.cyan },
  lab: { Icon: FlaskConical, tint: C.indigo },
  global: { Icon: Globe2, tint: C.cyan },
  ai: { Icon: Activity, tint: C.violet },
} as const;

export function SidePanelVisual({
  variant,
  className = '',
}: {
  variant: keyof typeof variantMap;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { Icon, tint } = variantMap[variant];
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} aria-hidden="true">
      {/* Aurora wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 40% 35%, ${tint}33, transparent 60%), radial-gradient(circle at 70% 80%, ${C.violet}22, transparent 60%)`,
        }}
      />
      {/* Rotating rings */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[70%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        animate={reduce ? {} : { rotate: 360 }}
        transition={reduce ? {} : { duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-aurora-cyan shadow-glow-cyan" />
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-1/2 h-[48%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        animate={reduce ? {} : { rotate: -360 }}
        transition={reduce ? {} : { duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-aurora-violet shadow-glow-violet" />
      </motion.div>
      {/* Center icon */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={reduce ? {} : { y: [-6, 6, -6] }}
        transition={reduce ? {} : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl gradient-border bg-navy-panel/70 backdrop-blur">
          <Icon className="h-9 w-9 text-white" />
        </div>
      </motion.div>
      {/* Floating chips */}
      {[
        { t: '18%', l: '14%', d: 0 },
        { t: '68%', l: '20%', d: 1.2 },
        { t: '30%', l: '72%', d: 0.6 },
        { t: '74%', l: '68%', d: 1.8 },
      ].map((p, i) => (
        <motion.span
          key={i}
          className="absolute h-8 w-14 rounded-lg gradient-border"
          style={{ top: p.t, left: p.l }}
          animate={reduce ? {} : { y: [-8, 8, -8], opacity: [0.6, 1, 0.6] }}
          transition={reduce ? {} : { duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: p.d }}
        />
      ))}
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
