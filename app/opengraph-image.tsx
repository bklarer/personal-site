import { ImageResponse } from "next/og";

import { person } from "@/lib/site";

export const alt = `${person.name}: ${person.tagline}`;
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
          padding: 80,
          backgroundColor: "#f5eee2",
          color: "#231c16",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a8401f",
          }}
        >
          {person.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 124, lineHeight: 1 }}>
            {person.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 40,
              lineHeight: 1.25,
              maxWidth: 900,
              color: "#655a4f",
            }}
          >
            {person.tagline}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
          <div
            style={{
              width: 64,
              height: 6,
              backgroundColor: "#a8401f",
              marginRight: 20,
            }}
          />
          benjaminklarer.com
        </div>
      </div>
    ),
    size,
  );
}
