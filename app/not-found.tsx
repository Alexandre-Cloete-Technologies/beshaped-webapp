import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NotFoundMessage } from "@/components/NotFoundMessage";

export const metadata: Metadata = { title: "Page not found" };

/** Addresses that match no page. Missing items inside a section use that section's own not-found.tsx. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <NotFoundMessage />
      </main>
      <Footer />
    </div>
  );
}
