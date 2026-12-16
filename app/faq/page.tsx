import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";
import Closing from "@/components/Closing";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Prestron — our products, services, and how we work.",
  alternates: {
    canonical: "/faq",
  },
};

const faqs = [
  {
    q: "What does Prestron do?",
    a: "Prestron is a technology product house built from Uganda. It builds and owns its own technology products, and partners selectively with organizations to build custom systems where it can bring exceptional value.",
  },
  {
    q: "Is Prestron an agency or outsourcing shop?",
    a: "No. Prestron builds and owns its own products. Custom system work is selective, chosen for fit rather than availability. Every engagement runs on the same principles Prestron applies to its own products.",
  },
  {
    q: "How does Prestron decide what to build?",
    a: "Every product starts with a real, specific problem. The questions are whether the problem is painful enough that people already pay to solve it, whether technology can solve it meaningfully better, and whether the result can stand as something lasting and scalable.",
  },
  {
    q: "Where is Prestron based?",
    a: "Kampala, Uganda. Uganda is the starting point. The ambition is technology that can stand in any market.",
  },
  {
    q: "How can I contact Prestron?",
    a: "Write to contact@prestron.com or use the contact form. Product inquiries, custom systems questions and general questions are all welcome.",
  },
  {
    q: "Does Prestron accept all custom projects?",
    a: "No. Custom engagements are chosen for fit, not availability. Prestron partners with organizations that have meaningful problems and the standards to match.",
  },
];

export default function FAQ() {
  return (
    <>
      <Opening label="FAQ" title={["Questions."]} />

      <section className="section" aria-label="Frequently asked questions">
        <div className="wrap">
          {faqs.map((faq, i) => (
            <FadeIn key={faq.q} direction="none" delay={Math.min(i, 3) * 0.05}>
              <div className="grid12 index-row">
                <span className="mono index-row__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="t-heading index-row__title">{faq.q}</h2>
                <p className="t-body index-row__text">{faq.a}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <Closing text="Ask the question" />
    </>
  );
}
