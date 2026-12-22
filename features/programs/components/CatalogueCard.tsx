import Link from "next/link";
import OptimizedImage from "@/components/OptimizedImage";
import type { CatalogueProgram } from "../types/catalogueTypes";
import { formatProgramPrice, pluralise } from "../utils/formatProgramPrice";

export function CatalogueCard({ program }: { program: CatalogueProgram }) {
    const price = program.accessType === "free" ? "Free" : formatProgramPrice(program.price);

    return (
        <article className="relative flex h-full flex-col overflow-hidden border border-black bg-white">
            <div className="relative aspect-[5/4] w-full shrink-0 overflow-hidden bg-zinc-100">
                <OptimizedImage
                    src={program.image}
                    alt=""
                    containerClassName="h-full"
                    className="h-full w-full object-cover grayscale"
                    width={1000}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
                {program.weeks && (
                    <span className="absolute left-0 top-0 z-10 m-4 bg-[#00a62c] px-3 py-1.5 text-[10px] font-bold uppercase leading-none tracking-wider text-white md:text-xs">
                        {pluralise(program.weeks, "week")}
                    </span>
                )}
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="break-words text-sm font-bold uppercase leading-snug tracking-wide text-zinc-900 md:text-[15px]">
                    {/* The link covers the whole card */}
                    <Link href={`/training-programs/${program.id}`} className="after:absolute after:inset-0 after:z-10">
                        {program.name}
                    </Link>
                </h3>
                {program.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600">{program.description}</p>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <div>
                        {price && (
                            <p className="text-xl font-black tracking-tight text-zinc-900 md:text-2xl">{price}</p>
                        )}
                        {program.accessType === "paid" && (
                            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                                Coming soon
                            </p>
                        )}
                    </div>
                    <span
                        aria-hidden
                        className="bg-black px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                    >
                        View program
                    </span>
                </div>
            </div>
        </article>
    );
}
