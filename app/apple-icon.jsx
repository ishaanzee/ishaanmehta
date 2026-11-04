import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#080808" }}>
        <div style={{ color: "white", fontSize: 96, lineHeight: 1 }}>im</div>
        <div style={{ width: 96, height: 7, marginTop: 14, borderRadius: 4, background: "#578cff" }} />
      </div>
    ),
    size,
  );
}
