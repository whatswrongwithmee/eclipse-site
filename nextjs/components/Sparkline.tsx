export function Sparkline({ points }: { points: number[] }) {
  const stepX = 200 / (points.length - 1);
  const coords = points.map((y, i) => `${(i * stepX).toFixed(1)},${y}`).join(" ");
  const last = points[points.length - 1];
  return (
    <svg viewBox="0 0 200 38" preserveAspectRatio="none" className="-mt-1.5 h-[38px] w-full text-white/90">
      <polyline points={coords} fill="none" stroke="currentColor" strokeWidth={1.4} />
      {points.map((y, i) =>
        i > 0 && i < points.length - 1 && i % 2 === 0 ? (
          <circle key={i} cx={i * stepX} cy={y} r={1.6} fill="currentColor" />
        ) : null
      )}
      <circle cx={200} cy={last} r={2.4} fill="currentColor" />
    </svg>
  );
}
