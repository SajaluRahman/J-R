import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt =
  "Jasalu & Rinsa | Save the Date — 27 December 2026 at Alma Convention Center, Sulthan Bathery, Wayanad";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  const imgPath = path.join(
    process.cwd(),
    "public",
    "images",
    "og-couple.jpg"
  );
  const imgBase64 = fs.readFileSync(imgPath).toString("base64");
  const imgDataUri = `data:image/jpeg;base64,${imgBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F4F1ED",
          padding: "36px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1.5px solid #8D8F7E",
            backgroundColor: "#FAF8F6",
            padding: "36px 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "410px",
              height: "410px",
              border: "1.5px solid #8D8F7E",
              backgroundColor: "#EAE5E0",
              padding: "10px",
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgDataUri}
              alt="Jasalu and Rinsa"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              flex: 1,
              paddingLeft: "48px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 16,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "#747666",
                marginBottom: 14,
              }}
            >
              Save the Date
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 66,
                fontFamily: "Georgia, serif",
                color: "#35372E",
                lineHeight: 1.05,
                marginBottom: 18,
              }}
            >
              {"Jasalu & Rinsa"}
            </div>

            <div
              style={{
                display: "flex",
                width: 96,
                height: 1.5,
                backgroundColor: "#8D8F7E",
                marginBottom: 22,
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginBottom: 22,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  color: "#494B40",
                  letterSpacing: "0.06em",
                }}
              >
                {"WEDDING · Sun, 27 Dec 2026 · 6:00 PM"}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 17,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#747666",
                lineHeight: 1.45,
              }}
            >
              <span>Alma Convention Center</span>
              <span>Sulthan Bathery, Wayanad</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
