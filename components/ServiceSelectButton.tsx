"use client";

import { ArrowRight } from "lucide-react";
import type { LeadFormInput } from "@/lib/schemas";

export function ServiceSelectButton({ service }: { service: LeadFormInput["service"] }) {
  return (
    <button
      type="button"
      className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-bold text-slate-900 transition hover:border-brand-500 hover:text-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("forsazh:set-service", { detail: service }));
      }}
    >
      Выбрать
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
