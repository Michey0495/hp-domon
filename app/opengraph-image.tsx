import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "土紋 | 弘前の津軽郷土料理と地酒「豊盃」の店";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
          position: "relative",
        }}
      >
        {/* Gold accent lines */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 40,
            right: 40,
            bottom: 40,
            border: "1px solid rgba(197, 165, 90, 0.3)",
            display: "flex",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: 18,
              color: "#C5A55A",
              letterSpacing: "0.3em",
            }}
          >
            津軽郷土料理と地酒の店
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              color: "#F5F0E6",
              letterSpacing: "0.3em",
            }}
          >
            土紋
          </div>
          <div
            style={{
              fontSize: 20,
              color: "rgba(245, 240, 230, 0.5)",
              letterSpacing: "0.15em",
            }}
          >
            青森県弘前市大字代官町99
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
