import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";
import SectionHead from "@/components/SectionHead";
import Principles from "@/components/Principles";
import Closing from "@/components/Closing";

export const metadata: Metadata = {
  title: "Approach",
  description: "How Prestron decides what to build, and what it holds itself to.",
  alternates: {
    canonical: "/approach",
  },
};

const DEFINITIONS = [
  {
    term: "Purpose",
    text: "Prestron exists to build technology products worth owning — proof that valuable, lasting products can be built from Africa, not just for it.",
  },
  {
    term: "Mission",
    text: "Prestron builds and owns technology products, starting in Uganda. Each one carries its own name, its own market, and stands on its own.",
  },
  {
    term: "Vision",
    text: "A quiet, trusted house of technology products built from Africa — the kind of name that doesn’t need to explain itself. Prestron begins in Uganda, with the ambition to serve markets across Africa and eventually globally.",
  },
];

export default function Approach() {
  return (
    <>
      <Opening
        label="Approach"
        title={["The problem first.", "Then the product."]}
        lede="How Prestron decides what to build, and what it holds itself to."
      />

      <section className="section" aria-label="Purpose, mission and vision">
        <div className="wrap">
          <dl style={{ margin: 0 }}>
            {DEFINITIONS.map((d, i) => (
              <FadeIn key={d.term} direction="none" delay={i * 0.06}>
                <div className="grid12 definition">
                  <dt className="mono col-label t-muted" style={{ paddingTop: "0.6em" }}>
                    {String(i + 1).padStart(2, "0")} — {d.term}
                  </dt>
                  <dd className="col-body" style={{ margin: 0 }}>
                    <p className="t-statement">{d.text}</p>
                  </dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </div>
      </section>

      <Principles />

      <section className="section" aria-label="How Prestron starts">
        <div className="wrap">
          <SectionHead index="04" label="How it starts">
            <p className="t-statement">
              Prestron starts with the problem, not the technology.
            </p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              A build begins by asking what is worth solving. Then whether technology can
              solve it well, and whether the result can stand as something lasting.
            </p>
          </SectionHead>
        </div>
      </section>

      <section className="section" aria-label="Services and products">
        <div className="wrap">
          <SectionHead index="05" label="Services and products">
            <p className="t-statement">
              Services fund and inform the company. Products build it.
            </p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              Custom engagements generate early revenue and surface real problems worth
              solving. What Prestron learns from that work is where its owned products
              eventually come from.
            </p>
          </SectionHead>
        </div>
      </section>

      <Closing />
    </>
  );
}
