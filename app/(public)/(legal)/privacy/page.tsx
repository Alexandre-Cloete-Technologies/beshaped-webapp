import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/ContactLinks";
import { ToConfirm } from "@/components/ToConfirm";
import { LegalPage, LegalSection } from "@/features/legal/components/LegalPage";
import { siteDetails } from "@/lib/site-details";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal information Beshaped collects, why, and who can see it.",
};

const linkClass = "font-medium text-zinc-900 underline underline-offset-4 hover:text-[#00a62c]";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What personal information we collect on the Beshaped website and app, what we use it for, and who can see it."
    >
      <LegalSection title="Who we are">
        <p>
          Beshaped is an online coaching service run by{" "}
          {siteDetails.legalName ?? <ToConfirm>registered business name</ToConfirm>} in {siteDetails.location}. In this
          policy, &quot;we&quot; means Beshaped.
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <ul>
          <li>Your account details: name, email address, and a profile photo if you add one.</li>
          <li>Details you give your coach, such as your phone number and goals.</li>
          <li>Your training: the program you follow, and the workouts, sets, reps and weights you log.</li>
          <li>
            Your body and health: body weight, measurements, assessments and progress photos, if you or your coach add
            them.
          </li>
          <li>Your nutrition: meal plans, food logs and meal photos, if you use them.</li>
        </ul>
        <p>Information about your body and health is sensitive. You choose whether to share it with us.</p>
      </LegalSection>

      <LegalSection title="What we use it for">
        <ul>
          <li>To run your account and show you your programs and progress.</li>
          <li>To let your coach build and adjust your training and nutrition.</li>
          <li>To answer your questions and send emails about your account, such as a password reset.</li>
        </ul>
        <p>We don&apos;t sell your information, and we don&apos;t use progress photos in marketing without your permission.</p>
      </LegalSection>

      <LegalSection title="Who can see it">
        <ul>
          <li>Your coach, and the people who manage Beshaped.</li>
          <li>The developers who maintain the website and app, when they need it to fix a problem.</li>
          <li>
            Companies that run our systems: Google Firebase stores accounts, data and photos, and Netlify hosts the
            website. They may process information outside Namibia.
          </li>
        </ul>
        <p>We may also share information when the law requires it.</p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          We use one cookie, which keeps you logged in for up to five days. Your browser also stores your login details
          for the website. We don&apos;t use advertising or analytics cookies.
        </p>
        <p>Exercise pages can show YouTube videos. YouTube may set its own cookies when a video loads.</p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep your information while you have an account.{" "}
          <ToConfirm>how long information is kept after an account closes</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can ask us for a copy of your information, ask us to correct it, or ask us to{" "}
          <Link href="/delete-account" className={linkClass}>
            delete your account
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Age">
        <p>
          <ToConfirm>minimum age, and whether younger members need a parent&apos;s permission</ToConfirm>
        </p>
      </LegalSection>

      <LegalSection title="Changes and questions">
        <p>If we make an important change to this policy, we&apos;ll update this page and tell members.</p>
        <p>
          For questions about your privacy, contact us at <EmailLink />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
