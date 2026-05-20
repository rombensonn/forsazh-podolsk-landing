"use client";

import { MapPinned, Phone, Wrench } from "lucide-react";
import { business } from "@/lib/business";

const actions = [
  {
    label: "Позвонить",
    href: business.phoneHref,
    icon: Phone,
    aria: "Позвонить в автосервис Форсаж"
  },
  {
    label: "Заявка",
    href: "#request",
    icon: Wrench,
    aria: "Перейти к форме заявки"
  },
  {
    label: "Маршрут",
    href: business.routeUrl,
    icon: MapPinned,
    aria: "Построить маршрут до автосервиса Форсаж"
  }
];

export function MobileActionBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/96 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2 shadow-2xl backdrop-blur md:hidden"
      aria-label="Быстрые действия"
    >
      <div className="grid grid-cols-3 gap-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <a
              key={action.label}
              href={action.href}
              aria-label={action.aria}
              className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-white/10 px-2 text-sm font-semibold text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              <Icon aria-hidden="true" className="h-4 w-4 text-brand-100" />
              <span>{action.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
