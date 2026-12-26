import { siteDetails } from "@/lib/site-details";
import { ToConfirm } from "./ToConfirm";

const linkClass = "break-words font-medium text-zinc-900 underline underline-offset-4 hover:text-[#00a62c]";

export function EmailLink() {
  const { email } = siteDetails;
  if (!email) return <ToConfirm>email address</ToConfirm>;
  return (
    <a href={`mailto:${email}`} className={linkClass}>
      {email}
    </a>
  );
}

export function WhatsAppLink() {
  const { whatsapp } = siteDetails;
  if (!whatsapp) return <ToConfirm>WhatsApp number</ToConfirm>;
  return (
    <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} className={linkClass}>
      {whatsapp}
    </a>
  );
}
