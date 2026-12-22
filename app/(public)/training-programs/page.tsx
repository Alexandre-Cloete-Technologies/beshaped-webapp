import type { Metadata } from "next";
import { ProgramCatalogue } from "@/features/programs/components/ProgramCatalogue";

/** Catalogue changes show up within 5 minutes. */
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Training programs",
  description: "Free and paid training programs from Beshaped. See how long each one runs and what's in it.",
};

export default function TrainingProgramsPage() {
  return (
    <main className="min-h-[60vh] bg-white px-6 py-16 text-zinc-900 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">Training programs</h1>
        <ProgramCatalogue />
      </div>
    </main>
  );
}
