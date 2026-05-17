export function ArrowRight({ size = 14, strokeWidth = 1.6 }: { size?: number; strokeWidth?: number }) {
  const w = size + 8;
  return (
    <svg
      width={w}
      height={size}
      viewBox="0 0 22 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <path d="M0 7h20M14 1l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}
