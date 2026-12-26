import type { Metadata } from "next";
import { EmailLink } from "@/components/ContactLinks";
import { ToConfirm } from "@/components/ToConfirm";
import { LegalPage, LegalSection } from "@/features/legal/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund and cancellation policy",
  description: "How to cancel a Beshaped coaching plan, and when you can get a refund.",
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds and cancellations"
      intro="How to cancel a coaching plan, and when you can get your money back."
    >
      <LegalSection title="Cancelling a coaching plan">
        <p>
          To cancel, email <EmailLink /> from the address on your account.
        </p>
        <p>
          <ToConfirm>notice period, and whether access continues to the end of the paid month</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Refunds on coaching plans">
        <p>
          <ToConfirm>whether a month that has started can be refunded, in full or in part</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Refunds on workout programs">
        <p>
          <ToConfirm>whether a program can be refunded once it has been opened, and within how many days</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="If something went wrong">
        <p>
          Contact us if you were charged twice, charged the wrong amount, or didn&apos;t get what you paid for.
          We&apos;ll check the payment and put it right.
        </p>
      </LegalSection>

      <LegalSection title="How to ask for a refund">
        <p>
          Email <EmailLink /> with your name, the date and amount of the payment, and the reason. Don&apos;t send us your
          card number.
        </p>
        <p>
          <ToConfirm>how soon we reply, and how long a refund takes to arrive</ToConfirm>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
