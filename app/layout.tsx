import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { business, getSiteUrl, seoKeywords } from "@/lib/business";
import { MobileActionBar } from "@/components/MobileActionBar";

const siteUrl = getSiteUrl();
const title = "Автосервис Форсаж в Подольске — ремонт авто, ТО, шиномонтаж и мойка";
const description =
  "Автосервис и автомойка «Форсаж» в Подольске на Октябрьском проспекте, 14. Диагностика, ТО, замена масла, шиномонтаж, развал-схождение, ремонт двигателя, КПП, АКПП, кондиционера и мойка кузова от 350 ₽. Ежедневно 09:00–21:00.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Форсаж"
  },
  description,
  keywords: seoKeywords,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    title,
    description,
    siteName: business.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Автосервис и автомойка Форсаж в Подольске"
      }
    ]
  },
  icons: {
    icon: "/icon.svg"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        {children}
        <MobileActionBar />
      </body>
    </html>
  );
}
