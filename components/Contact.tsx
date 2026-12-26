import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { TbBrandWhatsapp, TbMail, TbMapPin } from "react-icons/tb";
import { siteDetails } from "@/lib/site-details";
import { EmailLink, WhatsAppLink } from "./ContactLinks";

const channels: { label: string; Icon: IconType; value: ReactNode }[] = [
  { label: "Email", Icon: TbMail, value: <EmailLink /> },
  { label: "WhatsApp", Icon: TbBrandWhatsapp, value: <WhatsAppLink /> },
  { label: "Location", Icon: TbMapPin, value: siteDetails.location },
];

export const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-12 bg-white px-6 pb-20 pt-16 md:pb-28 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold uppercase text-[#0a1a32] md:text-3xl lg:text-[2rem] lg:leading-tight">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
          Not sure which plan suits you, or need help with your account? Send us a message.
        </p>
        <dl className="mt-12 grid gap-px border border-zinc-900 bg-zinc-900 md:grid-cols-3">
          {channels.map(({ label, Icon, value }) => (
            <div key={label} className="min-w-0 bg-white p-8 md:p-10">
              <dt className="text-sm font-bold uppercase tracking-wide text-zinc-900 md:text-[15px]">
                <Icon className="mb-6 h-9 w-9 text-[#00a62c] md:h-10 md:w-10" strokeWidth={1.25} aria-hidden />
                {label}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-[15px]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
