import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
      <Image
              src={"/logotwo.png"}
              alt="Company Logo"
              width={30}
              height={40}
        />
        <nav className="flex gap-8 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
          <Link href="/#programs" className="transition hover:text-white">
            Programs
          </Link>
        </nav>
        <p className="text-xs text-zinc-500">Designed and Developed by Alexandre Cloete Technologies</p>
      </div>
    </footer>
  );
};
