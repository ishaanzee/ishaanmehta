import { ImageResponse } from "next/og";

export const alt = "Ishaan Mehta, computer engineering at Waterloo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The card shown when the site link is pasted into LinkedIn, Slack, iMessage, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "80px 90px", background: "#080808", color: "#dadada" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "white", fontSize: 92 }}>Ishaan Mehta</div>
          <div style={{ color: "#888", fontSize: 36, marginTop: 8 }}>comp eng @ waterloo</div>
          <div style={{ width: 120, height: 4, marginTop: 36, background: "#578cff" }} />
          <div style={{ fontSize: 38, lineHeight: 1.4, marginTop: 36, maxWidth: 960 }}>
            Making things run on hardware they weren&apos;t built for, or faster than designed.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#6595ff" }}>
          <span>metal kernels · mlx · computer vision</span>
          <span>ishaanmehta.dev</span>
        </div>
      </div>
    ),
    size,
  );
}
