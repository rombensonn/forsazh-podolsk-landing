import type { Metadata } from "next";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Админка заявок",
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default function LeadAdminPage() {
  return <AdminPanel />;
}
