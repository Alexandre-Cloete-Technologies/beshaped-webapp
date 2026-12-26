import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/ContactLinks";
import { ToConfirm } from "@/components/ToConfirm";
import { LegalPage, LegalSection } from "@/features/legal/components/LegalPage";
import { siteDetails } from "@/lib/site-details";

export const metadata: Metadata = {
  title: "Terms of use and sale",
  description: "The terms that apply when you use Beshaped or buy a coaching plan or program.",
};

const linkClass = "font-medium text-zinc-900 underline underline-offset-4 hover:text-[#00a62c]";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use and sale"
      intro="These terms apply when you use the Beshaped website or app, join a coaching plan or buy a program."
    >
      <LegalSection title="Who you're dealing with">
        <p>
          Your agreement is with {siteDetails.legalName ?? <ToConfirm>registered business name</ToConfirm>}, trading as
          Beshaped, in {siteDetails.location}.
        </p>
      </LegalSection>

      <LegalSection title="Your health">
        <p>
          Training carries a risk of injury. Check with a doctor before you start if you have a medical condition or an
          injury, are pregnant, or haven&apos;t exercised for a long time.
        </p>
        <p>
          Our coaching and nutrition guidance isn&apos;t medical advice. Stop and get medical help if you feel pain,
          dizziness or shortness of breath. Tell your coach about anything that affects how you can train.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <ul>
          <li>Give us correct details, and keep them up to date.</li>
          <li>Keep your password private. Your account is for you only.</li>
          <li>Tell us if you think someone else has used your account.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Coaching plans">
        <p>
          Coaching plans are charged monthly in Namibian dollars. The{" "}
          <Link href="/#pricing" className={linkClass}>
            pricing section
          </Link>{" "}
          lists the current prices and what each plan includes.
        </p>
        <p>
          <ToConfirm>how members pay, when payment is due, any minimum period, and notice of price changes</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Workout programs">
        <p>
          When you get a program, you can use it for your own training. You may not copy, share or resell it.
        </p>
        <p>We&apos;ll show you the full price before you pay.</p>
      </LegalSection>

      <LegalSection title="Cancellations and refunds">
        <p>
          See the{" "}
          <Link href="/refunds" className={linkClass}>
            refund and cancellation policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Our content">
        <p>
          The programs, videos, text and images on Beshaped belong to us or to the people who let us use them. Your logs
          and photos stay yours. We use them only as the{" "}
          <Link href="/privacy" className={linkClass}>
            privacy policy
          </Link>{" "}
          describes.
        </p>
      </LegalSection>

      <LegalSection title="Results and responsibility">
        <p>
          Results differ from person to person, so we can&apos;t promise a specific outcome. We also can&apos;t promise
          that the website and app will always be available.
        </p>
        <p>
          <ToConfirm>limit of liability, to be worded by a legal adviser</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Closing accounts">
        <p>
          You can{" "}
          <Link href="/delete-account" className={linkClass}>
            ask us to delete your account
          </Link>{" "}
          at any time. We may close an account that is used to break these terms.
        </p>
      </LegalSection>

      <LegalSection title="Law, changes and questions">
        <p>
          The law of Namibia applies to these terms. If we make an important change, we&apos;ll update this page and tell
          members.
        </p>
        <p>
          For questions, contact us at <EmailLink />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
