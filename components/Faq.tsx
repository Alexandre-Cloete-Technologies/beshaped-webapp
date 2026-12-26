import Link from "next/link";
import type { ReactNode } from "react";
import { TbPlus } from "react-icons/tb";
import { ToConfirm } from "./ToConfirm";

const linkClass = "font-medium text-zinc-900 underline underline-offset-4 hover:text-[#00a62c]";

const questions: { question: string; answer: ReactNode }[] = [
  {
    question: "How do I get started?",
    answer: (
      <>
        Choose a <a href="#pricing" className={linkClass}>coaching plan</a> and create your account.{" "}
        <ToConfirm>what happens next, and how soon Dewald gets in touch</ToConfirm>
      </>
    ),
  },
  {
    question: "What's the difference between a coaching plan and a workout program?",
    answer:
      "A coaching plan is a monthly membership with a custom training program and regular check-ins. A workout program is a ready-made plan that you follow on your own.",
  },
  {
    question: "Can I buy a workout program on the website?",
    answer:
      "Not yet. You can see what each program includes and what it costs, and online payment is coming soon.",
  },
  {
    question: "How do I pay for a coaching plan?",
    answer: <ToConfirm>how members pay, and when each payment is due</ToConfirm>,
  },
  {
    question: "Do I need a gym or any experience?",
    answer: <ToConfirm>equipment needed, and whether beginners can join</ToConfirm>,
  },
  {
    question: "Do the website and the app use the same account?",
    answer: "Yes. Log in to both with the same email address and password.",
  },
  {
    question: "Can I cancel my plan?",
    answer: (
      <>
        Yes. The <Link href="/refunds" className={linkClass}>refund and cancellation policy</Link> explains how.
      </>
    ),
  },
];

export const Faq = () => {
  return (
    <section id="faq" className="scroll-mt-12 border-t border-black bg-white px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold uppercase text-[#0a1a32] md:text-3xl lg:text-[2rem] lg:leading-tight">
          Frequently asked questions
        </h2>
        <div className="mt-12 divide-y divide-zinc-900 border-y border-zinc-900">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-bold text-zinc-900 transition hover:text-[#00a62c] [&::-webkit-details-marker]:hidden">
                {question}
                <TbPlus
                  className="h-6 w-6 shrink-0 text-[#00a62c] transition-transform group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <div className="max-w-3xl pb-6 text-sm leading-relaxed text-zinc-600 md:text-base">{answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
