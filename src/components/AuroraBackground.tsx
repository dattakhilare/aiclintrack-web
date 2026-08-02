/**
 * Decorative, animated aurora background layer.
 *
 * Renders soft, blurred gradient blobs plus a subtle grid. It is purely
 * decorative (aria-hidden) and sits behind page content. Motion is paused
 * automatically for users who prefer reduced motion via the global CSS rule.
 */
export default function AuroraBackground() {
  return (
    <div className="aurora-field -z-10" aria-hidden="true">
      {/* Grid texture */}
      <div className="absolute inset-0 dot-grid opacity-60" />

      {/* Aurora blobs */}
      <div
        className="aurora-blob"
        style={{
          top: '-12%',
          left: '-8%',
          width: '46vw',
          height: '46vw',
          background: 'radial-gradient(circle at 30% 30%, #3b82f6, transparent 70%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: '20%',
          right: '-12%',
          width: '42vw',
          height: '42vw',
          background: 'radial-gradient(circle at 60% 40%, #8b5cf6, transparent 70%)',
          animationDelay: '-6s',
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: '-16%',
          left: '25%',
          width: '40vw',
          height: '40vw',
          background: 'radial-gradient(circle at 50% 50%, #22d3ee, transparent 70%)',
          opacity: 0.35,
          animationDelay: '-12s',
        }}
      />

      {/* Top vignette so the nav reads cleanly */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-dark/80 to-transparent" />
    </div>
  );
}
