import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Carrent — UK & Scotland Vehicle Rental Marketplace";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0f1f44 0%, #1034a6 55%, #0f1f44 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                backgroundColor: "#e0241a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              C
            </div>
            <span style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>Carrent</span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            UK &amp; Scotland-First Fleet Platform
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.025em" }}>
            Rent the right vehicle. Drive your earnings forward.
          </div>
          <div style={{ fontSize: "26px", color: "rgba(255,255,255,0.82)", lineHeight: 1.35 }}>
            Verified private-hire &amp; ride-hailing vehicles across Glasgow, Edinburgh, Aberdeen &amp; Dundee.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: "9999px",
              backgroundColor: "#e0241a",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            LEZ &amp; Council-Matched Fleet
          </div>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: "9999px",
              backgroundColor: "#efe7da",
              color: "#0e1b3a",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Self-Managed or Managed Fleet
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
