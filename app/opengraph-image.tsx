import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const runtime = "edge";
export const alt = "Автосервис и автомойка Форсаж в Подольске";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0F172A",
          color: "white",
          padding: "64px",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 36,
            fontWeight: 800
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 10,
              background: "#E0321E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            Ф
          </div>
          {business.name}
        </div>

        <div>
          <div style={{ fontSize: 68, lineHeight: 1.08, fontWeight: 900, maxWidth: 960 }}>
            Автосервис и автомойка в Подольске
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#CBD5E1" }}>
            Диагностика, ТО, ремонт, шиномонтаж и мойка · ежедневно 09:00-21:00
          </div>
        </div>

        <div style={{ display: "flex", gap: 24, fontSize: 28, color: "#F8FAFC" }}>
          <span>{business.address}</span>
          <span>Рейтинг {business.rating} · {business.ratingCount} оценок</span>
        </div>
      </div>
    ),
    size
  );
}
