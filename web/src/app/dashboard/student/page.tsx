import type { Metadata } from "next";
import { RoleDashboard } from "@/components/dashboard/RoleDashboard";

export const metadata: Metadata = {
  title: "Student Dashboard | Raynott International School",
  description: "Student portal starter dashboard for Raynott International School.",
};

export default function StudentDashboardPage() {
  return <RoleDashboard role="student" />;
}
