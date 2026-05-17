import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

const BG = "#0a0a0a";
const FG = "#ffffff";
const MUTED = "rgba(255,255,255,0.55)";
const SUCCESS = "#22c55e";
const DANGER = "#ef4444";

/**
 * Dynamic Open Graph image generator. Used for share previews on Twitter, etc.
 *
 *   /api/og?title=...&yes=79&side=yes&amount=500
 *
 * Generated at the edge with next/og (Satori under the hood). Keep the markup
 * deliberately simple — Satori is strict about layout.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "Bet on the events";
  const yes = Math.max(0, Math.min(100, parseInt(searchParams.get("yes") ?? "0", 10) || 0));
  const side = (searchParams.get("side") ?? "").toLowerCase(); // "yes" | "no" | ""
  const amount = searchParams.get("amount");
  const category = searchParams.get("cat") ?? "MARKETS";

  const sideColor = side === "no" ? DANGER : SUCCESS;
  const sideLabel = side === "no" ? "NO" : side === "yes" ? "YES" : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          background: `radial-gradient(circle at 80% 40%, rgba(80,80,80,0.35), ${BG} 60%), ${BG}`,
          color: FG, padding: "60px 70px", fontFamily: "Inter, system-ui",
          fontSize: 24,
        }}
      >
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 999,
            border: "2px solid #fff", position: "relative", overflow: "hidden", display: "flex",
          }}>
            <div style={{
              position: "absolute", inset: 0, background: BG,
              transform: "translate(40%,-10%)", width: "80%", height: "110%", borderRadius: 999,
            }} />
          </div>
          <div style={{ fontSize: 26, letterSpacing: 8, fontWeight: 500 }}>ECLIPSE</div>
          <div style={{
            marginLeft: "auto", color: MUTED, fontSize: 18, letterSpacing: 4,
            textTransform: "uppercase",
          }}>{category}</div>
        </div>

        {/* spacer */}
        <div style={{ flex: 1, display: "flex" }} />

        {/* title */}
        <div style={{
          fontSize: 64, lineHeight: 1.08, fontWeight: 400, maxWidth: 1080,
          letterSpacing: -1, display: "flex",
        }}>
          {clip(title, 110)}
        </div>

        {/* footer row */}
        <div style={{ display: "flex", alignItems: "flex-end", marginTop: 48 }}>
          {/* big yes percentage */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: MUTED, fontSize: 20, letterSpacing: 4, textTransform: "uppercase" }}>
              Yes
            </div>
            <div style={{ fontSize: 120, lineHeight: 1, fontWeight: 500, letterSpacing: -3, display: "flex" }}>
              {yes}<span style={{ fontSize: 56, color: MUTED, marginLeft: 8, marginTop: 14 }}>%</span>
            </div>
          </div>
          <div style={{ flex: 1 }} />
          {/* side + amount badge */}
          {sideLabel && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
              <div style={{
                fontSize: 22, letterSpacing: 4, color: MUTED, textTransform: "uppercase",
              }}>
                My position
              </div>
              <div style={{
                fontSize: 38, fontWeight: 500, color: sideColor,
                borderRadius: 12, border: `2px solid ${sideColor}`, padding: "10px 22px",
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <span>{sideLabel}</span>
                {amount && <span style={{ color: FG }}>· {amount} USDT</span>}
              </div>
            </div>
          )}
        </div>

        {/* eclipse.app footer */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginTop: 36, color: MUTED, fontSize: 18, letterSpacing: 3, textTransform: "uppercase",
        }}>
          <div>eclipse · prediction markets</div>
          <div>eclipse markets · live</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

function clip(s: string, n: number) {
  if (s.length <= n) return s;
  return s.slice(0, n - 1) + "…";
}
