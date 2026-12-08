import { ImageResponse } from "next/og";

export const alt = "Ryan Le — I build ML that makes decisions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Mirrors the hero: pastel wash, heavy ink headline, proof numbers. */
export default function OpengraphImage() {
  const proof = [
    ["21×", "faster scoring pipeline"],
    ["93%", "accuracy, live portfolio"],
    ["0.97", "mAP, ingredient recognition"],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fdf7fb",
          backgroundImage:
            "radial-gradient(600px 420px at 0% 0%, rgba(255,154,213,0.6), transparent 70%), radial-gradient(520px 400px at 55% 0%, rgba(196,181,253,0.55), transparent 70%), radial-gradient(700px 420px at 20% 100%, rgba(46,230,214,0.45), transparent 70%), radial-gradient(600px 420px at 100% 100%, rgba(255,209,102,0.45), transparent 70%)",
          color: "#0b0d12",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 11,
              backgroundImage: "linear-gradient(135deg, #ffd166, #ff5fa2 55%, #7b61ff)",
            }}
          />
          Ryan Le
          <div style={{ marginLeft: "auto", fontSize: 24, fontWeight: 400, color: "#4f5665" }}>
            ryanle.vercel.app
          </div>
        </div>

        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
          I build ML that makes decisions.
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {proof.map(([v, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2 }}>{v}</div>
              <div style={{ fontSize: 22, color: "#4f5665" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
