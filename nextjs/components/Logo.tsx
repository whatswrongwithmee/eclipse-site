import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const sz = size === "sm" ? "w-[26px] h-[26px]" : "w-[28px] h-[28px]";
  const text = size === "sm" ? "text-[13px]" : "text-[14px]";
  return (
    <Link
      href="/"
      className={`flex items-center gap-[14px] font-medium tracking-eyebrow ${text}`}
    >
      <span
        className={`relative inline-block ${sz} rounded-full border border-white/85 overflow-hidden logo-glyph`}
        aria-hidden="true"
      />
      ECLIPSE
    </Link>
  );
}
