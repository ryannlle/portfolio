import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* Favicon: the "sunrise" colour-flash square with the RL monogram. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 0,
          backgroundImage: "linear-gradient(135deg, #ffd166 0%, #ff7a59 35%, #ff5fa2 65%, #7b61ff 100%)",
          color: "#0b0d12",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -4,
        }}
      >
        RL
      </div>
    ),
    { ...size }
  );
}
