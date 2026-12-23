import { ImageResponse } from "next/og";
export const alt = "Wholesale Pizza Boxes: container supply to US ports";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#d7b48a", color: "#0f2550", padding: 72 }}>
      <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05, maxWidth: 950 }}>Wholesale pizza boxes, by the container</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, borderTop: "4px dashed #0f2550", paddingTop: 28 }}>
        <span>Made in Europe and Türkiye</span><span>wholesalepizzaboxes.com</span>
      </div>
    </div>, size);
}
