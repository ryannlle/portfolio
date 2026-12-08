import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/* Favicon: the "sunrise" colour-flash square with the RL monogram. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          backgroundImage: "linear-gradient(135deg, #ffd166 0%, #ff7a59 35%, #ff5fa2 65%, #7b61ff 100%)",
          color: "#0b0d12",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: -1.5,
        }}
      >
        RL
      </div>
    ),
    { ...size }
  );
}
