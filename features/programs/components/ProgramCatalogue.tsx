import Link from "next/link";
import { getProgramCatalogue } from "../api/getProgramCatalogue";
import { CatalogueCard } from "./CatalogueCard";

/** The public program cards. With `max`, the rest are behind a "View all programs" link. */
export async function ProgramCatalogue({ max }: { max?: number }) {
    // Not caught on purpose: when Firestore is unreachable, the failed refresh leaves the last good page in place.
    const programs = await getProgramCatalogue();

    if (programs.length === 0) {
        return (
            <p className="mt-10 border border-black px-6 py-12 text-center text-zinc-600">
                New programs are on the way.
            </p>
        );
    }

    const shown = max ? programs.slice(0, max) : programs;
    return (
        <>
            <div className="mt-10 grid gap-8 md:grid-cols-3 md:items-stretch">
                {shown.map((program) => (
                    <CatalogueCard key={program.id} program={program} />
                ))}
            </div>
            {shown.length < programs.length && (
                <div className="mt-10 text-center">
                    <Link
                        href="/training-programs"
                        className="inline-block border-2 border-zinc-900 px-8 py-3 text-sm font-bold uppercase tracking-widest text-zinc-900 transition hover:bg-zinc-50"
                    >
                        View all programs
                    </Link>
                </div>
            )}
        </>
    );
}
