import type { Metadata } from "next";
import { RoleDashboard } from "@/components/dashboard/RoleDashboard";

export const metadata: Metadata = {
  title: "Staff Dashboard | Raynott International School",
  description: "Staff portal starter dashboard for Raynott International School.",
};

export default function StaffDashboardPage() {
  return <RoleDashboard role="staff" />;
}
