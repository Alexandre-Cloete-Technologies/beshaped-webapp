import type { Metadata } from "next";
import { LEGAL_PAGES_ARE_DRAFT } from "@/lib/site-details";

export const metadata: Metadata = LEGAL_PAGES_ARE_DRAFT ? { robots: { index: false } } : {};

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
