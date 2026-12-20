import type { Metadata } from "next";
import { RoleDashboard } from "@/components/dashboard/RoleDashboard";

export const metadata: Metadata = {
  title: "Parent Dashboard | Raynott International School",
  description: "Parent portal starter dashboard for Raynott International School.",
};

export default function ParentDashboardPage() {
  return <RoleDashboard role="parent" />;
}
