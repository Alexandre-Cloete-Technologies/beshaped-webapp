import type { ReactNode } from "react";
import { LEGAL_PAGES_ARE_DRAFT } from "@/lib/site-details";

interface LegalPageProps {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}

/** The layout the privacy, terms, refund and account deletion pages share. */
export function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <main className="bg-white text-zinc-900">
      <header className="border-b border-black px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-zinc-600">{intro}</p>
          {LEGAL_PAGES_ARE_DRAFT && (
            <p className="mt-8 max-w-2xl bg-yellow-200 px-4 py-3 text-sm font-medium">
              Draft. This text still needs to be completed and approved before the website goes live.
            </p>
          )}
        </div>
      </header>
      <div className="px-6 py-8 md:py-12">
        <div className="mx-auto max-w-6xl divide-y divide-zinc-300">{children}</div>
      </div>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-10">
      <h2 className="font-bold uppercase tracking-wide">{title}</h2>
      <div className="min-w-0 space-y-4 text-sm leading-relaxed text-zinc-600 md:text-base [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-[#00a62c]">
        {children}
      </div>
    </section>
  );
}
