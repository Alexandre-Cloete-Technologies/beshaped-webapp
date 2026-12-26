import Link from "next/link";

/** The body of every "page not found" page. The page around it brings its own top bar. */
export function NotFoundMessage() {
  return (
    <div className="flex min-h-[60vh] flex-1 items-center bg-white px-6 py-16 text-zinc-900 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-7xl font-black leading-none tracking-tight text-[#00a62c] md:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">
          Page not found
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-zinc-600">
          This page doesn&apos;t exist, or it has moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="bg-[#00a62c] px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:opacity-90"
          >
            Go to home page
          </Link>
          <Link
            href="/training-programs"
            className="border-2 border-zinc-300 px-8 py-3 text-sm font-bold uppercase tracking-widest text-zinc-700 transition hover:border-zinc-700"
          >
            Browse programs
          </Link>
        </div>
      </div>
    </div>
  );
}
