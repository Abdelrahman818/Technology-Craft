import { ImageResponse } from "next/og";

export const alt =
  "Technology Craft - Technology that works for your business";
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
          backgroundColor: "#202631",
          color: "#F5F4F0",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: "16px",
            height: "100%",
            backgroundColor: "#C47B48",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 82px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#D69A71",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            TECHNOLOGY CRAFT
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "900px",
              marginTop: "36px",
              fontSize: 62,
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: "-2px",
            }}
          >
            Technology that works for your business.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "28px",
              color: "#C9CDD4",
              fontSize: 24,
            }}
          >
            Software / IT infrastructure / Digital services
          </div>
        </div>
      </div>
    ),
    size,
  );
}
