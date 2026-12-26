import type { Metadata } from "next";
import { EmailLink } from "@/components/ContactLinks";
import { ToConfirm } from "@/components/ToConfirm";
import { LegalPage, LegalSection } from "@/features/legal/components/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to ask for your Beshaped account and information to be deleted.",
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title="Delete your account"
      intro="You can ask us to delete your Beshaped account and the information in it. One account covers both the website and the app."
    >
      <LegalSection title="How to ask">
        <p>
          Email <EmailLink /> from the address on your account, with the subject &quot;Delete my account&quot;. We may ask
          you to confirm that the account is yours.
        </p>
      </LegalSection>

      <LegalSection title="What we delete">
        <ul>
          <li>Your login, name, email address and profile photo.</li>
          <li>Your workout history and program progress.</li>
          <li>Your body weight, measurements, assessments and progress photos.</li>
          <li>Your nutrition logs and meal photos.</li>
        </ul>
        <p>You lose access to your programs, and we can&apos;t restore them afterwards.</p>
      </LegalSection>

      <LegalSection title="What we keep">
        <p>
          We may need to keep records of payments. <ToConfirm>which records are kept, and for how long</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="How long it takes">
        <p>
          <ToConfirm>number of days to delete an account</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Coaching plans">
        <p>If you pay for a coaching plan, tell us in the same email that you want to cancel it.</p>
      </LegalSection>
    </LegalPage>
  );
}
