/**
 * AIClinTrack brand icon — a crisp, scalable SVG re-creation of the logo mark
 * (gradient rounded square with a white ECG/heartbeat line). Renders sharply at
 * any size and reads well on the dark theme, unlike the raster lockup whose
 * wordmark is dark navy.
 */
type BrandMarkProps = {
  className?: string;
  title?: string;
};

export default function BrandMark({ className, title }: BrandMarkProps) {
  const gradientId = 'brandmark-gradient';
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b6fe0" />
          <stop offset="55%" stopColor="#1f8fd8" />
          <stop offset="100%" stopColor="#0fb5c4" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="24" fill={`url(#${gradientId})`} />
      <path
        d="M16 52 H33 L38 44 L45 63 L54 30 L61 55 L66 48 H84"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
