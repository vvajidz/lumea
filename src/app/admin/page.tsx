import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata: Metadata = {
  title: "Clinic Admin Dashboard",
  description:
    "Manage Lumea Hair & Facial Clinic appointments, treatment analytics, specialist schedules, and customer inquiries.",
};

export default function AdminPage() {
  return (
    <div className="min-h-[80vh] bg-[#F7F4EE]">
      <AdminDashboard />
    </div>
  );
}
