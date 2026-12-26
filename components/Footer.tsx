import Image from "next/image";
import Link from "next/link";

// With the leading slash, the section links also work from pages other than the landing page.
const siteLinks = [
  { label: "Programs", href: "/#programs" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds and cancellations", href: "/refunds" },
  { label: "Delete account", href: "/delete-account" },
];

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <Image src="/logotwo.png" alt="Company Logo" width={30} height={40} />
        <nav
          aria-label="Site"
          className="flex gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 sm:gap-8 sm:tracking-[0.25em]"
        >
          {siteLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="py-2 transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-center text-xs text-zinc-500">Designed and Developed by Alexandre Cloete Technologies</p>
      </div>
      <nav
        aria-label="Legal"
        className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 border-t border-zinc-800 pt-6 text-xs text-zinc-400"
      >
        {legalLinks.map(({ label, href }) => (
          <Link key={href} href={href} className="py-1 transition hover:text-white">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
};
