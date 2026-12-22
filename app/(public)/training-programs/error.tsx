"use client";

export default function TrainingProgramsError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-white px-6 text-center text-zinc-900">
      <p role="alert">We couldn&apos;t load this program. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="bg-black px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-zinc-800"
      >
        Try again
      </button>
    </main>
  );
}
