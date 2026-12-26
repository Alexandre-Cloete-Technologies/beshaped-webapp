import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TbArrowLeft } from "react-icons/tb";
import OptimizedImage from "@/components/OptimizedImage";
import { getCatalogueProgram } from "@/features/programs/api/getProgramCatalogue";
import { formatProgramPrice, pluralise } from "@/features/programs/utils/formatProgramPrice";

interface Props {
  params: Promise<{ programId: string }>;
}

export const revalidate = 300;

/** None are built ahead; each page is rendered on its first visit and then cached for `revalidate` seconds. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = await getCatalogueProgram((await params).programId);
  if (!program) return { title: "Page not found" };
  // Without a description the site's own one applies.
  return { title: program.name, ...(program.description && { description: program.description }) };
}

export default async function TrainingProgramPage({ params }: Props) {
  const program = await getCatalogueProgram((await params).programId);
  if (!program) notFound();

  const isFree = program.accessType === "free";
  const price = isFree ? "Free" : formatProgramPrice(program.price);
  const stats = [
    { label: "Duration", value: program.weeks && pluralise(program.weeks, "week") },
    { label: "Workouts", value: program.workoutCount || null },
  ].filter((stat) => stat.value);
  // A single phase without a description says nothing the duration doesn't.
  const showPhases = program.phases.length > 1 || program.phases.some((phase) => phase.description);

  return (
    <main className="bg-white text-zinc-900">
      <section className="border-b border-black">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden bg-zinc-100 md:order-2 md:aspect-auto md:min-h-[560px]">
            <OptimizedImage
              src={program.image}
              alt=""
              fill
              priority
              containerClassName="h-full"
              className="object-cover grayscale"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center px-6 py-12 md:px-12 md:py-20">
            <Link
              href="/training-programs"
              className="inline-flex items-center gap-2 self-start py-2 text-xs font-semibold uppercase tracking-widest text-zinc-600 transition hover:text-zinc-900"
            >
              <TbArrowLeft className="h-4 w-4" aria-hidden />
              All programs
            </Link>
            <h1 className="mt-6 break-words text-3xl font-black uppercase leading-tight tracking-tight md:text-4xl">
              {program.name}
            </h1>
            {program.description && (
              <p className="mt-6 whitespace-pre-line leading-relaxed text-zinc-600">{program.description}</p>
            )}

            {stats.length > 0 && (
              <dl className="mt-8 flex gap-12">
                {stats.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-xs font-bold uppercase tracking-widest text-zinc-500">{label}</dt>
                    <dd className="mt-1 text-lg font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-10 border-t border-zinc-200 pt-8">
              {price && <p className="text-3xl font-black tracking-tight md:text-4xl">{price}</p>}
              {!isFree && (
                <p className="mt-2 text-sm text-zinc-600">
                  Coming soon. You can&apos;t buy this program on the website yet.
                </p>
              )}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={isFree ? "/signup" : "/#pricing"}
                  className="flex flex-1 items-center justify-center bg-[#00a62c] px-6 py-4 text-center text-sm font-bold uppercase tracking-widest text-white transition hover:opacity-90"
                >
                  {isFree ? "Sign up free" : "See coaching plans"}
                </Link>
                <Link
                  href={`/programs/${program.id}`}
                  className="flex flex-1 items-center justify-center border-2 border-zinc-900 px-6 py-4 text-center text-sm font-bold uppercase tracking-widest transition hover:bg-zinc-50"
                >
                  {isFree ? "Open as a member" : "I have this program"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPhases && (
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold uppercase md:text-3xl">How it&apos;s structured</h2>
            <ol className="mt-8 divide-y divide-zinc-300 border-y border-zinc-300">
              {program.phases.map((phase, index) => (
                <li key={index} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                  <div>
                    <h3 className="font-bold">{phase.name}</h3>
                    {phase.weeks && <p className="text-sm text-zinc-600">{pluralise(phase.weeks, "week")}</p>}
                  </div>
                  {phase.description && <p className="leading-relaxed text-zinc-600">{phase.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </main>
  );
}
