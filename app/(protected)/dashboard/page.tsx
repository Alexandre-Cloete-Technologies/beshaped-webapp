import type { Metadata } from "next";
import { requireAuth } from "@/features/auth/api/getServerAuth";
import { DashboardContent } from "@/features/dashboard/components/DashboardContent";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  await requireAuth();

  return <DashboardContent />;
}
